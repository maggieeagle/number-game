import { PageActions } from "../components/PageActions.jsx";

export function GamePage({ settings, t, onNavigate }) {
  return (
    <section className="page-section game-start" aria-labelledby="game-title">
      <div className="section-heading">
        <h1 id="game-title">{t.game}</h1>
        <p className="lead">
          {t.selectedDifficulty}: <strong>{settings.difficulty}</strong>
        </p>
      </div>

      <button
        className="primary-action"
        type="button"
        onClick={() => onNavigate("session")}
      >
        {t.startGame}
      </button>

      <PageActions>
        <button type="button" onClick={() => onNavigate("home")}>
          {t.goHome}
        </button>
        <button type="button" onClick={() => onNavigate("settings")}>
          {t.goOptions}
        </button>
      </PageActions>
    </section>
  );
}
