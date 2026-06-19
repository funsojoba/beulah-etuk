const { head, nav, authorityStrip, footer, scripts } = require('./partials');

module.exports = function homePage() {
  return `
${head('Beulah Etuk — Global Health. Public Policy. Health Economics.', 'Global Health Professional, Pharmacist, Researcher and Health Economist bridging African health systems, global policy, and the economics of care.')}
${nav('/')}

<style>
/* ─── HERO ─── */
.hero {
  min-height: 100vh;
  display: grid; grid-template-columns: 1fr 480px;
  position: relative; overflow: hidden;
}
.hero-bg {
  position: absolute; inset: 0; z-index: 0;
  background: linear-gradient(120deg, var(--ink) 0%, var(--navy) 55%, rgba(19,41,75,0.8) 100%);
}
.hero-globe {
  position: absolute; right: -80px; top: 50%;
  transform: translateY(-50%);
  width: 700px; height: 700px;
  z-index: 1; opacity: 0.14;
  pointer-events: none;
}
.hero-left {
  position: relative; z-index: 10;
  display: flex; flex-direction: column; justify-content: center;
  padding: 160px 80px 100px;
}
.hero-eyebrow {
  font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase;
  color: var(--gold); margin-bottom: 28px;
  display: flex; align-items: center; gap: 14px;
  opacity: 0; animation: fadeUp 0.8s 0.2s forwards;
}
.hero-eyebrow::before { content:''; width:40px; height:1px; background:var(--gold); }
.hero-name {
  font-family: var(--font-serif);
  font-size: clamp(52px, 7vw, 92px);
  font-weight: 500; line-height: 1.02; color: var(--white);
  margin-bottom: 8px;
  opacity: 0; animation: fadeUp 0.8s 0.35s forwards;
}
.hero-subtitle {
  font-family: var(--font-serif); font-style: italic;
  font-size: clamp(14px, 1.5vw, 19px); color: var(--gold);
  letter-spacing: 0.04em; margin-bottom: 36px;
  opacity: 0; animation: fadeUp 0.8s 0.5s forwards;
}
.hero-desc {
  font-size: 16px; line-height: 1.8; font-weight: 300;
  color: rgba(248,249,251,0.65); max-width: 480px;
  border-left: 2px solid var(--gold); padding-left: 22px;
  margin-bottom: 52px;
  opacity: 0; animation: fadeUp 0.8s 0.65s forwards;
}
.hero-actions {
  display: flex; gap: 14px; flex-wrap: wrap;
  opacity: 0; animation: fadeUp 0.8s 0.8s forwards;
}
@keyframes fadeUp {
  from { opacity:0; transform:translateY(24px); }
  to { opacity:1; transform:translateY(0); }
}
.hero-right {
  position: relative; z-index: 10;
  display: flex; align-items: flex-end; justify-content: center;
  padding-top: 100px;
}
.hero-portrait-wrap { position: relative; width: 420px; height: 560px; }
.hero-portrait-frame {
  position: absolute; bottom: 0; left: 50%; transform: translateX(-50%);
  width: 360px; height: 520px;
  background: linear-gradient(160deg, rgba(200,169,107,0.07) 0%, rgba(19,41,75,0.5) 100%);
  border: 1px solid var(--border);
}
.hero-portrait {
  position: absolute; bottom: 0; left: 50%; transform: translateX(-50%);
  width: 340px; height: 500px; overflow: hidden;
}
.hero-portrait img { width:100%; height:100%; object-fit:cover; object-position:top center; }
.hero-portrait-placeholder {
  width:100%; height:100%;
  display:flex; align-items:center; justify-content:center;
  font-family:var(--font-serif); font-style:italic;
  font-size:13px; color:rgba(200,169,107,0.3);
  background: linear-gradient(170deg, rgba(19,41,75,0.3) 0%, transparent 100%);
}
.portrait-label {
  position: absolute; right: -6px; top: 70px;
  background: var(--gold); color: var(--navy);
  font-size: 9px; letter-spacing: 0.22em; text-transform: uppercase;
  padding: 9px 12px; font-weight: 600;
  writing-mode: vertical-rl;
}
.scroll-cue {
  position: absolute; bottom: 40px; left: 80px; z-index: 10;
  display: flex; align-items: center; gap: 12px;
  font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase;
  color: rgba(248,249,251,0.28);
}
.scroll-line {
  width: 1px; height: 48px;
  background: linear-gradient(180deg, rgba(200,169,107,0.5), transparent);
  animation: pulse 2s ease-in-out infinite;
}
@keyframes pulse { 0%,100%{opacity:0.4} 50%{opacity:1} }

/* ─── STATEMENT ─── */
.statement {
  background: var(--oxford); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
  padding: 100px 80px;
  display: grid; grid-template-columns: 320px 1fr; gap: 80px; align-items: center;
}
.stmt-left-label { font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); margin-bottom: 12px; }
.stmt-left-desc { font-family: var(--font-serif); font-size: 16px; color: var(--text-muted); line-height: 1.5; }
.stmt-quote {
  font-family: var(--font-serif); font-style: italic;
  font-size: clamp(20px, 2.2vw, 30px); line-height: 1.6; color: var(--white);
  border-left: 3px solid var(--gold); padding-left: 36px;
}
.stmt-quote em { color: var(--gold); font-style: normal; }

/* ─── PILLARS ─── */
.pillars-section { padding: 120px 80px; }
.pillars-header { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: end; margin-bottom: 72px; }
.pillars-intro { font-size: 16px; line-height: 1.8; color: var(--text-muted); }
.pillars-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 0; border: 1px solid var(--border); }
.pillar {
  padding: 52px 32px; border-right: 1px solid var(--border);
  position: relative; overflow: hidden; transition: background var(--transition);
}
.pillar:last-child { border-right: none; }
.pillar::after {
  content:''; position:absolute; bottom:0; left:0; right:0; height:2px;
  background:var(--gold); transform:scaleX(0); transform-origin:left;
  transition:transform 0.4s cubic-bezier(0.4,0,0.2,1);
}
.pillar:hover::after { transform:scaleX(1); }
.pillar:hover { background:rgba(19,41,75,0.4); }
.pillar-num { font-family:var(--font-serif); font-style:italic; font-size:38px; color:rgba(200,169,107,0.15); margin-bottom:20px; }
.pillar-icon { font-size:26px; margin-bottom:20px; }
.pillar-name { font-family:var(--font-serif); font-size:18px; color:var(--white); margin-bottom:14px; line-height:1.25; }
.pillar-desc { font-size:13.5px; line-height:1.75; color:var(--text-muted); }
.pillar-tags { margin-top:24px; display:flex; flex-wrap:wrap; gap:6px; }
.pillar-tag { font-size:9px; letter-spacing:0.14em; text-transform:uppercase; padding:4px 9px; border:1px solid var(--border); color:rgba(200,169,107,0.6); }

/* ─── JOURNEY STRIP ─── */
.journey-strip {
  background: var(--oxford); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
  padding: 100px 80px;
}
.journey-strip-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 100px; align-items: center; }
.journey-map { display: flex; flex-direction: column; gap: 0; border: 1px solid var(--border); }
.journey-stop {
  display: grid; grid-template-columns: 80px 1fr;
  gap: 24px; padding: 28px 32px; border-bottom: 1px solid var(--border);
  align-items: center; transition: background var(--transition);
}
.journey-stop:last-child { border-bottom: none; }
.journey-stop:hover { background: rgba(11,31,58,0.5); }
.j-flag { font-size: 24px; }
.j-place { font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold); margin-bottom: 4px; }
.j-role { font-family: var(--font-serif); font-size: 15px; color: var(--white); }

/* ─── INSIGHTS ─── */
.insights-section { padding: 120px 80px; }
.insights-header { display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:60px; }
.insights-more {
  font-size:12px; letter-spacing:0.16em; text-transform:uppercase;
  color:var(--gold); text-decoration:none; display:flex; align-items:center; gap:8px;
  border-bottom:1px solid rgba(200,169,107,0.3); padding-bottom:2px; transition:border-color var(--transition);
}
.insights-more:hover { border-color:var(--gold); }
.insights-grid { display:grid; grid-template-columns:2fr 1fr 1fr; gap:24px; }
.insight-card { border:1px solid var(--border); padding:40px; display:block; text-decoration:none; transition:all var(--transition); }
.insight-card:hover { border-color:rgba(200,169,107,0.4); background:rgba(19,41,75,0.4); }
.insight-card.lg { grid-row:1/3; }
.ic-cat { font-size:10px; letter-spacing:0.2em; text-transform:uppercase; color:var(--gold); margin-bottom:20px; display:flex; align-items:center; gap:10px; }
.ic-cat::before { content:''; width:20px; height:1px; background:var(--gold); }
.ic-title { font-family:var(--font-serif); font-size:20px; font-weight:500; color:var(--white); margin-bottom:14px; line-height:1.28; }
.insight-card.lg .ic-title { font-size:28px; }
.ic-excerpt { font-size:13.5px; line-height:1.8; color:var(--text-muted); }
.insight-card.lg .ic-excerpt { font-size:15px; }
.ic-footer { margin-top:24px; padding-top:18px; border-top:1px solid var(--border); display:flex; align-items:center; justify-content:space-between; }
.ic-meta { font-size:11px; letter-spacing:0.08em; text-transform:uppercase; color:var(--text-dim); }
.ic-arrow { width:28px; height:28px; border:1px solid var(--border); display:flex; align-items:center; justify-content:center; color:var(--gold); font-size:13px; transition:all var(--transition); }
.insight-card:hover .ic-arrow { background:var(--gold); color:var(--navy); border-color:var(--gold); }

/* ─── SPEAKING PROMO ─── */
.speaking-promo {
  background: var(--charcoal); border-top:1px solid rgba(255,255,255,0.05);
  padding: 120px 80px;
  display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center;
}
.talk-list { display:flex; flex-direction:column; gap:0; }
.talk-item { display:flex; gap:20px; padding:22px 0; border-bottom:1px solid rgba(255,255,255,0.06); align-items:flex-start; }
.talk-item:first-child { border-top:1px solid rgba(255,255,255,0.06); }
.talk-n { font-family:var(--font-serif); font-style:italic; font-size:26px; color:rgba(200,169,107,0.2); width:32px; flex-shrink:0; }
.talk-t { font-family:var(--font-serif); font-size:16px; color:var(--white); line-height:1.3; }

/* ─── NEWSLETTER ─── */
.newsletter-section {
  background: var(--oxford); border-top:1px solid var(--border);
  padding: 100px 80px;
  display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center;
}
.nl-headline { font-family:var(--font-serif); font-size:clamp(28px,3vw,44px); color:var(--white); margin-bottom:16px; }
.nl-sub { font-size:15px; color:var(--text-muted); line-height:1.8; }
.nl-form { display:flex; flex-direction:column; gap:14px; }
.nl-label { font-size:11px; letter-spacing:0.18em; text-transform:uppercase; color:var(--gold); }
.nl-row { display:flex; gap:10px; }
.nl-input { flex:1; padding:16px 18px; background:rgba(248,249,251,0.04); border:1px solid var(--border); color:var(--white); font-family:var(--font-sans); font-size:14px; outline:none; transition:border-color var(--transition); }
.nl-input::placeholder { color:rgba(248,249,251,0.28); }
.nl-input:focus { border-color:rgba(200,169,107,0.5); }
.nl-btn { padding:16px 28px; background:var(--gold); color:var(--navy); border:none; cursor:pointer; font-family:var(--font-sans); font-size:11px; letter-spacing:0.15em; text-transform:uppercase; font-weight:600; transition:background var(--transition); white-space:nowrap; }
.nl-btn:hover { background:var(--gold-light); }
.nl-note { font-size:12px; color:var(--text-dim); font-style:italic; }

@media(max-width:1100px) {
  .hero { grid-template-columns:1fr; }
  .hero-right, .scroll-cue { display:none; }
  .hero-left { padding:160px 32px 80px; }
  .statement { grid-template-columns:1fr; padding:80px 32px; }
  .pillars-section { padding:80px 32px; }
  .pillars-header { grid-template-columns:1fr; }
  .pillars-grid { grid-template-columns:repeat(2,1fr); }
  .pillar { border-bottom:1px solid var(--border); }
  .journey-strip { padding:80px 32px; }
  .journey-strip-grid { grid-template-columns:1fr; }
  .insights-section { padding:80px 32px; }
  .insights-grid { grid-template-columns:1fr; }
  .insight-card.lg { grid-row:auto; }
  .speaking-promo, .newsletter-section { padding:80px 32px; grid-template-columns:1fr; }
}
</style>

<!-- HERO -->
<section class="hero">
  <div class="hero-bg"></div>
  <!-- Animated Globe SVG -->
  <svg class="hero-globe" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="300" cy="300" r="220" fill="none" stroke="#C8A96B" stroke-width="0.6" opacity="0.5"/>
    <circle cx="300" cy="300" r="175" fill="none" stroke="#C8A96B" stroke-width="0.3" opacity="0.3"/>
    <ellipse cx="300" cy="300" rx="220" ry="80" fill="none" stroke="#C8A96B" stroke-width="0.4" opacity="0.25"/>
    <ellipse cx="300" cy="300" rx="220" ry="145" fill="none" stroke="#C8A96B" stroke-width="0.3" opacity="0.18"/>
    <ellipse cx="300" cy="260" rx="200" ry="58" fill="none" stroke="#C8A96B" stroke-width="0.3" opacity="0.15"/>
    <line x1="300" y1="78" x2="300" y2="522" stroke="#C8A96B" stroke-width="0.4" opacity="0.2"/>
    <line x1="78" y1="300" x2="522" y2="300" stroke="#C8A96B" stroke-width="0.3" opacity="0.15"/>
    <!-- Nigeria -->
    <circle cx="345" cy="318" r="5" fill="#C8A96B" opacity="0.9"/>
    <circle cx="345" cy="318" r="5" fill="none" stroke="#C8A96B" stroke-width="1.5" opacity="0.5">
      <animate attributeName="r" values="5;20;5" dur="3s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.5;0;0.5" dur="3s" repeatCount="indefinite"/>
    </circle>
    <text x="352" y="333" font-size="9" fill="#C8A96B" opacity="0.7" font-family="Inter,sans-serif" letter-spacing="1">Nigeria</text>
    <!-- China -->
    <circle cx="238" cy="255" r="4" fill="#C8A96B" opacity="0.75"/>
    <circle cx="238" cy="255" r="4" fill="none" stroke="#C8A96B" stroke-width="1.2" opacity="0.45">
      <animate attributeName="r" values="4;16;4" dur="3.8s" repeatCount="indefinite" begin="1.2s"/>
      <animate attributeName="opacity" values="0.45;0;0.45" dur="3.8s" repeatCount="indefinite" begin="1.2s"/>
    </circle>
    <text x="208" y="248" font-size="9" fill="#C8A96B" opacity="0.7" font-family="Inter,sans-serif" letter-spacing="1">China</text>
    <!-- Scotland -->
    <circle cx="388" cy="235" r="4" fill="#C8A96B" opacity="0.75"/>
    <circle cx="388" cy="235" r="4" fill="none" stroke="#C8A96B" stroke-width="1.2" opacity="0.45">
      <animate attributeName="r" values="4;16;4" dur="3.2s" repeatCount="indefinite" begin="0.6s"/>
      <animate attributeName="opacity" values="0.45;0;0.45" dur="3.2s" repeatCount="indefinite" begin="0.6s"/>
    </circle>
    <text x="395" y="230" font-size="9" fill="#C8A96B" opacity="0.7" font-family="Inter,sans-serif" letter-spacing="1">Scotland</text>
    <line x1="345" y1="318" x2="238" y2="255" stroke="#C8A96B" stroke-width="0.6" opacity="0.22" stroke-dasharray="4 5"/>
    <line x1="238" y1="255" x2="388" y2="235" stroke="#C8A96B" stroke-width="0.6" opacity="0.18" stroke-dasharray="4 5"/>
    <line x1="345" y1="318" x2="388" y2="235" stroke="#C8A96B" stroke-width="0.6" opacity="0.18" stroke-dasharray="4 5"/>
  </svg>

  <div class="hero-left">
    <div class="hero-eyebrow">Global Health Authority</div>
    <h1 class="hero-name">Beulah<br>Etuk</h1>
    <p class="hero-subtitle">Global Health · Public Policy · Health Economics</p>
    <p class="hero-desc">Exploring how health systems can become more equitable, effective, and accessible — across Africa and the world.</p>
    <div class="hero-actions">
      <a href="/insights" class="btn btn-gold">Explore Insights</a>
      <a href="/speaking" class="btn btn-outline">Book to Speak</a>
    </div>
  </div>

  <div class="hero-right">
    <div class="hero-portrait-wrap">
      <div class="hero-portrait-frame"></div>
      <div class="hero-portrait">
        <div class="hero-portrait-placeholder">Portrait of Beulah Etuk</div>
      </div>
      <div class="portrait-label">Pharmacist · Researcher · Speaker</div>
    </div>
  </div>

  <div class="scroll-cue"><div class="scroll-line"></div>Scroll</div>
</section>

<!-- AUTHORITY STRIP -->
${authorityStrip()}

<!-- POSITIONING STATEMENT -->
<div class="statement fade-in">
  <div>
    <div class="stmt-left-label">Positioning</div>
    <div class="stmt-left-desc">The intersection nobody else occupies quite the same way.</div>
  </div>
  <blockquote class="stmt-quote">
    "I am a pharmacist and global health professional trained across three continents. I write and speak about what it actually <em>costs</em> to keep people healthy, why health systems fail the people who need them most, and what the evidence says about how to fix it."
  </blockquote>
</div>

<!-- FOUR PILLARS -->
<section class="pillars-section">
  <div class="pillars-header fade-up">
    <div>
      <div class="section-eyebrow">Expertise</div>
      <h2 class="section-headline">Four interconnected<br>pillars of work</h2>
    </div>
    <p class="pillars-intro">Bridging African health systems, Asian pharmaceutical capacity, and European healthcare policy — each pillar reinforces and illuminates the others.</p>
  </div>
  <div class="pillars-grid">
    <div class="pillar fade-up">
      <div class="pillar-num">I</div>
      <div class="pillar-icon">🌍</div>
      <div class="pillar-name">Global Health Systems</div>
      <p class="pillar-desc">Comparing health systems across Africa, Asia, and Europe — where they fail and where they succeed.</p>
      <div class="pillar-tags"><span class="pillar-tag">UHC</span><span class="pillar-tag">Access</span><span class="pillar-tag">Equity</span></div>
    </div>
    <div class="pillar fade-up">
      <div class="pillar-num">II</div>
      <div class="pillar-icon">📋</div>
      <div class="pillar-name">Public Health &amp; Policy</div>
      <p class="pillar-desc">The politics and economics of public health — NHS transformation, African disease burden, health inequality.</p>
      <div class="pillar-tags"><span class="pillar-tag">NHS</span><span class="pillar-tag">Policy</span><span class="pillar-tag">Inequality</span></div>
    </div>
    <div class="pillar fade-up">
      <div class="pillar-num">III</div>
      <div class="pillar-icon">📊</div>
      <div class="pillar-name">Health Economics</div>
      <p class="pillar-desc">The cost and value of healthcare decisions — UHC financing, DALYs, QALYs, cost-effectiveness in LMICs.</p>
      <div class="pillar-tags"><span class="pillar-tag">QALYs</span><span class="pillar-tag">Financing</span><span class="pillar-tag">Value</span></div>
    </div>
    <div class="pillar fade-up">
      <div class="pillar-num">IV</div>
      <div class="pillar-icon">💊</div>
      <div class="pillar-name">Pharmacy &amp; Access</div>
      <p class="pillar-desc">Global pharmacy workforce, rational drug use, generic medicine policy, antibiotic resistance, African supply chains.</p>
      <div class="pillar-tags"><span class="pillar-tag">Access</span><span class="pillar-tag">AMR</span><span class="pillar-tag">Supply Chain</span></div>
    </div>
  </div>
</section>

<!-- JOURNEY STRIP -->
<div class="journey-strip">
  <div class="journey-strip-grid">
    <div class="fade-up">
      <div class="section-eyebrow">The Journey</div>
      <h2 class="section-headline" style="margin-bottom:20px;">Three continents.<br>One rare perspective.</h2>
      <p style="font-size:15px; color:var(--text-muted); line-height:1.85; margin-bottom:36px;">A genuinely rare combination of clinical depth, cross-cultural fluency, and NHS research experience — the bridge between African health systems, Asian pharmaceutical capacity, and European healthcare policy.</p>
      <a href="/about" class="btn btn-gold-outline">Read the Full Story</a>
    </div>
    <div class="journey-map fade-up">
      <div class="journey-stop">
        <div class="j-flag">🇳🇬</div>
        <div><div class="j-place">Nigeria</div><div class="j-role">Clinical Pharmacist &amp; Public Health Advocate</div></div>
      </div>
      <div class="journey-stop">
        <div class="j-flag">🇨🇳</div>
        <div><div class="j-place">China</div><div class="j-role">Advanced Pharmacy Training — in Mandarin Chinese</div></div>
      </div>
      <div class="journey-stop">
        <div class="j-flag">🏴󠁧󠁢󠁳󠁣󠁴󠁿</div>
        <div><div class="j-place">Scotland, UK</div><div class="j-role">NHS Research · MSc Global Health &amp; Management — Distinction</div></div>
      </div>
      <div class="journey-stop" style="background:rgba(200,169,107,0.04);">
        <div class="j-flag" style="font-size:20px;">🌐</div>
        <div><div class="j-place" style="color:var(--gold);">Global Stage</div><div class="j-role" style="color:var(--white);">Bridging African Health, Global Policy &amp; the Economics of Care</div></div>
      </div>
    </div>
  </div>
</div>

<!-- INSIGHTS -->
<section class="insights-section">
  <div class="insights-header fade-up">
    <div>
      <div class="section-eyebrow">Thought Leadership</div>
      <h2 class="section-headline">Insights &amp; Commentary</h2>
    </div>
    <a href="/insights" class="insights-more">View all writing</a>
  </div>
  <div class="insights-grid">
    <a href="/insights/where-you-are-born-determines-whether-you-live" class="insight-card lg fade-up">
      <div class="ic-cat">Health Economics</div>
      <h3 class="ic-title">Why Where You Are Born Still Determines Whether You Live or Die</h3>
      <p class="ic-excerpt">The relationship between geography and survival is not accidental. It is the cumulative result of decades of underinvestment, structural inequality, and a global health architecture that continues to prioritise the concerns of wealthy nations over the needs of those who bear the highest disease burden.</p>
      <div class="ic-footer"><span class="ic-meta">Global Health Equity · 9 min read</span><div class="ic-arrow">→</div></div>
    </a>
    <a href="/insights/africa-medicine-manufacturing" class="insight-card fade-up">
      <div class="ic-cat">Pharmaceutical Access</div>
      <h3 class="ic-title">Africa Manufactures Less Than 1% of the Medicines it Uses</h3>
      <p class="ic-excerpt">On pharmaceutical sovereignty, supply chain fragility, and the real cost of medicine dependence.</p>
      <div class="ic-footer"><span class="ic-meta">7 min read</span><div class="ic-arrow">→</div></div>
    </a>
    <a href="/insights/nhs-lessons-from-africa" class="insight-card fade-up">
      <div class="ic-cat">NHS &amp; Health Systems</div>
      <h3 class="ic-title">What the NHS Can Learn from Sub-Saharan Africa's Community Health Workers</h3>
      <p class="ic-excerpt">Cross-continental evidence that challenges assumptions about who learns from whom.</p>
      <div class="ic-footer"><span class="ic-meta">6 min read</span><div class="ic-arrow">→</div></div>
    </a>
    <a href="/insights/qaly-problem" class="insight-card fade-up">
      <div class="ic-cat">Health Economics</div>
      <h3 class="ic-title">The QALY Problem: How We Put a Price on Life</h3>
      <p class="ic-excerpt">A clear-eyed look at the metrics that shape healthcare decisions globally.</p>
      <div class="ic-footer"><span class="ic-meta">8 min read</span><div class="ic-arrow">→</div></div>
    </a>
  </div>
</section>

<!-- SPEAKING PROMO -->
<section class="speaking-promo">
  <div class="fade-up">
    <div class="section-eyebrow">Speaking</div>
    <h2 class="section-headline" style="margin-bottom:20px;">Keynotes on the Future of Health Systems</h2>
    <p style="font-size:15px; color:var(--text-muted); line-height:1.85; margin-bottom:40px;">Beulah brings rare cross-continental authority to every stage — translating complex health economics into arguments that move audiences from curiosity to conviction.</p>
    <a href="/speaking" class="btn btn-gold">View Speaking Topics</a>
  </div>
  <div class="talk-list fade-up">
    <div class="talk-item"><div class="talk-n">1</div><div class="talk-t">Why Where You Are Born Still Determines Whether You Live or Die</div></div>
    <div class="talk-item"><div class="talk-n">2</div><div class="talk-t">The Economics of Healthcare Access</div></div>
    <div class="talk-item"><div class="talk-n">3</div><div class="talk-t">Pharmacy, Policy and Power</div></div>
    <div class="talk-item"><div class="talk-n">4</div><div class="talk-t">Africa and the Future of Global Health</div></div>
    <div class="talk-item"><div class="talk-n">5</div><div class="talk-t">Building Equitable Health Systems</div></div>
  </div>
</section>

<!-- NEWSLETTER -->
<section class="newsletter-section" id="newsletter">
  <div class="fade-up">
    <div class="section-eyebrow">Newsletter</div>
    <h2 class="nl-headline">The Health<br>Economics Letter</h2>
    <p class="nl-sub">Policy analysis, research commentary, and global health perspectives — delivered weekly. No noise. No filler. Just evidence-based thinking from the intersection of global health, public policy, and pharmaceutical access.</p>
  </div>
  <div class="nl-form fade-up">
    <div class="nl-label">Subscribe — Free, Weekly</div>
    <form data-ajax action="/api/newsletter" style="display:contents;">
      <input type="text" name="name" class="nl-input" placeholder="Your name">
      <div class="nl-row">
        <input type="email" name="email" class="nl-input" placeholder="Your email address" required>
        <button type="submit" class="nl-btn">Subscribe</button>
      </div>
    </form>
    <p class="nl-note">Join readers across the WHO, NHS, academia, and global health policy. No spam. Unsubscribe anytime.</p>
  </div>
</section>

${footer()}
${scripts()}
`;
};
