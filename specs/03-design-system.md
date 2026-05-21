# 03 · Design system

Direção: **institucional jurídico premium.** Navy profundo + dourado, tipografia editorial em serif, espaçamento generoso. Sensação de museu institucional / banca tradicional com toque contemporâneo.

## Paleta

### Cores semânticas

| Token | Hex | Uso |
|---|---|---|
| `navy.950` | `#0B1220` | Background principal (institucional escuro) |
| `navy.900` | `#0F172A` | Cards e seções alternadas |
| `navy.800` | `#1E293B` | Bordas e divisores em fundo escuro |
| `navy.700` | `#334155` | Texto secundário em fundo escuro |
| `gold.500` | `#C9A961` | Accent primário (CTA, destaque, dourado autoridade) |
| `gold.400` | `#D6BB7E` | Hover do dourado |
| `gold.600` | `#A88B47` | Active/pressed do dourado |
| `cream.50` | `#F7F5F0` | Background claro (seções alternadas) |
| `cream.100` | `#EFEBE0` | Cards em fundo claro |
| `ink.950` | `#0A0E1A` | Texto principal em fundo claro |
| `ink.700` | `#3F4756` | Texto corrido em fundo claro |
| `ink.500` | `#6B7280` | Texto muted |
| `off-white` | `#E8E6E1` | Texto principal em fundo escuro |

### Regras de uso

- **Fundo padrão:** `navy.950`. Body começa escuro. Premium.
- **Texto sobre escuro:** `off-white` (não `#FFFFFF` puro — fere os olhos em fundo navy).
- **Seções alternadas:** intercalar `navy.950` (escuro) com seções em `cream.50` (claro institucional) pra criar ritmo visual. Sugestão de alternância: hero (navy), info (cream), form (navy), quebra-crença (cream), posicionamento (navy), programação (cream), transformação (navy), autoridade (cream), identificação (navy), entregáveis (cream), form final (navy), faq (cream), rodapé (navy.950 profundo).
- **Dourado:** só em CTAs, números das etapas, separadores institucionais, e ocasional destaque tipográfico (1 palavra por bloco). Nunca em texto corrido — perde a força.
- **Verde/vermelho:** apenas em estados de form (sucesso/erro). Nunca decorativo.

### Estados

| Estado | Cor de fundo | Texto |
|---|---|---|
| Botão primário default | `gold.500` | `navy.950` |
| Botão primário hover | `gold.400` | `navy.950` |
| Botão primário active | `gold.600` | `navy.950` |
| Botão primário disabled | `gold.500/50` | `navy.950/70` |
| Botão secundário | transparent + border `gold.500` | `gold.500` |
| Input default | `navy.900` | `off-white` |
| Input focus | `navy.900` + ring `gold.500` | `off-white` |
| Input erro | `navy.900` + ring `red-500` | `off-white` + msg em `red-400` |
| Input success | `navy.900` + ring `green-500` | — |

## Tipografia

### Famílias

- **Serif headline:** [Fraunces](https://fonts.google.com/specimen/Fraunces) — variável, weights 500/600/700, opcionalmente com `opsz` para tamanhos grandes (otimização ótica)
- **Sans body:** [Inter](https://fonts.google.com/specimen/Inter) — weights 400, 500, 600, 700
- **Fallbacks:** `Fraunces, Georgia, 'Times New Roman', serif` / `Inter, system-ui, -apple-system, sans-serif`

Carregar com `display=swap` e `preconnect`. Total ≤ ~120kb gz somando ambas. Self-host opcional para LGPD-strictness (Google Fonts é OK pra LGPD se documentado na política).

### Escala tipográfica

Mobile / Desktop:

| Token | Mobile | Desktop | Família | Peso |
|---|---|---|---|---|
| `display-1` | 40px / 1.05 | 72px / 1.0 | Fraunces | 600 |
| `display-2` | 32px / 1.1 | 56px / 1.05 | Fraunces | 600 |
| `h1` | 36px / 1.1 | 56px / 1.05 | Fraunces | 600 |
| `h2` | 28px / 1.15 | 40px / 1.1 | Fraunces | 600 |
| `h3` | 22px / 1.2 | 28px / 1.2 | Fraunces | 600 |
| `eyebrow` | 12px / 1.4 · tracking +0.15em · uppercase | 13px / 1.4 | Inter | 600 |
| `lead` | 18px / 1.5 | 22px / 1.5 | Inter | 400 |
| `body` | 16px / 1.6 | 17px / 1.65 | Inter | 400 |
| `small` | 14px / 1.5 | 14px / 1.5 | Inter | 400 |
| `micro` | 12px / 1.5 | 12px / 1.5 | Inter | 400 |

**Regra:** body ≥ 16px sempre (acessibilidade + iOS não dá zoom no foco se ≥ 16px).

### Destaques editoriais

- Italic + dourado em uma palavra por bloco (no máximo) pra criar ênfase tipográfica
- Números das etapas (1-7) em Fraunces gigante (96px+ desktop) em `gold.500/30` (translucido, decorativo)
- "Sem teoria desconectada. Sem cursos genéricos." em Fraunces italic, peso 500

## Spacing scale

Tailwind default + alguns customs:

| Token | Px | Uso típico |
|---|---|---|
| `0.5` | 2 | tracking, pequenos ajustes |
| `1` | 4 | gap em chips, bullets |
| `2` | 8 | gap em listas inline |
| `3` | 12 | gap padrão |
| `4` | 16 | padding interno de cards pequenos |
| `6` | 24 | padding interno de cards médios |
| `8` | 32 | gap entre blocos relacionados |
| `12` | 48 | padding interno de containers grandes |
| `16` | 64 | espaçamento entre subseções |
| `20` | 80 | `py-20` mobile entre seções |
| `28` | 112 | `py-28` desktop entre seções |
| `36` | 144 | hero padding em desktop |

**Regra de ouro:** espaço vertical generoso. Bloco premium respira. Densidade alta = sensação de "infoproduto barato".

## Componentes (referência visual)

### Container

```html
<div class="mx-auto max-w-6xl px-6 md:px-8">
```

`max-w-6xl` = 72rem (1152px). Para texto longo, usar `max-w-prose` (~65ch).

### Eyebrow (etiqueta acima de headlines)

```html
<p class="text-xs uppercase tracking-[0.18em] text-gold-500 font-semibold">
  Evento Gratuito · 4 Vídeos ao Vivo
</p>
```

### Headline display

```html
<h1 class="font-serif text-4xl md:text-7xl font-semibold tracking-tight text-off-white leading-[1.05]">
  Os 7 Filtros do TST
</h1>
```

### Botão primário

```html
<a href="#inscricao"
   class="btn-primary inline-flex items-center justify-center gap-2
          rounded-full px-8 py-4 bg-gold-500 text-navy-950
          font-semibold tracking-wide
          hover:bg-gold-400 active:bg-gold-600
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950
          transition-all">
  🚀 Garantir minha vaga
</a>
```

### Selo de credibilidade

```html
<div class="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
  <span class="text-2xl">✅</span>
  <span class="text-sm text-off-white">4 sessões ao vivo</span>
</div>
```

### Card de etapa (programação)

```html
<article class="relative grid grid-cols-[auto_1fr] gap-6 border-t border-gold-500/20 py-10">
  <span class="font-serif text-6xl md:text-8xl text-gold-500/30 leading-none">01</span>
  <div>
    <h3 class="font-serif text-2xl md:text-3xl text-off-white">Recurso de Revista</h3>
    <p class="mt-2 text-ink-300">O que realmente o TST quer ver no seu Recurso de Revista.</p>
  </div>
</article>
```

### Input de form

```html
<label class="block">
  <span class="block text-sm font-medium text-off-white mb-1.5">Nome completo</span>
  <input type="text" name="nome" required minlength="3"
         class="block w-full rounded-lg bg-navy-900 border border-white/10
                px-4 py-3 text-off-white placeholder:text-ink-500
                focus:border-gold-500 focus:ring-2 focus:ring-gold-500/40 focus:outline-none">
</label>
```

### Checkbox

```html
<label class="flex items-start gap-3 cursor-pointer">
  <input type="checkbox" name="adv_trabalhista"
         class="mt-1 size-5 rounded border-white/20 bg-navy-900
                text-gold-500 focus:ring-2 focus:ring-gold-500/40">
  <span class="text-sm text-off-white">Sou advogado(a) trabalhista</span>
</label>
```

## `tailwind.config.js` (versão inicial deste projeto)

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js}'],
  theme: {
    extend: {
      colors: {
        navy: {
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
          950: '#0B1220',
        },
        gold: {
          400: '#D6BB7E',
          500: '#C9A961',
          600: '#A88B47',
        },
        cream: {
          50: '#F7F5F0',
          100: '#EFEBE0',
        },
        ink: {
          300: '#94A3B8',
          500: '#6B7280',
          700: '#3F4756',
          950: '#0A0E1A',
        },
        'off-white': '#E8E6E1',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        prose: '65ch',
      },
      letterSpacing: {
        eyebrow: '0.18em',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
```

## Iconografia

- [Lucide](https://lucide.dev/) como SVG inline para ícones de UI (chevron, check, lock, etc.)
- Emojis de propósito específico permitidos no copy: 📅 ⏱️ 🔒 📋 💻 💰 🎁 🎥 💬 🔁 🚀 ✅
- Sem ícones de redes sociais no header. Talvez no rodapé, em cinza muito sutil.

## Imagens

- **Foto do palestrante:** retrato profissional, fundo neutro, alta resolução (≥ 1200px lado maior). Tratamento: tom dessaturado leve, mantendo a sensação institucional. Borda discreta em `gold.500/20` opcional.
- **Open Graph:** 1200x630, com headline + Russomano Educação logo + paleta da marca. Para WhatsApp/Facebook/LinkedIn share.
- **Favicon:** SVG da inicial "R" em serif sobre fundo navy, com toque dourado.

## Animações e movimento

**Mínimas e respeitando `prefers-reduced-motion`:**

- Hover de botão: `transition-all duration-200`
- Scroll suave nas âncoras: `scroll-behavior: smooth` CSS
- Fade-in sutil em seções ao entrar na viewport (opcional, via IntersectionObserver, `transition-opacity duration-500`)
- FAQ accordion: animação nativa do `<details>` ou expansão CSS curta
- **Sem** parallax. **Sem** sliders. **Sem** animações chamativas. Premium é estático e confiante.

## Densidade vs respiração

Comparação rápida pra calibrar:

| Estilo | Sentimento | Spacing entre seções |
|---|---|---|
| LP de e-commerce | Movimento, urgência | py-12 (denso) |
| LP de SaaS moderno | Clareza, ar | py-20 |
| **LP institucional premium** ← este | Autoridade, peso, calma | **py-24 md:py-32** |

Quando em dúvida: mais espaço.
