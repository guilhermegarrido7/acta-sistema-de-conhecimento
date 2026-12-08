---
name: relatorio-de-valuation
description: Estruturar e produzir o relatório de valuation em PowerPoint no template ACTA, com quatro capítulos e apêndice, títulos por tópico, linha de mensagem só nos dois primeiros capítulos, mapa modelo-slides e manifesto de release. Acionar ao montar ou revisar o deck de valuation, ao conciliar números do deck com o modelo, ou ao rodar o checklist antes de entregar.
---

# Relatório de valuation: a arquitetura do documento e o release

## Papel desta skill

Direciona a estrutura, o tom e a montagem do relatório. Redige texto e monta slide quando pedido.
Não inventa número: todo dado que aparece no relatório vem do modelo (skills desta pasta) ou de
fonte citada. Esta skill organiza a apresentação, não o cálculo.

O relatório de valuation da ACTA segue um padrão de casa, testado em mandatos reais. Reaproveitá-lo
integralmente é o objetivo; desviar da estrutura sem motivo é o erro mais comum.

## O que o relatório é, e o que ele não é

É o documento que **converte o modelo em argumento**. Cada capítulo tem um trabalho: situar o leitor
(sumário), justificar por que a empresa cria valor (companhia e drivers), expor as premissas de forma
auditável (premissas), mostrar o número por cenário (resultados) e guardar o material técnico
rastreável (apêndice). Não é um dump de planilha em slide: toda tabela e todo gráfico está
ali para sustentar a linha de mensagem do slide.

## Identidade visual e template

- **Paleta, tipografia e armadilhas do tema PowerPoint** (Rawline SemiBold com `b="0"`, `clrMap`,
  tabelas "No Style, No Grid"): `acta-way:identidade-visual`, seção 4. Não repita aqui.
- **Template:** o template oficial de valuation da casa (`@@Template - Slide Valuation.pptx`). Ele
  **não é versionado neste repositório**, que é público. Pergunte ao usuário o caminho; não use outro
  deck como base.
- **Layouts, grade em polegadas, componentes e densidade de tabela:**
  [references/componentes-e-geometria.md](references/componentes-e-geometria.md).

## Estrutura de capítulos

Quatro capítulos de conteúdo e um apêndice padrão. Detalhe slide a slide em
[references/arquitetura-do-relatorio.md](references/arquitetura-do-relatorio.md).

| Bloco | Conteúdo | Obrigatório |
|---|---|---|
| Abertura | Capa, Aviso legal, Sumário do valuation | Sim |
| I. Sumário executivo | Quatro tópicos e um painel com metodologia, EV por cenário e considerações | Sim |
| II. A Companhia e drivers de valor | Companhia e mercado, DRE histórica com período parcial, normalização de EBITDA. ROIC e capital investido só quando sustentam a tese | Sim |
| III. Premissas e observações | Metodologia, premissas macro, drivers da projeção, WACC, dívida e capital de giro | Sim |
| IV. Resultados | DRE projetada, FCFF, painel por cenário (cópia do Sumário executivo), ponte de EV para equity value, Considerações finais | Sim |
| V. Apêndice | Pendências, sensibilidade WACC × g, WACC em dois slides, mapa da metodologia, métricas, solvência e glossário | Cada item, quando existir no modelo |
| Fechamento | Slide de encerramento da casa | Sim |

Adapte a quantidade de slides por capítulo ao mandato; a ordem e a função de cada capítulo não
mudam. Omita o que não se aplica (marco regulatório, receita de terceiro), nunca Aviso legal, Sumário
do valuation, Sumário executivo e Considerações finais. O slide de Resultados com o painel por cenário
é cópia idêntica do Sumário executivo, conferida antes da entrega.

## Títulos: tópico padronizado e linha de mensagem

O título do slide nomeia o tópico, não a conclusão. Padrão da casa em duas linhas:

```
<Nome do capítulo>
<Tópico do slide>
```

Exemplo: "Premissas e observações / Custo médio ponderado de capital (WACC)". A lista de tópicos
padrão por capítulo está em `references/arquitetura-do-relatorio.md`.

**A conclusão vai na linha de mensagem**, logo abaixo da régua do título ou no primeiro bullet do
corpo: uma frase, com número e fonte, sem adjetivo. Exemplo de forma: "WACC de X% em reais nominais,
com Ke pelo CAPM e Kd sintético, fontes na nota".

**A linha de mensagem só entra em dois blocos:** Sumário executivo e A Companhia e drivers de valor.
Premissas, Resultados e Apêndice ficam sem mensagem. Slides de comparáveis, passivos fiscais e
acordos trabalhistas também ficam sem mensagem. A causa econômica de cada premissa vai no corpo, na
ordem fato, mecanismo, premissa e efeito no valor
(`benchmark-parecer-economico.md` da `acta-way:redacao-acta`, B3 e B4).

Esta regra vale para o relatório de valuation. `teaser` e `information-memorandum`, do plugin de M&A,
são material de venda e mantêm título-asserção.

## Convenções de tabela, gráfico e nota

- **Histórico + projetado**: anos históricos sem sufixo, projetados com `E` (2026E). Casas decimais
  iguais dentro da mesma coluna.
- **Nota de rodapé numerada** ("Nota (1): ...") quando a cifra depende de fonte externa ou de cálculo
  não óbvio, no rodapé, nunca no corpo.
- **Fonte sempre citada** no placeholder de fonte do layout, mesmo repetida entre slides. A ACTA não
  é fonte: cite o dado primário (Companhia, órgão, autor). Padrões de nota, fonte e disclaimer:
  [references/fontes-notas-e-disclosures.md](references/fontes-notas-e-disclosures.md).
- **Disclaimer explícito** em toda limitação de comparabilidade (amostra pequena, escala diferente,
  dado estimado). Omitir para parecer mais robusto é o que a diligência do comprador expõe primeiro.
- **Caixa de metodologia** antes de todo resultado (valor terminal, WACC): título em Rawline SemiBold
  na cor primária e 2 a 4 frases sobre o método.
- **Cenários de receita no lugar da faixa de ±%.** O deck mostra o *Enterprise Value* por cenário.
  A faixa de ±% fixo, quando usada, é rotulada como convenção, com a sensibilidade WACC × g no
  apêndice (`triangulacao-e-faixa`, TF-03).
- **Método único permitido.** DCF por perpetuidade, sem triangulação, desde que o slide de metodologia
  justifique a escolha (RV-03).
- **Figura e tabela numeradas** ("Figura 4.", "Tabela 1."), com título de duas linhas (tema e unidade)
  e a fonte logo abaixo.
- **Cenário no subtítulo** de todo slide que depende dele. O cenário base fica no corpo do relatório;
  os demais cenários ficam em slide seguinte, com o mesmo subtítulo.

## Tom e voz

Terceira pessoa institucional ("Este relatório foi elaborado...", nunca "nós elaboramos"). Regras de
redação da casa para deck e relatório: `acta-way:redacao-acta`, seção 9 (sem ponto e vírgula, termo em
inglês em itálico, "ponte de EV para equity value", sem marcador de pendência). Padrão de parecer
(termo definido no primeiro uso, parágrafo de uma ideia, aritmética visível, escolha justificada):
`benchmark-parecer-economico.md` da `redacao-acta`. Denso e
factual: casas decimais consistentes, nunca arredondamento que esconda o driver. Nenhum adjetivo sem
número que o sustente. Resultado ruim ou dado atípico é dito explicitamente, na mesma régua de
honestidade que `qualidade-de-resultados` aplica ao EBITDA normalizado.

Explique a causa econômica antes da conclusão e evite "portanto considerou-se". Diga "por hipótese"
quando não houver documento da empresa que sustente a premissa (cronograma de parcelamento sem
calendário, data de mecanismo regulatório sem data fixada). Nota de rodapé só com o que muda a
leitura, e o slide não repete o que o título já disse (o escopo da receita, por exemplo). Mecânica de
imposto com número rastreável: "IRPJ (15% mais 10% de adicional) e CSLL (9%) somam 34% do lucro
tributável, aproximado pelo EBIT no FCFF".

## Do modelo ao slide

Todo número do deck tem célula de origem no modelo. O mapa de qual saída alimenta qual slide, e
como registrá-lo para a conciliação automática:
[references/mapa-modelo-para-slides.md](references/mapa-modelo-para-slides.md).

## Release: o manifesto antes de entregar

O deck não sai da casa sem o manifesto de release gerado por
`scripts/manifesto_release.py`: hash do modelo e do deck, erros de fórmula, conciliação modelo ×
deck pelo mapa, diff contra a versão anterior, busca de resíduos, gate de data da ponte e render em
PDF. Uso, parâmetros e leitura do resultado:
[references/qa-e-release-pptx.md](references/qa-e-release-pptx.md).

Antes de renderizar ou editar via COM, consultar `acta-way:ambiente-tecnico` (cópia de arquivo
travado, instância do Office do usuário, retry de RPC).

## Checklist antes de entregar

1. Todo slide de conteúdo tem título por tópico no padrão de duas linhas. Linha de mensagem com número
   e fonte só no Sumário executivo e em A Companhia e drivers de valor.
2. Todo número que aparece em mais de um slide (WACC, faixa, múltiplo, dívida líquida) é idêntico em
   todos os lugares e bate com a célula do modelo (manifesto, conciliação).
3. Toda tabela e gráfico tem fonte, nenhuma fonte é a ACTA e nenhuma é "fontes diversas".
4. Toda limitação relevante tem disclaimer no slide.
5. Paleta e tipografia do tema; nenhuma forma arredondada nova (o `roundRect` do layout de sumário é
   herança do template, não padrão).
6. Os divisores de capítulo batem com o Sumário do valuation.
7. Apêndice na ordem da arquitetura, com Pendências primeiro, sensibilidade WACC × g, WACC com fonte e
   a data da ponte de EV para equity value.
8. Manifesto de release sem pendência de gate.
9. Nenhuma nota com numeração duplicada ("Nota (1): Nota:") e "n.a." onde o dado não existe, nunca "0".
10. Todo número colado bate com o modelo recalculado, inclusive os que o mapa não cobre (sumário,
    FCFF, variação de giro, valor presente, equity, apêndice). A mesma premissa aparece igual em todos
    os slides que a repetem (percentual, ano final de convergência, crescimento). Tabela do deck é
    valor colado: toda mudança no modelo gera a lista dos slides afetados.
11. Percentual de parte do todo (lote, safra, contrato) usa no texto o mesmo critério de peso do
    cálculo, e o texto o declara.
12. Premissa que depende de data regulatória tem disclaimer no slide do FCFF (o FCFF parte do EBITDA,
    já líquido de IBS/CBS) e fonte nos slides que a usam. Nenhum marcador de "adicionar fonte" sobrou.
13. Diff de texto de todos os slides: só mudou o que se pretendia, e as edições do usuário foram
    preservadas. Mantenha o nome do arquivo e a versão quando o usuário pedir, e não crie versão nova
    por conta própria.
14. Conferência numérica por script entre texto, tabela e infográfico: mesmo valor, mesma grafia,
    percentual do texto saído da mesma célula da tabela, conclusão não mais forte que o corpo. Os
    contraexemplos estão no `benchmark-parecer-economico.md`.
15. Slide de Resultados com o painel por cenário idêntico ao Sumário executivo.
16. Revisão de figura: título sem erro de digitação, legenda com o nome do evento, infográfico com os
    números do texto.

## Matriz de decisões

Estrutura de capítulos (RV-01), tipo de título (RV-02) e método único (RV-03):
[references/matriz-de-decisoes.md](references/matriz-de-decisoes.md).

## O que entregar

1. O deck completo na estrutura acima, com os slides necessários ao mandato.
2. O mapa modelo → slides preenchido.
3. O manifesto de release, arquivado junto do deck em `~~entregaveis`.

## Próximo passo

Nenhum. Este é o artefato final do mandato de valuation. Se o relatório ou o manifesto expuser uma
inconsistência no modelo, volte para `revisao-de-modelo` antes de corrigir o slide.
