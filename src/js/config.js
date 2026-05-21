// Configurações de tracking e integração.
// Substituir os valores `XXXXX` antes do go-live.

export const TRACKING = {
  GTM_ID: 'GTM-XXXXXXX',
  GA4_ID: 'G-XXXXXXXXXX',
  META_PIXEL_ID: 'XXXXXXXXXXXXXXX',
  LEAD_VALUE: 0,
  LEAD_CURRENCY: 'BRL',
  CAMPAIGN: '7-filtros-tst-jun-2026',
};

// Endpoint Leadlovers — confirmar com cliente.
// Formato esperado: webhook de captura externa do Leadlovers,
// tipicamente https://llapi.leadlovers.com/Webhook/RegisterLead?token=...&machineId=...
export const LEADLOVERS = {
  WEBHOOK_URL: '', // VAZIO = modo "mock", form responde sucesso sem postar de verdade
  TIMEOUT_MS: 8000,
};

export const CONSENT = {
  STORAGE_KEY: 'rss-consent',
};

// Links externos usados após conversão.
// VAZIO = botão fica oculto até cliente fornecer.
export const LINKS = {
  WHATSAPP_GROUP: '', // ex: 'https://chat.whatsapp.com/XXXXXX'
};

// Datas das sessões — usadas pro download .ics e countdown
export const SESSIONS = [
  { date: '2026-06-08T20:00:00-03:00', title: 'Sessão I — Recurso de Revista' },
  { date: '2026-06-10T20:00:00-03:00', title: 'Sessão II — Agravo de Instrumento e Agravo Interno' },
  { date: '2026-06-12T20:00:00-03:00', title: 'Sessão III — Memoriais e Sustentação Oral' },
  { date: '2026-06-15T20:00:00-03:00', title: 'Sessão IV — Embargos · RE · Reclamação · Estratégia' },
];

window.__RSS = { TRACKING, LEADLOVERS, CONSENT, LINKS, SESSIONS };
