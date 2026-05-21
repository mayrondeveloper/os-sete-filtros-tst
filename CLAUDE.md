# CLAUDE.md — Página de Captura · Russomano Educação

> Guia rápido para o Claude Code neste projeto. **Fonte completa: [AGENTS.md](AGENTS.md).**

## Contexto em 1 minuto

- **Produto:** "Os 7 Filtros do TST" — evento gratuito, 4 sessões ao vivo (08–15/06/2026, 20h)
- **Público:** advogados trabalhistas experientes que querem atuar como especialistas no TST
- **Marca:** Russomano Educação · institucional, jurídico, premium (navy + dourado, serif Fraunces)
- **URL alvo:** russomanoeducacao.com.br/7filtros
- **Objetivo único da página:** capturar lead (nome, e-mail, WhatsApp) no Leadlovers

## Stack (não negociável sem combinar)

- HTML estático semântico + Tailwind CSS v4 (CLI build, **nunca Play CDN em prod**)
- Vanilla JS para o que CSS não resolve (form, máscaras, tracking, FAQ via `<details>`)
- **Sem React/Vue/Svelte/Next.** Alpine.js só se algo crescer e justificar.
- Tracking: GTM como único snippet no HTML → orquestra GA4 + Meta Pixel
- Backend de lead: **Leadlovers** (endpoint a confirmar — ver [specs/04-cro-formulario.md](specs/04-cro-formulario.md))

## Antes de qualquer trabalho neste repo

1. **Leia os specs** em [`specs/`](specs/) — eles são a fonte de verdade do produto.
2. **Use as skills locais** em [`.claude/skills/`](.claude/skills/):
   - `landing-page-conversion` — princípios e estrutura
   - `html-tailwind-stack` — setup e padrões de markup
   - `web-tracking-pixel-ga4-gtm` — GTM/GA4/Pixel
3. **Não copie copy do docx direto.** A copy aprovada está em [`specs/02-estrutura-copy.md`](specs/02-estrutura-copy.md).

## Regras curtas

- Toda CTA aponta para `#inscricao` (a âncora do form principal). Nunca múltiplos destinos.
- Cores e tipografia **só** via tokens do `tailwind.config.js` (definidos em [`specs/03-design-system.md`](specs/03-design-system.md)). Sem hex inline no HTML.
- Acessibilidade AA mínima. Foco visível obrigatório.
- LCP < 2.5s no mobile. Imagens em WebP, fontes com `display: swap`, GTM async.
- Eventos de tracking seguem a taxonomia da skill `web-tracking-pixel-ga4-gtm` — não invente nomes novos.
- Mobile-first. Sticky CTA no rodapé do mobile.

## Estrutura do repo (planejada)

```
.
├── CLAUDE.md            # este arquivo
├── AGENTS.md            # guia completo (humanos + agentes)
├── specs/               # fonte de verdade do produto
│   ├── 00-overview.md
│   ├── 01-objetivo-publico.md
│   ├── 02-estrutura-copy.md
│   ├── 03-design-system.md
│   ├── 04-cro-formulario.md
│   ├── 05-tracking-eventos.md
│   └── 06-stack-arquitetura.md
├── .claude/skills/      # skills locais deste projeto
├── src/                 # (a criar) HTML, CSS Tailwind, JS
└── pagina-estrutura-e-copy.docx  # briefing original do cliente
```

## Quando estiver em dúvida

- Sobre copy → [`specs/02-estrutura-copy.md`](specs/02-estrutura-copy.md)
- Sobre visual → [`specs/03-design-system.md`](specs/03-design-system.md)
- Sobre form/lead → [`specs/04-cro-formulario.md`](specs/04-cro-formulario.md)
- Sobre eventos/pixels → [`specs/05-tracking-eventos.md`](specs/05-tracking-eventos.md)
- Sobre build/deploy → [`specs/06-stack-arquitetura.md`](specs/06-stack-arquitetura.md)
- Sobre como agentes devem trabalhar aqui → [`AGENTS.md`](AGENTS.md)
