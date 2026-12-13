# Modelagem Econômico-Financeira

Construção de modelo econômico-financeiro: projeção de resultado e caixa, capital de giro, valuation, cenários e análise de sensibilidade, no framework Koller/McKinsey (NOPLAT, ROIC, lucro econômico, DCF) adaptado a mid-market fechado brasileiro (CPC/IFRS).

> **Pré-requisito: `acta-way`**, declarado como dependência no `plugin.json`: o `claude plugin install` deste plugin instala o `acta-way` junto. É onde vive o mecanismo de checkpoint entre sessões e consultores. Se a sua versão do Claude Code não instalar dependências, instale-o antes: `claude plugin install acta-way@acta-sistema-de-conhecimento --scope user`.
>
> **Status: completo.** As 15 skills do ciclo de vida estão escritas, com a camada de
> fundamento teórico (`fundamentos-koller`) e suas 5 referências detalhadas.
> Publicado em `marketplace.json`. Ver [docs/ROADMAP.md](../../docs/ROADMAP.md).

## O que faz

Conduz a construção e o julgamento de um modelo econômico-financeiro completo, da reorganização
das demonstrações contábeis ao diagnóstico de ROIC, projeção de mercado e cenários, custo de
capital, valor terminal, triangulação de faixa de valor, revisão final do modelo e o relatório de
valuation na identidade visual da casa, sempre ancorado no framework Koller/McKinsey e com os
ajustes de CPC 06 R2 (arrendamentos), CPC 33 (pensões) e CPC 15 (goodwill) para o contexto de
mid-market fechado no Brasil.

## Modelagem junto com o Claude no Excel

Ao abrir uma conversa de modelagem fora do Excel (Claude Code, Desktop, Cowork), o Claude recomenda na primeira resposta usar o **Claude no Excel**, para o modelo ser construído junto com o analista e não apenas gerado. O chat segue útil para metodologia, sabatina de premissas, revisão, relatório de valuation e redação. A recomendação vem de um hook de início de sessão (`hooks/session-start.js`) e está descrita em [claude-no-excel.md](claude-no-excel.md).

## Skills

| Skill | Etapa | Descrição |
|---|---|---|
| `fundamentos-koller` | Referência transversal | Camada teórica: NOPLAT, capital investido, ROIC, lucro econômico, FCF, key value driver formula. `user-invocable: false`, carregada pelas demais quando o conceito exato é necessário. |
| `reorganizacao-contabil` | 1 | Reorganização das demonstrações contábeis em base NOPLAT/capital investido, com reconciliação obrigatória entre as duas perspectivas. |
| `qualidade-de-resultados` | 2 | Normalização de EBITDA e checagem de qualidade de resultado antes de qualquer diagnóstico de retorno. |
| `diagnostico-de-roic` | 3 | Diagnóstico de criação de valor pelo ROIC: decomposição margem × giro, lucro econômico, spread contra o WACC, duração da vantagem competitiva (CAP). |
| `custo-de-capital` | 4 | Cálculo e defesa do WACC. |
| `capital-de-giro-e-capex` | 5 | Projeção de capital de giro operacional e CapEx, coerente com o ROIC diagnosticado. |
| `impostos-e-prejuizos-fiscais` | 6 | Tratamento de impostos operacionais ajustados e prejuízos fiscais acumulados na projeção. |
| `reforma-tributaria` | 6, apoio | Mapeamento do IBS, da CBS e do Imposto Seletivo a partir de 2027, do setor, da operação e do regime até a alíquota, o crédito e o efeito no caixa. Traz data de corte, artigo da norma em cada parâmetro e o teste de aluguel, operação entre partes relacionadas e consórcio. |
| `projecao-de-mercado-e-equity-story` | 7 | Menu de métodos de projeção de mercado/market share/receita (top-down, bottom-up, convergência a peers, curva-S, regressão macro, teto regulatório) e construção da equity story que sustenta o número, sabatinada antes de travar. |
| `projecao-e-cenarios` | 8 | Projeção de resultado e caixa em cenários, com a coerência entre crescimento e taxa de reinvestimento imposta pelo ROIC. |
| `saude-de-credito` | 9 | Avaliação da saúde de crédito do alvo/projeção (endividamento, cobertura, covenants). |
| `valor-terminal` | 10 | Mecânica do valor terminal e da convergência do spread ROIC-WACC ao fim do período de vantagem competitiva. |
| `triangulacao-e-faixa` | 11 | Triangulação da faixa de valor entre DCF, múltiplos de mercado e transações precedentes (football field). |
| `revisao-de-modelo` | 12 | Revisão final do modelo antes da entrega. |
| `relatorio-de-valuation` | 13 | Arquitetura do relatório em PowerPoint (quatro capítulos e apêndice, títulos por tópico com linha de mensagem), geometria do template, mapa modelo → slides e manifesto de release automatizado (`scripts/manifesto_release.py`). |

## Fluxo típico

`reorganizacao-contabil` → `qualidade-de-resultados` → `diagnostico-de-roic` → `custo-de-capital` →
`capital-de-giro-e-capex` → `impostos-e-prejuizos-fiscais` → `reforma-tributaria` → `projecao-de-mercado-e-equity-story` →
`projecao-e-cenarios` → `saude-de-credito` → `valor-terminal` → `triangulacao-e-faixa` →
`revisao-de-modelo` → `relatorio-de-valuation`, com `fundamentos-koller` carregado sob demanda em
qualquer etapa que precise do conceito exato.

## Matrizes de decisão

As skills funcionam como oráculo: cada decisão discricionária da etapa tem um bloco em
`skills/<skill>/references/matriz-de-decisoes.md`, com a pergunta, as alternativas, quando usar cada
uma, o efeito, o risco, a recomendação padrão e exemplos anonimizados. **O analista decide** e
registra a escolha no checkpoint do engajamento (`acta-way:checkpoint`,
`TEMPLATE-registro-de-decisao.md`), citando o ID do bloco.

| Prefixo | Skill |
|---|---|
| CC | `custo-de-capital` |
| RC | `reorganizacao-contabil` |
| QR | `qualidade-de-resultados` |
| RO | `diagnostico-de-roic` |
| CG | `capital-de-giro-e-capex` |
| IM | `impostos-e-prejuizos-fiscais` |
| PC | `projecao-e-cenarios` |
| VT | `valor-terminal` |
| TF | `triangulacao-e-faixa` |
| FK | `fundamentos-koller` |
| RV | `relatorio-de-valuation` |

Três regras de manutenção:

1. Alternativa nova só entra numa matriz depois de aparecer num projeto real e ser validada pelo
   sócio responsável.
2. Particularidade do modelo de negócio (driver de receita, CapEx por unidade física) não entra em
   matriz: fica no checkpoint do engajamento.
3. O exemplo registrado cita o caso pelo setor (`casos/`), nunca pelo nome, e sem números do cliente.

## Casos

| Caso | Perfil |
|---|---|
| [`casos/caso-a.md`](casos/caso-a.md) | Rede regional de mídia exterior digital, mid-market, venda a comprador estratégico |
| [`casos/caso-b.md`](casos/caso-b.md) | Prestadora de alimentação corporativa sob contrato, mid-market, passivo herdado |

## Convencoes

Este plugin segue as convencoes do repositorio, incluindo os placeholders de pasta
(`~~pasta de trabalho`, `~~arquivos recebidos`, ...). Ver [CONVENCOES.md](../../CONVENCOES.md).

Metodo transversal vive em `acta-way`; metodo da pratica, em `acta-metodo-consultoria`
ou `acta-metodo-auditoria`. Nao repita aqui o que ja esta la.
