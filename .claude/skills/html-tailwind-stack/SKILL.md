---
name: html-tailwind-stack
description: Setup, estrutura de pastas, build, fontes, ícones e padrões para projetos de landing page em HTML estático + Tailwind CSS puro (sem React/Vue/Svelte). Use ao iniciar um projeto novo de LP estática, configurar o build, definir tipografia/cores ou revisar markup HTML+Tailwind.
---

# HTML + Tailwind Stack (puro)

Use esta skill ao **iniciar, configurar, construir ou revisar** um projeto de landing page estática que usa **HTML semântico + Tailwind CSS** sem framework JS. Foco em LP de captura, mas vale pra qualquer site estático single-page.

## Por que essa stack

| Vantagem | Trade-off |
|---|---|
| Zero runtime JS = LCP excelente | Sem componentização (copy-paste de HTML) |
| Build em segundos | Sem hot reload sofisticado (usa `--watch`) |
| Deploy em qualquer static host | Sem SSR (não importa pra LP) |
| Tailwind dá design system grátis | Classes longas no HTML |
| Vanilla JS pra interatividade pontual | Não escala pra app complexo |

**Quando NÃO usar:** SPA, dashboard, qualquer coisa com estado complexo, autenticação, rotas. Pra esses, Next/Astro/SvelteKit.

## Setup inicial

### 1. Inicializar projeto

```bash
mkdir -p src/{css,js,img} dist
npm init -y
npm install -D tailwindcss @tailwindcss/cli @tailwindcss/forms @tailwindcss/typography
```

Use **Tailwind v4** (CLI standalone). Não use o Play CDN em produção — adiciona ~300kb e atrasa o LCP.

### 2. Estrutura de pastas recomendada

```
projeto/
├── src/
│   ├── index.html           # markup
│   ├── css/
│   │   └── input.css        # @import "tailwindcss"; + customização
│   ├── js/
│   │   ├── tracking.js      # GTM/GA4/Meta — carregado primeiro
│   │   ├── form.js          # submit + máscaras + validação
│   │   └── ui.js            # FAQ accordion, smooth scroll, sticky CTA
│   └── img/
│       ├── hero.webp
│       └── og.jpg           # 1200x630 pra compartilhamento
├── dist/                    # build output (gitignore)
│   ├── index.html
│   ├── css/output.css
│   └── ...
├── package.json
├── tailwind.config.js       # ou tailwind.config.ts
├── .gitignore
└── README.md
```

### 3. `package.json` scripts

```json
{
  "scripts": {
    "dev": "concurrently \"npm:dev:css\" \"npm:dev:serve\"",
    "dev:css": "tailwindcss -i src/css/input.css -o dist/css/output.css --watch",
    "dev:serve": "npx serve dist -p 3000",
    "build:css": "tailwindcss -i src/css/input.css -o dist/css/output.css --minify",
    "build:html": "cp src/index.html dist/index.html && cp -r src/img dist/",
    "build:js": "cp -r src/js dist/",
    "build": "rm -rf dist && mkdir -p dist && npm run build:html && npm run build:js && npm run build:css"
  }
}
```

Para algo mais sofisticado (HTML includes, minify HTML, inline crítico), considere [Eleventy (11ty)](https://www.11ty.dev/) — adiciona ~30 linhas de config e dá partials. Mas pra single-page, o approach acima é suficiente.

### 4. `tailwind.config.js`

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js}'],
  theme: {
    extend: {
      colors: {
        // sobrescreva no spec do projeto
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      maxWidth: {
        prose: '65ch',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
```

### 5. `src/css/input.css`

```css
@import "tailwindcss";

@layer base {
  html { scroll-behavior: smooth; }
  body { @apply font-sans antialiased; }
  h1, h2, h3 { @apply font-serif tracking-tight; }
  /* respeitar usuários que preferem menos movimento */
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
  }
}

@layer components {
  .btn-primary {
    @apply inline-flex items-center justify-center gap-2 rounded-full px-8 py-4
           font-semibold tracking-wide transition-all
           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2;
  }
  /* defina variants no spec do projeto */
}
```

## Fontes (carregamento performático)

Use Google Fonts via `<link rel="preconnect">` + `font-display: swap`. Ou self-host em `src/fonts/` pra evitar request externo.

```html
<head>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
```

**Regra:** no máximo 2 famílias, no máximo 4 pesos no total. Cada peso extra = ~30kb.

## Ícones (sem fonte de ícone)

**Recomendado:** [Lucide](https://lucide.dev/) ou [Phosphor](https://phosphoricons.com/) como SVG inline.

- **Inline SVG no HTML** quando o ícone aparece 1-2 vezes
- **`<svg><use href="#icon-name">`** quando se repete (defina o `<symbol>` uma vez no `<head>`)

Não use Font Awesome via CDN — 70kb+ pra ícones que você poderia inlinear em 2kb.

## Interatividade (JS mínimo)

Para uma LP típica você precisa de:

1. **Form submit + validação + máscara WhatsApp** — vanilla JS, ~80 linhas
2. **FAQ accordion** — `<details><summary>` nativo HTML, zero JS
3. **Smooth scroll** — CSS `scroll-behavior: smooth`, zero JS
4. **Sticky CTA mobile** — CSS `position: sticky`, zero JS
5. **Captura UTMs no pageload** — vanilla JS, ~20 linhas
6. **Scroll depth tracking** — vanilla JS, ~30 linhas

Se a página crescer e tiver muitos componentes interativos (tabs, dropdowns, dialogs), considere **Alpine.js** (~15kb) com `x-data` direto no HTML. Não introduza React/Vue.

```html
<!-- FAQ sem JS, com animation nativa -->
<details class="group border-b border-neutral-200 py-4">
  <summary class="cursor-pointer list-none flex justify-between font-semibold">
    Pergunta aqui?
    <svg class="group-open:rotate-180 transition-transform"><!-- chevron --></svg>
  </summary>
  <div class="mt-3 text-neutral-700">Resposta aqui.</div>
</details>
```

## Acessibilidade — não-negociáveis

- `<html lang="pt-BR">`
- `<title>` e `<meta name="description">` específicos
- Hierarquia de headings: um único `<h1>`, sem pular níveis
- Todo input com `<label for>` associado (ou `aria-label`)
- Botão é `<button>`, link é `<a>` — nunca `<div onclick>`
- Foco visível: `focus-visible:ring-2 focus-visible:ring-offset-2`
- Contraste mínimo AA (4.5:1 texto normal, 3:1 texto grande)
- Alt text em imagens informativas; `alt=""` em decorativas
- `<form>` com `<button type="submit">`, não `<a>` que faz POST

## Performance — checklist

- [ ] Tailwind buildado e minificado (`--minify`)
- [ ] CSS crítico inlineado no `<head>` (opcional, pra LCP < 1.5s)
- [ ] Imagens em WebP, `width` e `height` definidos
- [ ] Hero image `fetchpriority="high"`, demais `loading="lazy"`
- [ ] Fontes com `font-display: swap`, no máx 2 famílias
- [ ] GTM e Pixel carregam **após** o conteúdo (não bloqueiam render)
- [ ] Zero `@import` de CSS externo em runtime
- [ ] HTML minificado em produção (opcional)
- [ ] Headers de cache estáticos no host (1 ano em assets com hash)

Meta: PageSpeed Insights mobile ≥ 90 em todas as métricas Core Web Vitals.

## Hospedagem

Em ordem de preferência pra LP estática:

1. **Cloudflare Pages** — CDN global incluída, build em ~30s, free tier generoso
2. **Vercel** — DX excelente, preview deploys por branch
3. **Netlify** — similar a Vercel
4. **GitHub Pages** — só se precisar de zero custo absoluto

Para LP única no domínio próprio (`russomanoeducacao.com.br/7filtros`), o deploy típico é subpath via reverse proxy ou rota no host principal — confirme com quem cuida do domínio.

## Padrões de markup que vão se repetir

### Container responsivo padrão
```html
<div class="mx-auto max-w-6xl px-6 md:px-8">
  <!-- conteúdo -->
</div>
```
Use `max-w-6xl` (72rem) pra texto + visuais. `max-w-prose` (65ch) pra texto longo.

### Spacing vertical entre seções
```html
<section class="py-20 md:py-28">...</section>
```
Padrão: `py-20` mobile, `py-28` desktop. Hero pode ser maior (`py-24 md:py-36`).

### Botão primário ancorado no form
```html
<a href="#inscricao" class="btn-primary bg-gold-500 text-navy-950 hover:bg-gold-400">
  🚀 Garantir minha vaga
</a>
```
Sempre `<a href="#inscricao">`, nunca botão JS pra rolar.

### Sticky CTA mobile
```html
<div class="md:hidden fixed bottom-0 inset-x-0 z-50 bg-navy-950/95 backdrop-blur p-4 border-t border-white/10">
  <a href="#inscricao" class="btn-primary w-full bg-gold-500 text-navy-950">Inscrever-se grátis</a>
</div>
```

## Anti-patterns

- Tailwind via Play CDN em produção
- jQuery ou qualquer lib JS > 30kb pra coisa que CSS resolve
- `<div onclick>` em vez de `<button>`
- Inline `style="..."` quando classe Tailwind serve
- `!important` em CSS custom — use `@layer` corretamente
- Hardcodar cor no HTML em vez de adicionar ao theme
- Múltiplos arquivos `.html` repetindo header/footer (use 11ty se passar de 2 páginas)

## Referências cruzadas

- Para **estrutura de copy/CRO**: [[landing-page-conversion]]
- Para **GTM/Pixel/GA4**: [[web-tracking-pixel-ga4-gtm]]
