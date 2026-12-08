# Arquitetura do relatório de valuation

Estrutura de casa: abertura, quatro capítulos de conteúdo, apêndice e fechamento. Os capítulos são
numerados em algarismo romano (I. a V.) e cada um abre com um divisor no layout `ACTA - Capa`
(numeral à esquerda, título do capítulo, sem conteúdo analítico).

Referência de calibração: um relatório real da casa com 40 slides, dos quais 32 de conteúdo, 5
divisores, capa, sumário e fechamento.

## Abertura

1. **Capa** (`1_ACTA - Capa`): nome do projeto ou codinome do mandato, destinatário ("Apresentação
   para a Administração / o Comprador / o Comitê"), mês e ano.
2. **Aviso legal** (`ACTA - Conteúdo`): três blocos fixos, nesta ordem: *Natureza e finalidade do
   documento*, *Base de informações* (a ACTA não assume responsabilidade independente pela
   verificação das informações recebidas), *Limitações da valoração* (o valor reflete condições e
   informações disponíveis na data). Fecha com o contato do sócio responsável. Cinco elementos
   obrigatórios (B1): quem é a Companhia, quem contratou, a origem dos dados, a limitação "não
   incluiu a verificação independente dos dados fornecidos" e a declaração de isenção.
3. **Sumário do valuation** (`1_Custom Layout`): uma linha por capítulo com uma frase do que ele
   demonstra (B2). É o único slide que descreve a estrutura em vez de argumentar um número.

## I. Sumário executivo

Com linha de mensagem. Dois componentes:

1. **Quatro tópicos:** Contexto, Método, Receita e cenários, Do *Enterprise Value* ao *equity value*.
2. **Painel em três colunas:** Metodologia, barras de EV por cenário com o *equity value*, e
   Considerações. O cenário base vai com borda tracejada.

## II. A Companhia e drivers de valor

Com linha de mensagem. Sequência recomendada, com os tópicos padrão:

| Tópico padrão | Conteúdo | Skill de origem |
|---|---|---|
| A Companhia | Perfil, base operacional, linha do tempo | — |
| Informações gerais sobre o mercado | Tamanho, crescimento e fontes setoriais | `projecao-de-mercado-e-equity-story` |
| Desempenho operacional | Indicadores operacionais históricos | — |
| Demonstrativo de Resultado do Exercício | DRE histórica conforme contabilizada, com as linhas de ajuste até o EBITDA ajustado quando há período parcial | `reorganizacao-contabil` |
| Normalização de EBITDA | Tabela "Do EBITDA contábil ao EBITDA ajustado", ajuste por ajuste (original × ajustado), e bloco "Análises e perspectivas". Normalização simples, como a do CMV de período parcial, fica no mesmo slide | `qualidade-de-resultados` |
| ROIC e duração da vantagem | Só quando a análise é aprofundada e sustenta a tese | `diagnostico-de-roic` |

**Slides retirados por não sustentarem a tese:** capital investido operacional, fundos investidos e
conciliação do capital investido. ROIC projetado e vantagens competitivas sem análise aprofundada
também saem. Quando o ROIC entra com capital que exclui imóvel de terceiros e passivos fiscais, o slide
diz que o ROIC alto não prova vantagem (`diagnostico-de-roic`).

Benchmarking contra comparáveis entra quando há amostra, com a fonte de cada um e painel de leitura
("por que o alvo está acima, abaixo ou na média"), nunca só o gráfico.

## III. Premissas e observações

Sem linha de mensagem. Um slide por bloco de premissa, sempre "o que se projeta + a lógica ou fórmula
+ a tabela ou fonte que sustenta", na ordem fato, mecanismo, premissa e efeito no valor (B3):

| Tópico padrão | Conteúdo | Skill de origem |
|---|---|---|
| Informações gerais e de metodologia | Data-base, horizonte, convenção de desconto, moeda | `fundamentos-koller` |
| Premissas utilizadas | Lista das premissas com fonte | — |
| Premissas macroeconômicas | Inflação, juros, PIB, com fonte e data | — |
| Principais drivers de valor | Drivers da receita e da margem | `projecao-e-cenarios` |
| Mecanismo de projeção de receita | Árvore de drivers e cenários | `projecao-e-cenarios` |
| Marco regulatório ou contratual | Quando condiciona a receita | — |
| Tributação | Regime e transição tributária | `impostos-e-prejuizos-fiscais` |
| Custos, despesas, CapEx e depreciação | Lógica de escalonamento | `capital-de-giro-e-capex` |
| Custo médio ponderado de capital (WACC) | Custo do equity e da dívida, estrutura de capital | `custo-de-capital` |
| Dívida e capital de giro | Prazos médios, caixa mínimo, dívida líquida | `capital-de-giro-e-capex` |
| Transações precedentes | Um cartão por transação e disclaimer da amostra | plugin de M&A, `transacoes-precedentes` |

## IV. Resultados

Sem linha de mensagem. Sequência fixa:

1. **Demonstrativo de Resultado do Exercício:** histórico + projetado.
2. **Fluxo de caixa livre:** FCFF, valor terminal e valor presente.
3. **Painel por cenário:** cópia idêntica do Sumário executivo, conferida antes da entrega. Substitui
   o *football field*.
4. **Ponte de EV para equity value, em dois slides:** (a) componentes, com a coluna "Critério", e
   (b) acordos trabalhistas, com a lista da Companhia × a razão × o saldo líquido. Os slides de
   comparáveis, passivos fiscais e acordos trabalhistas ficam sem mensagem.
5. **Considerações finais:** último slide de Resultados, só texto. Valor, ponte de EV para equity
   value, qualidade do resultado, estruturas de transação com base legal e recomendação. Rodapé com a
   ressalva jurídica. Cada conclusão com o seu número, na ordem dos capítulos (T13).

## V. Apêndice

Sem linha de mensagem. Cada item é obrigatório quando existe no modelo, **nesta ordem**:

| Tópico padrão | Conteúdo | Decisão de origem |
|---|---|---|
| Pendências | O que falta da Companhia, para a versão final não ter marcador de pendência | — |
| Sensibilidade WACC × g | Grade com o ponto central destacado, e a explicação de que os efeitos interagem (B6) | TF-03 |
| Custo de capital: decisões e fontes | Em dois slides: rota, Rf, ERP, porte, DLOM, Kd, estrutura | CC-01 a CC-08 |
| Mapa da metodologia | Do histórico à faixa de valor | — |
| Principais métricas e fórmulas | Definições usadas no deck | — |
| Solvência | Passivo fiscal ÷ EBITDA e liquidez, como lastro da premissa de crescimento | `saude-de-credito` |
| Glossário | Siglas e termos | — |

Múltiplos implícitos e cálculo do valor por método entram quando há mais de um método
(VT-01, VT-02, FK-01).

Slide técnico que pertence a outro capítulo (por exemplo, o WACC) não migra para o apêndice com o
título do capítulo de origem. Ou fica no capítulo III, ou entra no apêndice com o título do apêndice.

## Fechamento

`ACTA - Fechamento`, sem conteúdo analítico. Quando o mandato pede, uma ficha técnica antes dele (título,
tipo de relatório, cliente, código do projeto, data da versão final, tema, palavras-chave e equipe
responsável), sem expor dado pessoal além do necessário (B10).
