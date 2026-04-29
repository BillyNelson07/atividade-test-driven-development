/**
 * leaderboard.js
 * Regras de Negócio — Ranking de Jogadores
 *
 * ❌ NÃO implemente lógica de cálculo diretamente aqui.
 * ✅ OBRIGATÓRIO: importe e use as funções de playerUtils.js.
 *
 * Fluxo TDD:
 *   1. Rode os testes → veja tudo VERMELHO
 *   2. Implemente UMA função por vez
 *   3. Rode novamente → veja ela ficar VERDE
 *   4. Repita até todos os testes passarem
 */

import { calcWinRate, getRank } from "./playerUtils.js";

export function createPlayer(nome, vitorias, totalPartidas) {
  if (!nome) {
    return error;
  }
  const mediaVitorias = calcWinRate(vitorias, totalPartidas);
  const ranking = getRank(mediaVitorias);
  const novoJogador = {
    name: nome,
    wins: vitorias,
    totalGames: totalPartidas,
    winRate: mediaVitorias,
    rank: ranking,
  };
  return novoJogador;
}

export function getTopPlayer(players) {
  if (!players || players.length === 0) {
    return error;
  }

  return players.reduce((top, player) => {
    return player.winRate > top.winRate ? player : top;
  });
}

export function filterByRank(players, rank) {
  const validRanks = ["Lendário", "Diamante", "Ouro", "Prata", "Bronze"];

  if (!validRanks.includes(rank)) {
    return error;
  }

  return players.filter((player) => player.rank === rank);
}

export function getLeaderboardSummary(players) {
  if (!players || players.length === 0) {
    return error;
  }

  // Objeto inicial para acumular os dados
  const summary = {
    total: players.length,
    legendary: 0,
    diamond: 0,
    gold: 0,
    silver: 0,
    bronze: 0,
  };

  const rankMap = {
    Lendário: "legendary",
    Diamante: "diamond",
    Ouro: "gold",
    Prata: "silver",
    Bronze: "bronze",
  };

  players.forEach((player) => {
    const key = rankMap[player.rank];
    if (key) {
      summary[key]++;
    }
  });

  return summary;
}
