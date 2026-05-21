# 02 · Estrutura e copy

A página tem **13 seções**, todas convergindo para o formulário em `#inscricao`. A copy abaixo é a versão aprovada (extraída do briefing do cliente em [`../pagina-estrutura-e-copy.docx`](../pagina-estrutura-e-copy.docx) e refinada). **Use exatamente esta copy.** Mudanças exigem aprovação do cliente.

## Mapa das âncoras

| Section ID | Bloco | Aparece no menu? |
|---|---|---|
| `#hero` | 1. Hero | — (não há menu) |
| `#info-evento` | 2. Informações do evento | — |
| `#inscricao` | 3. Formulário (principal) | — (toda CTA aponta aqui) |
| `#quebra-crenca` | 4. Quebra de crença | — |
| `#posicionamento` | 5. Posicionamento | — |
| `#programacao` | 6. Programação | — |
| `#transformacao` | 7. Transformação | — |
| `#autoridade` | 8. Autoridade | — |
| `#identificacao` | 9. Prova/identificação | — |
| `#entregaveis` | 10. Entregáveis | — |
| `#inscricao-final` | 11. Formulário (final) | — |
| `#faq` | 12. FAQ | — |
| `#rodape` | 13. Rodapé | — |

Não há menu de navegação no topo. Não dispersar.

## SEO / Open Graph

```html
<title>Os 7 Filtros do TST — Evento Gratuito · Russomano Educação</title>
<meta name="description" content="4 sessões ao vivo com Mozart Victor Russomano. Compreenda os filtros que organizam a atuação no Tribunal Superior do Trabalho e atue como especialista. 08 a 15 de junho de 2026.">

<meta property="og:title" content="Os 7 Filtros do TST — Evento Gratuito">
<meta property="og:description" content="4 sessões ao vivo · Russomano Educação · 08 a 15 de junho de 2026">
<meta property="og:image" content="/img/og.jpg">  <!-- 1200x630 -->
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta name="twitter:card" content="summary_large_image">
```

---

## 1. `#hero` — Acima da dobra

**Eyebrow (selinho acima da headline):**
> Evento Gratuito · 4 Vídeos ao Vivo

**Headline (h1):**
> Os 7 Filtros do TST

**Sub-headline:**
> Atue como um especialista no TST, conquistando o respeito dos ministros e a confiança dos clientes.

**Parágrafo:**
> Em 4 sessões ao vivo, você vai entender como o Tribunal Superior do Trabalho realmente funciona na prática e por que tantos advogados continuam tropeçando ao longo da atuação no tribunal.

**Bullets "Você vai compreender":**
- Como o TST realmente avalia recursos
- Os padrões que o tribunal identifica imediatamente
- Os filtros que eliminam advogados ao longo da jornada
- Como atuar no TST sem improviso

**Selos de credibilidade (4 itens, em linha no desktop, grid 2x2 no mobile):**
- ✅ 4 sessões ao vivo sobre os 7 Filtros do TST
- ⏱️ Aproximadamente 1h30 por sessão
- 🔒 100% online e gratuito
- 📋 Material complementar para participantes

**CTA primário (`<a href="#inscricao">`):**
> 🚀 Quero garantir minha vaga

**Microcopy abaixo do CTA:**
> Inscrição gratuita · seus dados estão seguros

---

## 2. `#info-evento` — Informações do evento

**Título:**
> Quando e como acontece

**Tabela / cards de datas (4 cards em grid 2x2 mobile, 4 colunas desktop):**
| Sessão | Data | Hora |
|---|---|---|
| 1 | Segunda, 08 de junho de 2026 | 20h |
| 2 | Quarta, 10 de junho de 2026 | 20h |
| 3 | Sexta, 12 de junho de 2026 | 20h |
| 4 | Segunda, 15 de junho de 2026 | 20h |

**Bloco "como funciona" (3 ícones com texto):**
- 💻 **Onde:** online com acesso enviado por e-mail e WhatsApp
- 💰 **Investimento:** gratuito
- 🎁 **Bônus:** material complementar liberado durante o evento

---

## 3. `#inscricao` — Formulário (principal)

**Título:**
> Garanta sua vaga gratuita nos 4 vídeos

**Texto:**
> Preencha os campos abaixo e receba os acessos diretamente no seu e-mail e WhatsApp antes de cada sessão.

**Campos visíveis** (detalhes técnicos em [`04-cro-formulario.md`](04-cro-formulario.md)):
- Nome completo
- Melhor e-mail
- WhatsApp (com DDD)
- ☐ Sou advogado(a) trabalhista
- ☐ Aceito receber conteúdos da Russomano Educação

**CTA (`<button type="submit">`):**
> 🚀 Inscrever-se gratuitamente

**Microcopy abaixo:**
> Seus dados estão seguros · Sem spam · Você pode sair da lista quando quiser

---

## 4. `#quebra-crenca` — Quebra de crença

**Título (h2):**
> O TST não é aleatório.

**Subtítulo:**
> O problema é que a maioria dos advogados nunca aprendeu como o tribunal realmente funciona.

**Texto:**
> Muitos advogados acreditam que:
> - o TST é "fechado"
> - ministros já decidem antes de ler
> - resultados dependem de sorte
> - apenas grandes bancas conseguem performar
>
> Mas a realidade é outra.
>
> O Tribunal Superior do Trabalho possui padrões claros, filtros específicos e critérios que raramente são ensinados de forma estruturada.
>
> Quando você entende essa lógica, sua atuação muda completamente.

**Tipografia:** as crenças vêm em texto regular, "Mas a realidade é outra" em destaque (serif italic ou peso maior). Última linha tem ênfase tipográfica (tamanho maior ou cor dourada).

---

## 5. `#posicionamento` — Posicionamento

**Título (h2):**
> O problema não termina no Recurso de Revista.

**Texto introdutório:**
> A maior parte do mercado jurídico ensina apenas a entrada no TST. Mas a atuação real continua em:

**Lista (em 2 colunas no desktop, 1 coluna no mobile):**
- Agravos
- Memoriais
- Sustentações orais
- Embargos
- Recurso extraordinário
- Reclamação constitucional
- Leitura estratégica do tribunal

**Texto de fechamento (destaque tipográfico):**
> Especialistas no TST não dominam apenas uma peça.
> **Dominam toda a jornada.**

---

## 6. `#programacao` — Programação do evento

**Título (h2):**
> Os 7 Filtros do TST

**Introdução:**
> Em 4 sessões ao vivo, você vai compreender os filtros que estruturam toda atuação no Tribunal Superior do Trabalho. Cada filtro representa um nível de atuação que separa advogados comuns de especialistas no TST.

**Cards / lista numerada das 7 etapas** (sugestão visual: lista vertical com numeração tipográfica grande em serif dourado, título em sans bold, descrição em texto regular):

**Etapa 1 — Recurso de Revista**
O que realmente o TST quer ver no seu Recurso de Revista.

**Etapa 2 — Agravo de Instrumento e Agravo Interno**
Domine e diferencie os agravos e seus detalhes.

**Etapa 3 — Memoriais e Sustentação Oral**
Como o tribunal identifica quem realmente atua no TST.

**Etapa 4 — Recurso de Embargos**
Por que o processo não termina na Turma.

**Etapa 5 — Recurso Extraordinário**
Quando o caso pode chegar ao STF.

**Etapa 6 — Reclamação Constitucional**
O filtro mais rigoroso do TST.

**Etapa 7 — Estratégia do Processo no TST**
Perfis de ministros, jurisprudências e leitura prática do tribunal.

**CTA ancorado abaixo da lista:**
> 🚀 Quero acompanhar os 7 filtros ao vivo

---

## 7. `#transformacao` — Transformação

**Título (h2):**
> De advogado que faz TST para especialista em TST.

**Texto:**
> O advogado trabalhista experiente não precisa de mais teoria desconectada. Precisa entender:
> - como ministros analisam casos
> - como o tribunal interpreta recursos
> - quais erros eliminam processos
> - como atuar estrategicamente em cada etapa
>
> Quando você compreende os filtros do TST:
> - sua atuação muda
> - sua argumentação muda
> - sua segurança muda
> - sua percepção profissional muda
>
> O tribunal percebe.
> Os clientes percebem.
> E sua carreira também muda de patamar.

**Tratamento visual:** "O tribunal percebe / Os clientes percebem / E sua carreira também muda de patamar" em destaque editorial (serif, escala maior, espaçamento generoso).

---

## 8. `#autoridade` — Autoridade

**Título (h2):**
> Conheça quem estará conduzindo os 4 vídeos

**Foto profissional do Mozart Victor Russomano** (a fornecer — alta resolução, retrato profissional, fundo neutro).

**Nome e função (logo abaixo da foto):**
> **Mozart Victor Russomano**
> Sócio da Russomano Advocacia · Russomano Educação

**Bio (texto corrido):**
> Mozart Victor Russomano atua há anos no ecossistema do Tribunal Superior do Trabalho e desenvolveu uma visão prática sobre os filtros invisíveis que eliminam advogados ao longo da atuação no TST.
>
> Neto do Ministro Mozart Victor Russomano, ex-presidente do TST, presidente da OIT e autor de dezenas de obras jurídicas que marcaram gerações, Mozart Neto carrega um legado jurídico profundamente conectado ao Direito do Trabalho brasileiro.

**Bloco "sua abordagem une":**
- Prática de tribunal
- Estratégia processual
- Leitura de ministros e turmas
- Compreensão real da dinâmica do TST

**Frase de fechamento (destaque tipográfico):**
> Sem teoria desconectada. Sem cursos genéricos.
>
> A Russomano Educação nasceu para formar advogados que desejam atuar como especialistas no TST.

**Reconhecimentos (lista vertical com check):**
- Sócio da Russomano Advocacia
- Conferencista em Direito do Trabalho
- Formador de advogados trabalhistas em atuação no TST

---

## 9. `#identificacao` — Prova / identificação

**Título (h2):**
> O tribunal percebe quem realmente atua no TST.

**Texto:**
> Advogados que compreendem a lógica prática do tribunal:
> - sustentam com mais segurança
> - estruturam melhor seus recursos
> - argumentam com mais clareza
> - conseguem atuar estrategicamente em cada etapa
>
> Não é sobre improviso.
> Não é sobre "jogo de cintura".
> É sobre compreender os filtros que organizam a atuação no TST.

**Tratamento:** linhas finais centralizadas, com destaque visual em "compreender os filtros".

---

## 10. `#entregaveis` — Entregáveis

**Título (h2):**
> O que você recebe ao se inscrever

**Cards (5 cards em grid; mobile = 1 coluna, desktop = 2 ou 3 colunas):**

🎥 **4 Vídeos ao Vivo**
Conteúdo prático sobre os 7 Filtros do TST com exemplos reais e aplicação imediata.

💬 **Grupo Exclusivo no WhatsApp**
Acesso aos links, lembretes e interação com participantes.

📋 **Material Complementar em PDF**
Checklists, referências e materiais práticos liberados durante o evento.

🔁 **Reprise Temporária**
Acesso às gravações por 7 dias.

🎁 **Bônus Especial**
Liberado apenas para participantes ao vivo da última sessão.

---

## 11. `#inscricao-final` — Formulário final

**Título (h2):**
> Garanta sua vaga nos 4 vídeos ao vivo

**Texto:**
> As vagas para acompanhamento ao vivo são limitadas. Inscreva-se agora e receba acesso às 4 sessões.

**Form:** mesmo do `#inscricao` (componente reutilizado, mesmos campos, mesmo handler de submit).

**CTA:**
> 🚀 Garantir minha vaga agora

> **Nota técnica:** o segundo form pode ser uma cópia visual do primeiro, mas com o mesmo `id` lógico no JS pra evitar duplicar handlers. Diferenciar via `data-form-position="hero"` vs `data-form-position="final"` pra tracking.

---

## 12. `#faq` — FAQ

**Título (h2):**
> Perguntas frequentes

Cada item é um `<details>` com `<summary>` (pergunta) e conteúdo (resposta). Quando aberto, dispara evento `faq_open` no dataLayer.

**Q: Nunca atuei no TST. O evento é para mim?**
Sim. O problema da maioria dos advogados não é capacidade intelectual. É nunca terem aprendido como o tribunal realmente funciona na prática.

**Q: Preciso ter muitos anos de experiência no TST?**
Não. O que diferencia especialistas no TST não é tempo de carreira. É compreensão estruturada dos filtros que organizam a atuação no tribunal.

**Q: O TST não é muito político ou aleatório?**
O TST possui padrões claros, critérios específicos e formas próprias de interpretação. Quando você entende essa lógica, sua atuação se torna muito mais estratégica e previsível.

**Q: Os vídeos ficarão gravados?**
Sim. As gravações ficarão disponíveis por 7 dias.

**Q: O evento é gratuito?**
Sim. O acesso aos 4 vídeos é totalmente gratuito.

**Q: Vai existir oferta ao final?**
Sim. Ao final do evento será apresentada a Russomano Educação, plataforma para advogados trabalhistas que desejam atuar como especialistas no TST.

**Q: Como receberei os links?**
Os acessos serão enviados por e-mail e WhatsApp antes de cada sessão.

**Ordem importa:** primeira pergunta deve ser a objeção mais espinhosa. "Nunca atuei no TST" foi posicionado primeiro porque é a maior dúvida do persona iniciante; quem é experiente também passa pelo "preciso de muitos anos?" logo depois.

---

## 13. `#rodape` — Rodapé

**Linha 1 (institucional):**
> **Russomano Educação**
> CNPJ XX.XXX.XXX/0001-XX · Brasília — DF

> **Pendente:** CNPJ real + endereço fiscal completo (ver [AGENTS.md §10](../AGENTS.md))

**Linha 2 (links legais, em linha separadas por bullet):**
- [Política de Privacidade](/privacidade)
- [Termos de Uso](/termos)
- [Contato](mailto:contato@russomanoeducacao.com.br)

**Linha 3 (copyright):**
> © 2026 Russomano Educação. Todos os direitos reservados.

**Sem redes sociais no rodapé.** Levam o usuário pra fora da página e roubam conversão. Se for absolutamente necessário, em ícones pequenos, em cinza-escuro, num canto.

---

## Sticky CTA (mobile only)

Barra fixa no rodapé do viewport, visível em < 768px:

```
[ 🚀 Garantir minha vaga grátis  →  ]
```

Aparece após o usuário rolar pra fora do hero (scroll > 600px). Some quando entra no `#inscricao` ou `#inscricao-final` (IntersectionObserver detecta form em viewport).
