const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const validator = require('validator');
const nodemailer = require('nodemailer');
const sanitizeHtml = require('sanitize-html');

// ─── RATE LIMITERS ───
const contactLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 5,
  message: { error: 'Too many requests. Please wait before submitting again.' }
});

const newsletterLimit = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 3,
  message: { error: 'Too many newsletter sign-up attempts from this IP.' }
});

// ─── SANITIZE ───
function sanitize(str) {
  if (typeof str !== 'string') return '';
  return sanitizeHtml(str.trim(), { allowedTags: [], allowedAttributes: {} }).substring(0, 2000);
}

// ─── MAILER ───
function createTransporter() {
  if (!process.env.SMTP_USER) return null;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    tls: { rejectUnauthorized: false }
  });
}

function emailTemplate(subject, rows) {
  const rowsHtml = Object.entries(rows)
    .map(([k, v]) => `<tr><td style="padding:10px 16px;font-weight:600;color:#13294B;background:#f5f5f5;white-space:nowrap;border:1px solid #e0e0e0;">${k}</td><td style="padding:10px 16px;border:1px solid #e0e0e0;">${v}</td></tr>`)
    .join('');
  return `
  <div style="font-family:sans-serif;max-width:640px;margin:0 auto;">
    <div style="background:#0B1F3A;padding:28px 32px;margin-bottom:0;">
      <h2 style="color:#C8A96B;margin:0;font-size:22px;">Beulah Etuk — ${subject}</h2>
    </div>
    <div style="padding:24px 0;">
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        ${rowsHtml}
      </table>
    </div>
    <div style="background:#f9f9f9;padding:16px 24px;font-size:12px;color:#888;">
      Sent from beulahentuk.com — ${new Date().toUTCString()}
    </div>
  </div>`;
}

// ─── POST /api/contact ───
router.post('/contact', contactLimit, async (req, res) => {
  try {
    const { type, firstName, lastName, email, organisation, message, eventType, eventDate, talkInterest, collabType, researchArea, consultingArea, mediaType, deadline, subject, role, outlet } = req.body;

    // Validate
    if (!email || !validator.isEmail(String(email))) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (!message || String(message).trim().length < 10) {
      return res.status(400).json({ error: 'Please include a message.' });
    }

    const data = {
      'Type': sanitize(type || 'general'),
      'Name': sanitize(`${firstName || ''} ${lastName || role || ''}`.trim()),
      'Email': sanitize(email),
      'Organisation': sanitize(organisation || outlet || ''),
      ...(eventType ? { 'Event Type': sanitize(eventType) } : {}),
      ...(eventDate ? { 'Event Date': sanitize(eventDate) } : {}),
      ...(deadline ? { 'Deadline': sanitize(deadline) } : {}),
      ...(talkInterest ? { 'Talk of Interest': sanitize(talkInterest) } : {}),
      ...(collabType ? { 'Collaboration Type': sanitize(collabType) } : {}),
      ...(researchArea ? { 'Research Area': sanitize(researchArea) } : {}),
      ...(consultingArea ? { 'Consulting Area': sanitize(consultingArea) } : {}),
      ...(mediaType ? { 'Media Type': sanitize(mediaType) } : {}),
      ...(subject ? { 'Subject': sanitize(subject) } : {}),
      'Message': sanitize(message),
    };

    const transporter = createTransporter();
    if (transporter) {
      const label = type ? type.charAt(0).toUpperCase() + type.slice(1) : 'General';
      await transporter.sendMail({
        from: `"BeulahEntuk.com" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
        replyTo: sanitize(email),
        subject: `[${label}] Enquiry from ${sanitize(`${firstName || ''} ${lastName || ''}`.trim())} — BeulahEntuk.com`,
        html: emailTemplate(`${label} Enquiry`, data),
      });
    } else {
      // Log to console if no SMTP configured
      console.log('[CONTACT FORM]', JSON.stringify(data, null, 2));
    }

    res.json({ message: 'Thank you for your message. Beulah will be in touch shortly.' });
  } catch (err) {
    console.error('Contact form error:', err);
    res.status(500).json({ error: 'Something went wrong. Please try emailing directly at beulah@beulahentuk.com' });
  }
});

// ─── POST /api/speaking ───
router.post('/speaking', contactLimit, async (req, res) => {
  req.body.type = 'speaking';
  return router.handle(Object.assign(req, { url: '/contact' }), res, () => {});
});

// ─── POST /api/newsletter ───
router.post('/newsletter', newsletterLimit, async (req, res) => {
  try {
    const { email, name } = req.body;
    if (!email || !validator.isEmail(String(email))) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    const data = {
      'Name': sanitize(name || ''),
      'Email': sanitize(email),
      'Date': new Date().toUTCString(),
      'Source': 'Website newsletter form',
    };

    const transporter = createTransporter();
    if (transporter) {
      await transporter.sendMail({
        from: `"BeulahEntuk.com" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
        subject: `[Newsletter] New subscriber — ${sanitize(email)}`,
        html: emailTemplate('New Newsletter Subscriber', data),
      });
      // Auto-reply welcome email
      await transporter.sendMail({
        from: `"Beulah Etuk" <${process.env.SMTP_USER}>`,
        to: sanitize(email),
        subject: 'Welcome to The Health Economics Letter',
        html: `
          <div style="font-family:sans-serif;max-width:560px;margin:0 auto;">
            <div style="background:#0B1F3A;padding:32px;text-align:center;">
              <h1 style="color:#C8A96B;font-size:26px;margin:0;">The Health Economics Letter</h1>
              <p style="color:rgba(248,249,251,0.6);margin:8px 0 0;font-size:14px;">by Beulah Etuk</p>
            </div>
            <div style="padding:36px 32px;">
              <p style="font-size:16px;color:#1D1D1D;line-height:1.7;">Thank you for subscribing${name ? `, ${sanitize(name)}` : ''}.</p>
              <p style="font-size:15px;color:#444;line-height:1.8;">You'll receive weekly analysis on global health policy and the economics of care — evidence-based, accessible, and without jargon.</p>
              <p style="font-size:15px;color:#444;line-height:1.8;">In the meantime, you can explore my latest writing and research at <a href="https://beulahentuk.com/insights" style="color:#13294B;">beulahentuk.com/insights</a>.</p>
              <p style="font-size:15px;color:#444;">— Beulah</p>
            </div>
            <div style="background:#f5f5f5;padding:16px 32px;font-size:12px;color:#888;text-align:center;">
              <a href="https://beulahentuk.com" style="color:#13294B;">beulahentuk.com</a> · You can unsubscribe at any time by replying to this email.
            </div>
          </div>
        `
      });
    } else {
      console.log('[NEWSLETTER]', JSON.stringify(data, null, 2));
    }

    res.json({ message: 'You\'re subscribed. Welcome to The Health Economics Letter.' });
  } catch (err) {
    console.error('Newsletter error:', err);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

// ─── GET /api/health ───
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), site: 'beulahentuk.com' });
});

module.exports = router;
