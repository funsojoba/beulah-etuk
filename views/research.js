const { head, nav, footer, scripts } = require('./partials');

module.exports = function researchPage() {
  return `
${head('Research — Beulah Etuk', 'Academic research, publications, policy papers, and conference presentations on global health, pharmaceutical access, and health economics.', 'research')}
${nav('/research')}

<style>
.research-stats { display:grid; grid-template-columns:repeat(4,1fr); gap:0; border:1px solid var(--border); margin-top:60px; }
.stat-item { padding:40px 32px; border-right:1px solid var(--border); text-align:center; }
.stat-item:last-child { border-right:none; }
.stat-num { font-family:var(--font-serif); font-size:48px; color:var(--gold); margin-bottom:8px; }
.stat-label { font-size:11px; letter-spacing:0.16em; text-transform:uppercase; color:var(--text-muted); }

.pub-section { padding:80px 70px; border-top:1px solid var(--border); }
.pub-section:nth-child(even) { background:var(--oxford); }
.pub-grid { margin-top:48px; }
.pub-entry {
  display:grid; grid-template-columns:80px 1fr auto;
  gap:32px; padding:36px 0; border-bottom:1px solid var(--border);
  align-items:start;
}
.pub-entry:first-child { border-top:1px solid var(--border); }
.pub-year { font-family:var(--font-serif); font-style:italic; font-size:22px; color:var(--gold); }
.pub-meta { }
.pub-type { font-size:10px; letter-spacing:0.2em; text-transform:uppercase; color:var(--gold); margin-bottom:10px; }
.pub-title { font-family:var(--font-serif); font-size:19px; font-weight:500; color:var(--white); margin-bottom:10px; line-height:1.3; }
.pub-journal { font-size:13px; color:var(--text-muted); margin-bottom:8px; }
.pub-abstract { font-size:13.5px; line-height:1.8; color:var(--text-muted); }
.pub-actions { display:flex; flex-direction:column; gap:10px; flex-shrink:0; }
.pub-btn {
  display:inline-flex; align-items:center; gap:8px;
  font-size:11px; letter-spacing:0.14em; text-transform:uppercase;
  padding:10px 18px; border:1px solid var(--border);
  color:var(--text-muted); transition:all var(--transition);
  white-space:nowrap; text-decoration:none; cursor:pointer;
  background:none; font-family:var(--font-sans);
}
.pub-btn:hover { border-color:var(--gold); color:var(--gold); }
.pub-btn.primary { border-color:var(--gold); color:var(--gold); }
.pub-btn.primary:hover { background:var(--gold); color:var(--navy); }

.status-badge {
  display:inline-block; font-size:9px; letter-spacing:0.18em; text-transform:uppercase;
  padding:4px 10px; margin-bottom:10px;
}
.status-progress { background:rgba(200,169,107,0.1); color:var(--gold); border:1px solid rgba(200,169,107,0.3); }
.status-published { background:rgba(40,167,69,0.1); color:#5cb85c; border:1px solid rgba(92,184,92,0.3); }
.status-submitted { background:rgba(23,162,184,0.1); color:#5bc0de; border:1px solid rgba(91,192,222,0.3); }

.conf-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:24px; margin-top:48px; }
.conf-card { padding:36px; border:1px solid var(--border); }
.conf-date { font-size:11px; letter-spacing:0.14em; color:var(--gold); text-transform:uppercase; margin-bottom:12px; }
.conf-title { font-family:var(--font-serif); font-size:17px; color:var(--white); margin-bottom:8px; }
.conf-event { font-size:13px; color:var(--text-muted); margin-bottom:14px; }
.conf-type { font-size:10px; letter-spacing:0.16em; text-transform:uppercase; color:var(--text-dim); }

.interests-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; margin-top:48px; }
.interest-item { padding:36px; border:1px solid var(--border); }
.interest-icon { font-size:24px; margin-bottom:16px; }
.interest-title { font-family:var(--font-serif); font-size:16px; color:var(--white); margin-bottom:10px; }
.interest-desc { font-size:13px; line-height:1.8; color:var(--text-muted); }

@media(max-width:1100px) {
  .research-stats { grid-template-columns:repeat(2,1fr); }
  .stat-item { border-bottom:1px solid var(--border); }
  .pub-section { padding:60px 32px; }
  .pub-entry { grid-template-columns:1fr; gap:16px; }
  .pub-actions { flex-direction:row; }
  .conf-grid { grid-template-columns:1fr; }
  .interests-grid { grid-template-columns:1fr; }
}
</style>

<section class="page-hero">
  <div class="page-hero-bg"></div>
  <div class="page-hero-content">
    <div class="page-eyebrow">Research Portfolio</div>
    <h1 style="font-size:clamp(42px,5.5vw,72px);">Research &amp;<br>Publications</h1>
    <p>Peer-reviewed publications, policy papers, conference presentations and ongoing research — at the intersection of global health systems, health economics, and pharmaceutical access.</p>
  </div>
</section>

<!-- STATS -->
<section class="section" style="padding-top:80px; padding-bottom:80px;">
  <div class="fade-up">
    <div class="section-eyebrow">Research at a Glance</div>
  </div>
  <div class="research-stats fade-up">
    <div class="stat-item"><div class="stat-num">3+</div><div class="stat-label">Publications in Progress</div></div>
    <div class="stat-item"><div class="stat-num">3</div><div class="stat-label">Continents of Research</div></div>
    <div class="stat-item"><div class="stat-num">4</div><div class="stat-label">Research Pillars</div></div>
    <div class="stat-item"><div class="stat-num">MSc</div><div class="stat-label">Distinction — Aberdeen</div></div>
  </div>
</section>

<!-- PUBLICATIONS -->
<section class="pub-section" id="publications">
  <div class="fade-up">
    <div class="section-eyebrow">Publications</div>
    <h2 class="section-headline">Academic &amp; Policy Writing</h2>
  </div>
  <div class="pub-grid">

    <div class="pub-entry fade-up">
      <div class="pub-year">2025</div>
      <div class="pub-meta">
        <div class="status-badge status-progress">In Progress</div>
        <div class="pub-type">Original Research Article</div>
        <div class="pub-title">Social Prescribing in NHS Scotland: Evidence from the Rowett Institute and Implications for Sub-Saharan African Community Health Worker Models</div>
        <div class="pub-journal">Target: BMJ Open / Primary Health Care Research and Development</div>
        <p class="pub-abstract">Drawing on NHS-linked research conducted at the Rowett Institute in Aberdeen, this paper examines the evidence base for social prescribing as a mechanism for addressing social determinants of health, and places it in dialogue with community health worker models deployed across sub-Saharan Africa.</p>
      </div>
      <div class="pub-actions">
        <button class="pub-btn primary" disabled>Coming Soon</button>
      </div>
    </div>

    <div class="pub-entry fade-up">
      <div class="pub-year">2025</div>
      <div class="pub-meta">
        <div class="status-badge status-progress">In Progress</div>
        <div class="pub-type">Comparative Policy Analysis</div>
        <div class="pub-title">Comparing Pharmaceutical Supply Chain Architecture: What Africa Can Learn from China's Manufacturing Scale — and What China's Model Cannot Offer</div>
        <div class="pub-journal">Target: Health Policy / Global Health: Science and Practice</div>
        <p class="pub-abstract">A comparative analysis examining how China's pharmaceutical manufacturing capacity interacts with — and fails to solve — Africa's pharmaceutical access crisis, with implications for AU medicine security policy.</p>
      </div>
      <div class="pub-actions">
        <button class="pub-btn" disabled>Drafting</button>
      </div>
    </div>

    <div class="pub-entry fade-up">
      <div class="pub-year">2024</div>
      <div class="pub-meta">
        <div class="status-badge status-published">Published</div>
        <div class="pub-type">MSc Dissertation — Distinction</div>
        <div class="pub-title">The Economics of Social Prescribing: Cost-Effectiveness Evidence and Implications for NHS Scotland Policy</div>
        <div class="pub-journal">University of Aberdeen — MSc Global Health and Management</div>
        <p class="pub-abstract">An economic analysis of social prescribing interventions in the Scottish NHS context, examining cost-effectiveness evidence and drawing out implications for primary care reform and the integration of non-clinical services into the NHS care pathway.</p>
      </div>
      <div class="pub-actions">
        <a href="/contact" class="pub-btn primary">Request Copy</a>
      </div>
    </div>

  </div>
</section>

<!-- CONFERENCE PRESENTATIONS -->
<section class="pub-section" id="conferences">
  <div class="fade-up">
    <div class="section-eyebrow">Conference Presentations</div>
    <h2 class="section-headline">Academic Presentations</h2>
  </div>
  <div class="conf-grid">
    <div class="conf-card fade-up">
      <div class="conf-date">Target — 2025</div>
      <div class="conf-title">Social Prescribing Evidence Across Contexts: NHS Scotland and Sub-Saharan Africa</div>
      <div class="conf-event">Scottish Global Health Collaborative Annual Conference</div>
      <div class="conf-type">Abstract Submitted</div>
    </div>
    <div class="conf-card fade-up">
      <div class="conf-date">Target — 2025</div>
      <div class="conf-title">Pharmaceutical Access in Africa: Beyond the Supply Chain Narrative</div>
      <div class="conf-event">Royal Pharmaceutical Society Annual Conference</div>
      <div class="conf-type">Planned Submission</div>
    </div>
    <div class="conf-card fade-up">
      <div class="conf-date">Target — 2026</div>
      <div class="conf-title">UHC Financing in Sub-Saharan Africa: What the Evidence Actually Shows</div>
      <div class="conf-event">Consortium of Universities for Global Health (CUGH)</div>
      <div class="conf-type">In Preparation</div>
    </div>
    <div class="conf-card fade-up">
      <div class="conf-date">Target — 2026</div>
      <div class="conf-title">The Economics of Healthcare Equity: A Cross-Continental Framework</div>
      <div class="conf-event">European Public Health Association (EUPHA)</div>
      <div class="conf-type">Planned Submission</div>
    </div>
  </div>
</section>

<!-- RESEARCH INTERESTS -->
<section class="pub-section" id="interests">
  <div class="fade-up">
    <div class="section-eyebrow">Research Interests</div>
    <h2 class="section-headline">Ongoing Areas of Inquiry</h2>
  </div>
  <div class="interests-grid">
    <div class="interest-item fade-up">
      <div class="interest-icon">🌍</div>
      <div class="interest-title">Universal Health Coverage Financing</div>
      <p class="interest-desc">How do low- and middle-income countries finance the transition to UHC? What works, what fails, and what the evidence says about sustainable health financing in resource-constrained settings.</p>
    </div>
    <div class="interest-item fade-up">
      <div class="interest-icon">💊</div>
      <div class="interest-title">Pharmaceutical Access &amp; AMR</div>
      <p class="interest-desc">The intersection of antibiotic access, antimicrobial resistance, and pharmaceutical supply chain governance in Africa — with a focus on policy-relevant interventions.</p>
    </div>
    <div class="interest-item fade-up">
      <div class="interest-icon">📊</div>
      <div class="interest-title">Social Prescribing Evidence</div>
      <p class="interest-desc">Extending the NHS social prescribing evidence base to include cross-continental comparisons with community health worker models in sub-Saharan Africa and primary care reform in LMICs.</p>
    </div>
    <div class="interest-item fade-up">
      <div class="interest-icon">⚖️</div>
      <div class="interest-title">Health Equity Metrics</div>
      <p class="interest-desc">The adequacy of existing metrics (DALYs, QALYs, equity-weighted cost-effectiveness) for capturing health inequity across different contexts and income settings.</p>
    </div>
    <div class="interest-item fade-up">
      <div class="interest-icon">🔗</div>
      <div class="interest-title">Cross-Continental Health System Comparison</div>
      <p class="interest-desc">Systematic comparison of health system architecture, financing, and outcomes across Nigeria, China, and the UK — identifying transferable lessons and structural differences.</p>
    </div>
    <div class="interest-item fade-up">
      <div class="interest-icon">🏥</div>
      <div class="interest-title">NHS Transformation</div>
      <p class="interest-desc">The evidence base for NHS Scotland reform, workforce development, integrated care systems, and the role of pharmacy in primary care.</p>
    </div>
  </div>

  <div style="margin-top:64px; padding:48px; border:1px solid var(--border); background:rgba(19,41,75,0.3);" class="fade-up">
    <div class="section-eyebrow" style="margin-bottom:16px;">Research Collaboration</div>
    <h3 style="font-family:var(--font-serif); font-size:26px; color:var(--white); margin-bottom:16px;">Interested in collaborating?</h3>
    <p style="font-size:15px; color:var(--text-muted); line-height:1.8; max-width:580px; margin-bottom:32px;">Beulah is open to co-authorship, data collaboration, systematic review contributions, and joint policy paper proposals aligned with her four research pillars.</p>
    <a href="/contact#research" class="btn btn-gold">Get in Touch</a>
  </div>
</section>

${footer()}
${scripts()}
`;
};
