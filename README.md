# Os 7 Filtros do TST — Landing Page · Russomano Educação

Landing page de captura para o evento gratuito "Os 7 Filtros do TST" (4 sessões ao vivo, 08–15 de junho de 2026). HTML estático + Tailwind CSS v3 + Vanilla JS, sem framework JS.

URL alvo: `russomanoeducacao.com.br/7filtros`

## Stack

- **HTML5 semântico** — uma página, single file
- **Tailwind CSS v3** com config customizado (paleta navy/dourado/burgundy, Fraunces + Inter Tight)
- **Vanilla JS** em módulos ES nativos — sem React/Vue/etc
- **GTM** como único snippet de tracking → orquestra GA4 + Meta Pixel
- **Leadlovers** como backend de captura (via webhook)

Sem bundler, sem PostCSS extra, sem hot reload exótico. Build em ~200ms.

## Rodando localmente

Requer Node 20+ (ver `.nvmrc`).

```bash
nvm use 20            # opcional, garante a versão certa
npm install
npm run dev           # serve em http://localhost:3000 com watch
```

`npm run dev` roda 3 coisas em paralelo via concurrently:
- `tailwindcss --watch` → CSS minificado em `dist/css/output.css`
- `chokidar` → copia HTML + JS + imagens para `dist/` em qualquer mudança
- `serve` → servidor estático em `:3000`

## Build de produção

```bash
npm run build
```

Gera `dist/` com:
- `index.html` (HTML)
- `css/output.css` (~40KB minify)
- `js/*.js` (módulos ES, sem bundling)
- `img/*` (assets)

`dist/` é o que sobe pro hosting.

## Deploy

Recomendado: **Cloudflare Pages**.

| Setting | Valor |
|---|---|
| Build command | `npm run build` |
| Build output | `dist` |
| Root | `/` |
| Node version | 20 |

Domínio sugerido: subdomain dedicado `7filtros.russomanoeducacao.com.br` (mais simples que reverse-proxy em path). Alternativamente, configurar `russomanoeducacao.com.br/7filtros` via rota no host principal.

## Estrutura

```
.
├── src/                    # source files
│   ├── index.html          # single page com 13 seções
│   ├── css/input.css       # @tailwind + @layer components/utilities
│   ├── js/
│   │   ├── config.js       # IDs de tracking, endpoint Leadlovers, links
│   │   ├── tracking.js     # dataLayer wrappers, UTM capture, scroll/click
│   │   ├── consent.js      # banner LGPD + Consent Mode v2
│   │   ├── form.js         # validação, máscara WhatsApp, submit Leadlovers
│   │   └── ui.js           # fade-up reveal, sticky CTA, smooth scroll
│   └── img/                # imagens (mozart .jpg + .webp, og.jpg, favicon)
├── scripts/
│   ├── build-assets.js     # copy HTML/JS/img pra dist/
│   └── gen-og.py           # gera og.jpg (1200x630) via Playwright
├── specs/                  # specs do produto (fonte de verdade)
├── .claude/skills/         # skills locais (reutilizáveis Claude Code)
├── _originals/             # assets brutos (gitignore)
├── dist/                   # build output (gitignore)
├── CLAUDE.md               # guia rápido pra Claude Code
├── AGENTS.md               # guia completo de agentes/handoff
├── tailwind.config.js      # design tokens
├── postcss.config.js
└── package.json
```

## Pendências antes do go-live

São coisas que dependem do cliente / produção e precisam ser substituídas:

### IDs de tracking ([src/js/config.js](src/js/config.js))

```js
GTM_ID: 'GTM-XXXXXXX',           // ← criar ou pegar do cliente
GA4_ID: 'G-XXXXXXXXXX',          // ← configurar dentro do GTM
META_PIXEL_ID: 'XXXXXXXXXXXXXXX', // ← configurar dentro do GTM
```

E no HTML em [src/index.html](src/index.html), o GTM snippet aparece em dois lugares (head e body noscript) — substituir `GTM-XXXXXXX`.

### Backend Leadlovers ([src/js/config.js](src/js/config.js))

```js
LEADLOVERS: {
  WEBHOOK_URL: '',  // ← URL de "Captura Externa" do Leadlovers
}
```

Hoje em **mock mode** — form responde sucesso sem postar pra lugar nenhum. Preencher antes do go-live.

### Link do grupo WhatsApp ([src/js/config.js](src/js/config.js))

```js
LINKS: {
  WHATSAPP_GROUP: '',  // ← chat.whatsapp.com/...
}
```

Usado no estado de sucesso do form ("Entrar no grupo do WhatsApp").

### Imagens

| Arquivo | Status | Notas |
|---|---|---|
| `src/img/mozart-russomano.jpg` + `.webp` | ✅ ok | Otimizada (51KB WebP) |
| `src/img/og.jpg` | ✅ ok (placeholder) | Regerável via `python3 scripts/gen-og.py` |
| `src/img/tst-brasilia.jpg` | ⚠️ a fornecer | Foto institucional do TST/Brasília — `onerror` mostra placeholder |
| `src/img/entregaveis-mockup.jpg` | ⚠️ a fornecer | Foto editorial com PDFs/laptop/materiais |
| `src/img/mozart-acao.jpg` | ⚠️ a fornecer | Mozart palestrando/em pé — não retrato formal |

Enquanto não chegarem, os placeholders editoriais aparecem no lugar (já desenhados na página).

### Copy validado

- **Quote da seção "Mozart em ação"**: inventada por mim — *"Não vou prometer milagre. Vou mostrar como o TST realmente funciona — e o que separa quem atua de quem improvisa."* Substituir por frase real do Mozart antes do ar.
- **Rodapé**: CNPJ é placeholder `XX.XXX.XXX/0001-XX` — preencher real.
- **Links legais**: `/privacidade` e `/termos` precisam apontar pra páginas reais.

## Tracking

Único snippet no HTML é o GTM. Tudo mais (GA4, Meta Pixel) é configurado **dentro do GTM**. Detalhes em [specs/05-tracking-eventos.md](specs/05-tracking-eventos.md).

Eventos custom do dataLayer:

| Evento | Quando dispara |
|---|---|
| `page_view_enhanced` | Load, com UTMs como params |
| `view_section` | Seção entra em viewport |
| `scroll_depth` | 25/50/75/100% |
| `click_cta` | Clique em qualquer `[data-cta]` |
| `form_start` | Primeiro foco em campo de form |
| `form_submit` | Submit (antes do backend) |
| `form_field_error` | Validação falha em campo |
| `generate_lead` | Backend confirmou lead salvo — **conversão principal** |
| `form_submit_error` | Backend retornou erro |
| `faq_open` | FAQ item expandido |
| `consent_granted` / `consent_denied` | LGPD banner |

No GTM, mapear `generate_lead` para GA4 `generate_lead` event + Meta Pixel `Lead` event.

## Antes do deploy

Checklist mínimo:

- [ ] GTM_ID, GA4_ID, META_PIXEL_ID preenchidos
- [ ] LEADLOVERS_WEBHOOK_URL preenchido e testado (submit real captura lead?)
- [ ] WHATSAPP_GROUP link preenchido
- [ ] CNPJ real no rodapé
- [ ] Política de Privacidade e Termos publicados
- [ ] Foto do Mozart "em ação" trocada (atualmente placeholder)
- [ ] Imagem TST/Brasília trocada
- [ ] Mockup entregáveis trocado
- [ ] Quote do Mozart validado com ele
- [ ] OG image testada em LinkedIn / WhatsApp / Twitter Inspector
- [ ] Lighthouse mobile ≥ 90 (PageSpeed Insights)
- [ ] Form testado em Chrome, Safari, Firefox
- [ ] GTM Preview confirma todos os eventos disparando
- [ ] Meta Pixel Helper sem warnings
- [ ] GA4 DebugView mostra `generate_lead` no submit

## Estrutura editorial

A página segue a direção visual **"institucional jurídico premium"**:

- Paleta navy escuro (`#0B1220`) + dourado autoridade (`#C9A961`) + burgundy accent (`#7A1F2B`)
- Tipografia: **Fraunces** (serif, headlines + numerais) + **Inter Tight** (sans, body + UI)
- Layouts assimétricos, grids editoriais, hairlines dourados, drop caps, pull-quotes
- Grain texture SVG em todas as seções
- Motion mínimo: fade-up no scroll + marquee infinito no strip do hero

Mais detalhes em [specs/03-design-system.md](specs/03-design-system.md).

## Skills locais (Claude Code)

Em [`.claude/skills/`](.claude/skills/) há três skills reutilizáveis:

- **landing-page-conversion** — princípios CRO, blueprint, copy patterns
- **html-tailwind-stack** — setup, build, padrões de markup
- **web-tracking-pixel-ga4-gtm** — GTM/GA4/Pixel, taxonomia de eventos, LGPD

Úteis pra próximas LPs do mesmo cliente.
