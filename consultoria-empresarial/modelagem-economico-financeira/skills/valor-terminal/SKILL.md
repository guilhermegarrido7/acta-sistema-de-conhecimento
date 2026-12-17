---
name: valor-terminal
description: Direcionar o valor terminal pela fórmula dos value drivers, com os testes de convergência que impedem a perpetuidade de embutir o impossível. Acionar ao calcular ou revisar valor terminal, ao escolher a taxa de crescimento na perpetuidade, ou ao avaliar o peso do terminal no valor.
---

# Valor terminal: onde mora a metade do preço

## Papel desta skill

**Oráculo. Não escreve na planilha.** Direciona o método, escolhe e defende o `g`, e roda os testes
de coerência. Quem digita é o analista.

Fundamento: skill `fundamentos-koller`, reference `estrutura_dcf_wacc.md`.

## Por que esta é a etapa mais perigosa do modelo

O valor terminal costuma responder por **metade a três quartos do enterprise value** num DCF de
cinco anos. Ou seja: a maior parte do preço não vem dos anos que você projetou com cuidado, vem de
uma fórmula com três variáveis.

Duas consequências:

1. **Erro aqui domina qualquer refinamento nos anos explícitos.** Meia hora ajustando o valor
   terminal vale mais que uma semana refinando o cronograma de SG&A do ano 3.
2. **É onde o otimismo se esconde melhor.** Um `g` de 5,5% em vez de 3,5% não parece nada num slide
   de premissas e move o valor em dois dígitos percentuais. É por isso que o comprador ataca esta
   linha primeiro.

## O método preferido: a fórmula dos value drivers

```
                NOPAT_(N+1) × (1 − g/ROIC)
VT  =  ─────────────────────────────────────────
                    (WACC − g)
```

`NOPAT_(N+1)` é o NOPAT do **ano seguinte** ao último explícito, não o do ano N. Ver a seção
"Qual ano entra" adiante.

É a fórmula que o modelo da casa já usa e documenta. A diferença dela para a Gordon simples sobre
FCF não é cosmética:

**A Gordon simples (`FCF/(WACC−g)`) esconde a taxa de reinvestimento.** Você escolhe um FCF e um `g`
sem que nada force os dois a serem compatíveis, e é assim que se produz um terminal que cresce 4%
para sempre consumindo capital de manutenção apenas.

**A fórmula dos value drivers torna a coerência obrigatória.** O termo `(1 − g/ROIC)` é exatamente a
parcela do NOPAT que sobra depois de reinvestir o necessário para sustentar `g`. Se você quer mais
crescimento, o numerador cai automaticamente. Não há como pedir crescimento de graça.

Corolário útil de ler no resultado: **se `ROIC = WACC`, o múltiplo implícito é `1/WACC`,
independentemente de `g`.** Crescimento sem spread não vale nada. Se o terminal do modelo mostra
valor subindo com `g` num negócio cujo ROIC terminal é igual ao WACC, há erro de fórmula.

## Escolher `g`: os limites que se defendem

Ordem de rigor, do mais defensável ao menos:

1. **`g` ≤ crescimento nominal de longo prazo da economia.** É o teto duro. Uma empresa que cresce
   acima do PIB nominal *para sempre* eventualmente é a economia inteira. Em BRL nominal, isso
   significa aproximadamente inflação de longo prazo mais crescimento real de longo prazo; peça ao
   usuário a premissa macro que ele está usando no modelo e mantenha coerência com ela, em vez de
   fixar um número aqui.
2. **`g` coerente com o regime do setor.** Setor em declínio estrutural pode ter `g` abaixo da
   inflação. Setor com déficit de infraestrutura e demanda compulsória pode sustentar `g` real
   positivo por mais tempo, mas não perpetuamente.
3. **`g` < WACC, obrigatoriamente.** Se `g ≥ WACC` a fórmula explode e produz valor infinito ou
   negativo. O modelo da casa traz a flag explícita "crescimento na perpetuidade ≥ WACC?". Se ela
   acender, pare.

**Nominal ou real?** O `g` tem de estar na mesma base do WACC e do fluxo. Modelo em BRL nominal com
WACC nominal exige `g` nominal, e é aqui que mora a inconsistência mais comum em modelo brasileiro:
projetar fluxo em termos reais e descontar a WACC nominal, o que subestima o valor
sistematicamente. Verifique a base das três variáveis antes de discutir o número.

## Escolher o ROIC terminal: a decisão que quase ninguém toma

Tão importante quanto `g`, e muito mais frequentemente ignorada: o modelo simplesmente carrega o
ROIC do último ano projetado para a perpetuidade.

O que a evidência de mercado sustenta: **retorno excepcional reverte à média.** Concorrência,
entrada e imitação corroem spread. Manter ROIC de 48% na perpetuidade é afirmar que a barreira dura
para sempre, afirmação que precisa de defesa documental, não de inércia de planilha.

### A distinção que quase todo mundo erra: RONIC ≠ ROIC médio

A fórmula usa o retorno sobre o **capital novo** investido (RONIC), não o ROIC médio da empresa. A
consequência é contraintuitiva e importa muito na defesa do modelo:

> **Colocar `RONIC = WACC` no terminal NÃO afirma que a vantagem competitiva termina.**

O capital já investido continua rendendo o retorno projetado no último ano explícito. Só o capital
*incremental* rende o custo de capital. O ROIC médio agregado, portanto, **cai gradualmente**, e não
salta para o WACC.

A ilustração de Koller: um varejista abre as primeiras lojas nos melhores pontos, com retorno alto.
Conforme cresce, os pontos bons acabam e o retorno da loja marginal converge ao custo de capital.
Isso não significa que as primeiras lojas passem a render o custo de capital: "um ponto excelente é
difícil de superar".

A velocidade do decaimento do ROIC médio depende de `g`: quanto mais a empresa cresce, mais capital
novo entra rendendo menos, e mais rápido o médio cai. Com retorno de 18% sobre a base, RONIC de 10%,
WACC de 10% e `g` de 5%, o ROIC médio leva cerca de uma década para chegar à metade do caminho, e
décadas para se aproximar do WACC.

**Duas consequências práticas:**

1. **Para o comprador que objeta** "seu terminal assume vantagem eterna": não, assume RONIC igual ao
   custo de capital; o ROIC médio ainda decai. É a resposta correta e ela é forte.
2. **Para o analista que se sente generoso** ao usar `RONIC = WACC`: ele já está sendo conservador na
   medida certa, e **não precisa também derrubar o ROIC do capital existente**. Fazer as duas coisas é
   punir o valor duas vezes.

### As três posturas

| Postura | RONIC terminal | Quando se defende |
|---|---|---|
| **RONIC = WACC** | igual ao custo de capital | O padrão defensável. Crescimento no terminal nem cria nem destrói valor, e dispensa defender `g` agressivo. Mas ver o erro 2 adiante: para negócio com marca forte ou barreira alta, isso subestima. |
| **RONIC entre o atual e o WACC** | convergência parcial | Quando a barreira existe e se desgasta. Exige declarar para quanto converge. |
| **RONIC ≈ ROIC atual** | mantém o spread no capital novo | Só com barreira estrutural documentada, e **obrigatoriamente acoplado a um `g` economicamente modesto**. RONIC alto com `g` alto é a combinação que produz valor implausível. |

Quando o ROIC médio do setor, em dado de mercado, fica abaixo do WACC, adote RONIC = WACC e diga no
texto que `g` passa a ter efeito quase nulo (`references/erros-e-peso-do-terminal.md`). `g` é o IPCA
de longo prazo.

A tese de CAP da skill `diagnostico-de-roic` **é** o argumento aqui. As duas precisam dizer a mesma
coisa: se o deck afirma barreira permanente, precisa nomear qual.

### O estágio de convergência

Quando a convergência é parcial e leva anos, o terminal de estágio único não dá conta. A estrutura
que resolve é **dois estágios**: um período explícito de convergência, em que o ROIC decai
gradualmente do nível atual para o de regime, e só depois a perpetuidade.

O efeito no resultado é característico e vale conhecer: o valor fica **muito sensível ao WACC e
pouco sensível a `g`**, porque o segundo estágio, já com spread comprimido, contribui menos, e o
peso migra para o desconto. Se a sua sensibilidade mostra esse padrão, é sinal de que o modelo está
construído assim, não de erro.

## Qual ano entra: N+1 na perpetuidade, N no múltiplo de saída

Os dois métodos medem o valor terminal na mesma data, o fim do último ano explícito (N), mas partem
de métricas de anos diferentes. Misturar as bases é erro mecânico e silencioso.

| Método | Métrica que entra | Por quê |
|---|---|---|
| **Perpetuidade** (value drivers ou Gordon) | Do ano **N+1**: `NOPAT_(N+1)` ou `FCF_(N+1)`, que é a métrica do ano N vezes `(1 + g)` | A fórmula `X/(WACC − g)` avalia uma série que começa um período à frente. O primeiro fluxo da perpetuidade é o de N+1 |
| **Múltiplo de saída** | Do próprio ano **N**: `EBITDA_N` (ou a métrica do múltiplo) | O múltiplo de mercado é preço sobre a métrica dos últimos doze meses. Aplicá-lo à do último ano projetado é a mesma base com que ele foi observado |

Quatro cuidados:

1. **`N+1 = N × (1 + g)` só vale se o ano N for normalizado.** Se o ano N ainda tem giro, CapEx ou
   margem em movimento, normalize antes. Não faça crescer toda linha por `g`: ver o erro 1 em
   [references/erros-e-peso-do-terminal.md](references/erros-e-peso-do-terminal.md). Na fórmula dos
   value drivers o reinvestimento sai de `g/ROIC`, e o problema não aparece.
2. **Erros típicos e o tamanho deles.** Aplicar Gordon sobre `FCF_N` sem crescer `g` subavalia o VT
   em `g` (4% de crescimento, 4% a menos). Aplicar o múltiplo LTM sobre `EBITDA_(N+1)` superavalia
   na mesma proporção.
3. **Múltiplo forward muda a regra.** Se o múltiplo do setor é sobre o EBITDA do próximo ano (NTM),
   a métrica é a de N+1. O que importa é casar a base temporal do múltiplo com a da métrica, e
   declarar qual é. O padrão da casa é LTM, com a métrica de N.
4. **O múltiplo implícito herda a mesma lógica.** `VT / EBITDA_N` é o múltiplo LTM, comparável ao
   de mercado. Dividir por `EBITDA_(N+1)` dá o múltiplo forward, cerca de `(1 + g)` menor; não o
   compare com um múltiplo LTM do setor.

A data de **desconto** é outro assunto, tratado no teste 14: com meio de período, a perpetuidade
desconta em N − 0,5 e o múltiplo em N.

## Múltiplo de saída: sanity check, e não método

O modelo da casa traz três variantes de DCF: perpetuidade, múltiplo de mercado e múltiplo de
transações precedentes. Isso é útil como **triangulação**, e é assim que deve ser apresentado.

Mas há uma hierarquia metodológica que precisa ficar clara:

**A perpetuidade é o método primário.** O múltiplo de saída importa um valor de mercado atual para
uma data futura, isto é, presume que em cinco anos o mercado pagará o mesmo múltiplo que paga hoje,
o que é premissa sobre o mercado, não sobre a empresa. E introduz circularidade: se você usa
múltiplo de mercado para chegar ao valor, o valuation vira uma forma indireta de dizer "vale o que
os outros valem".

**Use o múltiplo de saída para conferir a perpetuidade**, não o contrário. Calcule o múltiplo
implícito no seu valor terminal por perpetuidade:

```
Múltiplo terminal implícito = VT / EBITDA_N        (base LTM, a do múltiplo de mercado)
```

Se ele sair muito fora do que o setor negocia em regime estacionário, uma das duas está errada, e a
comparação obriga a descobrir qual. Se sair em linha, você tem duas metodologias independentes
concordando, o que é o argumento mais forte que existe num deck.

Nota do template: o múltiplo terminal a usar **é o de regime estacionário do setor**, não o múltiplo
que o alvo persegue na transação. Confundir os dois embute o prêmio da venda dentro do próprio
valor, em dupla contagem.

Duas regras práticas: perpetuidade e múltiplo de saída usam o **mesmo horizonte**, e o múltiplo só
vai ao deck com fonte, data e amostra documentadas. Fonte, peso e escolha de `g`:
[references/matriz-de-decisoes.md](references/matriz-de-decisoes.md) (VT-01 a VT-03).

## Os testes de coerência

Rode todos antes de aceitar o terminal. É o que distingue um valor terminal de um número.

| # | Teste | Falha significa |
|---|---|---|
| 1 | `g < WACC` | Fórmula inválida. Pare. |
| 2 | `g ≤` crescimento nominal de longo prazo da economia | A empresa vira a economia. Reduza `g`. |
| 3 | `g` na mesma base (nominal/real) do WACC e do fluxo | Inconsistência que enviesa o valor. |
| 4 | ROIC terminal com argumento declarado | Spread perpétuo por inércia de planilha. |
| 5 | Taxa de reinvestimento terminal = `g/ROIC` | O terminal cresce sem reinvestir. |
| 6 | **CapEx terminal ≈ depreciação terminal** | Se CapEx < depreciação, o terminal está liquidando a base de ativos e gerando fluxo insustentável. |
| 7 | **Dias de capital de giro estáveis no terminal** | Capital de giro em movimento na perpetuidade é incoerência: melhoria contínua para sempre. |
| 8 | **Margem terminal estável e plausível** | Margem que ainda sobe no terminal presume ganho perpétuo. |
| 9 | Alíquota terminal em regime normal | Benefício fiscal temporário embutido na perpetuidade. Ver `impostos-e-prejuizos-fiscais`. |
| 10 | Múltiplo terminal implícito comparado ao setor, na mesma base (LTM ou NTM) | Divergência grande exige explicação. Base diferente cria divergência falsa de `(1 + g)`. |
| 11 | Peso do VT no EV | Diagnóstico, não sintoma. Ver abaixo. |
| 12 | **VT medido no ano N é descontado por N anos, não N+1; e a métrica certa entra em cada método** | Erro mecânico frequente. Se o terminal é calculado sobre o fluxo do ano 6 mas está expresso na data do ano 5, desconte 5 anos. Perpetuidade usa a métrica de N+1; múltiplo de saída usa a de N (seção "Qual ano entra"). Com convenção de meio de período, ver o teste 14. |
| 13 | **Capital de giro terminal como % constante da receita** | Ver o erro 1 adiante; é o erro que mais subestima valor. |
| 14 | **Meio de período: o VT descontado na data do último fluxo** | Com os fluxos a meio de período, o terminal por perpetuidade é descontado como o último fluxo (N − 0,5), e o múltiplo de saída é descontado em N. Descontar a perpetuidade em N subavalia o valor. Em período parcial, o primeiro desconto é o parcial ÷ 2 e os seguintes são parcial + n − 0,5. Ver [references/erros-e-peso-do-terminal.md](references/erros-e-peso-do-terminal.md). |

## Os três erros clássicos, e todos subestimam o valor

Nota que importa a um mandato de venda: **os três erros clássicos de valor terminal empurram o valor
para baixo.** São exatamente os erros que um analista comete tentando ser prudente, e prudência mal
aplicada aqui custa dinheiro ao vendedor.

| Erro | Em uma frase |
|---|---|
| Extrapolação ingênua do ano-base | Projetar o terminal a partir de um ano que não é normalizado |
| Conservadorismo ingênuo | Cortar `g` ou o ROIC terminal por precaução, sem critério |
| Conservadorismo proposital | Escolher a premissa baixa para não ter de defendê-la |

O desenvolvimento de cada um, o tratamento do peso do valor terminal no total e a resposta para
quando esse peso assusta o cliente estão em
[references/erros-e-peso-do-terminal.md](references/erros-e-peso-do-terminal.md).

## Ativo de vida finita: quando não há perpetuidade

Caso relevante e frequentemente mal tratado nos setores de mandato: **concessão com prazo, aterro
com capacidade finita, jazida, contrato de longo prazo sem renovação garantida, PCH com outorga
vencendo**.

Nesses casos a perpetuidade é simplesmente errada. O que se faz:

- Projete até o fim da vida útil ou do prazo contratual, explicitamente.
- Trate o **valor residual** ao fim: valor de sucata, obrigação de desmobilização, valor de
  renovação se houver expectativa fundamentada.
- **Inclua a obrigação de encerramento**: em aterro, a provisão de encerramento de célula e
  recuperação de área degradada é grande, cresce por atualização financeira, e é tratada errado por
  padrão. Ela é saída de caixa futura e precisa estar no fluxo ou na dívida líquida, nunca nos dois.
- Se houver expectativa de renovação, modele-a como **cenário com probabilidade**, não como certeza
  embutida no caso base.

Pergunte ao usuário sobre prazo e renovação sempre que o setor sugerir vida finita. Não presuma
perpetuidade porque a fórmula do template a oferece.

## O que entregar

1. O valor terminal pelo método primário, com `g`, ROIC terminal e WACC declarados e justificados.
2. O argumento do ROIC terminal, amarrado à tese de CAP.
3. A tabela dos quatorze testes, com o resultado de cada um.
4. O peso do VT no EV.
5. O múltiplo terminal implícito, comparado ao regime estacionário do setor.
6. A sensibilidade WACC × `g`, e, quando houver estágio de convergência, a leitura de por que o
   valor é mais sensível ao WACC que a `g`.
7. Se o ativo tem vida finita: o tratamento adotado em vez da perpetuidade.

## Próximo passo

`triangulacao-e-faixa`: o DCF é uma das metodologias do football field, não a resposta. E
`revisao-de-modelo`, onde estes testes entram na bateria de auditoria.
