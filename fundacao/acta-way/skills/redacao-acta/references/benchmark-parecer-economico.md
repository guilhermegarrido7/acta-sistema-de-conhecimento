# Benchmark de parecer econômico: padrões de escrita e de arquitetura

Material de apoio de `redacao-acta` e de `acta-modelagem-economico-financeira:relatorio-de-valuation`.
Reúne o que se aprendeu ao comparar o trabalho da casa com dois relatórios de uma consultoria
econômica de referência: um parecer de reequilíbrio econômico-financeiro de contrato de limpeza
urbana (Tendências Consultoria, out/2026) e o relatório executivo de ressarcimento do mesmo contrato
(Tendências Consultoria, out/2026).

## Como usar

- O padrão de escrita e de arquitetura vale para a **argumentação qualitativa**. O formato visual
  continua sendo o da ACTA (`identidade-visual`).
- Este arquivo é separado das regras da casa de propósito. As regras da casa estão em
  `redacao-acta`. Aqui está o que o benchmark acrescenta.
- Os documentos de origem **não** vão para o repositório e não são citados além da referência acima.
  Cliente, contratante, consorciadas, signatários e número de ofício nunca aparecem em skill.
- Os dois relatórios têm erros de consistência numérica (seção 4). Eles entram como contraexemplo, não
  como modelo.

## 1. Escrita (T1 a T13)

| # | Regra | Como aparece no benchmark |
|---|---|---|
| T1 | Todo termo recorrente é definido no primeiro uso, entre aspas e parênteses, e usado sempre igual depois | ("Companhia"), ("Contrato"), ("Edital") |
| T2 | Voz impessoal e institucional | "Utilizou-se", "apresenta-se", "ressalta-se que" |
| T3 | Parágrafo de três a cinco linhas e uma ideia. A primeira frase diz a ideia e as seguintes a sustentam | Corpo inteiro do parecer |
| T4 | Conector lógico explícito entre parágrafos, só quando carrega relação (causa, conclusão, contraste) | "Assim", "Por sua vez", "Como consequência", "Ou seja" |
| T5 | O conceito vem antes da aplicação: definição com fonte (autor, ano, página), depois a regra do documento citada literalmente, depois a conclusão com "Assim," | Conceito de equilíbrio, cláusula do contrato, conclusão |
| T6 | Citação literal de documento ou lei em parágrafo recuado, em itálico e entre aspas, com a referência logo depois | Cláusula contratual, item do edital |
| T7 | Todo número de resultado declara base, escopo e unidade | "Impacto de 2,63% sobre o preço mensal total do contrato, já com todos os reflexos, em termos reais" |
| T8 | A aritmética da conclusão fica visível: parcela A mais parcela B dá o total, cada uma na mesma moeda e na mesma data | Duas parcelas e o total, em moeda de setembro de 2026 |
| T9 | Toda escolha de critério diante de lacuna documental é justificada, com o adjetivo da escolha | "De maneira conservadora", índice do reajuste contratual quando o contrato é omisso |
| T10 | Negrito no corpo só para o número central e a frase-conclusão | "Impacto econômico-financeiro estimado em 1,75%" |
| T11 | O fato externo é provado com fonte datada. O argumento de imprevisibilidade é provado com o que o mercado esperava antes do evento | Projeções de bancos anteriores ao evento |
| T12 | Nota de rodapé de fonte web com URL e "Acesso em dd/mm/aaaa" | Notas de fonte do parecer |
| T13 | O fechamento recapitula cada conclusão com o seu número, na ordem dos capítulos, e termina com uma frase formal | "Este é o nosso parecer." |

**T4 e o enchimento.** `redacao-acta` corta "nesse contexto" e "nesse sentido" quando abrem frase sem
carregar relação lógica. O conector do benchmark só vale quando liga duas ideias. Na dúvida, corte.

**T13 no deck.** A frase "Este é o nosso parecer." só serve para parecer ou laudo. No deck de
valuation, o equivalente é o slide "Considerações finais".

## 2. Arquitetura (B1 a B12)

| # | Padrão | Aplicação no valuation |
|---|---|---|
| B1 | Abertura "Informações importantes" com quem é a Companhia, quem contratou, a origem dos dados, a limitação "não incluiu a verificação independente dos dados fornecidos" e a declaração de isenção | Reforçar o Aviso legal com esses cinco elementos |
| B2 | A introdução traz contexto, objeto, eventos enumerados e o roteiro dos capítulos | O Sumário do valuation ganha uma frase por capítulo dizendo o que ele demonstra |
| B3 | Esqueleto paralelo para cada tema: descrição, efeito sobre a operação, impacto, metodologia, resultados | Cada premissa relevante segue a ordem fato, mecanismo, premissa e efeito no valor |
| B4 | Cadeia causal explícita: fato externo, mecanismo de transmissão, efeito na empresa, quantificação | Reforma tributária, crédito do cliente, absorção de parte da receita, efeito no EBITDA |
| B5 | Metodologia em passos numerados quando há *proxy*, com o *proxy* declarado ("adotou-se a rubrica X como *proxy* de Y") | Normalização do CMV, IBS/CBS, Kd sintético, novos contratos |
| B6 | Impacto isolado e combinado aparecem separados, com a explicação de por que o conjunto não é a soma | Cenários e sensibilidade: dizer quando os efeitos interagem (WACC × g, receita × margem) |
| B7 | Comparação em moeda constante, deflacionada pelo índice do próprio contrato, para isolar o excesso sobre o reajuste ordinário | Reajuste contratual × IPCA, preço real, custo real de insumo |
| B8 | Figuras e tabelas numeradas, com título de duas linhas (tema e unidade) e fonte logo abaixo | Deck e relatório em Word |
| B9 | Infográfico de mecanismo para leigo: cadeia de impacto com setas, "antes × agora" | Reforma tributária, ponte de EV para equity value, normalização do CMV |
| B10 | Página final de ficha técnica (título, tipo, cliente, código do projeto, data da versão final, tema, palavras-chave) e equipe responsável | Fechamento do deck e do laudo, sem expor dado pessoal além do necessário |
| B11 | Slide com título do capítulo e subtítulo do assunto, blocos de texto com ícone à esquerda, tabela ou figura à direita com a fonte, frases-chave em negrito na cor primária | Variante de layout em `identidade-visual` |
| B12 | Divisor de capítulo com "Capítulo N" e o nome | Já existe no template da ACTA |

## 3. Lógica qualitativa

- Cada premissa explica a causa econômica antes do número (B4).
- Resultado ruim ou dado atípico é dito explicitamente: EBITDA ajustado baixo, passivo fiscal
  equivalente a quase todo o EV, custo oculto como ponto de atenção.
- Toda escolha diante de lacuna é justificada (T9).
- Todo número que aparece em mais de um lugar é conferido contra o modelo, e toda mudança no modelo
  gera a lista dos slides afetados.

## 4. Contraexemplos: o que errou no benchmark

| Inconsistência encontrada | Lição |
|---|---|
| Tabela com total de uma cifra e texto com outra, diferença de uma casa | O número do texto bate com a tabela, conferido por script |
| Mesmo valor com grafia diferente em um único slide | Mesmo valor, mesma grafia em todo o documento |
| Aumento de 10,91% no texto e 10,61% na tabela | O percentual do texto sai da mesma célula da tabela |
| Diferença de R$ 1 entre texto e tabela no mesmo valor | Idem |
| "Parcialmente bloqueado" no corpo e "fechamento" na conclusão | A conclusão não pode ser mais forte que o corpo |
| 25% no texto e 20% no infográfico para a mesma grandeza | O infográfico usa os mesmos números do texto |
| Grafias diferentes do nome de uma empresa entre os dois documentos | A razão social é conferida na fonte, pelo CNPJ |
| Legenda de gráfico com o mês no lugar do nome do evento, título com "do dos" | A revisão de figura entra no checklist visual |

A conferência numérica entre texto e tabela por script, antes de entregar, é exatamente onde até
relatório de casa grande erra.
