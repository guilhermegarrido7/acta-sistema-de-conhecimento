# PowerPoint: edição do deck do usuário, tabelas e layout de texto e evidência

Material de apoio de `identidade-visual`. Vem de mandatos de valuation em que o usuário editou o deck
em paralelo.

## 1. Não reconstrua o deck editado

Depois de edição manual, o deck não é regerado pelo script. Edite o arquivo do usuário e copie forma com
`copy.deepcopy`. O fluxo de gravação (arquivo de bloqueio, backup, render, comparação de texto,
gravação por cima) está em `ambiente-tecnico`, `references/ambiente-windows.md`, seção 10.6.

## 2. Aplicação de formato por regex

- Termo em inglês em itálico (*Enterprise Value*, *equity value*, *valuation*, *FCFF*, *WACC*,
  *capex*, *split payment*, *spread*, *rating*, *benchmark*). EBITDA, ROIC e NOPAT sem itálico (R4).
- Rótulo de tópico em negrito, terminado em dois-pontos (R3).
- Os dois se aplicam por regex sobre as execuções de texto, com checagem do resultado por diff.

## 3. Tabelas e gráficos

- Tabela de premissas com **borda teal**, no padrão do tema.
- Rótulo de barra pequena fica **por fora**, em **preto**. Rótulo branco dentro de barra pequena some.
- Figura e tabela numeradas ("Figura 4.", "Tabela 1."), com título de duas linhas (tema e unidade) e
  a fonte logo abaixo.

## 4. Layout de texto e evidência

Variante para o slide que argumenta com texto e prova com tabela ou figura, inspirada num relatório
executivo de referência e adaptada à paleta ACTA (B11):

- título do capítulo e subtítulo do assunto no topo, no padrão de duas linhas,
- à esquerda, **blocos de texto com ícone**, um argumento por bloco,
- à direita, a **tabela ou figura** com a fonte logo abaixo,
- frases-chave em **negrito na cor primária**, uma por bloco no máximo.

O divisor de capítulo continua sendo o do template, com "Capítulo N" e o nome (B12).
