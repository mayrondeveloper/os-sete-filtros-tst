---
name: landing-page-conversion
description: Princípios, blueprint estrutural, copy patterns e checklist de CRO para construir landing pages de captura de leads de alta conversão (infoproduto, evento, webinar, lançamento). Use ao planejar, escrever copy, revisar ou construir qualquer página cujo objetivo primário seja captar e-mail/WhatsApp/lead.
---

# Landing Page de Alta Conversão

Use esta skill ao **planejar, escrever copy, construir ou revisar** uma página cujo objetivo primário é captar lead (e-mail/WhatsApp). Vale para evento ao vivo, webinar, lançamento, lista de espera, ebook, etc.

## Princípios não-negociáveis

1. **Um objetivo por página.** Toda seção converge para o formulário. Sem menu de navegação que tire o usuário da página. Sem links externos competindo.
2. **Acima da dobra resolve quem-o-quê-prova-CTA em 5 segundos.** Headline (o que é), sub-headline (para quem / qual resultado), prova rápida (selos/data), CTA.
3. **Mobile-first.** 70%+ do tráfego em LPs BR é mobile. Tipografia ≥16px no body, área de toque ≥44px, CTA sticky no rodapé do mobile.
4. **Copy específica > copy bonita.** Número, data, nome próprio, jargão do nicho. "4 sessões ao vivo · 1h30 cada · 08 a 15/06" >>> "evento exclusivo".
5. **Atrito mínimo no formulário.** Só campos que você usa amanhã. Cada campo extra derruba conversão ~10%.
6. **Múltiplas CTAs ancoradas no mesmo formulário.** Hero, meio (depois de prova/autoridade), final. Todas levam ao mesmo `#inscricao`.
7. **Velocidade é conversão.** LCP < 2.5s, sem fonte web bloqueando, imagens em WebP/AVIF, JS mínimo.

## Blueprint estrutural (ordem que converte)

A ordem importa. Cada bloco responde uma pergunta na cabeça do visitante.

| # | Bloco | Pergunta que responde |
|---|---|---|
| 1 | **Hero** | O que é isso e por que devo ficar? |
| 2 | **Info do evento/oferta** | Quando, onde, quanto custa? |
| 3 | **Form #1** | Como eu entro? |
| 4 | **Quebra de crença** | "Mas e se eu pensar que…" |
| 5 | **Posicionamento / diferencial** | Por que isso, e não o que já tenho? |
| 6 | **Programação / o que vou aprender** | O que exatamente vou levar? |
| 7 | **Transformação** | Como minha vida fica depois? |
| 8 | **Autoridade / quem ensina** | Por que confiar nessa pessoa? |
| 9 | **Prova social / identificação** | Outros como eu fizeram isso? |
| 10 | **Entregáveis / bônus** | O que ganho concretamente? |
| 11 | **Form #2 (final)** | Última chance, vou agora |
| 12 | **FAQ** | Última objeção respondida |
| 13 | **Rodapé legal** | LGPD, CNPJ, política |

Ajuste a ordem ao contexto, mas mantenha a lógica: **interesse → desejo → prova → CTA**.

## Hero — receita

```
[Headline: 6-10 palavras, promessa concreta + nome do produto]
[Sub-headline: 12-20 palavras, para quem + transformação específica]
[Parágrafo: 2-3 frases, contexto + 4 bullets curtos do que vai compreender]
[Selos: 4 itens com emoji/ícone — data, duração, formato, preço]
[CTA primário ancorado em #inscricao]
[Microcopy: "sem spam · cancele quando quiser"]
```

**Headline:** dê o nome do produto + a promessa concreta. Evite jargão de marketing ("descubra o segredo de…"). Prefira específico ("Os 7 Filtros do TST").

**Sub-headline:** uma frase que descreve **quem é o aluno depois**. "Atue como um especialista no TST, conquistando o respeito dos ministros e a confiança dos clientes" > "aprenda sobre o TST".

## Formulário — anatomia

**Campos mínimos para evento gratuito BR:** Nome, E-mail, WhatsApp. Ponto. Tudo mais é luxo.

**Checkboxes:**
- Qualificador (ex: "Sou advogado(a) trabalhista") — usar para segmentação, não como bloqueador
- Aceite LGPD ("Aceito receber conteúdos…") — obrigatório, mas pré-marcado é **proibido** no BR pós-LGPD

**Validações:**
- E-mail: regex simples + verificação de domínio comum digitado errado (`gmial.com`, `hotmial.com`) com sugestão
- WhatsApp: máscara `(##) #####-####`, aceitar com/sem DDI 55
- Nome: ≥ 2 palavras (filtra "asdf")

**Estados visuais obrigatórios:**
- Default
- Focus (anel visível, contraste ≥ 3:1)
- Erro inline (vermelho + mensagem específica)
- Loading (botão com spinner, desabilitado)
- Success (mensagem + próximo passo claro: "Confira seu e-mail e WhatsApp")

**Anti-spam:** honeypot (campo invisível com nome plausível como `website`). Não use captcha em LP de lead — derruba conversão.

**Campos hidden essenciais:**
- `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`
- `referrer` (document.referrer)
- `page_url`
- `lead_origem` (constante: nome da página)

Capture UTMs no `pageload` com JS e populemos hidden inputs. Não confie em parâmetros na URL no momento do submit (usuário pode ter scrollado por minutos).

## CTA — copy

**Sim:**
- "🚀 Inscrever-se gratuitamente"
- "Garantir minha vaga agora"
- "Quero participar das 4 sessões"

**Não:**
- "Enviar" / "Submit"
- "Clique aqui"
- "Saiba mais" (não converte, manda pra outro lugar)

Primeira pessoa ("quero", "minha") converte ~20% melhor que imperativo neutro ("inscreva-se").

## Prova social — hierarquia (do mais forte ao mais fraco)

1. **Resultado nominal específico:** "Dra. Fulana ganhou recurso X no TST após o curso" + foto
2. **Vídeo curto de aluno** (15–30s)
3. **Print de mensagem real** (WhatsApp, e-mail)
4. **Logo de empresas/escritórios** que confiaram
5. **Números:** "+2.000 advogados formados"
6. **Selo genérico** ("Top rated") — fraco, último recurso

Em LP de evento gratuito (lead, não venda), prova social é opcional. Autoridade do palestrante substitui em parte.

## Autoridade — receita

Foto profissional + 3 elementos:
1. **Credencial concreta** (cargo, formação, ligação institucional)
2. **Experiência específica no tema** (não genérica)
3. **Por que ele especificamente sabe disso** — diferencial único

Para Russomano Educação especificamente: o legado familiar (neto do Ministro) + atuação prática + autoridade institucional. Use, não esconda.

## FAQ — função real

FAQ não é informação. É **derrubada de objeção**. Cada pergunta deve mapear uma objeção que faz a pessoa NÃO se inscrever:

- "Sou iniciante demais?" → "Não, porque..."
- "Vai ter pitch?" → "Sim, e tá tudo bem, porque..."
- "Vai ficar gravado?" → "Sim, 7 dias"
- "É realmente grátis?" → "Sim, sem cartão"

Coloque a pergunta mais espinhosa **primeiro** (resolvê-la libera as outras).

## Checklist final antes de publicar

### Conversão
- [ ] CTA visível em < 1s de scroll mobile
- [ ] Pelo menos 3 CTAs ancorados no mesmo form
- [ ] Sticky CTA no mobile (rodapé fixo)
- [ ] Form ≤ 4 campos visíveis
- [ ] Sucesso do form mostra próximo passo (e-mail + WhatsApp)
- [ ] Microcopy de privacidade abaixo do CTA

### Copy
- [ ] Headline tem nome específico + promessa concreta
- [ ] Sub-headline descreve o "depois", não o "produto"
- [ ] Cada bloco resolve UMA pergunta
- [ ] Zero jargão de marketing genérico
- [ ] Datas, números, nomes próprios em todo lugar

### Técnico
- [ ] LCP < 2.5s (PageSpeed Insights mobile)
- [ ] CLS < 0.1 (reserve espaço pra imagens com width/height)
- [ ] Imagens em WebP, lazy-load fora do hero
- [ ] Fontes com `font-display: swap`
- [ ] Sem libs > 30kb gz que não sejam essenciais
- [ ] Smooth scroll nativo (`scroll-behavior: smooth`)
- [ ] Anchor links funcionando

### Tracking
- [ ] GA4 + Meta Pixel + GTM instalados e disparando
- [ ] Evento `generate_lead` no submit bem-sucedido
- [ ] Evento `form_start` no primeiro foco em campo
- [ ] UTMs capturados em hidden inputs
- [ ] Banner LGPD com consent mode v2
- [ ] Testado no GTM Preview + Meta Pixel Helper + GA4 DebugView

### LGPD / legal
- [ ] CNPJ no rodapé
- [ ] Link Política de Privacidade
- [ ] Link Termos de Uso
- [ ] Consent não pré-marcado
- [ ] Banner de cookies com opt-in real

### Acessibilidade
- [ ] Contraste AA em todo texto
- [ ] Labels associadas a inputs (`<label for>`)
- [ ] Foco visível em todos elementos interativos
- [ ] Hierarquia de headings correta (h1 → h2 → h3)
- [ ] `prefers-reduced-motion` respeitado

## Anti-patterns (não faça)

- Carrossel hero que troca sozinho (usuário lê 1, perde os outros)
- Vídeo auto-play com som
- Pop-up de saída agressivo em mobile
- Form de 8 campos pra evento gratuito
- "Vagas limitadas" mentindo (contador fake)
- Countdown que reseta quando você recarrega
- Múltiplas CTAs com destinos diferentes (sempre o mesmo `#inscricao`)
- Menu de navegação que tira da página
- Footer com 30 links pra outras coisas
- Headline genérica ("Transforme sua carreira")
- Selos sem fonte ("Recomendado por especialistas" → quais?)

## Referências cruzadas

- Para **stack/build**: [[html-tailwind-stack]]
- Para **eventos de tracking**: [[web-tracking-pixel-ga4-gtm]]
