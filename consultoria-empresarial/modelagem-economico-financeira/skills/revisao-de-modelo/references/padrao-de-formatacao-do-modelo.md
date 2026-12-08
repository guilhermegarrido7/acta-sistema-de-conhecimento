# Padrão de formatação do modelo e integridade técnica

Material de apoio da skill `revisao-de-modelo`. Vem da comparação do modelo do caso B com o modelo
de referência da casa (caso A, versão de formatação mais madura). Vale para auditar, e para editar
quando o usuário pedir.

## 1. Formatação (M1 a M12)

| # | Regra |
|---|---|
| M1 | Nenhum texto ao longo do modelo. A nota curta vira comentário. A nota longa, a fonte e a particularidade vão para o Apêndice, com origem (aba!célula), item, fonte e critério, uma frase por linha |
| M2 | Comentários poucos e curtos, sem número de linha e sem palavra de pendência. Fonte 9, largura de 220 a 340 pt, caixa colada à direita da célula e movendo-se com ela |
| M3 | Uma única linha do tempo. Nenhum bloco tem cabeçalho ou anos próprios |
| M4 | Premissa só na aba Inputs, em Drivers. O Modelo não tem valor digitado |
| M5 | Sem linha auxiliar. O índice acumulado sai de `EXP(SUMPRODUCT(LN(1+IPCA)))`, e os intermediários entram na fórmula que os usa |
| M6 | Tópico do template sem uso é apagado inteiro, com as referências religadas |
| M7 | Bordas, espaçamento entre seções (mesmo número de linhas e fio cinza) e largura de colunas no padrão |
| M8 | Azul para entrada, preto para fórmula, verde para link de outra aba. Open Sans. Título em #167D73 com faixa #CEF6F2. Sem grade |
| M9 | O rótulo de unidade bate com a exibição |
| M10 | Sem o caractere U+2212 em rótulo, porque ele força troca de fonte |
| M11 | Tributos só com o essencial. As checagens contra o realizado vão para o Apêndice |
| M12 | Tabela de impacto em "original × impactado × variação %", por item e no total, em sensibilidade e cenários |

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
