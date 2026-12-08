# Classificação dos ajustes e normalização de lançamentos em lote

Material de apoio da skill `qualidade-de-resultados`. Vem do caso B (prestadora de alimentação
corporativa sob contrato, perímetro consolidado de empresas relacionadas, Lucro Presumido).

## 1. Três graus de evidência

Todo ajuste é classificado antes de entrar na tabela de add-backs.

| Grau | Critério | Tratamento |
|---|---|---|
| **Comprovado** | Há documento primário que o sustenta (nota fiscal, razão, contrato, extrato) | Entra no EBITDA ajustado se for material |
| **Indício** | Há inconsistência entre dois documentos, sem prova do que é o certo | Não entra. Vai para Pendências com o efeito quantificado |
| **Hipótese** | Inferência do analista sem documento | Não entra. Aparece como sensibilidade, declarada como inferência |

Só o comprovado e material entra no EBITDA ajustado. O vendedor aceita bem a regra porque ela
protege o número na diligência do comprador.

## 2. Normalização do CMV lançado em lotes retroativos

**Sintoma.** O CMV do período parcial sai de uma contagem de estoque feita de uma vez, com efeito
retroativo, e não mês a mês. O custo dos meses fechados parece normal e o do último mês carrega a
diferença acumulada.

**Método, em passos (B5).**

1. Calcule a taxa de CMV sobre a receita nos meses fechados do mesmo ano.
2. Aplique essa taxa à receita do período parcial. A diferença para o CMV contabilizado é o ajuste.
3. Reduza o estoque no mesmo valor, para o ajuste não criar lucro e caixa que não existem.
4. Declare a rubrica usada como *proxy* ("adotou-se o CMV dos meses fechados como *proxy* do CMV
   normal do período").
5. Se a normalização é simples, ela fica no mesmo slide da tabela do EBITDA, sem slide próprio.

## 3. Outras regras do caso

- **Ano com ajuste contra o patrimônio líquido fica fora da base.** Um ano cujo resultado foi
  corrigido por lançamento direto no PL não entra na média histórica nem no ano de referência.
- **Acordos e perdas judiciais ficam abaixo do EBITDA.** São não recorrentes e, quando há saldo,
  vão para a ponte de EV para equity value (`triangulacao-e-faixa`).
- **Pró-labore e aluguel sem documento viram pendência.** Sem contrato ou recibo, o ajuste de
  mercado é hipótese, não comprovado.
- **EBITDA contábil e EBITDA ajustado aparecem sempre separados**, com o qualificador em todo uso (R9).

## 4. Formato da tabela

Para cada ajuste, **original × ajustado × variação %**, item a item e no total (M12). A tabela
"Do EBITDA contábil ao EBITDA ajustado" traz um bloco "Análises e perspectivas" ao lado, com a leitura
do que o ajuste diz sobre a qualidade do resultado. Quando o EBITDA ajustado é baixo, o texto diz
que é baixo.
