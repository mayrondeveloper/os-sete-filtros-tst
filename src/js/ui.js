// UI utilitário: sticky CTA mobile, fade-up reveals, rule-draw, smooth scroll edges.

// ────────── Fade-up reveal no viewport ──────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px 200px 0px' });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.fade-up, .rule-draw-on-view').forEach((el) => {
    revealObserver.observe(el);
  });
});

// ────────── Sticky CTA mobile ──────────
const sticky = document.getElementById('sticky-cta');
const heroEnd = document.getElementById('info-evento'); // depois do hero
const formAnchors = [
  document.getElementById('inscricao'),
  document.getElementById('inscricao-final'),
];

if (sticky && heroEnd) {
  // mostrar quando passar do hero
  const showObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) sticky.classList.add('visible');
    });
  }, { threshold: 0.1 });
  showObserver.observe(heroEnd);

  // ocultar quando um dos forms estiver visível
  const hideObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        sticky.classList.remove('visible');
      } else {
        // se nenhum form está visível, voltar a aparecer
        const anyFormVisible = formAnchors.some((f) => {
          if (!f) return false;
          const r = f.getBoundingClientRect();
          return r.top < window.innerHeight && r.bottom > 0;
        });
        if (!anyFormVisible && window.scrollY > 400) {
          sticky.classList.add('visible');
        }
      }
    });
  }, { threshold: 0.2 });

  formAnchors.forEach((f) => f && hideObserver.observe(f));

  // ocultar perto do rodapé
  const footer = document.getElementById('rodape');
  if (footer) {
    const footerObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) sticky.classList.remove('visible');
      });
    }, { threshold: 0.1 });
    footerObs.observe(footer);
  }
}

// ────────── Smooth scroll para âncoras (Safari fallback) ──────────
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  const id = link.getAttribute('href').slice(1);
  if (!id) return;
  const target = document.getElementById(id);
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  // focus o primeiro input do form, se for um form
  setTimeout(() => {
    const firstInput = target.querySelector('input:not([type="hidden"]):not([tabindex="-1"])');
    if (firstInput && (id === 'inscricao' || id === 'inscricao-final')) {
      firstInput.focus({ preventScroll: true });
    }
  }, 700);
});

// ────────── Countdown pra primeira sessão (08 jun 2026, 20h BRT) ──────────
const EVENT_START = new Date('2026-06-08T20:00:00-03:00').getTime();
const countdownEls = {
  days: document.querySelector('[data-countdown="days"]'),
  hours: document.querySelector('[data-countdown="hours"]'),
  minutes: document.querySelector('[data-countdown="minutes"]'),
  wrapper: document.getElementById('event-countdown'),
  liveMsg: document.getElementById('event-live-msg'),
};

function updateCountdown() {
  if (!countdownEls.days) return;
  const diff = EVENT_START - Date.now();
  if (diff <= 0) {
    countdownEls.wrapper?.classList.add('hidden');
    countdownEls.liveMsg?.classList.remove('hidden');
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  countdownEls.days.textContent = String(days).padStart(2, '0');
  countdownEls.hours.textContent = String(hours).padStart(2, '0');
  countdownEls.minutes.textContent = String(minutes).padStart(2, '0');
}

if (countdownEls.days) {
  updateCountdown();
  setInterval(updateCountdown, 60000);
}

// ────────── Debug helper ──────────
if (location.search.includes('debug')) {
  window.__RSS_DEBUG = true;
  document.documentElement.style.outline = '1px dashed rgba(201,169,97,0.3)';
  console.log('[RSS] debug mode ON');
}
