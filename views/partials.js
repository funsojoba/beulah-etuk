// ═══════════════════════════════════════════════════════════
// BEULAH ETUK — HTML PARTIALS
// ═══════════════════════════════════════════════════════════

function head(title = 'Beulah Etuk', description = 'Global Health Professional, Pharmacist, Researcher and Health Economist bridging African health systems, global policy, and the economics of care.', page = '') {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="${description}">
<meta name="keywords" content="global health expert, health economist, public health thought leader, global health policy, pharmacy expert, healthcare equity, African health systems, NHS research, Beulah Etuk">
<meta name="author" content="Beulah Etuk">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://beulahentuk.com">
<meta property="og:image" content="/images/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<link rel="canonical" href="https://beulahentuk.com${page ? '/'+page : ''}">
<title>${title}</title>
<link rel="icon" type="image/svg+xml" href="/images/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/global.css">
</head>
<body>`;
}

function nav(active = '') {
  const links = [
    { href: '/about', label: 'About' },
    { href: '/insights', label: 'Insights' },
    { href: '/research', label: 'Research' },
    { href: '/speaking', label: 'Speaking' },
    { href: '/media', label: 'Media' },
    { href: '/contact', label: 'Contact' },
  ];
  return `
<nav class="nav" id="nav">
  <a href="/" class="nav-logo">Beulah <span>Etuk</span></a>
  <div class="nav-links">
    ${links.map(l => `<a href="${l.href}"${active === l.href ? ' class="active"' : ''}>${l.label}</a>`).join('')}
    <a href="/contact#speaking" class="nav-cta">Book to Speak</a>
  </div>
  <div class="nav-hamburger" id="hamburger">
    <span></span><span></span><span></span>
  </div>
</nav>
<div class="nav-mobile" id="mobileNav">
  ${links.map(l => `<a href="${l.href}">${l.label}</a>`).join('')}
  <a href="/contact#speaking" style="color:var(--gold)">Book to Speak →</a>
</div>`;
}

function authorityStrip() {
  return `
<div class="authority-strip">
  <div class="authority-item"><div class="authority-dot"></div><span>Pharmacist</span></div>
  <div class="authority-divider"></div>
  <div class="authority-item"><div class="authority-dot"></div><span>MSc Global Health &amp; Management — Distinction</span></div>
  <div class="authority-divider"></div>
  <div class="authority-item"><div class="authority-dot"></div><span>NHS Research Experience</span></div>
  <div class="authority-divider"></div>
  <div class="authority-item"><div class="authority-dot"></div><span>Nigeria · China · Scotland</span></div>
  <div class="authority-divider"></div>
  <div class="authority-item"><div class="authority-dot"></div><span>Public Health Advocate</span></div>
  <div class="authority-divider"></div>
  <div class="authority-item"><div class="authority-dot"></div><span>Health Economics Researcher</span></div>
</div>`;
}

function footer() {
  return `
<footer class="footer">
  <div class="footer-top">
    <div>
      <div class="footer-name">Beulah Etuk</div>
      <div class="footer-tagline">Bridging African Health, Global Policy, and the Economics of Care.</div>
      <p class="footer-bio">Global Health Professional, Pharmacist, Researcher, and Health Economist. Trained across Nigeria, China, and Scotland. Writing and speaking at the intersection of global health systems, public health policy, and pharmaceutical access.</p>
      <div class="footer-socials">
        <a href="https://linkedin.com/in/beulah-etuk" target="_blank" rel="noopener" class="social-btn" title="LinkedIn">in</a>
        <a href="https://x.com/BeulahEtuk" target="_blank" rel="noopener" class="social-btn" title="Twitter/X">𝕏</a>
        <a href="https://youtube.com/@BeulahEtuk" target="_blank" rel="noopener" class="social-btn" title="YouTube">▶</a>
        <a href="https://instagram.com/BeulahEtuk" target="_blank" rel="noopener" class="social-btn" title="Instagram">◈</a>
        <a href="https://beulah-etuk.substack.com" target="_blank" rel="noopener" class="social-btn" title="Substack">S</a>
      </div>
    </div>
    <div class="footer-nav">
      <div class="footer-col">
        <div class="footer-col-title">Work</div>
        <a href="/insights">Thought Leadership</a>
        <a href="/research">Research</a>
        <a href="/research#publications">Publications</a>
        <a href="/insights#policy">Policy Commentary</a>
      </div>
      <div class="footer-col">
        <div class="footer-col-title">Platform</div>
        <a href="/speaking">Speaking</a>
        <a href="/media">Media &amp; Press</a>
        <a href="/contact#consulting">Consulting</a>
        <a href="/#newsletter">Newsletter</a>
      </div>
      <div class="footer-col">
        <div class="footer-col-title">About</div>
        <a href="/about">The Journey</a>
        <a href="/about#expertise">Expertise</a>
        <a href="/about#vision">Vision</a>
        <a href="/media#kit">Media Kit</a>
      </div>
      <div class="footer-col">
        <div class="footer-col-title">Contact</div>
        <a href="/contact#speaking">Speaking Enquiries</a>
        <a href="/contact#research">Research Collaboration</a>
        <a href="/contact#media">Media Requests</a>
        <a href="/contact">General Contact</a>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© ${new Date().getFullYear()} Beulah Etuk. All rights reserved.</span>
    <span>beulah@beulahentuk.com</span>
  </div>
</footer>`;
}

function scripts(extra = '') {
  return `
<script src="/js/global.js"></script>
${extra}
</body>
</html>`;
}

module.exports = { head, nav, authorityStrip, footer, scripts };
