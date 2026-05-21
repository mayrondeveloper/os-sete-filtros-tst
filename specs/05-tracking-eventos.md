# 05 · Tracking e eventos

Implementação concreta de Google Tag Manager + GA4 + Meta Pixel para esta LP. Para princípios gerais, ver a skill [`web-tracking-pixel-ga4-gtm`](../.claude/skills/web-tracking-pixel-ga4-gtm/SKILL.md).

## Identificadores

| Sigla | Valor | Origem |
|---|---|---|
| `GTM_ID` | **a fornecer** (`GTM-XXXXXXX`) | Cliente |
| `GA4_ID` | **a fornecer** (`G-XXXXXXXXXX`) | Cliente |
| `META_PIXEL_ID` | **a fornecer** (`XXXXXXXXXXXXXXX`) | Cliente |

**Pendência crítica** para go-live (ver [AGENTS.md §10](../AGENTS.md)).

Armazenar em `src/js/config.js`:
```js
export const TRACKING = {
  GTM_ID: 'GTM-XXXXXXX',
  GA4_ID: 'G-XXXXXXXXXX',
  META_PIXEL_ID: 'XXXXXXXXXXXXXXX',
  LEAD_VALUE: 0,
  LEAD_CURRENCY: 'BRL',
};
```

Em produção, substituir via build (env var) ou substituição estática do `dist/index.html`.

## Estratégia

**GTM é o único snippet no HTML.** GA4 e Meta Pixel são configurados dentro do GTM, não direto no código. Isso permite que marketing ajuste tags sem deploy.

## Snippets no HTML

### `<head>` — primeiro de tudo

```html
<script>
  // Consent Mode v2 — default denied antes de tudo
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
  });
</script>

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

### Após `<body>`

```html
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
```

## Eventos a disparar

Lista exata, na ordem em que devem aparecer no DebugView ao testar.

### `page_view` (auto pelo GA4)
- Dispara: `gtm.js` carregou
- Parâmetros: `page_location`, `page_title`, `page_referrer`, `language`

### `view_section`
- Quando: cada `<section>` entra na viewport (IntersectionObserver, `threshold: 0.4`)
- Disparar apenas uma vez por seção por sessão (Set para deduplicar)
- Parâmetros:
  - `section_name`: id da section (ex: `programacao`)
  - `section_index`: 1–13

### `scroll_depth`
- Quando: usuário atinge 25%, 50%, 75%, 100% da página
- Cada threshold dispara uma vez
- Parâmetros: `percent` (25 / 50 / 75 / 100)

### `click_cta`
- Quando: clique em qualquer elemento com `data-cta`
- Parâmetros:
  - `cta_label`: texto do CTA (ex: "Garantir minha vaga")
  - `cta_location`: `hero` / `programacao` / `sticky-mobile` / `inscricao-final`

### `form_start`
- Quando: primeiro `focusin` em qualquer campo dos forms
- Por form (um `started=true` flag por form)
- Parâmetros:
  - `form_id`: `inscricao-principal` ou `inscricao-final`
  - `form_position`: `hero` ou `final`

### `form_field_error`
- Quando: validação falha em um campo após blur ou submit
- Parâmetros:
  - `form_id`, `field_name`, `error_type` (`empty` / `format` / `typo` / `consent_missing`)

### `form_submit`
- Quando: submit click, antes do POST
- Parâmetros: `form_id`, `form_position`

### `generate_lead` ⭐ CONVERSÃO PRINCIPAL
- Quando: **backend (Leadlovers) confirmou** que o lead foi salvo
- Parâmetros:
  - `form_id`, `form_position`
  - `value`: `0`
  - `currency`: `BRL`
  - UTMs (replicar do form pra atribuição)
- No GTM, esta tag dispara:
  - GA4 Event `generate_lead`
  - Meta Pixel `Lead` (com `value` e `currency`)
  - Google Ads conversion (se houver) — adicionar tag depois

### `form_submit_error`
- Quando: backend retornou erro
- Parâmetros: `form_id`, `error_message`

### `faq_open`
- Quando: `<details>` é expandido (event `toggle`, `details.open === true`)
- Parâmetros: `faq_question` (texto do `<summary>`)

## Captura de UTMs

Implementação em `src/js/tracking.js` (executar no `DOMContentLoaded`):

```js
const params = new URL(location.href).searchParams;
const utms = {
  utm_source: params.get('utm_source') || '(direct)',
  utm_medium: params.get('utm_medium') || '(none)',
  utm_campaign: params.get('utm_campaign') || '(none)',
  utm_content: params.get('utm_content') || '',
  utm_term: params.get('utm_term') || '',
};
sessionStorage.setItem('utms', JSON.stringify(utms));

// Preencher hidden inputs em todos os forms
document.querySelectorAll('form[data-track]').forEach(form => {
  Object.entries(utms).forEach(([k, v]) => {
    const el = form.querySelector(`input[name="${k}"]`);
    if (el) el.value = v;
  });
  const ref = form.querySelector('input[name="referrer"]');
  if (ref) ref.value = document.referrer;
  const lp = form.querySelector('input[name="landing_page"]');
  if (lp) lp.value = location.pathname;
});
```

## Configuração no GTM (passo a passo para marketing)

1. **Criar container** `russomanoeducacao.com.br` (se ainda não existe)
2. **Variables → Built-in**: habilitar `Page URL`, `Page Path`, `Page Title`, `Referrer`, `Click Element`, `Form Element`
3. **Variables → User-Defined** (Data Layer Variables):
   - `dlv.form_id`
   - `dlv.form_position`
   - `dlv.cta_label`
   - `dlv.cta_location`
   - `dlv.percent`
   - `dlv.section_name`
   - `dlv.section_index`
   - `dlv.faq_question`
   - `dlv.utm_source`, `dlv.utm_medium`, `dlv.utm_campaign`, `dlv.utm_content`, `dlv.utm_term`
   - `dlv.error_message`
4. **Triggers → Custom Event**:
   - `ce - generate_lead`
   - `ce - form_submit`
   - `ce - form_start`
   - `ce - click_cta`
   - `ce - scroll_depth`
   - `ce - view_section`
   - `ce - faq_open`
5. **Tags**:
   - **GA4 Configuration** — Measurement ID = `G-XXXXXXXXXX`, trigger `All Pages`
   - **GA4 Event - generate_lead** — `Event Name: generate_lead`, params: `value=0`, `currency=BRL`, todos UTMs como dimensões, trigger `ce - generate_lead`
   - **GA4 Event - form_start** — trigger `ce - form_start`
   - **GA4 Event - click_cta** — trigger `ce - click_cta`
   - **GA4 Event - scroll_depth** — trigger `ce - scroll_depth`
   - **Meta Pixel Base** — código completo do Pixel, trigger `All Pages`
   - **Meta Pixel Event - Lead** — código `fbq('track', 'Lead', { value: 0, currency: 'BRL' });`, trigger `ce - generate_lead`

## Consent banner (LGPD)

Banner aparece no primeiro acesso. Estado salvo em `localStorage.consent` (`all` / `essential`).

**Estados:**
- `unset` → banner visível, Consent Mode `denied`
- `all` → banner oculto, Consent Mode `granted` (analytics + ads)
- `essential` → banner oculto, Consent Mode permanece `denied` para analytics/ads

```js
// src/js/consent.js
const STORAGE_KEY = 'rss-consent';
const banner = document.getElementById('consent-banner');

const stored = localStorage.getItem(STORAGE_KEY);
if (!stored) banner.classList.remove('hidden');

function grantAll() {
  gtag('consent', 'update', {
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
    analytics_storage: 'granted',
  });
  localStorage.setItem(STORAGE_KEY, 'all');
  banner.classList.add('hidden');
  dataLayer.push({ event: 'consent_granted', consent_choice: 'all' });
}

function declineNonEssential() {
  localStorage.setItem(STORAGE_KEY, 'essential');
  banner.classList.add('hidden');
  dataLayer.push({ event: 'consent_denied', consent_choice: 'essential' });
}

document.getElementById('consent-accept').addEventListener('click', grantAll);
document.getElementById('consent-decline').addEventListener('click', declineNonEssential);
```

**Copy do banner:**
> Usamos cookies para medir performance da página e personalizar anúncios. Veja nossa [Política de Privacidade](/privacidade).
> [Apenas necessários] [Aceitar todos]

## Métricas a acompanhar no GA4

Criar conversão **`generate_lead`** como conversão principal. Dashboards a montar (Looker Studio ou GA4 Explorations):

- **Funil:** `page_view` → `form_start` → `form_submit` → `generate_lead`
- **CR por UTM source / medium / campaign**
- **Scroll depth distribuição** (proxy de engagement)
- **CTA performance** por `cta_location` (qual CTA converte mais)
- **Form abandonment:** `form_start` sem `generate_lead` → revisar campo culpado via `form_field_error`

## Debug obrigatório antes do go-live

1. **GTM Preview Mode** — abrir, navegar pela página inteira, submeter form de teste, conferir cada tag disparando com parâmetros corretos
2. **Meta Pixel Helper** (extensão Chrome) — `PageView` no load, `Lead` no submit, sem warnings
3. **GA4 DebugView** — modo debug ativado (`?debug_mode=true` ou via Tag Assistant), eventos chegam em < 5s com todos os params

## Limites e considerações

- **iOS Safari ITP** derruba ~15-30% dos eventos client-side. Considerar **server-side tagging** (sGTM em Cloud Run) na v2. Para MVP é aceitável.
- **AdBlock** pode bloquear o GTM. Não há solução perfeita pra MVP — server-side resolve parcialmente.
- **Privacy Sandbox** do Google: GA4 já preparado, sem ação necessária ainda.

## Pendências

- [ ] GTM_ID do cliente
- [ ] GA4_ID do cliente (criar nova propriedade GA4 se ainda não existir)
- [ ] META_PIXEL_ID (criar Pixel na Business Manager da Russomano se ainda não existir)
- [ ] Acesso de marketing ao GTM pra configurar tags
- [ ] Validar Política de Privacidade contempla cookies analytics + advertising
