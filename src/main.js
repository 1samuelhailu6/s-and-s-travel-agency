import './styles.css';
import { destinations, moreDestinations, services, airlines, business as biz } from './data.js';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const waLink = (msg) =>
  `https://wa.me/${biz.whatsapp}${msg ? '?text=' + encodeURIComponent(msg) : ''}`;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- icons ---------- */
const I = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.8.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.5-5.9c-.2-.1-1.4-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.6 6.6 0 0 1-1.9-1.2 7.2 7.2 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.4.3-.4a.5.5 0 0 0 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3A2.8 2.8 0 0 0 6.6 10a4.9 4.9 0 0 0 1 2.6 11.3 11.3 0 0 0 4.3 3.8c.6.3 1.1.4 1.5.5a3.5 3.5 0 0 0 1.6.1c.5-.1 1.4-.6 1.6-1.1s.2-1 .1-1.1-.3-.2-.6-.3z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3a5.5 5.5 0 0 0 4.9 4.9v3a8.5 8.5 0 0 1-4.9-1.6v6.8a6.3 6.3 0 1 1-6.3-6.3c.3 0 .6 0 .9.1v3.1a3.2 3.2 0 1 0 2.3 3V3h3.1z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  directions: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 10 10-10 10L2 12 12 2z"/><path d="M8.5 11.5 11 9l3 3-3 3"/></svg>',
};

/* ---------- header ---------- */
function renderHeader() {
  const host = $('#site-header');
  if (!host) return;
  const path = location.pathname.split('/').pop() || 'index.html';
  const links = [
    ['index.html', 'Home'],
    ['services.html', 'Services'],
    ['about.html', 'About'],
    ['reviews.html', 'Reviews'],
    ['contact.html', 'Contact'],
  ];
  host.className = 'site-header';
  host.innerHTML = `
    <nav class="nav" aria-label="Primary">
      <a class="brand" href="index.html" aria-label="S&S Travel Agent home">
        <img class="brand-logo" src="/assets/logo.jpg" alt="S&S Travel Agent logo" width="42" height="42">
        <span>S&amp;S Travel<small>Addis Ababa</small></span>
      </a>
      <ul class="nav-links" id="navLinks">
        ${links
          .map(
            ([href, label]) =>
              `<li><a href="${href}" class="${path === href ? 'active' : ''}">${label}</a></li>`
          )
          .join('')}
        <li class="mobile-cta"><a class="btn btn-primary btn-sm" href="${waLink(
          'Hello S&S Travel, I would like to ask about a trip.'
        )}" target="_blank" rel="noopener">${I.wa} WhatsApp us</a></li>
      </ul>
      <div class="nav-actions">
        <a class="btn btn-primary btn-sm nav-cta-desktop" href="tel:${biz.phonePrimary.tel}">${I.phone} Call now</a>
        <button class="theme-toggle" id="themeToggle" aria-label="Toggle colour theme" title="Toggle theme">
          <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/></svg>
          <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
        </button>
        <button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded="false"><span></span></button>
      </div>
    </nav>`;

  // mobile menu
  const toggle = $('#navToggle');
  const menu = $('#navLinks');
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  $$('#navLinks a').forEach((a) =>
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );

  // scrolled state
  const onScroll = () => host.classList.toggle('scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // theme toggle
  setupTheme();
}

function setupTheme() {
  const btn = $('#themeToggle');
  const saved = localStorage.getItem('ss-theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);
  btn.addEventListener('click', () => {
    const current =
      document.documentElement.getAttribute('data-theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('ss-theme', next);
  });
}

/* ---------- footer ---------- */
function renderFooter() {
  const host = $('#site-footer');
  if (!host) return;
  host.className = 'site-footer';
  host.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="brand" href="index.html">
            <img class="brand-logo" src="/assets/logo.jpg" alt="" width="42" height="42">
            <span>S&amp;S Travel<small>Addis Ababa</small></span>
          </a>
          <p>${biz.slogan}</p>
          <div class="socials">
            <a href="${biz.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${I.tiktok}</a>
            <a href="${waLink('Hello S&S Travel!')}" target="_blank" rel="noopener" aria-label="WhatsApp">${I.wa}</a>
            <a href="tel:${biz.phonePrimary.tel}" aria-label="Call">${I.phone}</a>
          </div>
        </div>
        <div class="footer-col">
          <h5>Explore</h5>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="services.html">Services</a></li>
            <li><a href="about.html">About us</a></li>
            <li><a href="reviews.html">Reviews</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>Popular</h5>
          <ul>
            ${destinations.slice(0, 5).map((d) => `<li><a href="contact.html">${d.city}, ${d.country}</a></li>`).join('')}
          </ul>
        </div>
        <div class="footer-col">
          <h5>Visit us</h5>
          <ul>
            <li><a href="${biz.mapsDirections}" target="_blank" rel="noopener">${biz.address}</a></li>
            <li><a href="tel:${biz.phonePrimary.tel}">${biz.phonePrimary.display}</a></li>
            <li><a href="tel:${biz.phoneSecondary.tel}">${biz.phoneSecondary.display}</a></li>
            <li>Mon–Sat · 8:00 AM – 7:00 PM</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} S&amp;S Travel Agent · Addis Ababa, Ethiopia</span>
        <span>${biz.tiktokHandle} · Your connection to your favorite destination</span>
      </div>
    </div>`;
}

/* ---------- floating whatsapp ---------- */
function renderWaFloat() {
  if ($('.wa-float')) return;
  const a = document.createElement('a');
  a.className = 'wa-float';
  a.href = waLink('Hello S&S Travel, I would like to ask about a trip.');
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', 'Chat with us on WhatsApp');
  a.innerHTML = I.wa;
  document.body.appendChild(a);
}

/* ---------- destinations ---------- */
function renderDestinations() {
  const grid = $('#destinations-grid');
  if (!grid) return;
  grid.innerHTML = destinations
    .map(
      (d) => `
      <article class="dest-card reveal" data-tilt style="background:linear-gradient(135deg, ${d.grad[0]}, ${d.grad[1]})">
        <div class="dest-fallback" aria-hidden="true">${d.emoji}</div>
        <img class="dest-img" src="${d.img}" alt="${d.city}, ${d.country}" loading="lazy"
             onerror="this.style.display='none'">
        <div class="dest-body">
          <span class="dest-kicker">${d.emoji} ${d.country}</span>
          <h3>${d.city}</h3>
          <p>${d.tagline}</p>
          <span class="dest-note">✈ ${d.note}</span>
        </div>
      </article>`
    )
    .join('');

  const more = $('#more-destinations');
  if (more) more.innerHTML = moreDestinations.map((c) => `<span class="chip">${c}</span>`).join('');
  initTilt();
}

/* ---------- services ---------- */
function renderServices(selector, count) {
  const grid = $(selector);
  if (!grid) return;
  const list = count ? services.slice(0, count) : services;
  grid.innerHTML = list
    .map(
      (s, i) => `
      <article class="svc-card reveal ${'d' + ((i % 4) + 1)}">
        <div class="svc-icon">${s.icon}</div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </article>`
    )
    .join('');
}

/* ---------- airlines marquee ---------- */
function renderAirlines() {
  const t = $('#airline-track');
  if (!t) return;
  const items = [...airlines, ...airlines].map((a) => `<span>${a}</span>`).join('');
  t.innerHTML = items;
}

/* ---------- hours table (highlight today) ---------- */
function renderHours() {
  const body = $('#hours-body');
  if (!body) return;
  const todayIdx = (new Date().getDay() + 6) % 7; // Mon=0
  body.innerHTML = biz.hours
    .map(
      ([day, time], i) =>
        `<tr class="${i === todayIdx ? 'today' : ''}"><td>${day}${i === todayIdx ? ' · Today' : ''}</td><td>${time}</td></tr>`
    )
    .join('');
}

/* ---------- 3D tilt ---------- */
function initTilt() {
  if (reduceMotion) return;
  $$('[data-tilt]').forEach((el) => {
    let raf = null;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `perspective(900px) rotateY(${px * 9}deg) rotateX(${-py * 9}deg) translateY(-6px)`;
      });
    };
    const reset = () => {
      cancelAnimationFrame(raf);
      el.style.transform = '';
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', reset);
  });
}

/* ---------- parallax ---------- */
function initParallax() {
  if (reduceMotion) return;
  const items = $$('[data-parallax]');
  if (!items.length) return;
  let ticking = false;
  const update = () => {
    const vh = window.innerHeight;
    items.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) || 0.2;
      const rect = el.getBoundingClientRect();
      const offset = (rect.top + rect.height / 2 - vh / 2) * speed;
      el.style.transform = `translate3d(0, ${(-offset).toFixed(1)}px, 0)`;
    });
    ticking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
  update();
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

/* ---------- hero starfield ---------- */
function initStars() {
  const canvas = $('#hero-stars');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, stars, dpr;
  const init = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(120, Math.floor((w * h) / 9000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.3,
      a: Math.random() * 0.6 + 0.2,
      tw: Math.random() * 0.02 + 0.005,
      ph: Math.random() * Math.PI * 2,
    }));
  };
  const draw = (t) => {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      const alpha = s.a + Math.sin(t * s.tw + s.ph) * 0.25;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(230, 210, 255, ${Math.max(0.05, alpha)})`;
      ctx.fill();
    }
    raf = requestAnimationFrame(draw);
  };
  let raf;
  init();
  if (reduceMotion) {
    draw(0);
    cancelAnimationFrame(raf);
  } else {
    raf = requestAnimationFrame(draw);
  }
  window.addEventListener('resize', init, { passive: true });
}

/* ---------- contact form → whatsapp ---------- */
function initContactForm() {
  const form = $('#inquiry-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const msg =
      `Hello S&S Travel Agent! I'd like a quote.%0A%0A` +
      `Name: ${f.get('name')}%0A` +
      `Phone: ${f.get('phone')}%0A` +
      `From: ${f.get('from')}%0A` +
      `To: ${f.get('to')}%0A` +
      `Travel date: ${f.get('date')}%0A` +
      `Passengers: ${f.get('passengers')}%0A` +
      `Notes: ${f.get('notes') || '—'}`;
    window.open(`https://wa.me/${biz.whatsapp}?text=${msg}`, '_blank', 'noopener');
    const btn = $('#inquiry-submit');
    if (btn) {
      const orig = btn.innerHTML;
      btn.innerHTML = 'Opening WhatsApp…';
      setTimeout(() => (btn.innerHTML = orig), 2500);
    }
  });
}

/* ---------- boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  renderWaFloat();
  renderDestinations();
  renderServices('#services-grid-home', 6);
  renderServices('#services-grid-all');
  renderAirlines();
  renderHours();
  initContactForm();
  initStars();
  initParallax();
  initReveal();
});
