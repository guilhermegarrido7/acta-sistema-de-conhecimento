# Padrão de formatação do modelo e integridade técnica

Material de apoio da skill `revisao-de-modelo`. Vem da comparação do modelo do caso B com o modelo
de referência da casa (caso A, versão de formatação mais madura). Vale para auditar, e para editar
quando o usuário pedir.

## 1. Formatação (M1 a M12)

| # | Regra |
|---|---|
| M1 | Nenhum texto ao longo do modelo (exceção em M48). A nota curta vira comentário. A nota longa, a fonte e a particularidade vão para o Apêndice, com origem (aba!célula), item, fonte e critério, uma frase por linha |
| M2 | Comentários poucos e curtos, sem número de linha e sem palavra de pendência. Fonte 9, largura de 220 a 340 pt, caixa colada à direita da célula e movendo-se com ela |
| M3 | Uma única linha do tempo. Nenhum bloco tem cabeçalho ou anos próprios |
| M4 | Premissa só na aba Inputs, em Drivers. O Modelo não tem valor digitado |
| M5 | Sem linha auxiliar. O índice acumulado sai de `EXP(SUMPRODUCT(LN(1+IPCA)))`, e os intermediários entram na fórmula que os usa |
| M6 | Tópico do template sem uso é apagado inteiro, com as referências religadas |
| M7 | Bordas, espaçamento entre seções (mesmo número de linhas e fio cinza) e largura de colunas no padrão |
| M8 | Azul para entrada, preto para fórmula, verde para link de outra aba (códigos em M13 a M15). Open Sans. Título em #167D73 com faixa #CEF6F2. Sem grade |
| M9 | O rótulo de unidade bate com a exibição |
| M10 | Sem o caractere U+2212 em rótulo, porque ele força troca de fonte |
| M11 | Tributos só com o essencial. As checagens contra o realizado vão para o Apêndice |
| M12 | Tabela de impacto em "original × impactado × variação %", por item e no total, em sensibilidade e cenários |

## 1.1 Padrão do template v2 (M13 a M52)

Vem da revisão do `@Template (Modelo Financeiro) v2.xlsx` (benchmarks da casa, pasta M&A e Valuation).
As regras abaixo detalham e, onde houver conflito, prevalecem sobre M1 a M12. A coluna "Template v2"
diz se a regra já está cumprida no arquivo conferido (17/12/2026) ou é lacuna a corrigir.

### Cores e tipos de célula

| # | Regra | Template v2 |
|---|---|---|
| M13 | **Input:** fundo cinza `#D9D9D9` e fonte azul `#3271D2`. A célula a preencher fica cinza **mesmo vazia** | Cumprida |
| M14 | **Fórmula e cálculo:** fonte preta | Cumprida |
| M15 | **Referência a outra aba:** fonte verde `#437221` | Cumprida |
| M16 | **Toda célula com conteúdo é classificada** como input, fórmula ou referência. Célula sem classe é achado | Revisão geral pendente |
| M17 | O "x" de navegação (coluna A, início de cada tópico) é de fonte **preta**. O verde `#167D73` (RGB 22, 125, 115) é do título e não entra no "x" | Cumprida |
| M18 | A coluna M, primeiro ano da projeção, é coluna de input | Cumprida |
| M19 | Inputs sem borda vertical entre os anos | Conferir célula a célula |

### Bordas

| # | Regra | Template v2 |
|---|---|---|
| M20 | **Bloco de premissas e valores de entrada do tópico:** fica no começo do tópico, com um quadrado pontilhado em volta e sem bordas internas | Cumprida em Premissas |
| M21 | **Subtotal:** linha pontilhada acima | Cumprida |
| M22 | **Total:** linha fina em cima e grossa embaixo (Alt+H+B+C) | Conferir |
| M23 | **Coluna sem conteúdo:** sem preenchimento e sem borda (por exemplo, a coluna X do Modelo) | Conferir |
| M24 | Vale também para os tópicos novos: Balanço Patrimonial, tópicos da ROIC, fluxo de caixa e outros | Regra de edição |

### Mesclas e fontes

| # | Regra | Template v2 |
|---|---|---|
| M25 | **Nenhuma célula mesclada**, em nenhuma aba. É a primeira regra de formatação de um modelo financeiro | Cumprida (zero mesclas nas oito abas) |
| M26 | Open Sans em todas as abas da casa. As abas importadas do Damodaran ficam como vieram, sem reformatar | Cumprida |

### Linha do tempo

| # | Regra | Template v2 |
|---|---|---|
| M27 | **Modelo:** anos em uma única linha, congelada no topo (linhas 1 a 3), valendo para todos os tópicos | Cumprida (freeze em A4) |
| M28 | **ROIC:** também uma única linha do tempo, posicionada mais à esquerda, a partir da coluna E, para a aba não ficar extensa na lateral | Cumprida (série em E3) |
| M29 | **Histórico: cinco anos em todas as abas.** Anos históricos no formato `2022E`, e projetados com `F` (`2027F`). Formato numérico `0"E"` e `0"F"`, nunca texto digitado | Cumprida |
| M30 | **Projeção de 3 a 10 anos**, escolhida por toggle (lista suspensa em Premissas) | Cumprida |
| M31 | **Anos fora do horizonte** em cinza claro, só nas linhas com conteúdo | Conferir |
| M32 | O cronograma do DCF por múltiplo de saída traz a linha do ano de projeção, como a perpetuidade | Conferir |

### Colunas, logo e cabeçalho

| # | Regra | Template v2 |
|---|---|---|
| M33 | Padronizar ao máximo as larguras. O conteúdo vem primeiro: nenhuma largura que corte o texto | Parcial |
| M34 | **Colunas de números com a mesma largura entre as abas** (12,0 no Modelo) | Conferir: a primeira coluna numérica mede 12,0 em DCF, Premissas e ROIC |
| M35 | **Logo da ACTA na mesma posição e no mesmo tamanho em todas as abas.** A Capa tem a sua posição própria | **Lacuna:** DCF, Premissas e Modelo usam 245 x 94; ROIC e Apêndice, 107 x 41 |
| M36 | Identidade visual da ACTA em tudo o que for criado (`identidade-visual`): título `#167D73` com faixa `#CEF6F2`, sem grade | Cumprida |

### Agrupamentos de linhas

| # | Regra | Template v2 |
|---|---|---|
| M37 | **Um agrupamento por tópico**, abaixo da faixa de título, em todas as abas | Conferir: Premissas e Modelo usam nível 2, DCF e ROIC nível 1 |
| M38 | **Fechados, todos com o mesmo espaçamento** entre tópicos | Conferir |
| M39 | **Nenhum agrupamento fechado mostra linha tracejada** | Conferir |
| M40 | **Espaçamento padrão: duas linhas em branco entre tópicos** | Conferir |

### Layout por aba

| # | Regra | Template v2 |
|---|---|---|
| M41 | **DCF:** a análise de sensibilidade vem antes dos cronogramas. Sumário do valuation e football field ficam mais à esquerda. Nenhum tópico é cortado embaixo, como o de perpetuidade | Conferir |
| M42 | **Premissas, na ordem:** Informações Gerais; Drivers de Receita (com reajuste de preços e crescimento de volume dentro dele); Outros Drivers (Selic, PIB e PIB do setor); WACC; Imobilizado e Depreciação (com comentário explicando o que preencher em cada subtópico); Outros Inputs | Conferir a ordem |
| M43 | **Premissas, controles:** o toggle de horizonte e o seletor "Drivers do Modelo" ficam alinhados, com formato de controle (lista suspensa) | Horizonte cumprido |
| M44 | **Capa:** regras do modelo (cores, navegação, horizonte, data-base da aba Damodaran, receita), tabela de verificadores e a explicação da escolha do período de projeção | Cumprida |
| M45 | **Balanço Patrimonial:** só as contas principais. As demais ficam como `[A DEFINIR]` | Conferir |
| M46 | **Check do balanço mostra "Ok" ou "Erro"**, nunca 1 ou 0 | Cumprida (Modelo, linha 231) |

### Textos e rótulos

| # | Regra | Template v2 |
|---|---|---|
| M47 | **Célula a preencher traz `[A DEFINIR]`** | Cumprida |
| M48 | **Notas e comentários curtos e explicativos.** Isto vale como exceção a M1 nos blocos de orientação do template (Premissas, Capa, Imobilizado): o texto explica o que preencher | Cumprida |

Ordem de leitura de uma auditoria de formatação: M25 (mesclas), M13 a M16 (classe de célula), M27 a
M29 (linha do tempo), M35 (logo), M37 a M40 (agrupamentos), e por último as bordas.

## 2. Integridade técnica

- **Inserir ou apagar linhas só via Excel COM.** Nunca via openpyxl, que perde tabela de dados, lista
  suspensa e referências.
- **Depois de cada mudança estrutural, conferir:**
  a) o EV dos três cenários, contra o valor anterior,
  b) zero erros de fórmula,
  c) a tabela de dados recalculada,
  d) o `ListFillRange` de toda lista suspensa. Num caso, a lista ficou com `#REF!`, zerou o seletor de
  cenário e gerou `#VALUE!` no modelo inteiro.
- **Remapear as origens do Apêndice pelo rótulo da linha** depois de qualquer edição estrutural, porque
  o endereço mudou.
- Conferência numérica texto × tabela por script antes de entregar (`relatorio-de-valuation`, item 14).
