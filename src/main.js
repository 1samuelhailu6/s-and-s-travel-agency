import './styles.css';
import { destinations, homeServices, airlines, business as biz } from './data.js';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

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
      <a class="brand" href="#home" aria-label="S&S Travel Agency home">
        <img class="brand-logo" src="/assets/logo.jpg" alt="S&S Travel Agency logo" width="42" height="42">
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
      <a class="brand" href="#home">
        <img class="brand-logo" src="/assets/logo.jpg" alt="" width="38" height="38">
        <span>S&amp;S Travel<small>Addis Ababa</small></span>
      </a>
      <p class="footer-copy">© ${new Date().getFullYear()} S&amp;S Travel Agency · Addis Ababa, Ethiopia</p>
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
  a.setAttribute('aria-label', 'Call S&S Travel Agency');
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
        <img src="${d.img}" alt="" fetchpriority="${i === 0 ? 'high' : 'low'}"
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

/* ---------- services: image-backed, continuous-loop showcase (no icons) ---------- */
function renderServices() {
  const grid = $('#services-scroller');
  if (!grid) return;
  const card = (s, i) => `
      <article class="svc-flow svc-slide">
        <img class="svc-flow-img" src="${s.img}" alt="" loading="${i < 2 ? 'eager' : 'lazy'}"
             onerror="this.style.display='none'">
        <span class="svc-flow-no">${String((i % homeServices.length) + 1).padStart(2, '0')}</span>
        <div class="svc-flow-body">
          <div class="svc-flow-text">
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
          </div>
        </div>
      </article>`;
  // rendered twice so the auto-scroll can loop seamlessly
  grid.innerHTML = [...homeServices, ...homeServices].map(card).join('');
}

/* ---------- services scroller: continuous loop + reacts to interaction ---------- */
function initScroller() {
  const track = $('#services-scroller');
  if (!track) return;

  const half = () => track.scrollWidth / 2; // one full set (content is duplicated)
  // keep scrollLeft within the first copy so the loop is seamless either direction
  const wrap = () => {
    const h = half();
    if (h <= 0) return;
    if (track.scrollLeft >= h) track.scrollLeft -= h;
    else if (track.scrollLeft < 0) track.scrollLeft += h;
  };

  const SPEED = 0.6; // px/frame, ~36px/s — a calm, normal pace
  let paused = false;
  let resumeTimer = null;
  const pause = () => { paused = true; clearTimeout(resumeTimer); };
  const resume = (delay = 1200) => {
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => { paused = false; }, delay);
  };

  const tick = () => {
    if (!paused) {
      track.scrollLeft += SPEED;
      wrap();
    }
    requestAnimationFrame(tick);
  };

  // arrows nudge by one card and briefly pause
  const step = () => {
    const card = track.querySelector('.svc-slide');
    const gap = parseFloat(getComputedStyle(track).columnGap) || 24;
    return card ? card.getBoundingClientRect().width + gap : track.clientWidth * 0.8;
  };
  const nudge = (dir) => { pause(); track.scrollBy({ left: dir * step(), behavior: 'smooth' }); resume(1600); };
  const prev = $('#svc-prev');
  const next = $('#svc-next');
  if (prev) prev.addEventListener('click', () => nudge(-1));
  if (next) next.addEventListener('click', () => nudge(1));

  // react to the user: pause on hover/touch, pause briefly on manual scroll/wheel
  track.addEventListener('pointerenter', pause);
  track.addEventListener('pointerleave', () => resume(300));
  track.addEventListener('pointerdown', pause);
  track.addEventListener('wheel', () => { pause(); resume(1400); }, { passive: true });
  track.addEventListener('touchstart', pause, { passive: true });
  track.addEventListener('touchend', () => resume(1400), { passive: true });
  track.addEventListener('scroll', wrap, { passive: true });

  if (!reduceMotion) requestAnimationFrame(tick);
}

/* ---------- airlines: single-line looping marquee (logo chip per airline) ---------- */
function renderAirlines() {
  const t = $('#airline-track');
  if (!t) return;
  const span = (a) => `<span><i class="al-logo" aria-hidden="true">✈</i> ${a}</span>`;
  // two identical halves (each repeats the short list) so -50% loops seamlessly
  const half = [...airlines, ...airlines, ...airlines].map(span).join('');
  t.innerHTML = half + half;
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
  initScroller();
  renderAirlines();
  initReveal();
});
