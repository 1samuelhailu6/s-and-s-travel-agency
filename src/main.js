import './styles.css';
import { destinations, homeServices, business as biz } from './data.js';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// responsive srcset from an Unsplash url (swap the w= value) — same quality per device, far fewer bytes on phones
const srcset = (url, widths) => widths.map((w) => `${url.replace(/([?&]w=)\d+/, `$1${w}`)} ${w}w`).join(', ');

/* ---------- icons (only the ones used in JS-rendered markup) ---------- */
const I = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3a5.5 5.5 0 0 0 4.9 4.9v3a8.5 8.5 0 0 1-4.9-1.6v6.8a6.3 6.3 0 1 1-6.3-6.3c.3 0 .6 0 .9.1v3.1a3.2 3.2 0 1 0 2.3 3V3h3.1z"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.3 18.8 19c-.2 1-.9 1.3-1.7.8l-4.7-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.7 12.9l-4.8-1.5c-1-.3-1-1 .2-1.5l18.5-7.1c.9-.3 1.6.2 1.3 1.5z"/></svg>',
};

/* ---------- header (single-page, in-section scrolling) ---------- */
const navLinks = [
  ['home', 'Home'],
  ['services', 'Services'],
  ['about', 'About'],
  ['contact', 'Contact'],
];

function scrollToSection(id) {
  const behavior = reduceMotion ? 'auto' : 'smooth';
  if (id === 'home') {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  const header = $('.site-header');
  const offset = (header ? header.offsetHeight : 64) + 8;
  const y = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: y, behavior });
}

function renderHeader() {
  const host = $('#site-header');
  if (!host) return;
  host.className = 'site-header';
  host.innerHTML = `
    <nav class="nav" aria-label="Primary">
      <a class="brand" href="#home" aria-label="S&S Travel Agent home">
        <img class="brand-logo" src="/assets/logo.jpg" alt="S&S Travel Agent logo" width="42" height="42">
        <span>S&amp;S Travel<small>Addis Ababa</small></span>
      </a>
      <ul class="nav-links" id="navLinks">
        ${navLinks
          .map(([id, label]) => `<li><a href="#${id}" data-spy="${id}">${label}</a></li>`)
          .join('')}
      </ul>
      <div class="nav-actions">
        <button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded="false"><span></span></button>
      </div>
    </nav>`;

  const toggle = $('#navToggle');
  const menu = $('#navLinks');
  const closeMenu = () => {
    menu.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  };
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  // in-page smooth scrolling
  const anchors = [$('.brand'), ...$$('#navLinks a')];
  anchors.forEach((a) =>
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      e.preventDefault();
      closeMenu();
      scrollToSection(id);
      history.replaceState(null, '', id === 'home' ? location.pathname : '#' + id);
    })
  );

  // scrolled state (rAF-throttled)
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      host.classList.toggle('scrolled', window.scrollY > 20);
      ticking = false;
    });
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  initScrollSpy();
}

/* highlight the nav link for the section currently in view */
function initScrollSpy() {
  const ids = navLinks.map(([id]) => id);
  const setActive = (id) =>
    $$('#navLinks a').forEach((a) => a.classList.toggle('active', a.dataset.spy === id));
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries
        .filter((e) => e.isIntersecting)
        .forEach((e) => setActive(e.target.id === 'home' ? 'home' : e.target.id));
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  });
}

/* ---------- footer ---------- */
function renderFooter() {
  const host = $('#site-footer');
  if (!host) return;
  host.className = 'site-footer';
  host.innerHTML = `
    <div class="container footer-grid3">
      <p class="footer-copy">© ${new Date().getFullYear()} S&amp;S Travel Agent · Ethiopia</p>
      <div class="socials">
        <a href="${biz.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${I.tiktok}</a>
        <a href="tel:${biz.phonePrimary.tel}" aria-label="Call">${I.phone}</a>
        <a href="https://t.me/+${biz.whatsapp}" target="_blank" rel="noopener" aria-label="Telegram">${I.telegram}</a>
      </div>
    </div>`;
}

/* ---------- floating phone button (bottom-right) ---------- */
function renderPhoneFloat() {
  if ($('.phone-float')) return;
  const a = document.createElement('a');
  a.className = 'phone-float';
  a.href = `tel:${biz.phonePrimary.tel}`;
  a.setAttribute('aria-label', 'Call S&S Travel Agent');
  a.innerHTML = I.phone;
  document.body.appendChild(a);
}

/* ---------- hero: rotating photo background + synced label & map ---------- */
function initHeroRotator() {
  const bg = $('#hero-bg');
  if (!bg) return;
  bg.innerHTML = destinations
    .map(
      (d, i) => `
      <figure class="rot-slide${i === 0 ? ' active' : ''}" data-city="${d.city}"
              style="background:linear-gradient(135deg, ${d.grad[0]}, ${d.grad[1]})">
        <img src="${d.img}" srcset="${srcset(d.img, [640, 960, 1280, 1600, 2000])}" sizes="100vw"
             alt="" decoding="async" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy" fetchpriority="low"'}
             onerror="this.style.display='none'">
      </figure>`
    )
    .join('');

  const slides = $$('.rot-slide', bg);
  const nodes = $$('.hero-constellation [data-city]');
  const label = $('#hero-dest-label');
  const cityEl = label && label.querySelector('.hdl-city');
  const countryEl = label && label.querySelector('.hdl-country');

  const setActive = (idx) => {
    const d = destinations[idx];
    slides.forEach((s, i) => s.classList.toggle('active', i === idx));
    nodes.forEach((n) => n.classList.toggle('node-active', n.dataset.city === d.city));
    if (cityEl) {
      cityEl.textContent = d.city;
      countryEl.textContent = d.country;
      label.classList.remove('animate');
      void label.offsetWidth; // restart the swap animation
      label.classList.add('animate');
    }
  };
  setActive(0);
  if (reduceMotion) return;
  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % slides.length;
    setActive(idx);
  }, 3000);
}

/* ---------- services: image-backed marquee (GPU transform, no per-frame JS) ---------- */
function renderServices() {
  const grid = $('#services-scroller');
  if (!grid) return;
  const card = (s, i) => `
      <article class="svc-flow svc-slide">
        <img class="svc-flow-img" src="${s.img}" srcset="${srcset(s.img, [480, 640, 900, 1200])}"
             sizes="(min-width: 720px) 380px, 82vw" alt="" decoding="async"
             loading="${i === 0 ? 'eager' : 'lazy'}" fetchpriority="${i === 0 ? 'high' : 'low'}"
             onerror="this.style.display='none'">
        <span class="svc-flow-no">${String((i % homeServices.length) + 1).padStart(2, '0')}</span>
        <div class="svc-flow-body">
          <div class="svc-flow-text">
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
          </div>
        </div>
      </article>`;
  grid.innerHTML = homeServices.map(card).join('');
}

/* ---------- services nav: arrows (desktop) + a swipe hint (mobile) ---------- */
function initServicesNav() {
  const sc = $('#services-scroller');
  if (!sc) return;
  const step = () => {
    const c = sc.querySelector('.svc-slide');
    const gap = parseFloat(getComputedStyle(sc).columnGap) || 26;
    return (c ? c.getBoundingClientRect().width : sc.clientWidth * 0.85) + gap;
  };
  // scrollLeft that left-aligns each card (accounts for the scroller's left padding)
  const cardPositions = () => {
    const pad = parseFloat(getComputedStyle(sc).paddingLeft) || 0;
    const base = sc.getBoundingClientRect().left;
    return $$('.svc-slide', sc).map((c) => sc.scrollLeft + c.getBoundingClientRect().left - base - pad);
  };
  // snap to the nearest card to a projected position, then glide there
  const land = (pos) => {
    const max = sc.scrollWidth - sc.clientWidth;
    const pts = cardPositions();
    const target = Math.max(0, Math.min(max, pts.reduce((a, b) => (Math.abs(b - pos) < Math.abs(a - pos) ? b : a), pts[0])));
    if (Math.abs(target - sc.scrollLeft) < 2) return; // already aligned → no jitter loop
    sc.scrollTo({ left: target, behavior: 'smooth' });
  };
  $('#svc-prev')?.addEventListener('click', () => land(sc.scrollLeft - step()));
  $('#svc-next')?.addEventListener('click', () => land(sc.scrollLeft + step()));

  // click-drag + fling (mouse); touch keeps native momentum
  let down = false, startX = 0, startLeft = 0, lastX = 0, lastT = 0, vel = 0;
  sc.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    down = true; startX = lastX = e.clientX; startLeft = sc.scrollLeft; lastT = performance.now(); vel = 0;
    sc.setPointerCapture(e.pointerId); sc.classList.add('dragging');
  });
  sc.addEventListener('pointermove', (e) => {
    if (!down) return;
    sc.scrollLeft = startLeft - (e.clientX - startX);
    const now = performance.now(), dt = now - lastT;
    if (dt > 0) { vel = -(e.clientX - lastX) / dt; lastX = e.clientX; lastT = now; } // scroll px/ms
  });
  const endDrag = () => {
    if (!down) return;
    down = false; sc.classList.remove('dragging');
    land(sc.scrollLeft + vel * 160); // predict ~160ms of coasting, then snap to a card
  };
  sc.addEventListener('pointerup', endDrag);
  sc.addEventListener('pointercancel', endDrag);

  // settle on a card whenever scrolling stops (touch momentum, trackpad, wheel)
  let settleT;
  sc.addEventListener('scroll', () => {
    if (down) return;
    clearTimeout(settleT);
    settleT = setTimeout(() => { if (!down) land(sc.scrollLeft); }, 110);
  }, { passive: true });

  // mobile: nudge once so it's obvious the row scrolls sideways
  if (!reduceMotion && matchMedia('(max-width: 820px)').matches) {
    setTimeout(() => {
      sc.scrollTo({ left: 56, behavior: 'smooth' });
      setTimeout(() => sc.scrollTo({ left: 0, behavior: 'smooth' }), 650);
    }, 900);
  }
}

/* ---------- scroll reveal ---------- */
function initReveal() {
  const els = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -8% 0px' }
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  renderPhoneFloat();
  initHeroRotator();
  renderServices();
  initServicesNav();
  initReveal();
});
