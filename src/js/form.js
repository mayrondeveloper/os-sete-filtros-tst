// Validação, máscaras, submit dos forms.

import { LEADLOVERS, TRACKING, LINKS, SESSIONS } from './config.js';
import { track } from './tracking.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TYPO_DOMAINS = {
  'gmial.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'gmil.com': 'gmail.com',
  'hotmial.com': 'hotmail.com',
  'hotmai.com': 'hotmail.com',
  'outlok.com': 'outlook.com',
  'yaho.com': 'yahoo.com',
  'yhaoo.com': 'yahoo.com',
};

// ────────── máscara whatsapp ──────────
function maskWhatsapp(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0,2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0,2)}) ${digits.slice(2,6)}-${digits.slice(6)}`;
  return `(${digits.slice(0,2)}) ${digits.slice(2,7)}-${digits.slice(7)}`;
}

document.querySelectorAll('input[name="whatsapp"]').forEach((input) => {
  input.addEventListener('input', (e) => {
    e.target.value = maskWhatsapp(e.target.value);
  });
});

// ────────── validação ──────────
function validateField(form, name) {
  const input = form.querySelector(`[name="${name}"]`);
  if (!input) return { valid: true };
  const value = input.value.trim();

  switch (name) {
    case 'nome': {
      if (!value) return { valid: false, msg: 'Informe seu nome completo.', code: 'empty' };
      if (value.length < 3) return { valid: false, msg: 'Nome muito curto.', code: 'short' };
      if (value.split(/\s+/).filter(Boolean).length < 2) {
        return { valid: false, msg: 'Por favor, informe nome e sobrenome.', code: 'incomplete' };
      }
      return { valid: true };
    }
    case 'email': {
      if (!value) return { valid: false, msg: 'Informe seu melhor e-mail.', code: 'empty' };
      if (!EMAIL_RE.test(value)) return { valid: false, msg: 'Confira o e-mail digitado.', code: 'format' };
      const domain = value.split('@')[1].toLowerCase();
      if (TYPO_DOMAINS[domain]) {
        const suggest = value.replace(domain, TYPO_DOMAINS[domain]);
        return { valid: false, msg: `Você quis dizer ${suggest}?`, code: 'typo', suggest };
      }
      return { valid: true };
    }
    case 'whatsapp': {
      if (!value) return { valid: false, msg: 'Informe seu WhatsApp com DDD.', code: 'empty' };
      const digits = value.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 11) {
        return { valid: false, msg: 'WhatsApp incompleto. Use (DDD) 9 9999-9999.', code: 'format' };
      }
      return { valid: true };
    }
    case 'consent_marketing': {
      return input.checked
        ? { valid: true }
        : { valid: false, msg: 'É necessário aceitar para receber os acessos.', code: 'unchecked' };
    }
    default:
      return { valid: true };
  }
}

function showError(form, name, result) {
  const input = form.querySelector(`[name="${name}"]`);
  const errEl = form.querySelector(`[data-error-for="${name}"]`);
  if (!input || !errEl) return;
  if (result.valid) {
    input.classList.remove('field-error');
    input.setAttribute('aria-invalid', 'false');
    errEl.classList.add('hidden');
    errEl.textContent = '';
    return;
  }
  input.classList.add('field-error');
  input.setAttribute('aria-invalid', 'true');
  errEl.classList.remove('hidden');
  errEl.textContent = result.msg || 'Campo inválido';
  if (result.code === 'typo' && result.suggest) {
    errEl.innerHTML = `Você quis dizer <button type="button" data-apply-typo="${result.suggest}" class="underline text-gold-400 hover:text-gold-300"><strong>${result.suggest}</strong></button>?`;
  }
}

// click pra aplicar sugestão de typo
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-apply-typo]');
  if (!btn) return;
  const form = btn.closest('form');
  const email = form?.querySelector('input[name="email"]');
  if (email) {
    email.value = btn.dataset.applyTypo;
    showError(form, 'email', { valid: true });
  }
});

// ────────── submit handlers ──────────
document.querySelectorAll('form[data-track]').forEach((form) => {
  const formId = form.dataset.track;

  // validação on blur por campo
  form.querySelectorAll('input[name="nome"], input[name="email"], input[name="whatsapp"]').forEach((input) => {
    input.addEventListener('blur', () => {
      const result = validateField(form, input.name);
      showError(form, input.name, result);
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // honeypot — silenciar bots
    const honey = form.querySelector('input[name="website"]');
    if (honey && honey.value) {
      track('form_submit_bot_blocked', { form_id: formId });
      showSuccess(form);
      return;
    }

    // validar todos
    const fields = ['nome', 'email', 'whatsapp', 'consent_marketing'];
    let firstInvalid = null;
    for (const name of fields) {
      const result = validateField(form, name);
      showError(form, name, result);
      if (!result.valid) {
        track('form_field_error', {
          form_id: formId,
          field_name: name,
          error_type: result.code,
        });
        if (!firstInvalid) firstInvalid = name;
      }
    }
    if (firstInvalid) {
      form.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // submit
    setLoading(form, true);
    track('form_submit', {
      form_id: formId,
      form_position: form.dataset.formPosition || 'unknown',
    });

    try {
      const data = new FormData(form);
      await submitToLeadlovers(data);

      track('generate_lead', {
        form_id: formId,
        form_position: form.dataset.formPosition || 'unknown',
        value: TRACKING.LEAD_VALUE,
        currency: TRACKING.LEAD_CURRENCY,
        utm_source: data.get('utm_source'),
        utm_medium: data.get('utm_medium'),
        utm_campaign: data.get('utm_campaign'),
      });

      showSuccess(form);
    } catch (err) {
      console.error('[form] submit error', err);
      track('form_submit_error', {
        form_id: formId,
        error_message: err?.message || 'unknown',
      });
      setLoading(form, false);
      alert('Não foi possível concluir agora. Tente novamente em alguns segundos.\nSe persistir, escreva para contato@russomanoeducacao.com.br');
    }
  });
});

async function submitToLeadlovers(formData) {
  // Modo mock: sem URL → simula sucesso (útil pra dev e antes de configurar Leadlovers)
  if (!LEADLOVERS.WEBHOOK_URL) {
    console.warn('[form] LEADLOVERS.WEBHOOK_URL vazio — simulando sucesso (mock mode).');
    await new Promise((r) => setTimeout(r, 700));
    return { mocked: true };
  }

  const payload = {
    Name: formData.get('nome'),
    Email: formData.get('email'),
    Phone: '55' + formData.get('whatsapp').replace(/\D/g, ''),
    Tags: [
      'lp-7-filtros-tst',
      formData.get('adv_trabalhista') === 'sim'
        ? 'qualificacao-advogado-trabalhista'
        : 'qualificacao-nao-declarada',
    ],
    CustomFields: {
      utm_source: formData.get('utm_source'),
      utm_medium: formData.get('utm_medium'),
      utm_campaign: formData.get('utm_campaign'),
      utm_content: formData.get('utm_content'),
      form_position: formData.get('form_position'),
      lead_origem: formData.get('lead_origem'),
    },
  };

  const ctrl = new AbortController();
  const timeout = setTimeout(() => ctrl.abort(), LEADLOVERS.TIMEOUT_MS);

  try {
    const res = await fetch(LEADLOVERS.WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`leadlovers_${res.status}`);
    return await res.json().catch(() => ({}));
  } finally {
    clearTimeout(timeout);
  }
}

function setLoading(form, isLoading) {
  const btn = form.querySelector('button[type="submit"]');
  if (!btn) return;
  const def = btn.querySelector('[data-submit-default]');
  const load = btn.querySelector('[data-submit-loading]');
  const arr = btn.querySelector('[data-submit-arrow]');
  btn.disabled = isLoading;
  form.setAttribute('aria-busy', String(isLoading));
  if (def) def.classList.toggle('hidden', isLoading);
  if (load) load.classList.toggle('hidden', !isLoading);
  if (load) load.classList.toggle('flex', isLoading);
  if (arr) arr.classList.toggle('hidden', isLoading);
}

function showSuccess(form) {
  const successEl = form.querySelector('[data-form-success]');
  if (!successEl) return;
  successEl.classList.remove('hidden');
  successEl.classList.add('flex');

  // WhatsApp: revela botão apenas se link configurado
  const whatsappBtn = successEl.querySelector('[data-action="join-whatsapp"]');
  if (whatsappBtn && LINKS.WHATSAPP_GROUP) {
    whatsappBtn.href = LINKS.WHATSAPP_GROUP;
    whatsappBtn.classList.remove('hidden');
    whatsappBtn.classList.add('inline-flex');
    whatsappBtn.addEventListener('click', () => {
      track('click_post_signup', { action: 'whatsapp_group', form_id: form.dataset.track });
    });
  }

  // .ics download
  const icsBtn = successEl.querySelector('[data-action="download-ics"]');
  if (icsBtn) {
    icsBtn.addEventListener('click', () => {
      downloadICS();
      track('click_post_signup', { action: 'download_ics', form_id: form.dataset.track });
    });
  }

  form.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ────────── .ics generator ──────────
function pad(n) { return String(n).padStart(2, '0'); }

function toICSDate(iso) {
  // ISO local → UTC formatted as YYYYMMDDTHHMMSSZ
  const d = new Date(iso);
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth()+1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
}

function buildICS() {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Russomano Educacao//Os 7 Filtros do TST//PT-BR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ];
  SESSIONS.forEach((s, i) => {
    const start = new Date(s.date);
    const end = new Date(start.getTime() + 90 * 60 * 1000); // +1h30
    lines.push(
      'BEGIN:VEVENT',
      `UID:russomano-7filtros-${i+1}@russomanoeducacao.com.br`,
      `DTSTAMP:${toICSDate(new Date().toISOString())}`,
      `DTSTART:${toICSDate(start.toISOString())}`,
      `DTEND:${toICSDate(end.toISOString())}`,
      `SUMMARY:${s.title}`,
      'DESCRIPTION:Evento gratuito "Os 7 Filtros do TST" — Russomano Educação.\\nLink da sala enviado por e-mail e WhatsApp antes da sessão.',
      'LOCATION:Online',
      'STATUS:CONFIRMED',
      'END:VEVENT'
    );
  });
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

function downloadICS() {
  const ics = buildICS();
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = '7-filtros-tst.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
