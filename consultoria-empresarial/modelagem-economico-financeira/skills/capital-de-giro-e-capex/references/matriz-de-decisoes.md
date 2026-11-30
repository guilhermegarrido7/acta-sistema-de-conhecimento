# Matriz de decisões: capital de giro e CapEx

Oráculo, não regra. Cada bloco traz a pergunta, as alternativas, quando usar cada uma, o efeito, o
risco e a recomendação padrão. **O analista decide** e registra a escolha no checkpoint do
engajamento com o ID do bloco (`acta-way:checkpoint`, `references/TEMPLATE-registro-de-decisao.md`).
Alternativa nova só entra aqui depois de aparecer num projeto real e ser validada pelo sócio
responsável. Os exemplos citam casos anonimizados de [`casos/`](../../../casos/).

A forma de calcular o CapEx unitário a partir do driver físico de cada negócio é particularidade do
modelo de negócio e **não** entra nesta matriz. Ela fica no checkpoint do engajamento.

---

## CG-01 · Caixa mínimo operacional

| Alternativa | Quando usar | Risco |
|---|---|---|
| % da receita | Padrão simples, com referência bibliográfica | Percentual sem lastro na operação |
| Dias de custo caixa | Operação com sazonalidade de pagamento | Exige base de custo caixa limpa |
| Zero (todo caixa é excedente) | Conta garantida ou limite cobre o descasamento | Superestima o caixa que entra na ponte |

**Regra:** o caixa mínimo fica dentro do capital de giro operacional e **não** entra na ponte; só o
excedente entra (`triangulacao-e-faixa`). Caixa restrito (depósito bloqueado, garantia, covenant) não
é excedente.

**Registrar no checkpoint:** método, parâmetro e fonte.

**Exemplo registrado.** Caso A: 2% da receita líquida, com referência a Koller, Goedhart & Wessels.

## CG-02 · IBS/CBS no capital de giro

| Alternativa | Quando usar | Risco |
|---|---|---|
| **Recebível sobre a receita líquida, sem passivo de IBS/CBS** (padrão sugerido, a partir da data do split) | Split payment em vigor para o meio de recebimento do cliente | A data do split é hipótese: declare |
| Recebível com tributo e passivo a recolher em dias (média dos dois últimos anos fechados) | Antes do split, inclusive na fase de testes | Gera necessidade residual de giro, que se reverte quando o split começa |
| Passivo de IBS/CBS com prazo igual ao PMR | Não usar como mecânica | As linhas se anulam só por coincidência aritmética; serve de teste de neutralidade |

**Regra:** dedução na DRE e efeito de caixa são explicados separadamente. A data do split, a etapa em
que ela se apoia e a fonte são declaradas (`reforma-tributaria`).

**Registrar no checkpoint:** data adotada do split, prazo do passivo antes dele, valor residual de
giro gerado e ano em que se reverte.

**Exemplo registrado.** Caso A: passivo em dias até a fase de testes e recebível líquido a partir do
ano seguinte, com o teste de neutralidade de prazos iguais.
