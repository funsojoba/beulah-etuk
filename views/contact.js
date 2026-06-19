const { head, nav, footer, scripts } = require('./partials');

module.exports = function contactPage() {
  return `
${head('Contact — Beulah Etuk', 'Get in touch with Beulah Etuk for speaking enquiries, research collaboration, media requests, consulting, and general contact.', 'contact')}
${nav('/contact')}

<style>
.contact-hero-inner { max-width:700px; }

.contact-types {
  display:grid; grid-template-columns:repeat(2,1fr); gap:0;
  border:1px solid var(--border); margin-bottom:80px;
}
.contact-type {
  padding:40px 36px; border-right:1px solid var(--border);
  border-bottom:1px solid var(--border); cursor:pointer;
  transition:all var(--transition);
}
.contact-type:nth-child(2n) { border-right:none; }
.contact-type:nth-last-child(-n+2) { border-bottom:none; }
.contact-type:hover, .contact-type.active { background:rgba(19,41,75,0.5); }
.contact-type.active { border-color:rgba(200,169,107,0.3); }
.ct-num { font-family:var(--font-serif); font-style:italic; font-size:28px; color:rgba(200,169,107,0.2); margin-bottom:12px; }
.ct-title { font-family:var(--font-serif); font-size:17px; color:var(--white); margin-bottom:8px; }
.ct-desc { font-size:13px; color:var(--text-muted); line-height:1.7; }
.ct-badge {
  display:inline-block; margin-top:16px;
  font-size:9px; letter-spacing:0.18em; text-transform:uppercase;
  padding:4px 10px; border:1px solid var(--border); color:var(--text-dim);
}

.contact-layout { display:grid; grid-template-columns:1fr 440px; gap:80px; align-items:start; }
.contact-form-wrap { }
.contact-sidebar { }

.sidebar-item { padding:32px 0; border-bottom:1px solid var(--border); }
.sidebar-item:first-child { border-top:1px solid var(--border); }
.sidebar-label { font-size:10px; letter-spacing:0.2em; text-transform:uppercase; color:var(--gold); margin-bottom:10px; }
.sidebar-value { font-size:14px; color:var(--white); margin-bottom:4px; }
.sidebar-note { font-size:12px; color:var(--text-muted); }

.response-time {
  margin-top:36px; padding:28px; background:rgba(19,41,75,0.4); border:1px solid var(--border);
}
.rt-title { font-size:11px; letter-spacing:0.16em; text-transform:uppercase; color:var(--gold); margin-bottom:12px; }
.rt-rows { display:flex; flex-direction:column; gap:12px; }
.rt-row { display:flex; justify-content:space-between; align-items:center; font-size:13px; }
.rt-type { color:var(--text-muted); }
.rt-time { color:var(--white); font-weight:500; }

.form-tabs { display:flex; gap:0; border-bottom:1px solid var(--border); margin-bottom:40px; }
.form-tab {
  padding:14px 22px; font-size:11px; letter-spacing:0.14em; text-transform:uppercase;
  color:var(--text-muted); cursor:pointer; border-bottom:2px solid transparent;
  transition:all var(--transition); background:none; border-top:none; border-left:none; border-right:none;
  font-family:var(--font-sans);
}
.form-tab:hover { color:var(--white); }
.form-tab.active { color:var(--gold); border-bottom-color:var(--gold); }

.form-panel { display:none; }
.form-panel.active { display:block; }

@media(max-width:1100px) {
  .contact-types { grid-template-columns:1fr; }
  .contact-type { border-right:none !important; border-bottom:1px solid var(--border) !important; }
  .contact-layout { grid-template-columns:1fr; }
  .contact-sidebar { order:-1; }
}
</style>

<section class="page-hero">
  <div class="page-hero-bg"></div>
  <div class="page-hero-content contact-hero-inner">
    <div class="page-eyebrow">Get in Touch</div>
    <h1 style="font-size:clamp(42px,5vw,68px);">Contact</h1>
    <p>Speaking enquiries, research collaboration, media requests, consulting opportunities, and general contact. Beulah responds personally to all substantive enquiries.</p>
  </div>
</section>

<section class="section">
  <!-- CONTACT TYPE SELECTOR -->
  <div class="section-eyebrow fade-up">What can we help with?</div>
  <div class="contact-types fade-up">
    <div class="contact-type" id="ct-speaking" onclick="showFormTab('speaking')">
      <div class="ct-num">01</div>
      <div class="ct-title">Speaking Engagements</div>
      <p class="ct-desc">Book Beulah for keynotes, panels, workshops, and academic events. Global availability, in-person and virtual.</p>
      <div class="ct-badge">48hr Response</div>
    </div>
    <div class="contact-type" id="ct-research" onclick="showFormTab('research')">
      <div class="ct-num">02</div>
      <div class="ct-title">Research Collaboration</div>
      <p class="ct-desc">Co-authorship, joint policy papers, systematic review contributions, and data collaboration proposals.</p>
      <div class="ct-badge">72hr Response</div>
    </div>
    <div class="contact-type" id="ct-consulting" onclick="showFormTab('consulting')">
      <div class="ct-num">03</div>
      <div class="ct-title">Consulting Opportunities</div>
      <p class="ct-desc">Health policy consulting for NGOs, NHS bodies, pharmaceutical organisations, and development institutions.</p>
      <div class="ct-badge">72hr Response</div>
    </div>
    <div class="contact-type" id="ct-media" onclick="showFormTab('media')">
      <div class="ct-num">04</div>
      <div class="ct-title">Media &amp; Press Enquiries</div>
      <p class="ct-desc">Expert commentary, on-the-record quotes, background briefings, podcast appearances, and press interviews.</p>
      <div class="ct-badge">24hr Response</div>
    </div>
  </div>

  <!-- LAYOUT -->
  <div class="contact-layout" id="speaking">
    <!-- FORM -->
    <div class="contact-form-wrap">
      <div class="form-tabs">
        <button class="form-tab active" onclick="switchFormTab('speaking', this)">Speaking</button>
        <button class="form-tab" onclick="switchFormTab('research', this)">Research</button>
        <button class="form-tab" onclick="switchFormTab('consulting', this)">Consulting</button>
        <button class="form-tab" onclick="switchFormTab('media', this)">Media</button>
        <button class="form-tab" onclick="switchFormTab('general', this)">General</button>
      </div>

      <!-- SPEAKING FORM -->
      <div class="form-panel active" id="form-speaking">
        <form data-ajax action="/api/contact">
          <input type="hidden" name="type" value="speaking">
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
            <div class="form-group"><label class="form-label-text">First Name</label><input type="text" name="firstName" class="form-input" required placeholder="Jane"></div>
            <div class="form-group"><label class="form-label-text">Last Name</label><input type="text" name="lastName" class="form-input" required placeholder="Smith"></div>
          </div>
          <div class="form-group"><label class="form-label-text">Organisation</label><input type="text" name="organisation" class="form-input" placeholder="WHO, Chatham House..."></div>
          <div class="form-group"><label class="form-label-text">Email</label><input type="email" name="email" class="form-input" required></div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
            <div class="form-group">
              <label class="form-label-text">Event Type</label>
              <select name="eventType" class="form-input form-select">
                <option>Keynote</option><option>Panel</option><option>Workshop</option><option>Podcast</option><option>Academic Seminar</option><option>Other</option>
              </select>
            </div>
            <div class="form-group"><label class="form-label-text">Event Date</label><input type="date" name="eventDate" class="form-input"></div>
          </div>
          <div class="form-group"><label class="form-label-text">Message</label><textarea name="message" class="form-textarea" required placeholder="Tell Beulah about your event, audience, and what you're looking for..."></textarea></div>
          <button type="submit" class="btn btn-gold" style="width:100%; justify-content:center;">Send Speaking Enquiry</button>
        </form>
      </div>

      <!-- RESEARCH FORM -->
      <div class="form-panel" id="form-research">
        <form data-ajax action="/api/contact">
          <input type="hidden" name="type" value="research">
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
            <div class="form-group"><label class="form-label-text">First Name</label><input type="text" name="firstName" class="form-input" required placeholder="Dr. Jane"></div>
            <div class="form-group"><label class="form-label-text">Last Name</label><input type="text" name="lastName" class="form-input" required placeholder="Smith"></div>
          </div>
          <div class="form-group"><label class="form-label-text">Institution</label><input type="text" name="organisation" class="form-input" placeholder="LSHTM, Wellcome Trust, University of..."></div>
          <div class="form-group"><label class="form-label-text">Email</label><input type="email" name="email" class="form-input" required></div>
          <div class="form-group">
            <label class="form-label-text">Collaboration Type</label>
            <select name="collabType" class="form-input form-select">
              <option>Co-authorship</option><option>Joint Policy Paper</option><option>Systematic Review</option><option>Data Collaboration</option><option>Grant Application</option><option>Other</option>
            </select>
          </div>
          <div class="form-group"><label class="form-label-text">Research Area</label><input type="text" name="researchArea" class="form-input" placeholder="e.g. Health economics, Pharmaceutical access, UHC..."></div>
          <div class="form-group"><label class="form-label-text">Message</label><textarea name="message" class="form-textarea" required placeholder="Describe the proposed collaboration, your institution's focus, and next steps..."></textarea></div>
          <button type="submit" class="btn btn-gold" style="width:100%; justify-content:center;">Send Research Enquiry</button>
        </form>
      </div>

      <!-- CONSULTING FORM -->
      <div class="form-panel" id="form-consulting">
        <form data-ajax action="/api/contact">
          <input type="hidden" name="type" value="consulting">
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
            <div class="form-group"><label class="form-label-text">Name</label><input type="text" name="firstName" class="form-input" required placeholder="Jane Smith"></div>
            <div class="form-group"><label class="form-label-text">Role</label><input type="text" name="role" class="form-input" placeholder="CEO, Policy Director..."></div>
          </div>
          <div class="form-group"><label class="form-label-text">Organisation</label><input type="text" name="organisation" class="form-input" required></div>
          <div class="form-group"><label class="form-label-text">Email</label><input type="email" name="email" class="form-input" required></div>
          <div class="form-group">
            <label class="form-label-text">Consulting Area</label>
            <select name="consultingArea" class="form-input form-select">
              <option>Health Policy</option><option>Pharmaceutical Access</option><option>Health Economics</option><option>Global Health Strategy</option><option>NHS / UK Health</option><option>African Health Systems</option><option>Other</option>
            </select>
          </div>
          <div class="form-group"><label class="form-label-text">Project Overview</label><textarea name="message" class="form-textarea" required placeholder="Describe the project scope, timeline, and what expertise you're seeking..."></textarea></div>
          <button type="submit" class="btn btn-gold" style="width:100%; justify-content:center;">Send Consulting Enquiry</button>
        </form>
      </div>

      <!-- MEDIA FORM -->
      <div class="form-panel" id="form-media">
        <form data-ajax action="/api/contact">
          <input type="hidden" name="type" value="media">
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
            <div class="form-group"><label class="form-label-text">Name</label><input type="text" name="firstName" class="form-input" required placeholder="Jane Smith"></div>
            <div class="form-group"><label class="form-label-text">Outlet</label><input type="text" name="outlet" class="form-input" placeholder="BBC, The Guardian, BMJ..."></div>
          </div>
          <div class="form-group"><label class="form-label-text">Email</label><input type="email" name="email" class="form-input" required></div>
          <div class="form-group">
            <label class="form-label-text">Request Type</label>
            <select name="mediaType" class="form-input form-select">
              <option>Expert Comment / Quote</option><option>Podcast Interview</option><option>Broadcast Interview</option><option>Background Briefing</option><option>Written Feature</option><option>Media Kit Request</option>
            </select>
          </div>
          <div class="form-group"><label class="form-label-text">Deadline</label><input type="date" name="deadline" class="form-input"></div>
          <div class="form-group"><label class="form-label-text">Message</label><textarea name="message" class="form-textarea" required placeholder="Topic, angle, word count, and any specific requirements..."></textarea></div>
          <button type="submit" class="btn btn-gold" style="width:100%; justify-content:center;">Send Media Enquiry</button>
        </form>
      </div>

      <!-- GENERAL FORM -->
      <div class="form-panel" id="form-general">
        <form data-ajax action="/api/contact">
          <input type="hidden" name="type" value="general">
          <div class="form-group"><label class="form-label-text">Name</label><input type="text" name="firstName" class="form-input" required></div>
          <div class="form-group"><label class="form-label-text">Email</label><input type="email" name="email" class="form-input" required></div>
          <div class="form-group"><label class="form-label-text">Subject</label><input type="text" name="subject" class="form-input" required></div>
          <div class="form-group"><label class="form-label-text">Message</label><textarea name="message" class="form-textarea" required placeholder="How can Beulah help?"></textarea></div>
          <button type="submit" class="btn btn-gold" style="width:100%; justify-content:center;">Send Message</button>
        </form>
      </div>
    </div>

    <!-- SIDEBAR -->
    <div class="contact-sidebar fade-up">
      <div class="sidebar-item">
        <div class="sidebar-label">Email</div>
        <div class="sidebar-value">beulah@beulahentuk.com</div>
        <div class="sidebar-note">For all professional enquiries</div>
      </div>
      <div class="sidebar-item">
        <div class="sidebar-label">Location</div>
        <div class="sidebar-value">Aberdeen, Scotland</div>
        <div class="sidebar-note">Available globally — in-person &amp; virtual</div>
      </div>
      <div class="sidebar-item">
        <div class="sidebar-label">LinkedIn</div>
        <div class="sidebar-value"><a href="https://linkedin.com/in/beulah-etuk" target="_blank" style="color:var(--gold);">linkedin.com/in/beulah-etuk</a></div>
      </div>
      <div class="sidebar-item">
        <div class="sidebar-label">Twitter / X</div>
        <div class="sidebar-value"><a href="https://x.com/BeulahEtuk" target="_blank" style="color:var(--gold);">@BeulahEtuk</a></div>
      </div>

      <div class="response-time">
        <div class="rt-title">Typical Response Times</div>
        <div class="rt-rows">
          <div class="rt-row"><span class="rt-type">Media Enquiries</span><span class="rt-time">Within 24 hours</span></div>
          <div class="rt-row"><span class="rt-type">Speaking Enquiries</span><span class="rt-time">Within 48 hours</span></div>
          <div class="rt-row"><span class="rt-type">Research Collaboration</span><span class="rt-time">Within 72 hours</span></div>
          <div class="rt-row"><span class="rt-type">General Enquiries</span><span class="rt-time">Within 5 working days</span></div>
        </div>
      </div>
    </div>
  </div>
</section>

${footer()}
${scripts(`
<script>
function switchFormTab(id, btn) {
  document.querySelectorAll('.form-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.form-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('form-'+id).classList.add('active');
  btn.classList.add('active');
}
function showFormTab(id) {
  document.querySelector('[onclick="switchFormTab(\\''+id+"\\', this)']")?.click();
  document.getElementById('speaking').scrollIntoView({ behavior:'smooth', block:'start' });
}
</script>
`)}
`;
};
