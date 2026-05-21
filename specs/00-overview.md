# 00 · Overview

Índice dos documentos de especificação deste projeto. **Sempre consulte estes specs antes de implementar.** Eles traduzem o briefing do cliente em decisões técnicas concretas.

## Documentos

| # | Doc | O que define |
|---|---|---|
| 01 | [Objetivo e público](01-objetivo-publico.md) | Para quem é, o que vender, mensagem-chave, tom |
| 02 | [Estrutura e copy](02-estrutura-copy.md) | As 13 seções da página, copy aprovada, IDs e âncoras |
| 03 | [Design system](03-design-system.md) | Paleta, tipografia, spacing, componentes, tokens Tailwind |
| 04 | [CRO e formulário](04-cro-formulario.md) | Campos, validação, máscaras, integração Leadlovers, estados |
| 05 | [Tracking e eventos](05-tracking-eventos.md) | GTM/GA4/Meta Pixel, taxonomia, consent LGPD |
| 06 | [Stack e arquitetura](06-stack-arquitetura.md) | Build, scripts, hosting, organização de arquivos |

## Princípios de produto

1. **Especificidade > genérico.** Toda copy tem nome, data, número, jargão do nicho. Nada vago.
2. **Autoridade > volume.** Esta marca capitaliza no legado Russomano. Não competimos no "mais barato" — competimos no "único que entende o TST por dentro".
3. **Uma página, um objetivo, um form.** Toda CTA aponta pro mesmo `#inscricao`. Sem menu de navegação. Sem dispersão.
4. **Mobile-first sempre.** O advogado vai abrir isso no celular entre uma audiência e outra.
5. **Performance é conversão.** LCP < 2.5s. Sem isso, taxa de conversão cai 20-40%.

## Estado atual

- Briefing recebido (`pagina-estrutura-e-copy.docx` na raiz)
- Skills + setup + specs escritos
- Implementação ainda não iniciada (aguardar input do cliente em [`AGENTS.md` §10](../AGENTS.md))
