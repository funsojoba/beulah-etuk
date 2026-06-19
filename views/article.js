const { head, nav, footer, scripts } = require('./partials');

const ARTICLE_CONTENT = {
  'where-you-are-born-determines-whether-you-live': {
    category: 'Health Equity',
    title: 'Why Where You Are Born Still Determines Whether You Live or Die',
    date: 'May 2025',
    readTime: '9 min',
    intro: 'The relationship between geography and survival is not accidental. It is the cumulative result of decades of underinvestment, structural inequality, and a global health architecture that continues to prioritise the concerns of wealthy nations over the needs of those who bear the highest disease burden.',
    body: `
<p>A child born in Sierra Leone has a 1-in-20 chance of dying before their fifth birthday. A child born in Finland has a 1-in-500 chance. This is not a story about medicine, or science, or the limits of what is biologically possible. The medicine exists. The interventions are known. The science has not changed. What has changed — what determines survival — is the system surrounding the child at the moment of birth.</p>

<h3>The Architecture of Inequality</h3>
<p>Global health has a data problem — not a shortage of data, but a surplus of it that we routinely fail to act on. We know that maternal mortality rates in sub-Saharan Africa are 130 times higher than in high-income countries. We know that 80% of premature deaths from noncommunicable diseases occur in low- and middle-income countries. We know that a person's likelihood of receiving treatment for hypertension or diabetes is almost entirely determined by their country of birth and its position in the global economic order.</p>

<p>The uncomfortable truth is that the global health system was not designed to address these inequities. It was designed — often with genuine good intentions — by actors whose primary accountability lies elsewhere: to donor governments, to shareholders, to institutional mandates that do not begin and end with the health of the people who need it most.</p>

<h3>What Health Economics Reveals</h3>
<p>When you apply a health economics lens to these questions, the picture becomes both clearer and more troubling. The cost-effectiveness thresholds used to determine which interventions receive funding in high-income countries are simply inapplicable in settings where health systems are funded at $50 per person per year. A QALY-based framework developed in the context of NHS England does not translate cleanly to a district hospital in northern Nigeria operating without reliable electricity.</p>

<p>This is not a criticism of health economics as a discipline. It is a call for the discipline to expand its field of vision — to develop frameworks that are genuinely applicable across income settings, and that capture the equity dimensions that current tools systematically underweight.</p>

<h3>Three Continents, Three Systems</h3>
<p>My own experience across Nigeria, China, and Scotland has given me a particular view of how different the same problem looks from different positions in the global health system. In Nigeria, I watched patients travel for hours to reach a pharmacist, only to find that the medication they needed was unavailable because the supply chain had broken down somewhere between the manufacturer and the health facility.</p>

<p>In China, I saw what a different kind of public investment in health infrastructure can produce — a system with genuine capacity for rapid response, built through sustained political will and economic prioritisation of health as a developmental investment. Whatever the limitations of that system, its ambition was instructive.</p>

<p>In Scotland, I encountered a universal health system under pressure — not from lack of resources by global standards, but from a particular combination of rising demand, workforce challenges, and the accumulated effects of chronic underinvestment in prevention. What the NHS faces is a different problem from what Nigerian health systems face, but the structural logic is related: health systems everywhere are being asked to do more with less, and the consequences fall hardest on those with least.</p>

<h3>What Actually Changes Outcomes</h3>
<p>The evidence on what actually produces better health outcomes at population level is remarkably consistent. It is not primarily about clinical innovation, though that matters. It is about the fundamentals: reliable primary care, functioning pharmaceutical supply chains, a trained and distributed health workforce, financing mechanisms that protect the poor from catastrophic health expenditure, and political systems that are genuinely accountable to the populations they serve.</p>

<p>Universal Health Coverage is not just a worthy aspiration. It is an achievable technical specification, if we are honest about what achieving it actually requires. Countries that have made the transition to UHC have not done so by accident. They have done so through sustained political commitment, smart financing reform, and the willingness to prioritise health as a component of economic development rather than simply a cost of it.</p>

<h3>The Policy Levers We Have Yet to Pull</h3>
<p>There are things we know how to do that we are not doing. We know that community health worker programmes, when properly supported and remunerated, extend the reach of health systems into communities that formal infrastructure cannot reach. We know that social prescribing — connecting patients to non-clinical support that addresses the social determinants of their health — reduces downstream demand on expensive clinical services. We know that pharmaceutical supply chain reform, including investment in local manufacturing capacity, reduces dependence on global supply chains that consistently fail low-income countries in moments of crisis.</p>

<p>We know all of this. The question is not what to do. The question is whether the political will exists to do it — and whether those of us working in global health are willing to be honest about the structural changes, in financing, in governance, in the global trade rules that govern pharmaceutical access, that genuine health equity actually requires.</p>

<p>Where you are born should not determine whether you live or die. That it currently does is not a fact of nature. It is a consequence of choices — and choices can be changed.</p>
    `
  }
};

module.exports = function articlePage(slug) {
  const article = ARTICLE_CONTENT[slug];
  if (!article) return null;

  return `
${head(`${article.title} — Beulah Etuk`, article.intro, `insights/${slug}`)}
${nav('/insights')}

<style>
.article-hero {
  padding: 180px 70px 80px;
  background: var(--oxford);
  border-bottom: 1px solid var(--border);
  max-width: 900px;
}
.article-body-wrap {
  display: grid; grid-template-columns: 1fr 300px; gap: 80px;
  padding: 80px 70px; max-width: 1400px; margin: 0 auto;
}
.article-body { max-width: 680px; }
.article-body p { font-size: 16.5px; line-height: 1.95; color: rgba(248,249,251,0.75); margin-bottom: 24px; font-weight: 300; }
.article-body h3 { font-family: var(--font-serif); font-size: 24px; color: var(--white); margin: 48px 0 20px; }
.article-intro {
  font-size: 19px; line-height: 1.75; color: rgba(248,249,251,0.85);
  border-left: 3px solid var(--gold); padding-left: 28px;
  margin-bottom: 48px; font-weight: 300;
}
.article-sidebar { position: sticky; top: 120px; }
.sidebar-section { margin-bottom: 40px; }
.sidebar-section-title { font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); margin-bottom: 16px; }
.sidebar-article { padding: 20px 0; border-bottom: 1px solid var(--border); }
.sidebar-article:first-child { border-top: 1px solid var(--border); }
.sidebar-article-cat { font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--gold); margin-bottom: 6px; }
.sidebar-article-title { font-family: var(--font-serif); font-size: 15px; color: var(--white); line-height: 1.3; }
.sidebar-article-title a { transition: color var(--transition); }
.sidebar-article-title a:hover { color: var(--gold); }
.share-btns { display: flex; flex-direction: column; gap: 10px; }
.share-btn {
  display: flex; align-items: center; gap: 10px;
  padding: 12px 16px; border: 1px solid var(--border);
  font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase;
  color: var(--text-muted); cursor: pointer;
  transition: all var(--transition); text-decoration: none;
  background: none; font-family: var(--font-sans); width: 100%;
}
.share-btn:hover { border-color: var(--gold); color: var(--gold); }
@media(max-width:1100px) {
  .article-hero { padding:160px 32px 60px; }
  .article-body-wrap { grid-template-columns:1fr; padding:60px 32px; }
  .article-sidebar { display:none; }
}
</style>

<div class="article-hero">
  <div class="page-eyebrow" style="margin-bottom:20px;">${article.category}</div>
  <h1 style="font-size:clamp(32px,4.5vw,58px); margin-bottom:28px; max-width:800px;">${article.title}</h1>
  <div style="display:flex; align-items:center; gap:24px; font-size:12px; letter-spacing:0.12em; text-transform:uppercase; color:var(--text-dim);">
    <span>${article.date}</span>
    <span style="width:3px; height:3px; border-radius:50%; background:var(--gold); display:inline-block;"></span>
    <span>${article.readTime} read</span>
    <span style="width:3px; height:3px; border-radius:50%; background:var(--gold); display:inline-block;"></span>
    <span>Beulah Etuk</span>
  </div>
</div>

<div class="article-body-wrap">
  <article class="article-body">
    <p class="article-intro">${article.intro}</p>
    ${article.body}
    <div style="margin-top:60px; padding-top:40px; border-top:1px solid var(--border);">
      <p style="font-size:13px; color:var(--text-dim); margin-bottom:24px; letter-spacing:0.06em; text-transform:uppercase;">About the author</p>
      <div style="display:flex; gap:20px; align-items:flex-start;">
        <div style="width:60px; height:60px; border:1px solid var(--border); flex-shrink:0; background:rgba(19,41,75,0.5); display:flex; align-items:center; justify-content:center; font-size:22px;">BE</div>
        <div>
          <div style="font-family:var(--font-serif); font-size:18px; color:var(--white); margin-bottom:8px;">Beulah Etuk</div>
          <p style="font-size:14px; color:var(--text-muted); line-height:1.7; margin-bottom:16px;">Global Health Professional, Pharmacist, and Health Economist. Trained across Nigeria, China, and Scotland. Writing and speaking at the intersection of global health systems, public health policy, and pharmaceutical access.</p>
          <a href="/about" style="font-size:12px; letter-spacing:0.14em; text-transform:uppercase; color:var(--gold); border-bottom:1px solid rgba(200,169,107,0.3);">Read full biography →</a>
        </div>
      </div>
    </div>
  </article>

  <aside class="article-sidebar">
    <div class="sidebar-section">
      <div class="sidebar-section-title">More from Beulah</div>
      <div class="sidebar-article">
        <div class="sidebar-article-cat">Pharmaceutical Access</div>
        <div class="sidebar-article-title"><a href="/insights/africa-medicine-manufacturing">Africa Manufactures Less Than 1% of the Medicines it Uses</a></div>
      </div>
      <div class="sidebar-article">
        <div class="sidebar-article-cat">NHS &amp; Health Systems</div>
        <div class="sidebar-article-title"><a href="/insights/nhs-lessons-from-africa">What the NHS Can Learn from Sub-Saharan Africa</a></div>
      </div>
      <div class="sidebar-article">
        <div class="sidebar-article-cat">Health Economics</div>
        <div class="sidebar-article-title"><a href="/insights/qaly-problem">The QALY Problem: How We Put a Price on Life</a></div>
      </div>
    </div>
    <div class="sidebar-section">
      <div class="sidebar-section-title">Share this article</div>
      <div class="share-btns">
        <a href="https://linkedin.com/sharing/share-offsite/?url=" target="_blank" class="share-btn">LinkedIn</a>
        <a href="https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=" target="_blank" class="share-btn">Twitter / X</a>
        <button class="share-btn" onclick="navigator.clipboard.writeText(window.location.href).then(()=>showToast('Link copied to clipboard'))">Copy Link</button>
      </div>
    </div>
    <div class="sidebar-section" style="background:var(--oxford); border:1px solid var(--border); padding:28px;">
      <div class="sidebar-section-title">Weekly Newsletter</div>
      <p style="font-size:13px; color:var(--text-muted); line-height:1.7; margin-bottom:16px;">Get Beulah's analysis on global health and health economics, every week.</p>
      <form data-ajax action="/api/newsletter" style="display:flex; flex-direction:column; gap:10px;">
        <input type="email" name="email" class="form-input" placeholder="Your email" required style="font-size:13px;">
        <button type="submit" class="btn btn-gold" style="justify-content:center; padding:12px;">Subscribe Free</button>
      </form>
    </div>
  </aside>
</div>

<div style="padding:80px 70px; border-top:1px solid var(--border); text-align:center;">
  <div class="section-eyebrow" style="justify-content:center;">Continue Reading</div>
  <a href="/insights" class="btn btn-gold" style="margin-top:24px;">View All Insights</a>
</div>

${footer()}
${scripts()}
`;
};
