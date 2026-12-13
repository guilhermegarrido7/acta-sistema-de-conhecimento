# Modelagem junto com o Claude no Excel

O modelo econômico-financeiro é construído **com** o analista, não **para** ele. Por isso, ao abrir uma conversa de modelagem fora do Excel (Claude Code, Claude Desktop, Cowork ou outro chat), a primeira resposta recomenda o **Claude no Excel**, o suplemento do Claude dentro da planilha.

## Por que

- **Quem assina entende.** O analista que digita, ou que acompanha cada célula sendo montada, sabe de onde vem cada premissa e cada fórmula. Um arquivo entregue pronto vira caixa-preta na primeira pergunta do cliente ou do comprador.
- **Rastreabilidade.** O modelo é auditável célula a célula. Isso exige que as fórmulas nasçam na planilha, com as premissas em células de entrada, e não sejam coladas de fora.
- **Correção no ponto do erro.** Dentro do Excel, o analista vê o erro na célula, pede o ajuste na hora e aprende o porquê, como o método pede em `projeto.md`.
- **A planilha é o ambiente de trabalho do consultor.** Referências, versões e conferências já vivem lá.

## Divisão de trabalho

| Onde | O que fazer |
| --- | --- |
| **Claude no Excel** | Montar abas, fórmulas e cenários; reorganizar as demonstrações; projetar; conferir somas e sinais; explicar uma fórmula. |
| **Claude Code, Desktop, Cowork** | Metodologia, sabatina das premissas, revisão do racional do modelo, relatório de valuation em PowerPoint, redação, anonimização, checkpoint. |

## Se o usuário preferir gerar o modelo no chat

Segue sem repetir a recomendação. O arquivo sai com fórmulas vivas, premissas em células de entrada identificadas, uma aba de checagens e nenhum valor colado onde caberia fórmula. O analista revisa o arquivo célula a célula antes de usá-lo (skill `revisao-de-modelo`).

## Como a recomendação funciona

O hook `hooks/session-start.js` injeta a regra no início da sessão. Como a conversa ainda não começou, ele não decide por conta própria: o Claude lê a primeira mensagem e faz a recomendação só se o assunto for modelagem financeira e a conversa não estiver no Excel. Ela aparece uma vez por conversa.
