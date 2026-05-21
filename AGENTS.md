# AGENTS.md — Guia para agentes neste projeto

Este arquivo é a fonte de verdade para qualquer agente (Claude Code, outros LLMs, ou humanos onboarding) trabalhando neste repositório. Para um TL;DR rápido, ver [CLAUDE.md](CLAUDE.md).

## 1. Projeto

**Nome:** Página de captura "Os 7 Filtros do TST" · Russomano Educação
**Tipo:** Landing page estática single-page de captura de lead
**Objetivo de negócio:** Capturar inscrições para evento gratuito de 4 sessões ao vivo (08, 10, 12 e 15 de junho de 2026, 20h) sobre como advogados trabalhistas devem atuar no Tribunal Superior do Trabalho.
**Métrica única de sucesso:** taxa de conversão visitante → lead salvo no Leadlovers.

## 2. Quem é o usuário da página

Advogado(a) trabalhista experiente, com vivência em primeira e segunda instância, mas que ainda não atua com segurança no TST. Não é iniciante. Já leu livros, já fez cursos genéricos, e está cético com mais "conteúdo".

O que ele quer ler: **especificidade técnica + autoridade real + caminho prático.**
O que afasta: jargão de marketing ("descubra o segredo"), promessas vazias, palestrante sem credencial conectada ao tema.

Detalhes completos em [`specs/01-objetivo-publico.md`](specs/01-objetivo-publico.md).

## 3. Stack

| Camada | Escolha | Por quê |
|---|---|---|
| Markup | HTML5 semântico | Performance, SEO, acessibilidade nativa |
| Estilo | Tailwind CSS v4 (CLI) | Design system grátis, build otimizado |
| JS | Vanilla | Página simples, zero runtime |
| Interatividade | `<details>`, CSS sticky, IntersectionObserver | Sem bibliotecas |
| Build | `tailwindcss --minify` + cp HTML/JS | Sem bundler complexo |
| Tracking | GTM → GA4 + Meta Pixel | Orquestração única, gerenciado fora do código |
| Lead capture | **Leadlovers** | Stack do cliente |
| Host | A definir (Cloudflare Pages recomendado) | CDN global, build rápido, free tier |

**Não usar sem combinar:** React/Vue/Svelte/Next, jQuery, Font Awesome, libs > 30kb gzip, Play CDN do Tailwind em produção.

Decisões detalhadas em [`specs/06-stack-arquitetura.md`](specs/06-stack-arquitetura.md).

## 4. Estrutura do repo

```
pagina-captacao/
├── CLAUDE.md                 # TL;DR pra Claude Code
├── AGENTS.md                 # este arquivo (fonte completa)
├── pagina-estrutura-e-copy.docx  # briefing do cliente (não editar)
│
├── specs/                    # FONTE DE VERDADE — sempre consultar antes de codar
│   ├── 00-overview.md
│   ├── 01-objetivo-publico.md     # quem, por que, mensagem
│   ├── 02-estrutura-copy.md       # copy aprovada por seção
│   ├── 03-design-system.md        # cores, fontes, spacing, tokens Tailwind
│   ├── 04-cro-formulario.md       # form fields, validação, Leadlovers
│   ├── 05-tracking-eventos.md     # IDs, eventos, consent
│   └── 06-stack-arquitetura.md    # build, deploy, padrões
│
├── .claude/skills/           # skills LOCAIS deste projeto
│   ├── landing-page-conversion/SKILL.md
│   ├── html-tailwind-stack/SKILL.md
│   └── web-tracking-pixel-ga4-gtm/SKILL.md
│
└── src/                      # (a ser criada) código da página
    ├── index.html
    ├── css/input.css
    ├── js/{tracking,form,ui}.js
    └── img/
```

## 5. Como trabalhar aqui (workflow para agentes)

### Ao receber uma task

1. **Leia o spec relevante** antes de qualquer código. Os specs traduzem o briefing do cliente em decisões técnicas concretas.
2. **Invoque a skill apropriada** quando o tópico bater:
   - Mudou copy / estrutura → [`landing-page-conversion`](.claude/skills/landing-page-conversion/SKILL.md)
   - Mudou markup/CSS/build → [`html-tailwind-stack`](.claude/skills/html-tailwind-stack/SKILL.md)
   - Mudou tracking/pixel/eventos → [`web-tracking-pixel-ga4-gtm`](.claude/skills/web-tracking-pixel-ga4-gtm/SKILL.md)
3. **Se a task contradiz um spec**, não improvise — pergunte qual atualizar primeiro (spec ou implementação).
4. **Implemente sem inflar.** Esta página é literal: 13 seções, 1 form, 3-4 arquivos. Não invente camadas.

### Antes de marcar uma task como pronta

- [ ] Renderizou no navegador (mobile width + desktop width)
- [ ] Lighthouse mobile ≥ 90 em todas as Core Web Vitals
- [ ] Form submeteu para endpoint configurado (ou mock + log) e disparou `generate_lead`
- [ ] GTM Preview mostrou todos os eventos esperados
- [ ] Sem erros no console
- [ ] Sem warnings de acessibilidade (axe DevTools)

## 6. Convenções de código

### HTML

- Um único `<h1>` por página
- Sections com `id` semântico em kebab-case (`#inscricao`, `#programacao`, `#autoridade`)
- Toda imagem com `width`, `height`, `alt`
- Botões são `<button>`, links são `<a>` — nunca `<div onclick>`
- Atributos `data-cta`, `data-cta-location`, `data-track` para tracking, não classes

### CSS / Tailwind

- Nada de `style="..."` inline
- Nada de hex novo no HTML — sempre adicione ao `tailwind.config.js` primeiro (ver [`specs/03-design-system.md`](specs/03-design-system.md))
- Componentes recorrentes vão para `@layer components` em `input.css` (ex: `.btn-primary`)
- Spacing vertical entre seções: `py-20 md:py-28` (hero pode ser maior)
- Container padrão: `mx-auto max-w-6xl px-6 md:px-8`

### JS

- Módulos ES nativos (`<script type="module">`)
- `'use strict'` implícito
- Zero `var`, prefira `const`
- Funções pequenas e nomeadas, sem one-liners obscuros
- Tracking só via wrapper `track(event, params)` definido em `tracking.js` — nada de `dataLayer.push` espalhado

### Nomes

- Português BR em conteúdo (HTML/copy)
- Inglês em código (variáveis, funções, classes)
- IDs e classes Tailwind em inglês (`#inscricao` é uma exceção justificada por ser semântico para o usuário final via URL hash)

## 7. Tracking — referência rápida

Detalhes em [`specs/05-tracking-eventos.md`](specs/05-tracking-eventos.md) e na skill [`web-tracking-pixel-ga4-gtm`](.claude/skills/web-tracking-pixel-ga4-gtm/SKILL.md).

| Evento | Quando | Tag GTM dispara |
|---|---|---|
| `page_view` | Carregamento | GA4 (auto), Meta `PageView` (auto) |
| `view_section` | Seção entra na viewport | — |
| `click_cta` | Clique em qualquer CTA | — |
| `form_start` | Primeiro foco no form | — |
| `form_submit` | Antes do POST pro backend | — |
| `generate_lead` | **Backend confirmou lead** | GA4 `generate_lead`, Meta `Lead` |
| `scroll_depth` | 25/50/75/100% | — |
| `faq_open` | Pergunta expandida | — |

IDs (a preencher quando cliente fornecer):
- `GTM_ID`: `GTM-XXXXXXX`
- `GA4_ID`: `G-XXXXXXXXXX` (dentro do GTM)
- `META_PIXEL_ID`: `XXXXXXXXXXXXXXX` (dentro do GTM)

## 8. LGPD / legal

- Banner de consent **sempre** opt-in explícito (Aceitar todos / Apenas necessários)
- Consent Mode v2 com `default: denied` para `ad_*` e `analytics_storage`
- Rodapé com: CNPJ, link Política de Privacidade, link Termos de Uso, contato
- Checkbox de aceite no form **não pré-marcado**
- Dados pessoais nos hidden inputs (UTM, referrer) são OK; mas nada de cookie de tracking antes do consent

## 9. Roadmap (status atual)

- [x] Briefing do cliente recebido (docx)
- [x] Skills locais escritas (`landing-page-conversion`, `html-tailwind-stack`, `web-tracking-pixel-ga4-gtm`)
- [x] CLAUDE.md + AGENTS.md
- [x] Specs do projeto
- [ ] Identidade visual final (validar paleta/fontes com cliente)
- [ ] IDs de tracking (cliente fornecer GTM_ID, GA4_ID, META_PIXEL_ID)
- [ ] Endpoint Leadlovers (cliente fornecer URL/método)
- [ ] Foto profissional do Mozart Victor Russomano (cliente fornecer)
- [ ] Política de Privacidade e Termos (cliente fornecer)
- [ ] Implementação da página (`src/`)
- [ ] Testes QA mobile + desktop
- [ ] Deploy em staging
- [ ] Validação GTM Preview + Pixel Helper + GA4 DebugView
- [ ] Go-live em russomanoeducacao.com.br/7filtros

## 10. Pontos abertos com o cliente (precisamos antes de programar)

1. **Endpoint Leadlovers** — qual URL/método (webhook? embed form? API)? credenciais?
2. **GTM container ID** — já existe um pra Russomano Educação? Criamos um novo só pra essa LP?
3. **Foto profissional** do Mozart Victor Russomano em alta resolução
4. **CNPJ + endereço fiscal completo** da Russomano Educação
5. **URLs de Política de Privacidade e Termos** (existem? criamos?)
6. **Domínio/path final** — confirmação de `russomanoeducacao.com.br/7filtros` ou subdomínio dedicado
7. **Página de obrigado** — destino após submit (mesma página com mensagem? `/obrigado`? redirect pra grupo WhatsApp?)
