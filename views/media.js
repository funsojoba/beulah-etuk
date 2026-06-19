const { head, nav, footer, scripts } = require('./partials');

module.exports = function mediaPage() {
  return `
${head('Media — Beulah Etuk', 'Press features, podcast appearances, interviews, guest articles, and media kit for global health thought leader Beulah Etuk.', 'media')}
${nav('/media')}

<style>
.media-tabs { display:flex; gap:0; border-bottom:1px solid var(--border); margin-bottom:60px; }
.media-tab {
  padding:16px 28px; font-size:12px; letter-spacing:0.14em; text-transform:uppercase;
  color:var(--text-muted); cursor:pointer; border-bottom:2px solid transparent;
  transition:all var(--transition); background:none; border-top:none; border-left:none; border-right:none;
  font-family:var(--font-sans);
}
.media-tab:hover { color:var(--white); }
.media-tab.active { color:var(--gold); border-bottom-color:var(--gold); }

.media-panel { display:none; }
.media-panel.active { display:block; }

.media-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; }
.media-card {
  border:1px solid var(--border); padding:36px;
  transition:all var(--transition);
}
.media-card:hover { border-color:rgba(200,169,107,0.4); background:rgba(19,41,75,0.4); }
.media-outlet { font-size:10px; letter-spacing:0.2em; text-transform:uppercase; color:var(--gold); margin-bottom:14px; }
.media-title { font-family:var(--font-serif); font-size:17px; color:var(--white); margin-bottom:10px; line-height:1.3; }
.media-desc { font-size:13px; line-height:1.75; color:var(--text-muted); margin-bottom:20px; }
.media-meta { font-size:11px; color:var(--text-dim); letter-spacing:0.08em; }
.media-link {
  display:inline-flex; align-items:center; gap:6px;
  font-size:11px; letter-spacing:0.14em; text-transform:uppercase;
  color:var(--gold); margin-top:16px; text-decoration:none;
  border-bottom:1px solid rgba(200,169,107,0.3);
  transition:border-color var(--transition);
}
.media-link:hover { border-color:var(--gold); }

.guest-list { display:flex; flex-direction:column; gap:0; border:1px solid var(--border); }
.guest-item {
  display:grid; grid-template-columns:120px 1fr auto;
  gap:32px; padding:32px 36px; border-bottom:1px solid var(--border);
  align-items:center; transition:background var(--transition);
}
.guest-item:last-child { border-bottom:none; }
.guest-item:hover { background:rgba(19,41,75,0.3); }
.guest-pub { font-size:11px; letter-spacing:0.16em; text-transform:uppercase; color:var(--gold); }
.guest-title { font-family:var(--font-serif); font-size:17px; color:var(--white); margin-bottom:6px; }
.guest-meta { font-size:12px; color:var(--text-muted); }

/* ─── MEDIA KIT ─── */
.kit-section {
  margin-top:80px; padding:64px; background:var(--oxford);
  border:1px solid var(--border); display:grid; grid-template-columns:1fr 1fr; gap:60px;
}
.kit-items { display:flex; flex-direction:column; gap:16px; margin-top:32px; }
.kit-item {
  display:flex; align-items:center; justify-content:space-between;
  padding:18px 24px; border:1px solid var(--border); transition:all var(--transition);
}
.kit-item:hover { border-color:var(--gold); }
.kit-item-info { }
.kit-item-name { font-size:14px; color:var(--white); margin-bottom:4px; }
.kit-item-size { font-size:11px; color:var(--text-dim); }
.kit-download {
  font-size:11px; letter-spacing:0.14em; text-transform:uppercase;
  color:var(--gold); text-decoration:none; display:flex; align-items:center; gap:6px;
}

@media(max-width:1100px) {
  .media-grid { grid-template-columns:1fr; }
  .guest-item { grid-template-columns:1fr; }
  .kit-section { padding:40px 32px; grid-template-columns:1fr; }
}
</style>

<section class="page-hero">
  <div class="page-hero-bg"></div>
  <div class="page-hero-content">
    <div class="page-eyebrow">Media &amp; Press</div>
    <h1 style="font-size:clamp(42px,5.5vw,72px);">Media,<br>Press &amp; Publications</h1>
    <p>Podcast appearances, press features, guest articles, and media resources for journalists and event organisers working on global health, health economics, and pharmaceutical access.</p>
  </div>
</section>

<section class="section">
  <!-- TABS -->
  <div class="media-tabs">
    <button class="media-tab active" onclick="showPanel('interviews')">Interviews &amp; Podcasts</button>
    <button class="media-tab" onclick="showPanel('press')">Press Features</button>
    <button class="media-tab" onclick="showPanel('guest')">Guest Articles</button>
    <button class="media-tab" onclick="showPanel('kit')" id="kit">Media Kit</button>
  </div>

  <!-- INTERVIEWS & PODCASTS -->
  <div class="media-panel active" id="panel-interviews">
    <div class="section-eyebrow" style="margin-bottom:16px;">Podcasts &amp; Interviews</div>
    <p style="font-size:15px; color:var(--text-muted); margin-bottom:48px; max-width:600px;">
      Beulah is available for podcast interviews, media appearances, expert commentary, and broadcast features on global health, pharmaceutical access, and health systems policy.
    </p>
    <div class="media-grid">
      <div class="media-card fade-up">
        <div class="media-outlet">Coming Soon</div>
        <div class="media-title">Podcast Appearances &amp; Interview Features</div>
        <p class="media-desc">As Beulah builds her public platform, podcast appearances and recorded interviews will be featured here. If you are interested in hosting Beulah on your podcast or programme, please get in touch.</p>
        <div class="media-meta">Global Health · Policy · Health Economics</div>
        <a href="/contact#media" class="media-link">Invite Beulah →</a>
      </div>
      <div class="media-card fade-up" style="border-style:dashed; opacity:0.6;">
        <div class="media-outlet">Podcast</div>
        <div class="media-title">Health Systems in Focus</div>
        <p class="media-desc">Discussing cross-continental health system comparisons, pharmaceutical access, and health economics for global audiences.</p>
        <div class="media-meta">Forthcoming · 2025</div>
      </div>
      <div class="media-card fade-up" style="border-style:dashed; opacity:0.6;">
        <div class="media-outlet">Interview</div>
        <div class="media-title">The Global Health Correspondent</div>
        <p class="media-desc">Expert commentary on African health systems, NHS reform, and the economics of universal health coverage.</p>
        <div class="media-meta">Forthcoming · 2025</div>
      </div>
    </div>
  </div>

  <!-- PRESS -->
  <div class="media-panel" id="panel-press">
    <div class="section-eyebrow" style="margin-bottom:16px;">Press Features</div>
    <p style="font-size:15px; color:var(--text-muted); margin-bottom:48px; max-width:600px;">
      Press features, expert commentary, and media citations. Journalists covering global health, pharmaceutical access, NHS reform, or health economics are welcome to request comment.
    </p>
    <div class="media-grid">
      <div class="media-card fade-up">
        <div class="media-outlet">Media Enquiries</div>
        <div class="media-title">Available for Expert Commentary</div>
        <p class="media-desc">Beulah Etuk is available to provide expert comment, background briefing, or on-the-record quotes on global health policy, pharmaceutical access, NHS reform, health economics, and African health systems. Typical response within 24 hours.</p>
        <div class="media-meta">All major topics covered across four pillars</div>
        <a href="/contact#media" class="media-link">Request Comment →</a>
      </div>
    </div>
    <div style="margin-top:40px; padding:36px; border:1px solid var(--border); max-width:580px;" class="fade-up">
      <div style="font-size:11px; letter-spacing:0.18em; text-transform:uppercase; color:var(--gold); margin-bottom:16px;">Expert Topics</div>
      <div style="display:flex; flex-wrap:wrap; gap:8px;">
        ${['Global Health Systems','Universal Health Coverage','Health Economics','Pharmaceutical Access in Africa','NHS Reform','Social Prescribing','Antibiotic Resistance','Health Equity','African Health Policy','Health Financing','Pharmacy Workforce'].map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
    </div>
  </div>

  <!-- GUEST ARTICLES -->
  <div class="media-panel" id="panel-guest">
    <div class="section-eyebrow" style="margin-bottom:16px;">Guest Articles &amp; Opinion Pieces</div>
    <p style="font-size:15px; color:var(--text-muted); margin-bottom:48px; max-width:600px;">
      Published and forthcoming guest articles and opinion pieces across global health, policy, and health economics publications.
    </p>
    <div class="guest-list">
      <div class="guest-item fade-up">
        <div class="guest-pub">BMJ Opinion</div>
        <div>
          <div class="guest-title">Why Social Prescribing Evidence Matters Beyond the NHS</div>
          <div class="guest-meta">Forthcoming — Submitted 2025 · 700 words</div>
        </div>
        <span class="tag">Submitted</span>
      </div>
      <div class="guest-item fade-up">
        <div class="guest-pub">The Conversation</div>
        <div>
          <div class="guest-title">Africa Manufactures 1% of Its Own Medicines — And That Is a Policy Choice</div>
          <div class="guest-meta">In Progress · 2025 · 900 words</div>
        </div>
        <span class="tag">Drafting</span>
      </div>
      <div class="guest-item fade-up">
        <div class="guest-pub">Devex</div>
        <div>
          <div class="guest-title">The Real Economics of Universal Health Coverage in Low-Income Countries</div>
          <div class="guest-meta">Planned · 2025 · 800 words</div>
        </div>
        <span class="tag">Planned</span>
      </div>
      <div class="guest-item fade-up">
        <div class="guest-pub">Think Global Health (CFR)</div>
        <div>
          <div class="guest-title">Building Pharmaceutical Sovereignty: Africa's Medicine Security Imperative</div>
          <div class="guest-meta">Planned · 2025</div>
        </div>
        <span class="tag">Planned</span>
      </div>
      <div class="guest-item fade-up">
        <div class="guest-pub">Lancet Correspondence</div>
        <div>
          <div class="guest-title">Response: Social Determinants and Pharmaceutical Access in Sub-Saharan Africa</div>
          <div class="guest-meta">In Preparation · 250 words</div>
        </div>
        <span class="tag">In Prep</span>
      </div>
    </div>
  </div>

  <!-- MEDIA KIT -->
  <div class="media-panel" id="panel-kit">
    <div class="section-eyebrow" style="margin-bottom:16px;">Downloadable Media Kit</div>
    <p style="font-size:15px; color:var(--text-muted); margin-bottom:48px; max-width:600px;">
      Resources for event organisers, journalists, and media professionals. All materials available on request.
    </p>
    <div class="kit-section fade-up">
      <div>
        <div class="section-eyebrow">About Beulah</div>
        <h3 style="font-family:var(--font-serif); font-size:24px; color:var(--white); margin-bottom:16px;">For Event Organisers &amp; Journalists</h3>
        <p style="font-size:14px; color:var(--text-muted); line-height:1.8; margin-bottom:24px;">
          Full speaker biography, high-resolution photographs, positioning statement, talk descriptions, and social media handles — all in one downloadable package.
        </p>
        <a href="/contact#media" class="btn btn-gold">Request Media Kit</a>
      </div>
      <div class="kit-items">
        <div class="kit-item">
          <div class="kit-item-info">
            <div class="kit-item-name">Speaker Biography (Short — 150 words)</div>
            <div class="kit-item-size">Available on request</div>
          </div>
          <a href="/contact#media" class="kit-download">Request ↓</a>
        </div>
        <div class="kit-item">
          <div class="kit-item-info">
            <div class="kit-item-name">Speaker Biography (Long — 500 words)</div>
            <div class="kit-item-size">Available on request</div>
          </div>
          <a href="/contact#media" class="kit-download">Request ↓</a>
        </div>
        <div class="kit-item">
          <div class="kit-item-info">
            <div class="kit-item-name">Professional Headshot (High Resolution)</div>
            <div class="kit-item-size">JPEG · Print &amp; Digital versions</div>
          </div>
          <a href="/contact#media" class="kit-download">Request ↓</a>
        </div>
        <div class="kit-item">
          <div class="kit-item-info">
            <div class="kit-item-name">Speaker One-Sheet (PDF)</div>
            <div class="kit-item-size">Topics, bio, testimonials, contact</div>
          </div>
          <a href="/contact#media" class="kit-download">Request ↓</a>
        </div>
        <div class="kit-item">
          <div class="kit-item-info">
            <div class="kit-item-name">Talk Descriptions &amp; Requirements</div>
            <div class="kit-item-size">All five signature talks</div>
          </div>
          <a href="/contact#media" class="kit-download">Request ↓</a>
        </div>
      </div>
    </div>
  </div>
</section>

${footer()}
${scripts(`
<script>
function showPanel(id) {
  document.querySelectorAll('.media-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.media-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('panel-'+id).classList.add('active');
  event.target.classList.add('active');
}
</script>
`)}
`;
};
