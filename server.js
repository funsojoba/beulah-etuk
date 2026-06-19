require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const compression = require('compression');
const cors = require('cors');
const path = require('path');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── SECURITY & PERFORMANCE ───
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
      frameSrc: ["https://www.youtube.com"],
    },
  },
  crossOriginEmbedderPolicy: false,
}));

app.use(compression());
app.use(cors({ origin: process.env.SITE_URL || '*' }));
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// ─── RATE LIMIT ALL ROUTES ───
app.use(rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'),
  max: parseInt(process.env.RATE_LIMIT_MAX || '200'),
  standardHeaders: true,
  legacyHeaders: false,
}));

// ─── STATIC FILES ───
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: process.env.NODE_ENV === 'production' ? '7d' : 0,
  etag: true,
}));

// ─── PAGE VIEWS ───
const homePage     = require('./views/home');
const aboutPage    = require('./views/about');
const insightsPage = require('./views/insights');
const researchPage = require('./views/research');
const speakingPage = require('./views/speaking');
const mediaPage    = require('./views/media');
const contactPage  = require('./views/contact');
const articlePage  = require('./views/article');

// ─── API ROUTES ───
app.use('/api', require('./routes/api'));

// ─── PAGE ROUTES ───
app.get('/', (req, res) => {
  res.send(homePage());
});

app.get('/about', (req, res) => {
  res.send(aboutPage());
});

app.get('/insights', (req, res) => {
  res.send(insightsPage());
});

app.get('/insights/:slug', (req, res) => {
  const html = articlePage(req.params.slug);
  if (!html) return res.status(404).redirect('/insights');
  res.send(html);
});

app.get('/research', (req, res) => {
  res.send(researchPage());
});

app.get('/speaking', (req, res) => {
  res.send(speakingPage());
});

app.get('/media', (req, res) => {
  res.send(mediaPage());
});

app.get('/contact', (req, res) => {
  res.send(contactPage());
});

// ─── REDIRECTS ───
app.get('/blog', (req, res) => res.redirect(301, '/insights'));
app.get('/publications', (req, res) => res.redirect(301, '/research'));
app.get('/book', (req, res) => res.redirect(301, '/speaking'));
app.get('/press', (req, res) => res.redirect(301, '/media'));

// ─── SITEMAP ───
app.get('/sitemap.xml', (req, res) => {
  const baseUrl = process.env.SITE_URL || 'https://beulahentuk.com';
  const pages = ['', 'about', 'insights', 'research', 'speaking', 'media', 'contact'];
  const slugs = ['where-you-are-born-determines-whether-you-live', 'africa-medicine-manufacturing', 'nhs-lessons-from-africa', 'qaly-problem', 'universal-health-coverage-reality', 'antibiotic-resistance-africa'];
  const urls = [
    ...pages.map(p => `<url><loc>${baseUrl}/${p}</loc><changefreq>weekly</changefreq><priority>${p === '' ? '1.0' : '0.8'}</priority></url>`),
    ...slugs.map(s => `<url><loc>${baseUrl}/insights/${s}</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>`)
  ];
  res.type('application/xml');
  res.send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`);
});

// ─── ROBOTS.TXT ───
app.get('/robots.txt', (req, res) => {
  res.type('text/plain');
  res.send(`User-agent: *\nAllow: /\nSitemap: ${process.env.SITE_URL || 'https://beulahentuk.com'}/sitemap.xml`);
});

// ─── 404 ───
app.use((req, res) => {
  const { head, nav, footer, scripts } = require('./views/partials');
  res.status(404).send(`
    ${head('Page Not Found — Beulah Etuk')}
    ${nav()}
    <div style="min-height:80vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:80px 32px;">
      <div style="font-family:'Playfair Display',serif;font-size:80px;color:rgba(200,169,107,0.15);line-height:1;margin-bottom:8px;">404</div>
      <h1 style="font-family:'Playfair Display',serif;font-size:36px;color:#F8F9FB;margin-bottom:16px;">Page Not Found</h1>
      <p style="font-size:16px;color:rgba(248,249,251,0.55);max-width:400px;margin-bottom:40px;font-weight:300;">This page doesn't exist. Perhaps you were looking for an article, or a different section of the site.</p>
      <div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center;">
        <a href="/" class="btn btn-gold">Go Home</a>
        <a href="/insights" class="btn btn-outline">Read Insights</a>
      </div>
    </div>
    ${footer()}
    ${scripts()}
  `);
});

// ─── ERROR HANDLER ───
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// ─── START ───
app.listen(PORT, () => {
  console.log(`
  ┌─────────────────────────────────────────┐
  │  Beulah Etuk — Personal Brand Website  │
  │  Running at http://localhost:${PORT}       │
  │  Environment: ${(process.env.NODE_ENV || 'development').padEnd(12)} │
  └─────────────────────────────────────────┘
  `);
});

module.exports = app;
