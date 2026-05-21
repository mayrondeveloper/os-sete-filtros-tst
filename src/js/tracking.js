// dataLayer wrappers + captura de UTMs + scroll depth + click_cta + view_section.
// Veja taxonomia em specs/05-tracking-eventos.md

window.dataLayer = window.dataLayer || [];

export function track(event, params = {}) {
  window.dataLayer.push({ event, ...params, _ts: Date.now() });
  if (window.__RSS_DEBUG) console.log('[track]', event, params);
}

// ────────── UTM capture ──────────
const url = new URL(location.href);
const utms = {
  utm_source:   url.searchParams.get('utm_source')   || '(direct)',
  utm_medium:   url.searchParams.get('utm_medium')   || '(none)',
  utm_campaign: url.searchParams.get('utm_campaign') || '(none)',
  utm_content:  url.searchParams.get('utm_content')  || '',
  utm_term:     url.searchParams.get('utm_term')     || '',
};
try { sessionStorage.setItem('rss-utms', JSON.stringify(utms)); } catch {}

const populateHidden = () => {
  document.querySelectorAll('form[data-track]').forEach((form) => {
    Object.entries(utms).forEach(([k, v]) => {
      const el = form.querySelector(`input[name="${k}"]`);
      if (el && !el.value) el.value = v;
    });
    const ref = form.querySelector('input[name="referrer"]');
    if (ref) ref.value = document.referrer || '';
    const lp = form.querySelector('input[name="landing_page"]');
    if (lp) lp.value = location.pathname;
  });
};

document.addEventListener('DOMContentLoaded', populateHidden);

// enhanced pageview com UTMs
track('page_view_enhanced', { ...utms, page_path: location.pathname });

// ────────── CTA clicks ──────────
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-cta]');
  if (!el) return;
  track('click_cta', {
    cta_label: el.dataset.cta || el.textContent.trim().slice(0, 80),
    cta_location: el.dataset.ctaLocation || 'unknown',
  });
});

// ────────── Form start (primeiro foco) ──────────
const startedForms = new Set();
document.addEventListener('focusin', (e) => {
  const form = e.target.closest('form[data-track]');
  if (!form) return;
  const id = form.dataset.track;
  if (startedForms.has(id)) return;
  startedForms.add(id);
  track('form_start', {
    form_id: id,
    form_position: form.dataset.formPosition || 'unknown',
  });
});

// ────────── Scroll depth ──────────
let depthThresholds = [25, 50, 75, 100];
let ticking = false;
const onScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const pct = Math.round(
      ((window.scrollY + window.innerHeight) / document.body.scrollHeight) * 100
    );
    depthThresholds = depthThresholds.filter((m) => {
      if (pct >= m) {
        track('scroll_depth', { percent: m });
        return false;
      }
      return true;
    });
    ticking = false;
  });
};
window.addEventListener('scroll', onScroll, { passive: true });

// ────────── View section (IntersectionObserver) ──────────
const sectionsSeen = new Set();
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      if (sectionsSeen.has(id)) return;
      sectionsSeen.add(id);
      const index = Array.from(document.querySelectorAll('section[id], footer[id]')).indexOf(entry.target) + 1;
      track('view_section', { section_name: id, section_index: index });
    });
  },
  { threshold: 0.35 }
);
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('section[id], footer[id]').forEach((s) => sectionObserver.observe(s));
});

// ────────── FAQ open tracking ──────────
document.addEventListener('toggle', (e) => {
  const el = e.target;
  if (el.tagName !== 'DETAILS' || !el.classList.contains('faq-item')) return;
  if (!el.open) return;
  track('faq_open', { faq_question: el.dataset.faq || el.querySelector('summary')?.textContent.trim() });
}, true);
