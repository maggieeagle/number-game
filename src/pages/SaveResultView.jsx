import { useState } from "react";
import { PageActions } from "../components/PageActions.jsx";
import {
  readPlayerName,
  savePlayerName,
  savePrivateResult,
} from "../storage/resultsStorage.js";
import { savePublicResult } from "../storage/publicResultsStorage.js";

export function SaveResultView({ gameResult, t, onNavigate }) {
  const [playerName, setPlayerName] = useState(readPlayerName);
  const [shareResult, setShareResult] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSaveResult() {
    const nextPlayerName = playerName.trim();

    if (!nextPlayerName) {
      return;
    }

    setIsSaving(true);
    setErrorMessage("");

    try {
      const result = {
        ...gameResult,
        name: nextPlayerName,
      };

      savePlayerName(nextPlayerName);

      if (shareResult) {
        await savePublicResult(result);
      } else {
        savePrivateResult({
          ...result,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        });
      }

      setIsSaved(true);
    } catch {
      setErrorMessage(t.saveFailed);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="page-section result-save" aria-labelledby="save-title">
      <div className="section-heading">
        <h1 id="save-title">{t.gameOver}</h1>
      </div>

      <div className="result-summary" aria-label={t.gameSummary}>
        <span>{t.correctAnswers}: {gameResult.correctAnswers}</span>
        <span>{t.score}: {gameResult.score}</span>
      </div>

      {isSaved ? (
        <div className="save-form">
          <button type="button" onClick={() => onNavigate("results")}>
            {t.records}
          </button>
        </div>
      ) : (
        <form
          className="save-form"
          onSubmit={(event) => {
            event.preventDefault();
            handleSaveResult();
          }}
        >
          <label className="field">
            <span>{t.name}</span>
            <input
              name="playerName"
              placeholder={t.playerNamePlaceholder}
              type="text"
              value={playerName}
              onChange={(event) => setPlayerName(event.target.value)}
            />
          </label>

          <label className="checkbox-field">
            <input
              checked={shareResult}
              type="checkbox"
              onChange={(event) => setShareResult(event.target.checked)}
            />
            <span>{t.shareResult}</span>
          </label>

          {errorMessage && <p className="form-error">{errorMessage}</p>}

          <button disabled={isSaving} type="submit">
            {isSaving ? t.saving : t.saveResults}
          </button>
        </form>
      )}

      <PageActions>
        <button type="button" onClick={() => onNavigate("session")}>
          {t.startGame}
        </button>
      </PageActions>
    </section>
  );
}
