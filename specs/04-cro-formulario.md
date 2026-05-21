# 04 · CRO e formulário

Decisões técnicas para o formulário de captura, validação, máscaras, integração com Leadlovers e estados de UI.

## Campos do formulário

### Visíveis para o usuário

| Campo | `name` | Tipo | Required | Validação |
|---|---|---|---|---|
| Nome completo | `nome` | text | sim | ≥ 2 palavras, ≥ 3 chars |
| Melhor e-mail | `email` | email | sim | RFC 5322 + verifica typos comuns |
| WhatsApp | `whatsapp` | tel | sim | máscara `(##) #####-####` ou `(##) ####-####` |
| Sou advogado(a) trabalhista | `adv_trabalhista` | checkbox | não | — (qualificador, segmenta no Leadlovers) |
| Aceito receber conteúdos | `consent_marketing` | checkbox | sim | LGPD — não pré-marcado |

### Hidden (preenchidos via JS no pageload)

| Campo | Origem | Uso |
|---|---|---|
| `utm_source` | `URL.searchParams` | atribuição |
| `utm_medium` | idem | atribuição |
| `utm_campaign` | idem | atribuição |
| `utm_content` | idem | criativo |
| `utm_term` | idem | palavra-chave |
| `referrer` | `document.referrer` | origem orgânica |
| `landing_page` | `location.pathname` | qual LP capturou |
| `lead_origem` | constante `"7-filtros-tst-jun-2026"` | identificador da campanha |
| `form_position` | `hero` ou `final` (depende de qual form submetido) | otimização de bloco |
| `website` | honeypot (escondido com CSS, não `hidden`) | anti-spam |

## Máscara de WhatsApp

```js
function maskWhatsapp(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0,2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0,2)}) ${digits.slice(2,6)}-${digits.slice(6)}`;
  return `(${digits.slice(0,2)}) ${digits.slice(2,7)}-${digits.slice(7)}`;
}
```

Aceitar 10 ou 11 dígitos (com ou sem o 9 do celular). Enviar para Leadlovers só os dígitos + DDI 55: `5511999999999`.

## Validação de e-mail

```js
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TYPO_DOMAINS = {
  'gmial.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'hotmial.com': 'hotmail.com',
  'hotmai.com': 'hotmail.com',
  'outlok.com': 'outlook.com',
  'yaho.com': 'yahoo.com',
  'yhaoo.com': 'yahoo.com',
};

function validateEmail(email) {
  if (!EMAIL_RE.test(email)) return { valid: false, error: 'email_format' };
  const domain = email.split('@')[1].toLowerCase();
  if (TYPO_DOMAINS[domain]) {
    return { valid: false, error: 'typo', suggest: email.replace(domain, TYPO_DOMAINS[domain]) };
  }
  return { valid: true };
}
```

Se detectar typo, mostrar inline: "Você quis dizer fulano@gmail.com? [Aplicar]"

## Mensagens de erro

Sempre **específicas** e **acionáveis**, inline abaixo do campo:

| Erro | Mensagem |
|---|---|
| nome vazio | "Informe seu nome completo." |
| nome só uma palavra | "Por favor, informe nome e sobrenome." |
| email vazio | "Informe seu melhor e-mail." |
| email formato | "Confira o e-mail digitado." |
| email typo detectado | "Você quis dizer **{sugestão}**? [Aplicar]" |
| whatsapp vazio | "Informe seu WhatsApp com DDD." |
| whatsapp formato | "WhatsApp parece incompleto. Use (DDD) 9 9999-9999." |
| consent não marcado | "É necessário aceitar para receber os acessos por e-mail e WhatsApp." |
| backend timeout | "Conexão lenta. Tente novamente em alguns segundos." |
| backend erro 4xx/5xx | "Não foi possível concluir a inscrição. Tente novamente ou escreva pra contato@russomanoeducacao.com.br." |

## Estados visuais

### Default
Inputs em `bg-navy-900`, border `white/10`. Label acima do input em peso 500.

### Focus
Border `gold.500`, ring `gold.500/40`. Sem `outline-none` sem ring substituto (acessibilidade).

### Erro (após blur ou submit)
Border `red-500`, mensagem em `text-red-400` abaixo. Ícone de alerta opcional.

### Loading (submit em andamento)
Botão substitui texto por `<span class="animate-spin">...</span>` + "Enviando…". Botão desabilitado. Form inteiro com `aria-busy="true"`.

### Sucesso
Substituir todo o form por bloco de sucesso:

```
✅ Inscrição confirmada!

Você receberá os acessos das 4 sessões no seu e-mail e WhatsApp antes de cada uma.

Próximo passo:
👉 Entre no grupo do WhatsApp: [link]
```

Ou redirect pra `/obrigado` se o cliente quiser uma página dedicada. Validar com cliente.

## Integração Leadlovers

**Status:** endpoint a confirmar com o cliente (ver [AGENTS.md §10](../AGENTS.md)).

### Opções possíveis

1. **Embed direto do Leadlovers** — eles fornecem um iframe/script. Quebra o design custom. Descartado.
2. **Webhook do Leadlovers** — o cliente cria um "Captura Externa" na máquina do Leadlovers e fornece a URL. Recebemos um endpoint tipo:
   ```
   https://llapi.leadlovers.com/Webhook/RegisterLead?token=XXXX&machineId=NNN&sequenceId=N
   ```
3. **API REST do Leadlovers** — usar a API oficial com `Bearer token`, mas exige proxy server-side (não expor token no front).

### Implementação recomendada (opção 2 — webhook)

```js
// src/js/form.js
async function submitLead(formData) {
  const payload = {
    Name: formData.get('nome'),
    Email: formData.get('email'),
    Phone: '55' + formData.get('whatsapp').replace(/\D/g, ''),
    // tags Leadlovers
    Tags: [
      'lp-7-filtros-tst',
      formData.get('adv_trabalhista') ? 'qualificacao-advogado-trabalhista' : 'qualificacao-nao-declarada',
    ],
    // campos customizados Leadlovers (criar no painel deles antes)
    CustomFields: {
      utm_source: formData.get('utm_source'),
      utm_medium: formData.get('utm_medium'),
      utm_campaign: formData.get('utm_campaign'),
      utm_content: formData.get('utm_content'),
      form_position: formData.get('form_position'),
    },
  };

  const res = await fetch(LEADLOVERS_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error(`leadlovers_${res.status}`);
  return await res.json();
}
```

> **Verificar com cliente:** formato exato do payload do webhook do Leadlovers (alguns aceitam `application/x-www-form-urlencoded`, outros JSON). Pedir exemplo de chamada que funciona na conta deles.

### CORS

Webhooks do Leadlovers normalmente aceitam request cross-origin. Se não aceitarem (CORS bloqueia), precisamos de proxy server-side — opções:
- Cloudflare Worker (recomendado, ~10 linhas, free tier)
- Vercel/Netlify Function
- Endpoint próprio em backend

Decidir após confirmar comportamento real do webhook em staging.

## Fluxo completo do submit

1. Usuário clica no botão "Inscrever-se gratuitamente"
2. `submit` event → `preventDefault()`
3. Validar todos os campos client-side; se inválido, mostrar erros inline e **abortar**
4. Verificar honeypot: se `website` preenchido → silenciar (responde como sucesso pro bot, não envia)
5. Disparar `dataLayer.push({ event: 'form_submit', form_id, form_position })`
6. Botão entra em estado loading
7. POST pro Leadlovers webhook
8. **Sucesso** → `dataLayer.push({ event: 'generate_lead', form_id, form_position, value: 0, currency: 'BRL' })` → mostrar bloco de sucesso ou redirect
9. **Erro** → `dataLayer.push({ event: 'form_submit_error', form_id, error_message })` → reverter botão + mensagem amigável

## Anti-spam (honeypot)

Campo extra invisível:

```html
<input type="text" name="website" autocomplete="off" tabindex="-1"
       class="absolute -left-[9999px] opacity-0" aria-hidden="true">
```

Bots preenchem todos os campos visíveis-para-eles. Se `website` vier não-vazio, descartar silenciosamente.

**Não usar captcha.** Reduz conversão em 5-15% em LP de lead. Honeypot resolve > 95% dos bots e é invisível pro usuário.

## Acessibilidade do form

- Cada `<input>` tem `<label for>` associada
- Erros são anunciados via `aria-live="polite"` em container abaixo do campo
- `aria-invalid="true"` no input com erro
- `aria-describedby` linkando input ao seu erro
- Tab order natural (sem `tabindex` positivo)
- Submit funciona com Enter dentro de qualquer campo
- Foco volta pro primeiro campo com erro no submit inválido

## Variações para teste A/B (futuro)

Quando a LP estiver no ar e tiver volume mínimo (~500 visitas/dia), considerar testar:

- CTA copy: "🚀 Inscrever-se gratuitamente" vs "Quero garantir minha vaga"
- Posição do campo "advogado(a) trabalhista" (qualificador antes ou depois do e-mail)
- 3 campos vs 2 (remover WhatsApp e capturar depois) — mas perderia o canal principal de comunicação
- Form em coluna única vs duas colunas no desktop

Não implementar A/B no MVP. Primeiro publicar e medir baseline.
