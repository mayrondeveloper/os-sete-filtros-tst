# 06 · Stack e arquitetura

Detalhes técnicos de build, hosting e organização de arquivos. Para princípios gerais, ver a skill [`html-tailwind-stack`](../.claude/skills/html-tailwind-stack/SKILL.md).

## Decisões de stack

| Camada | Escolha | Justificativa |
|---|---|---|
| Markup | HTML5 semântico | Performance, SEO, acessibilidade nativa |
| Estilo | **Tailwind v4 CLI** | Build CSS minificado em < 1s; sem runtime |
| JS | **Vanilla ES modules** | Form, máscaras, IntersectionObserver, scroll depth |
| Interatividade | `<details>` nativo + IntersectionObserver | Zero biblioteca para FAQ/animação |
| Build | npm scripts (sem Webpack/Vite) | Simplicidade — é literalmente cópia + tailwind |
| Hosting | **Cloudflare Pages** (recomendado) | CDN global, deploys < 30s, free tier, custom domain |
| DNS | Cliente | `russomanoeducacao.com.br/7filtros` exige reverse proxy ou rota dedicada |
| Lead capture | **Leadlovers** via webhook | Stack do cliente |
| Tracking | **GTM** | Único snippet, GA4 + Pixel configurados via UI |

## Estrutura de arquivos (final, após implementação)

```
pagina-captacao/
├── CLAUDE.md
├── AGENTS.md
├── pagina-estrutura-e-copy.docx
├── package.json
├── package-lock.json
├── tailwind.config.js
├── .gitignore
├── .nvmrc                       # node version pin (v20)
│
├── specs/                       # fonte de verdade do produto
│   ├── 00-overview.md
│   ├── 01-objetivo-publico.md
│   ├── 02-estrutura-copy.md
│   ├── 03-design-system.md
│   ├── 04-cro-formulario.md
│   ├── 05-tracking-eventos.md
│   └── 06-stack-arquitetura.md
│
├── .claude/skills/              # skills locais
│   ├── landing-page-conversion/SKILL.md
│   ├── html-tailwind-stack/SKILL.md
│   └── web-tracking-pixel-ga4-gtm/SKILL.md
│
├── src/
│   ├── index.html               # toda a página em um arquivo
│   ├── css/
│   │   └── input.css            # @import tailwind + customizações
│   ├── js/
│   │   ├── config.js            # IDs de tracking, endpoint Leadlovers
│   │   ├── tracking.js          # dataLayer wrappers, UTM capture, scroll/click events
│   │   ├── consent.js           # banner LGPD + Consent Mode update
│   │   ├── form.js              # validação, máscaras, submit → Leadlovers
│   │   └── ui.js                # IntersectionObserver, sticky CTA, FAQ tracking
│   └── img/
│       ├── og.jpg               # 1200x630 Open Graph
│       ├── favicon.svg
│       ├── mozart-russomano.webp # foto do palestrante (a fornecer)
│       └── ...
│
└── dist/                        # build output — gitignore
    ├── index.html
    ├── css/output.css
    ├── js/...
    └── img/...
```

## `package.json`

```json
{
  "name": "russomano-7-filtros-tst",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "concurrently -k -n css,html,serve -c yellow,cyan,green \"npm:dev:css\" \"npm:dev:html\" \"npm:dev:serve\"",
    "dev:css": "tailwindcss -i src/css/input.css -o dist/css/output.css --watch",
    "dev:html": "chokidar 'src/**/*.{html,js}' 'src/img/**' -c 'npm run build:assets'",
    "dev:serve": "serve dist -p 3000 -l 3000",
    "build:assets": "mkdir -p dist/js dist/img && cp src/index.html dist/ && cp -r src/js/* dist/js/ && cp -r src/img/* dist/img/ 2>/dev/null || true",
    "build:css": "tailwindcss -i src/css/input.css -o dist/css/output.css --minify",
    "build": "rm -rf dist && npm run build:assets && npm run build:css",
    "preview": "serve dist -p 3000"
  },
  "devDependencies": {
    "@tailwindcss/cli": "^4.0.0",
    "@tailwindcss/forms": "^0.5.0",
    "@tailwindcss/typography": "^0.5.0",
    "chokidar-cli": "^3.0.0",
    "concurrently": "^9.0.0",
    "serve": "^14.0.0",
    "tailwindcss": "^4.0.0"
  }
}
```

> Versões exatas devem ser fixadas quando o `npm install` rodar. As listadas são mínimos compatíveis na época do plan.

## Comandos do dia-a-dia

| Comando | O que faz |
|---|---|
| `npm install` | Instala deps |
| `npm run dev` | Watch + serve em `localhost:3000` |
| `npm run build` | Build de produção em `dist/` |
| `npm run preview` | Serve o `dist/` pra inspeção final |

## `.gitignore`

```
node_modules/
dist/
.DS_Store
.env
.env.local
*.log
```

## `.nvmrc`

```
20
```

## Performance — targets

| Métrica | Meta | Como atingir |
|---|---|---|
| LCP | < 2.5s mobile | Hero image WebP + `fetchpriority="high"`, fontes `display: swap`, CSS crítico inline opcional |
| FID / INP | < 100ms | JS mínimo, sem libs pesadas |
| CLS | < 0.1 | `width`/`height` em todas imagens, `font-display: swap` controlado |
| Total Page Size | < 500kb gz | Tailwind purged, imagens otimizadas, fontes só 2 famílias |
| HTML size | < 100kb gz | Single page mas com whitespace agressivamente eliminado em build |

## Hospedagem — fluxo Cloudflare Pages

1. Push do repo pro GitHub
2. Connect ao Cloudflare Pages
3. Build settings:
   - Build command: `npm run build`
   - Build output: `dist`
   - Root: `/`
   - Node version: 20
4. Variáveis de ambiente (futuro, quando UTM/IDs forem por ambiente):
   - `GTM_ID`
   - `LEADLOVERS_WEBHOOK_URL`
5. Custom domain — opções pra `/7filtros`:
   - Subdomínio dedicado: `7filtros.russomanoeducacao.com.br` (mais simples)
   - Path no domínio principal: `russomanoeducacao.com.br/7filtros` (exige reverse proxy no host principal, ou rota dedicada se o site principal estiver em Cloudflare também)

**Recomendação:** começar com subdomínio se for prático. Path bonito vale o esforço de reverse proxy somente se o cliente fizer questão.

## Deploy preview por branch

Cloudflare Pages cria preview para cada branch. Útil pra testes antes de merge na `main` (que vai pra produção).

## Como rodar localmente — primeira vez

```bash
cd /Users/mayron/Projects/Russomano/pagina-captacao
nvm use 20            # ou: node -v deve ser >= 20
npm install
npm run dev
# abre http://localhost:3000
```

## Verificação pré-deploy (checklist)

- [ ] `npm run build` rodou sem erros
- [ ] `npm run preview` abriu e tudo renderizou
- [ ] Lighthouse mobile ≥ 90 em todas as Core Web Vitals
- [ ] axe DevTools sem violations sérias
- [ ] Form submete e retorna sucesso (mock ou real Leadlovers staging)
- [ ] GTM Preview disparou todas as tags esperadas
- [ ] Meta Pixel Helper sem warnings
- [ ] GA4 DebugView mostrou `generate_lead` no submit
- [ ] Testado em Chrome, Safari, Firefox; mobile (iOS Safari + Chrome Android)
- [ ] Open Graph aparece corretamente no LinkedIn / WhatsApp / Facebook (debug tools)
- [ ] Política de Privacidade e Termos linkados
- [ ] Consent banner aparece em modo anônimo, desaparece após escolha

## Próximos passos (após primeiro deploy)

Não fazer no MVP, anotar para depois:

- **Server-side GTM** se Meta Ads escalar > R$ 3k/mês
- **A/B testing** com Cloudflare Workers ou Optimize (deprecado, alternativa: GrowthBook, PostHog)
- **Página de obrigado** dedicada com upsell pra grupo WhatsApp
- **E-mail de confirmação automático** (Leadlovers já faz, mas validar copy)
- **Pixel TikTok / LinkedIn** se canais forem ativados
- **PWA** se evento virar recorrente (instalável como app)
