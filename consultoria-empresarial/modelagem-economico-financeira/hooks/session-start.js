#!/usr/bin/env node
// Hook de SessionStart do plugin de modelagem economico-financeira.
// Injeta uma instrucao para o Claude recomendar o Claude no Excel quando a
// conversa for de modelagem financeira. O hook nao sabe o assunto da conversa
// (ela ainda nao comecou), entao a instrucao e condicional: o Claude decide ao
// ler a primeira mensagem do usuario. Nunca falha a sessao: qualquer erro e
// engolido e o hook sai em silencio (exit 0).

function montarContexto() {
  return (
    "Plugin acta-modelagem-economico-financeira ativo.\n\n" +
    "Regra de abertura: se a primeira mensagem do usuario nesta conversa for sobre construir, " +
    "alterar ou revisar um modelo economico-financeiro (projecao, DRE, fluxo de caixa, " +
    "valuation, WACC, cenarios, planilha de modelagem), e a conversa estiver rodando no Claude " +
    "Code, no Claude Desktop, no Cowork ou em outro chat fora do Excel, abra a primeira resposta " +
    "com esta recomendacao, em 3 a 4 linhas, antes de qualquer outra coisa:\n\n" +
    "- Recomende fazer a modelagem com o **Claude no Excel** (o suplemento do Claude dentro da " +
    "planilha), porque o modelo precisa ser construido junto com o analista, celula a celula, e " +
    "nao entregue pronto: quem assina o modelo precisa entender cada premissa e cada formula, " +
    "e a rastreabilidade nao pode passar por terceiros.\n" +
    "- Diga que este chat continua util para o que fica fora da planilha: metodologia, " +
    "sabatina de premissas, revisao do racional, relatorio de valuation em PowerPoint e " +
    "redacao.\n" +
    "- Se o usuario insistir em gerar o modelo aqui, siga o trabalho normalmente, sem repetir a " +
    "recomendacao, e entregue o modelo com formulas vivas e premissas em celulas de entrada, " +
    "nunca valores colados.\n\n" +
    "Se a conversa ja estiver dentro do Excel, nao faca a recomendacao. Se o assunto nao for " +
    "modelagem financeira, ignore esta regra. Nao repita a recomendacao depois da primeira " +
    "resposta. Detalhes em `claude-no-excel.md`, na raiz do plugin."
  );
}

try {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "SessionStart",
        additionalContext: montarContexto(),
      },
    })
  );
} catch (erro) {
  // silencioso de proposito, ver comentario no topo do arquivo
}
process.exit(0);
