const { head, nav, footer, scripts } = require('./partials');

module.exports = function aboutPage() {
  return `
${head('About — Beulah Etuk', 'The story of a Nigerian pharmacist trained in China, researching with the NHS in Scotland, and building a voice at the intersection of global health, policy, and economics.', 'about')}
${nav('/about')}

<style>
/* ─── ABOUT PAGE SPECIFIC ─── */
.about-hero {
  min-height: 92vh;
  display: grid; grid-template-columns: 1fr 480px;
  align-items: end; position: relative; overflow: hidden;
  padding: 0;
}
.about-hero-bg {
  position: absolute; inset: 0;
  background: linear-gradient(120deg, var(--ink) 0%, var(--navy) 50%, var(--oxford) 100%);
}
.about-hero-lines {
  position: absolute; inset: 0; z-index: 1; overflow: hidden;
}
.about-hero-lines::before {
  content: '';
  position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  background-image:
    linear-gradient(90deg, var(--border) 1px, transparent 1px),
    linear-gradient(180deg, var(--border) 1px, transparent 1px);
  background-size: 80px 80px;
  opacity: 0.3;
}
.about-hero-left {
  position: relative; z-index: 5;
  padding: 200px 70px 100px;
}
.about-hero-right {
  position: relative; z-index: 5;
  height: 100%; display: flex; align-items: flex-end;
  padding: 0 0 0 0;
}
.about-portrait-container {
  width: 100%; height: 580px;
  background: linear-gradient(170deg, rgba(19,41,75,0.4) 0%, rgba(200,169,107,0.06) 100%);
  border-left: 1px solid var(--border);
  border-top: 1px solid var(--border);
  display: flex; align-items: center; justify-content: center;
  position: relative;
}
.about-portrait-container img {
  width: 100%; height: 100%; object-fit: cover; object-position: top center;
}
.about-portrait-placeholder {
  font-family: var(--font-serif); font-style: italic;
  font-size: 14px; color: rgba(200,169,107,0.35);
  letter-spacing: 0.08em; text-align: center;
}
.portrait-badge {
  position: absolute; left: -1px; bottom: 60px;
  background: var(--gold); color: var(--navy);
  padding: 10px 18px;
  font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase;
  font-weight: 600;
}
.about-tagline {
  font-family: var(--font-serif); font-style: italic;
  font-size: clamp(18px, 2vw, 28px); color: var(--gold);
  margin-bottom: 30px; line-height: 1.4;
}
.about-hero-desc {
  font-size: 17px; line-height: 1.85; color: var(--text-muted);
  max-width: 540px; border-left: 2px solid var(--gold); padding-left: 24px;
}

/* ─── NARRATIVE ─── */
.narrative { padding: 120px 70px; background: var(--oxford); border-bottom: 1px solid var(--border); }
.narrative-grid { display: grid; grid-template-columns: 1fr 2fr; gap: 100px; }
.narrative-toc { position: sticky; top: 120px; }
.toc-title { font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--gold); margin-bottom: 20px; }
.toc-item {
  display: block; padding: 12px 0; border-bottom: 1px solid var(--border);
  font-size: 13px; color: var(--text-muted); transition: color var(--transition);
  cursor: pointer;
}
.toc-item:hover { color: var(--gold); }
.toc-item.active { color: var(--white); }

.narrative-body { }
.narrative-chapter { margin-bottom: 80px; }
.narrative-chapter:last-child { margin-bottom: 0; }
.chapter-num {
  font-family: var(--font-serif); font-style: italic;
  font-size: 72px; color: rgba(200,169,107,0.08); line-height: 1;
  margin-bottom: -20px;
}
.chapter-title {
  font-family: var(--font-serif); font-size: clamp(26px, 2.4vw, 36px);
  font-weight: 500; color: var(--white); margin-bottom: 24px;
}
.chapter-text {
  font-size: 16px; line-height: 1.9; color: var(--text-muted);
  margin-bottom: 20px;
}
.chapter-text:last-child { margin-bottom: 0; }
.chapter-pull {
  font-family: var(--font-serif); font-size: 22px; font-style: italic;
  color: var(--white); border-left: 3px solid var(--gold);
  padding: 20px 28px; margin: 36px 0; line-height: 1.55;
}

/* ─── EXPERTISE GRID ─── */
.expertise-section { padding: 120px 70px; }
.expertise-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 64px; }
.expertise-card {
  padding: 44px 36px; border: 1px solid var(--border);
  position: relative; overflow: hidden;
  transition: all var(--transition);
}
.expertise-card::after {
  content: ''; position: absolute; bottom: 0; left: 0; right: 0;
  height: 2px; background: var(--gold);
  transform: scaleX(0); transform-origin: left;
  transition: transform 0.4s cubic-bezier(0.4,0,0.2,1);
}
.expertise-card:hover::after { transform: scaleX(1); }
.expertise-card:hover { background: rgba(19,41,75,0.4); }
.exp-icon { font-size: 28px; margin-bottom: 20px; }
.exp-title { font-family: var(--font-serif); font-size: 19px; color: var(--white); margin-bottom: 14px; }
.exp-desc { font-size: 14px; line-height: 1.8; color: var(--text-muted); }

/* ─── VISION ─── */
.vision-section {
  padding: 120px 70px;
  background: var(--charcoal);
  border-top: 1px solid rgba(255,255,255,0.06);
  display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center;
}
.vision-milestones { }
.milestone {
  display: flex; gap: 28px; margin-bottom: 44px; align-items: flex-start;
}
.milestone-year {
  flex-shrink: 0; width: 80px;
  font-family: var(--font-serif); font-style: italic;
  font-size: 22px; color: var(--gold); padding-top: 4px;
}
.milestone-body { }
.milestone-title { font-family: var(--font-serif); font-size: 17px; color: var(--white); margin-bottom: 8px; }
.milestone-desc { font-size: 13.5px; color: var(--text-muted); line-height: 1.75; }

@media (max-width: 1100px) {
  .about-hero { grid-template-columns: 1fr; }
  .about-hero-right { display: none; }
  .about-hero-left { padding: 160px 32px 80px; }
  .narrative { padding: 80px 32px; }
  .narrative-grid { grid-template-columns: 1fr; }
  .narrative-toc { display: none; }
  .expertise-section { padding: 80px 32px; }
  .expertise-grid { grid-template-columns: 1fr; }
  .vision-section { padding: 80px 32px; grid-template-columns: 1fr; }
}
</style>

<!-- HERO -->
<section class="about-hero">
  <div class="about-hero-bg"></div>
  <div class="about-hero-lines"></div>
  <div class="about-hero-left">
    <div class="page-eyebrow" style="margin-bottom:28px">The Story</div>
    <h1 style="font-size:clamp(48px,6vw,80px); margin-bottom:20px;">Three Continents.<br>One Mission.</h1>
    <p class="about-tagline">Nigerian pharmacist. Chinese-trained scientist.<br>NHS-linked researcher. Global health voice.</p>
    <p class="about-hero-desc">
      This is not a biography. It is a story about what happens when one person crosses enough borders — clinical, cultural, and epistemic — to understand healthcare from the inside out, across the systems that serve the most people and the systems that fail them most comprehensively.
    </p>
  </div>
  <div class="about-hero-right">
    <div class="about-portrait-container">
      <div class="about-portrait-placeholder">Portrait of Beulah Etuk</div>
      <div class="portrait-badge">Pharmacist · Researcher · Speaker</div>
    </div>
  </div>
</section>

<!-- NARRATIVE -->
<section class="narrative" id="story">
  <div class="narrative-grid">
    <div class="narrative-toc">
      <div class="toc-title">In this story</div>
      <a class="toc-item active" onclick="scrollToChapter('nigeria')">Nigeria — The Beginning</a>
      <a class="toc-item" onclick="scrollToChapter('china')">China — The Education</a>
      <a class="toc-item" onclick="scrollToChapter('scotland')">Scotland — The Research</a>
      <a class="toc-item" onclick="scrollToChapter('mission')">The Mission</a>
    </div>

    <div class="narrative-body">
      <div class="narrative-chapter fade-up" id="chapter-nigeria">
        <div class="chapter-num">I</div>
        <h2 class="chapter-title">Nigeria — Where It Began</h2>
        <p class="chapter-text">
          Healthcare in Nigeria is not an abstraction. It is a daily negotiation between what exists and what is needed — a gap that shows up in hospital queues, in empty pharmacy shelves, in the faces of patients who have travelled hours to see a pharmacist who may or may not have the medication they require.
        </p>
        <p class="chapter-text">
          As a practising pharmacist in Nigeria, Beulah worked at this frontline. She dispensed antiretrovirals to HIV patients at a time when access to those medicines still meant the difference between survival and death. She saw firsthand how pharmaceutical supply chains, workforce distribution, and health system financing were not administrative concerns — they were life and death questions.
        </p>
        <div class="chapter-pull">
          "I understood very early that the problem was not medical. The medicines existed. The science was there. The problem was structural — and that meant the solution had to be too."
        </div>
        <p class="chapter-text">
          That insight — that health outcomes are determined less by clinical knowledge than by the systems and economics surrounding it — became the intellectual thread that would run through everything that followed.
        </p>
      </div>

      <div class="narrative-chapter fade-up" id="chapter-china">
        <div class="chapter-num">II</div>
        <h2 class="chapter-title">China — The Education That Changed Everything</h2>
        <p class="chapter-text">
          What Beulah did next is, by any measure, extraordinary. She chose to pursue advanced pharmaceutical training not in the West, not in a familiar context, but at China's leading pharmacy institution — and she did it in Mandarin Chinese.
        </p>
        <p class="chapter-text">
          This was not a decision made for convenience. It was a deliberate choice to understand the pharmaceutical world from an Asian perspective — to learn from the country that manufactures a significant proportion of the world's active pharmaceutical ingredients and that has built one of the most sophisticated public health infrastructure systems in history.
        </p>
        <p class="chapter-text">
          The experience gave her something most global health professionals never acquire: fluency across genuinely different healthcare paradigms. Not just theoretical familiarity, but working knowledge — understanding Chinese pharmaceutical policy, supply chain architecture, and public health models from the inside, in the language in which they are designed and debated.
        </p>
        <div class="chapter-pull">
          "To understand global health, you have to be willing to be genuinely uncomfortable. To learn in a language that is not yours, in a system that works differently from everything you know."
        </div>
      </div>

      <div class="narrative-chapter fade-up" id="chapter-scotland">
        <div class="chapter-num">III</div>
        <h2 class="chapter-title">Scotland — The Research Dimension</h2>
        <p class="chapter-text">
          The third chapter took Beulah to Scotland — to the University of Aberdeen, where she completed an MSc in Global Health and Management with Distinction, and to the Rowett Institute, where she conducted NHS-linked research on social prescribing.
        </p>
        <p class="chapter-text">
          The NHS represents one of the world's most studied health systems — a universal system under perpetual pressure, navigating the tension between ambition and resource, between population health and individual care. Beulah's research placed her inside that system, examining the evidence for social prescribing as a mechanism for addressing the social determinants of health.
        </p>
        <p class="chapter-text">
          But her distinctive contribution was the comparative lens. Where other researchers examined social prescribing within its UK context, Beulah brought her experience of community health worker models in sub-Saharan Africa — finding unexpected resonances, and drawing out lessons that travel in both directions.
        </p>
        <div class="chapter-pull">
          "The NHS has things to teach African health systems. African health systems have things to teach the NHS. The problem is that the conversation is mostly one-directional."
        </div>
      </div>

      <div class="narrative-chapter fade-up" id="chapter-mission">
        <div class="chapter-num">IV</div>
        <h2 class="chapter-title">The Mission — Why This Work Matters Now</h2>
        <p class="chapter-text">
          The world has more data on health outcomes than at any point in history. We know which interventions work. We know how to design effective health systems. We know what Universal Health Coverage requires. We know why pharmaceutical access gaps persist.
        </p>
        <p class="chapter-text">
          What we lack is not knowledge. What we lack are voices that can translate that knowledge across contexts — that can speak to a WHO audience and a community pharmacist in Lagos, to an NHS policy team and a health ministry in Accra, to a health economics journal and a general readership trying to understand why their healthcare system works the way it does.
        </p>
        <p class="chapter-text">
          That is the role Beulah is building. A bridge. Between the evidence and the policy. Between the systems that work and the systems that are still figuring it out. Between the global conversation about health equity and the local reality of what health equity actually requires.
        </p>
        <div class="chapter-pull">
          "I write and speak about what it actually costs to keep people healthy, why health systems fail the people who need them most, and what the evidence says about how to fix it."
        </div>
      </div>
    </div>
  </div>
</section>

<!-- EXPERTISE -->
<section class="expertise-section section" id="expertise">
  <div class="fade-up">
    <div class="section-eyebrow">Areas of Expertise</div>
    <h2 class="section-headline">Where the work lives</h2>
  </div>
  <div class="expertise-grid">
    <div class="expertise-card fade-up">
      <div class="exp-icon">🌍</div>
      <div class="exp-title">Global Health Systems</div>
      <p class="exp-desc">Comparative analysis of health systems across Africa, Asia, and Europe — their structures, financing models, equity dimensions, and reform trajectories.</p>
    </div>
    <div class="expertise-card fade-up">
      <div class="exp-icon">📋</div>
      <div class="exp-title">Public Health &amp; Policy</div>
      <p class="exp-desc">Health equity, social determinants, NHS transformation, African disease burden, mental health policy, and the politics of public health decision-making.</p>
    </div>
    <div class="expertise-card fade-up">
      <div class="exp-icon">📊</div>
      <div class="exp-title">Health Economics</div>
      <p class="exp-desc">Cost-effectiveness analysis, UHC financing, DALYs, QALYs, pharmaceutical economics, and the economic frameworks that determine how healthcare resources are allocated.</p>
    </div>
    <div class="expertise-card fade-up">
      <div class="exp-icon">💊</div>
      <div class="exp-title">Pharmacy &amp; Pharmaceutical Access</div>
      <p class="exp-desc">Global pharmacy workforce, rational drug use, generic medicine policy, antibiotic resistance, pharmaceutical supply chains in Africa and LMICs.</p>
    </div>
    <div class="expertise-card fade-up">
      <div class="exp-icon">🔬</div>
      <div class="exp-title">Research &amp; Evidence</div>
      <p class="exp-desc">Translating peer-reviewed evidence into policy-relevant arguments. Social prescribing research with NHS Scotland. Publication pipeline across BMJ, Lancet, and open-access journals.</p>
    </div>
    <div class="expertise-card fade-up">
      <div class="exp-icon">🌐</div>
      <div class="exp-title">Cross-Cultural Health Fluency</div>
      <p class="exp-desc">Working knowledge of health systems across sub-Saharan Africa, China, and the UK. Mandarin Chinese. Clinical experience across three continents.</p>
    </div>
  </div>
</section>

<!-- VISION -->
<section class="vision-section" id="vision">
  <div class="fade-up">
    <div class="section-eyebrow">The Vision</div>
    <h2 class="section-headline" style="margin-bottom:24px;">Where this is going</h2>
    <p style="font-size:15px; color:var(--text-muted); line-height:1.85; max-width:500px;">
      Within five years, Beulah will be a globally recognised voice at the intersection of global health, public health policy, health economics and pharmacy practice — sought by WHO and UN agencies, published in the world's leading journals, and speaking at the world's most significant health policy forums.
    </p>
    <div style="margin-top:40px; display:flex; gap:16px; flex-wrap:wrap;">
      <a href="/speaking" class="btn btn-gold">See Speaking Topics</a>
      <a href="/research" class="btn btn-outline">View Research</a>
    </div>
  </div>
  <div class="vision-milestones fade-up">
    <div class="milestone">
      <div class="milestone-year">Year 1</div>
      <div class="milestone-body">
        <div class="milestone-title">Foundation &amp; Momentum</div>
        <p class="milestone-desc">5,000 LinkedIn followers. BMJ or Lancet letter published. First regional speaking engagement. WHO expert roster application submitted.</p>
      </div>
    </div>
    <div class="milestone">
      <div class="milestone-year">Year 2</div>
      <div class="milestone-body">
        <div class="milestone-title">Publication &amp; Recognition</div>
        <p class="milestone-desc">First peer-reviewed journal article. Cited by a WHO or UN document. National conference speaker. Fellowship application submitted.</p>
      </div>
    </div>
    <div class="milestone">
      <div class="milestone-year">Year 3</div>
      <div class="milestone-body">
        <div class="milestone-title">Global Visibility</div>
        <p class="milestone-desc">Quoted in major media on global health. Fellowship awarded. Presentation at CUGH or equivalent. Policy report drafted. Direct contact from WHO or UN agency.</p>
      </div>
    </div>
    <div class="milestone">
      <div class="milestone-year">Year 5</div>
      <div class="milestone-body">
        <div class="milestone-title">Institutional Authority</div>
        <p class="milestone-desc">International speaking circuit. Named fellow of a global health institute. Policy report cited by a government or international organisation. WHO/UN consultancy.</p>
      </div>
    </div>
  </div>
</section>

${footer()}
${scripts(`
<script>
function scrollToChapter(id) {
  document.getElementById('chapter-' + id)?.scrollIntoView({ behavior:'smooth', block:'start' });
}
</script>
`)}
`;
};
