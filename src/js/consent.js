// Banner LGPD com Consent Mode v2.
// Mostra se nenhum consent decidido. Esconde ao escolher e mantém em localStorage.

import { CONSENT } from './config.js';
import { track } from './tracking.js';

const banner = document.getElementById('consent-banner');
const btnAccept = document.getElementById('consent-accept');
const btnDecline = document.getElementById('consent-decline');

if (!banner || !btnAccept || !btnDecline) {
  console.warn('[consent] elementos ausentes');
} else {
  const stored = (() => { try { return localStorage.getItem(CONSENT.STORAGE_KEY); } catch { return null; } })();

  if (!stored) {
    // pequeno delay pra não disparar imediatamente no load
    setTimeout(() => banner.classList.add('visible'), 800);
  } else if (stored === 'all') {
    grant();
  }

  btnAccept.addEventListener('click', () => {
    grant();
    persist('all');
    track('consent_granted', { consent_choice: 'all' });
  });

  btnDecline.addEventListener('click', () => {
    persist('essential');
    track('consent_denied', { consent_choice: 'essential' });
  });
}

function grant() {
  if (typeof window.gtag !== 'function') {
    window.gtag = function(){ window.dataLayer.push(arguments); };
  }
  window.gtag('consent', 'update', {
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
    analytics_storage: 'granted',
  });
}

function persist(value) {
  try { localStorage.setItem(CONSENT.STORAGE_KEY, value); } catch {}
  banner?.classList.remove('visible');
}
