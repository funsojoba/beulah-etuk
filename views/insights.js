const { head, nav, footer, scripts } = require('./partials');

const ARTICLES = [
  {
    id: 1, slug: 'where-you-are-born-determines-whether-you-live',
    category: 'Health Equity',
    title: 'Why Where You Are Born Still Determines Whether You Live or Die',
    excerpt: 'The relationship between geography and survival is not accidental. It is the cumulative result of decades of underinvestment, structural inequality, and a global health architecture that continues to prioritise the concerns of wealthy nations over the needs of those who bear the highest disease burden.',
    date: 'May 2025', readTime: '9 min', featured: true,
    tags: ['health-equity', 'global-health']
  },
  {
    id: 2, slug: 'africa-medicine-manufacturing',
    category: 'Pharmaceutical Access',
    title: 'Africa Manufactures Less Than 1% of the Medicines it Uses. Here Is the Real Cost of That.',
    excerpt: 'On pharmaceutical sovereignty, supply chain fragility, and what genuine access actually requires in the context of a continent that bears 25% of the global disease burden.',
    date: 'April 2025', readTime: '7 min', featured: false,
    tags: ['pharmaceutical-access', 'africa', 'global-health']
  },
  {
    id: 3, slug: 'nhs-lessons-from-africa',
    category: 'NHS & Health Systems',
    title: 'What the NHS Can Learn from Sub-Saharan Africa\'s Community Health Workers',
    excerpt: 'Cross-continental evidence that challenges assumptions about who is learning from whom — and what social prescribing research in Aberdeen revealed about models from Lagos.',
    date: 'March 2025', readTime: '6 min', featured: false,
    tags: ['nhs', 'africa', 'public-health']
  },
  {
    id: 4, slug: 'qaly-problem',
    category: 'Health Economics',
    title: 'The QALY Problem: How We Put a Price on Life — and Who Pays for It',
    excerpt: 'A clear-eyed look at the metrics that shape healthcare decisions globally. Why QALYs are both indispensable and deeply flawed — and what this means for health systems in low- and middle-income countries.',
    date: 'February 2025', readTime: '8 min', featured: false,
    tags: ['health-economics', 'global-health']
  },
  {
    id: 5, slug: 'universal-health-coverage-reality',
    category: 'Global Health Policy',
    title: 'Universal Health Coverage: The Gap Between the Aspiration and the Architecture',
    excerpt: 'UHC is the right goal. But the financing frameworks, workforce requirements, and political economy of getting there remain profoundly underestimated — particularly for countries that can least afford to get it wrong.',
    date: 'January 2025', readTime: '10 min', featured: false,
    tags: ['uhc', 'global-health', 'health-economics']
  },
  {
    id: 6, slug: 'antibiotic-resistance-africa',
    category: 'Pharmacy',
    title: 'Antibiotic Resistance in Africa: The Crisis We Keep Describing and Never Solving',
    excerpt: 'AMR is already the leading cause of death globally. In Africa, where antibiotic overuse and supply chain failures intersect, the situation is acute — and the policy response remains deeply inadequate.',
    date: 'December 2024', readTime: '7 min', featured: false,
    tags: ['pharmacy', 'africa', 'public-health']
  }
];

function articleCard(a, large = false) {
  return `
  <a href="/insights/${a.slug}" class="card insight-article-card${large ? ' featured-card' : ''}" data-tags="${a.tags.join(' ')}">
    <div class="card-category">${a.category}</div>
    <h3 style="font-family:var(--font-serif); font-size:${large ? '28px' : '19px'}; font-weight:500; color:var(--white); line-height:1.28; margin-bottom:14px;">${a.title}</h3>
    <p style="font-size:${large ? '15px' : '13.5px'}; line-height:1.8; color:var(--text-muted);">${a.excerpt}</p>
    <div style="margin-top:28px; padding-top:18px; border-top:1px solid var(--border); display:flex; align-items:center; justify-content:space-between;">
      <span style="font-size:11px; letter-spacing:0.1em; text-transform:uppercase; color:var(--text-dim);">${a.date} · ${a.readTime} read</span>
      <div class="card-arrow">→</div>
    </div>
  </a>`;
}

module.exports = function insightsPage() {
  const featured = ARTICLES.find(a => a.featured);
  const rest = ARTICLES.filter(a => !a.featured);
  return `
${head('Insights — Beulah Etuk', 'Analysis, commentary and thought leadership on global health, public health policy, health economics, and pharmaceutical access.', 'insights')}
${nav('/insights')}

<style>
.insights-filters { display:flex; gap:10px; flex-wrap:wrap; margin-top:40px; }
.insights-layout { display:grid; grid-template-columns:2fr 1fr; gap:24px; margin-top:24px; }
.insights-secondary { display:flex; flex-direction:column; gap:24px; }
.insights-grid-bottom { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; margin-top:24px; }
.insight-article-card { display:block; text-decoration:none; }
.featured-card { }
.newsletter-inline {
  background: var(--oxford); border: 1px solid var(--border);
  padding: 40px; margin-top: 24px;
}
.nl-title { font-family:var(--font-serif); font-size:22px; color:var(--white); margin-bottom:10px; }
.nl-sub { font-size:13px; color:var(--text-muted); margin-bottom:24px; line-height:1.7; }
.nl-form { display:flex; gap:10px; }
.nl-form input {
  flex:1; padding:13px 16px;
  background:rgba(248,249,251,0.04); border:1px solid var(--border);
  color:var(--white); font-family:var(--font-sans); font-size:13px; outline:none;
}
.nl-form input::placeholder { color:rgba(248,249,251,0.28); }
.nl-form button {
  padding:13px 22px; background:var(--gold); color:var(--navy);
  border:none; cursor:pointer;
  font-size:11px; letter-spacing:0.14em; text-transform:uppercase; font-weight:600;
  font-family:var(--font-sans); transition:background var(--transition);
  white-space:nowrap;
}
.nl-form button:hover { background:var(--gold-light); }
@media(max-width:1100px) {
  .insights-layout { grid-template-columns:1fr; }
  .insights-grid-bottom { grid-template-columns:1fr; }
}
</style>

<section class="page-hero">
  <div class="page-hero-bg"></div>
  <div class="page-hero-content">
    <div class="page-eyebrow">Thought Leadership</div>
    <h1 style="font-size:clamp(42px,5.5vw,72px);">Insights &amp;<br>Commentary</h1>
    <p>Evidence-based analysis at the intersection of global health, public policy, health economics, and pharmaceutical access. Written for professionals, policymakers, and anyone who wants to understand how health systems really work.</p>
  </div>
</section>

<section class="section">
  <!-- FILTERS -->
  <div class="insights-filters" id="filterBar">
    <button class="tag active" data-filter="all" onclick="filterArticles('all')">All Topics</button>
    <button class="tag" data-filter="global-health" onclick="filterArticles('global-health')">Global Health</button>
    <button class="tag" data-filter="public-health" onclick="filterArticles('public-health')">Public Health</button>
    <button class="tag" data-filter="health-economics" onclick="filterArticles('health-economics')">Health Economics</button>
    <button class="tag" data-filter="pharmaceutical-access" onclick="filterArticles('pharmaceutical-access')">Pharmaceutical Access</button>
    <button class="tag" data-filter="nhs" onclick="filterArticles('nhs')">NHS</button>
    <button class="tag" data-filter="africa" onclick="filterArticles('africa')">Africa</button>
  </div>

  <!-- FEATURED + SIDEBAR -->
  <div class="insights-layout" style="margin-top:40px;" id="articlesContainer">
    ${articleCard(featured, true)}
    <div class="insights-secondary">
      ${rest.slice(0,2).map(a => articleCard(a)).join('')}
      <!-- NEWSLETTER INLINE -->
      <div class="newsletter-inline">
        <div class="nl-title">The Health Economics Letter</div>
        <p class="nl-sub">Weekly analysis on global health policy and the economics of care. Trusted by researchers, NHS professionals, and global health practitioners.</p>
        <form class="nl-form" data-ajax action="/api/newsletter">
          <input type="email" name="email" placeholder="Your email" required>
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </div>
  </div>

  <!-- MORE ARTICLES -->
  <div class="insights-grid-bottom" id="moreArticles">
    ${rest.slice(2).map(a => articleCard(a)).join('')}
  </div>
</section>

${footer()}
${scripts(`
<script>
function filterArticles(filter) {
  document.querySelectorAll('#filterBar .tag').forEach(t => t.classList.remove('active'));
  document.querySelector('[data-filter="'+filter+'"]').classList.add('active');
  document.querySelectorAll('.insight-article-card').forEach(card => {
    const tags = card.dataset.tags || '';
    card.style.display = (filter === 'all' || tags.includes(filter)) ? '' : 'none';
  });
}
</script>
`)}
`;
};

module.exports.ARTICLES = ARTICLES;
