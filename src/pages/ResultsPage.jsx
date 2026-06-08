import { useEffect, useState } from "react";
import { PageActions } from "../components/PageActions.jsx";
import { readPublicResults } from "../storage/publicResultsStorage.js";
import { readPrivateResults } from "../storage/resultsStorage.js";

const displayedResultsLimit = 10;

export function ResultsPage({ t, onNavigate }) {
  const [activeTab, setActiveTab] = useState("public");
  const [privateResults] = useState(readPrivateResults);
  const [publicResults, setPublicResults] = useState([]);
  const [isLoadingPublicResults, setIsLoadingPublicResults] = useState(false);
  const [publicResultsError, setPublicResultsError] = useState("");

  useEffect(() => {
    if (activeTab !== "public") {
      return;
    }

    let isCurrentRequest = true;

    async function loadPublicResults() {
      setIsLoadingPublicResults(true);
      setPublicResultsError("");

      try {
        const nextPublicResults = await readPublicResults();

        if (isCurrentRequest) {
          setPublicResults(nextPublicResults);
        }
      } catch {
        if (isCurrentRequest) {
          setPublicResultsError(t.publicResultsError);
        }
      } finally {
        if (isCurrentRequest) {
          setIsLoadingPublicResults(false);
        }
      }
    }

    loadPublicResults();

    return () => {
      isCurrentRequest = false;
    };
  }, [activeTab, t.publicResultsError]);

  const isPublicTab = activeTab === "public";
  const results = (isPublicTab ? publicResults : privateResults).slice(
    0,
    displayedResultsLimit,
  );

  return (
    <section className="page-section" aria-labelledby="results-title">
      <div className="section-heading">
        <h1 id="results-title">{t.records}</h1>
      </div>

      <div className="tabs" role="tablist" aria-label={t.records}>
        <button
          aria-selected={activeTab === "public"}
          role="tab"
          type="button"
          onClick={() => setActiveTab("public")}
        >
          {t.publicResults}
        </button>
        <button
          aria-selected={activeTab === "private"}
          role="tab"
          type="button"
          onClick={() => setActiveTab("private")}
        >
          {t.privateResults}
        </button>
      </div>

      <div className="table-wrap" aria-busy={isPublicTab && isLoadingPublicResults}>
        <table>
          <thead>
            <tr>
              <th>{t.name}</th>
              <th>{t.difficulty}</th>
              <th>{t.correct}</th>
              <th>{t.score}</th>
            </tr>
          </thead>
          <tbody>
            {isPublicTab && isLoadingPublicResults ? (
              <tr className="status-row">
                <td colSpan="4">{t.loadingResults}</td>
              </tr>
            ) : isPublicTab && publicResultsError ? (
              <tr className="status-row">
                <td colSpan="4">{publicResultsError}</td>
              </tr>
            ) : results.length === 0 ? (
              <tr className="status-row">
                <td colSpan="4">{t.noResults}</td>
              </tr>
            ) : (
              results.map((result) => (
                <tr key={result.id}>
                  <td>{result.name}</td>
                  <td>{result.difficulty}</td>
                  <td>{result.correctAnswers}</td>
                  <td>{result.score}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <PageActions>
        <button type="button" onClick={() => onNavigate("home")}>
          {t.goHome}
        </button>
        <button type="button" onClick={() => onNavigate("game")}>
          {t.goGame}
        </button>
      </PageActions>
    </section>
  );
}
