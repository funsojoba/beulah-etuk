/* ═══════════════════════════════════════════════════════════
   BEULAH ETUK — GLOBAL JAVASCRIPT
   ═══════════════════════════════════════════════════════════ */

// ─── NAV SCROLL BEHAVIOUR ───
const nav = document.querySelector('.nav');
if (nav) {
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 50);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ─── MOBILE NAV ───
const hamburger = document.querySelector('.nav-hamburger');
const mobileNav = document.querySelector('.nav-mobile');
const mobileLinks = document.querySelectorAll('.nav-mobile a');

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  });
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ─── SCROLL ANIMATIONS ───
const fadeEls = document.querySelectorAll('.fade-up, .fade-in');
if (fadeEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('visible'), parseInt(delay));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  fadeEls.forEach((el, i) => {
    if (!el.dataset.delay) el.dataset.delay = Math.min(i % 4, 3) * 80;
    observer.observe(el);
  });
}

// ─── ACTIVE NAV LINK ───
const currentPath = window.location.pathname.split('/')[1] || '';
document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(link => {
  const href = link.getAttribute('href') || '';
  if ((currentPath === '' && href === '/') ||
      (currentPath !== '' && href.includes(currentPath))) {
    link.classList.add('active');
  }
});

// ─── TOAST ───
window.showToast = function(msg, duration = 4000) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<div class="toast-dot"></div><span class="toast-msg"></span>`;
    document.body.appendChild(toast);
  }
  toast.querySelector('.toast-msg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
};

// ─── FORM SUBMISSION ───
document.querySelectorAll('form[data-ajax]').forEach(form => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"], .form-submit');
    const originalText = btn ? btn.textContent : '';
    if (btn) { btn.textContent = 'Sending…'; btn.disabled = true; }

    const data = Object.fromEntries(new FormData(form).entries());
    const endpoint = form.getAttribute('action') || '/api/contact';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json();
      if (res.ok) {
        showToast(json.message || 'Message sent successfully.');
        form.reset();
      } else {
        showToast(json.error || 'Something went wrong. Please try again.');
      }
    } catch {
      showToast('Network error. Please check your connection.');
    } finally {
      if (btn) { btn.textContent = originalText; btn.disabled = false; }
    }
  });
});

// ─── SMOOTH ANCHOR SCROLL ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── TAG FILTER ───
window.initTagFilter = function(tagSelector, itemSelector, dataAttr) {
  const tags = document.querySelectorAll(tagSelector);
  const items = document.querySelectorAll(itemSelector);
  if (!tags.length || !items.length) return;

  tags.forEach(tag => {
    tag.addEventListener('click', () => {
      tags.forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      const filter = tag.dataset.filter || 'all';
      items.forEach(item => {
        const match = filter === 'all' || (item.dataset[dataAttr] || '').includes(filter);
        item.style.display = match ? '' : 'none';
      });
    });
  });
};
