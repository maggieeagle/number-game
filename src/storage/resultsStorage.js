const playerNameStorageKey = "number-game-player-name";
const resultsStorageKey = "number-game-results";

export function readPlayerName() {
  try {
    return window.localStorage.getItem(playerNameStorageKey) ?? "";
  } catch {
    return "";
  }
}

export function savePlayerName(playerName) {
  window.localStorage.setItem(playerNameStorageKey, playerName);
}

export function readPrivateResults() {
  try {
    const storedResults = window.localStorage.getItem(resultsStorageKey);

    if (!storedResults) {
      return [];
    }

    return JSON.parse(storedResults)
      .sort((left, right) => right.score - left.score);
  } catch {
    return [];
  }
}

export function savePrivateResult(result) {
  const nextResults = [result, ...readPrivateResults()].sort(
    (left, right) => right.score - left.score,
  );

  window.localStorage.setItem(resultsStorageKey, JSON.stringify(nextResults));

  return nextResults;
}
