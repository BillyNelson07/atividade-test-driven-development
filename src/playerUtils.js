/**
 * playerUtils.js
 * Utilitários de Jogador — Ranking de Jogadores
 *
 * ❌ NÃO modifique os nomes das funções nem os parâmetros.
 * ✅ Sua missão: implementar cada função até todos os testes passarem.
 *
 * Fluxo TDD:
 *   1. Rode os testes → veja tudo VERMELHO
 *   2. Implemente UMA função por vez
 *   3. Rode novamente → veja ela ficar VERDE
 *   4. Repita até todos os testes passarem
 */

export function calcWinRate(wins, totalGames) {
  if (totalGames === 0 || wins > totalGames || wins < 0) {
    return error;
  }
  return (wins / totalGames) * 100;
}

export function getRank(winRate) {
  if (typeof winRate !== "number" || Number.isNaN(winRate)) {
    throw new Error("winRate deve ser um número");
  }

  const ranks = [
    { limite: 75, liga: "Lendário" },
    { limite: 55, liga: "Diamante" },
    { limite: 40, liga: "Ouro" },
    { limite: 25, liga: "Prata" },
    { limite: 0, liga: "Bronze" },
  ];

  // Encontra o primeiro rank onde o winRate é maior ou igual ao limite
  const rank = ranks.find((r) => winRate >= r.limite);

  return rank ? rank.liga : "Bronze";
}

export function isElite(winRate) {
  if (winRate >= 75) {
    return true;
  } else if (winRate < 75) {
    return false;
  } else {
    return error;
  }
}

export function calcKDA(kills, deaths, assists) {
  if (deaths === 0) {
    return kills + assists;
  } else if (kills === 0 && assists === 0) {
    return 0;
  } else if (kills < 0) {
    return error;
  } else if (deaths < 0) {
    return error;
  } else {
    return (kills + assists) / deaths;
  }
}
