---
name: web-tracking-pixel-ga4-gtm
description: Setup completo de tracking de conversão em landing pages — Google Tag Manager como orquestrador, GA4, Meta Pixel (com Conversions API/CAPI), taxonomia de eventos (page_view, form_start, generate_lead, scroll_depth, click_cta), Consent Mode v2 + LGPD, captura de UTMs, debug. Use ao instalar tags, definir eventos do dataLayer, ajustar consent banner ou debugar tracking.
---

# Tracking: GTM + GA4 + Meta Pixel

Use esta skill ao **instalar, configurar ou debugar** tags de tracking em uma landing page. Arquitetura: **GTM como único snippet no HTML**, ele dispara GA4, Meta Pixel e qualquer outra tag a partir de eventos do dataLayer.

## Por que GTM como orquestrador

- Um único snippet no HTML → todas as tags gerenciadas em uma UI sem deploy
- Marketing pode adicionar/ajustar tags sem mexer no código
- Consent Mode v2 gerenciado em um lugar
- DataLayer comum pra GA4, Meta, LinkedIn, TikTok, Google Ads, etc.

**Não** instale GA4 e Pixel direto no HTML — sempre via GTM.

## Arquitetura geral

```
                ┌─────────────┐
HTML ─ dataLayer.push(event) ─┤    GTM      ├─→ GA4 (web)
                              │  container  ├─→ Meta Pixel (web)
                              └─────────────┘   │
                                                ├─→ Google Ads
                                                └─→ ...
                                              (server-side opcional via sGTM)
```

**Server-side** (Meta CAPI, GA4 Measurement Protocol) é fortemente recomendado pra LP de lead — recupera 15-30% de eventos perdidos por iOS/AdBlock. Mais complexo (custa um Cloud Run/Fly.io). Trate como v2.

## Setup mínimo no HTML

### 1. GTM no `<head>` (o mais alto possível)

```html
<!-- Google Tag Manager -->
<script>
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-XXXXXXX');
</script>
<!-- End Google Tag Manager -->
```

### 2. GTM `<noscript>` logo após `<body>`

```html
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
```

### 3. DataLayer init **antes** do snippet do GTM (pra Consent Mode v2)

```html
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}

  // Consent Mode v2 — default DENIED até o usuário aceitar
  gtag('consent', 'default', {
    'ad_storage': 'denied',
    'ad_user_data': 'denied',
    'ad_personalization': 'denied',
    'analytics_storage': 'denied',
    'functionality_storage': 'granted',
    'security_storage': 'granted',
    'wait_for_update': 500
  });
</script>
<!-- GTM snippet vem DEPOIS -->
```

Quando o usuário aceita o banner: `gtag('consent', 'update', { ... 'granted' })`.

## Taxonomia de eventos (dataLayer)

Use **exatamente esses nomes** em todos os projetos. Padronização > criatividade.

| Evento | Quando dispara | Parâmetros |
|---|---|---|
| `page_view` | Carregamento (auto do GA4, mas push manual se SPA) | `page_path`, `page_title` |
| `view_section` | IntersectionObserver: seção entrou na viewport | `section_name`, `section_position` |
| `scroll_depth` | 25/50/75/100% da página | `percent` |
| `click_cta` | Clique em qualquer CTA primário | `cta_label`, `cta_location` (hero, mid, final, sticky) |
| `form_start` | Primeiro foco em qualquer campo do form | `form_id` |
| `form_field_error` | Validação falhou em um campo | `form_id`, `field_name`, `error_type` |
| `form_submit` | Submit clicado, antes da resposta do backend | `form_id` |
| `generate_lead` | Backend retornou sucesso (lead salvo) | `form_id`, `value`, `currency` |
| `form_submit_error` | Backend retornou erro | `form_id`, `error_message` |
| `faq_open` | FAQ item expandido | `faq_question` |
| `outbound_click` | Clique em link externo (raro em LP) | `link_url` |

### Por que `generate_lead` e não "Lead"

`generate_lead` é o **enhanced event** padrão do GA4 — vai sem mapping. No GTM, mapeie esse evento como custom event para a tag do **Meta Pixel `Lead`** (Meta exige PascalCase).

## Mapeamento GA4 ↔ Meta Pixel

| dataLayer | GA4 event | Meta Pixel event |
|---|---|---|
| `page_view` | `page_view` (auto) | `PageView` (auto da config) |
| `view_section` (hero) | `view_promotion` | `ViewContent` |
| `click_cta` | `select_promotion` | `InitiateCheckout` (não usar em LP de lead) ou custom |
| `form_start` | `form_start` | `Lead` (preview/intent) — **não recomendado**, espera o submit |
| `generate_lead` | `generate_lead` | `Lead` ← **este é o que importa** |

**Conversão principal pra otimização de anúncio:** `Lead` no Meta, `generate_lead` no GA4. Configure ambos como conversões nas plataformas.

## Snippet de evento no JS do projeto

```js
// src/js/tracking.js — wrappers

window.dataLayer = window.dataLayer || [];

export function track(event, params = {}) {
  window.dataLayer.push({ event, ...params });
}

// Page view com UTMs
const url = new URL(window.location.href);
const utms = {
  utm_source: url.searchParams.get('utm_source') || '(direct)',
  utm_medium: url.searchParams.get('utm_medium') || '(none)',
  utm_campaign: url.searchParams.get('utm_campaign') || '(none)',
  utm_content: url.searchParams.get('utm_content') || '',
  utm_term: url.searchParams.get('utm_term') || '',
};
track('page_view_enhanced', { ...utms, page_path: location.pathname });

// Persistir UTMs em sessionStorage (sobrevive ao scroll/refresh)
sessionStorage.setItem('utms', JSON.stringify(utms));

// Form events
document.querySelectorAll('form[data-track]').forEach(form => {
  const id = form.dataset.track;
  let started = false;
  form.addEventListener('focusin', () => {
    if (!started) { track('form_start', { form_id: id }); started = true; }
  }, { once: false });
});

// CTA clicks
document.querySelectorAll('[data-cta]').forEach(el => {
  el.addEventListener('click', () => {
    track('click_cta', { cta_label: el.dataset.cta, cta_location: el.dataset.ctaLocation });
  });
});

// Scroll depth
let depthMarks = [25, 50, 75, 100];
window.addEventListener('scroll', () => {
  const pct = Math.round((window.scrollY + window.innerHeight) / document.body.scrollHeight * 100);
  depthMarks = depthMarks.filter(m => {
    if (pct >= m) { track('scroll_depth', { percent: m }); return false; }
    return true;
  });
}, { passive: true });
```

## Consent banner LGPD (Brasil)

LGPD exige **opt-in explícito** antes de tracking não-essencial.

**Pattern recomendado:** banner com **2 botões** (Aceitar / Apenas necessários) + link para política. Não apenas "Aceitar" / X.

```html
<div id="consent-banner" class="fixed bottom-0 inset-x-0 z-[60] bg-navy-950 text-white p-6 hidden">
  <div class="max-w-5xl mx-auto md:flex md:items-center md:gap-6">
    <p class="text-sm flex-1">
      Usamos cookies pra medir a performance da página e personalizar anúncios.
      Veja nossa <a href="/privacidade" class="underline">Política de Privacidade</a>.
    </p>
    <div class="mt-4 md:mt-0 flex gap-3">
      <button data-consent="essential" class="btn-secondary">Apenas necessários</button>
      <button data-consent="all" class="btn-primary">Aceitar todos</button>
    </div>
  </div>
</div>

<script>
  const banner = document.getElementById('consent-banner');
  const stored = localStorage.getItem('consent');
  if (!stored) banner.classList.remove('hidden');

  banner.querySelector('[data-consent="all"]').addEventListener('click', () => {
    gtag('consent', 'update', {
      ad_storage: 'granted', ad_user_data: 'granted',
      ad_personalization: 'granted', analytics_storage: 'granted',
    });
    localStorage.setItem('consent', 'all');
    banner.classList.add('hidden');
  });
  banner.querySelector('[data-consent="essential"]').addEventListener('click', () => {
    localStorage.setItem('consent', 'essential');
    banner.classList.add('hidden');
  });
</script>
```

## Captura de UTMs no formulário

UTMs devem chegar até o CRM/email tool. Pegue na URL no pageload e cole em hidden inputs:

```html
<input type="hidden" name="utm_source" value="">
<input type="hidden" name="utm_medium" value="">
<input type="hidden" name="utm_campaign" value="">
<input type="hidden" name="utm_content" value="">
<input type="hidden" name="utm_term" value="">
<input type="hidden" name="referrer" value="">
<input type="hidden" name="landing_page" value="">

<script>
  const params = new URL(location.href).searchParams;
  ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(k => {
    const el = document.querySelector(`input[name="${k}"]`);
    if (el) el.value = params.get(k) || '';
  });
  document.querySelector('input[name="referrer"]').value = document.referrer;
  document.querySelector('input[name="landing_page"]').value = location.pathname;
</script>
```

## Tags pra configurar no GTM (checklist)

### GA4
- **GA4 Configuration**: dispara em `All Pages`, com Measurement ID `G-XXXXXXXX`
- **GA4 Event - generate_lead**: trigger custom event `generate_lead`, parâmetros do dataLayer
- **GA4 Event - scroll_depth**: trigger custom event `scroll_depth`
- **GA4 Event - click_cta**: trigger custom event `click_cta`

### Meta Pixel
- **Meta Pixel Base**: dispara em `All Pages`, Pixel ID `XXXXXXXXXXXXXXX`
- **Meta Pixel - Lead**: trigger custom event `generate_lead`, com `value` e `currency`

### Triggers customizados
Criar um para cada custom event: `generate_lead`, `form_start`, `scroll_depth`, `click_cta`, `view_section`.

### Variables
- DLV - form_id (`{{form_id}}` em events)
- DLV - cta_label
- DLV - cta_location
- DLV - percent
- DLV - utm_* (pra populer dimensões customizadas no GA4)

## Identificadores que precisam ser preenchidos

Coloque essas constantes em um único arquivo (`src/js/config.js`) ou em variáveis de ambiente do build:

```js
export const TRACKING = {
  GTM_ID: 'GTM-XXXXXXX',          // produção
  GA4_ID: 'G-XXXXXXXXXX',         // configurado dentro do GTM
  META_PIXEL_ID: 'XXXXXXXXXXXXXXX', // configurado dentro do GTM
};
```

**Atenção:** GA4 ID e Pixel ID são configurados **dentro do GTM**, não no HTML. Só o GTM ID aparece no HTML.

## Debug

Antes de subir pra produção, **verifique cada um** desses três:

1. **GTM Preview Mode** — Tag Assistant abre, recarrega a LP, navega: cada interação deve disparar a tag esperada com os parâmetros certos.
2. **Meta Pixel Helper** (extensão Chrome) — `PageView` deve disparar no load, `Lead` no submit. Sem warnings.
3. **GA4 DebugView** — modo debug ativado, eventos chegam em tempo real com todos os parâmetros.

**Sintomas comuns:**
- Tag não dispara → Trigger errado, ou Consent Mode bloqueando (verifique se aceitou o banner)
- Pixel duplicado → snippet do Pixel no HTML **E** no GTM (remova do HTML)
- `generate_lead` sem `value` → não definiu DLV no GTM
- iOS Safari sem eventos → ITP bloqueia cookies, considere CAPI/sGTM

## Server-side tracking (CAPI / sGTM) — v2

Quando vale a pena:
- Investimento em Meta Ads > R$ 3-5k/mês
- iOS é fatia relevante do tráfego
- Conversões caem >20% em iOS vs Android no GA4

Setup:
- sGTM em Cloud Run / Fly.io / DigitalOcean App ($5-10/mês)
- Apontar GA4 Measurement Protocol + Meta CAPI pra ele
- Hashear PII (email, telefone) antes de enviar (SHA-256)

Pra MVP de LP, server-side fica pra depois.

## Anti-patterns

- Snippet do GA4 **e** GA4 via GTM (dupla contagem)
- Snippet do Pixel **e** Pixel via GTM (idem)
- `gtag('event', 'Lead')` direto sem passar pelo dataLayer
- Disparar `Lead` no `form_start` (intent) — Meta otimiza pra ruído, sobe CPL
- Eventos com nomes inconsistentes (`Lead` vs `lead` vs `LEAD`)
- Não capturar UTMs (impossível atribuir campanhas depois)
- Consent banner pre-marcado como "aceitar tudo" — viola LGPD
- Sem `wait_for_update` no Consent Mode (pixel dispara antes do consent)
- Não testar no Preview/DebugView/Pixel Helper antes do go-live

## Referências cruzadas

- Para **CRO/estrutura**: [[landing-page-conversion]]
- Para **markup/build**: [[html-tailwind-stack]]
