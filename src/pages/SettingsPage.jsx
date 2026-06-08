import { PageActions } from "../components/PageActions.jsx";

const languages = [
  { value: "et", label: "Eesti" },
  { value: "en", label: "English" },
  { value: "ru", label: "Русский" },
];

const themes = [
  { value: "light", label: "Hele" },
  { value: "dark", label: "Tume" },
];

export function SettingsPage({ settings, t, onNavigate, onSettingsChange }) {
  function updateSetting(field, value) {
    onSettingsChange({
      ...settings,
      [field]: field === "difficulty" ? Number(value) : value,
    });
  }

  return (
    <section className="page-section" aria-labelledby="settings-title">
      <div className="section-heading">
        <h1 id="settings-title">{t.settingsTitle}</h1>
      </div>

      <form className="settings-form">
        <label className="field">
          <span>{t.language}</span>
          <select
            value={settings.language}
            onChange={(event) => updateSetting("language", event.target.value)}
          >
            {languages.map((language) => (
              <option key={language.value} value={language.value}>
                {language.label}
              </option>
            ))}
          </select>
        </label>

        <fieldset className="field">
          <legend>{t.theme}</legend>
          <div className="segmented-control">
            {themes.map((theme) => (
              <label key={theme.value}>
                <input
                  checked={settings.theme === theme.value}
                  name="theme"
                  type="radio"
                  value={theme.value}
                  onChange={(event) =>
                    updateSetting("theme", event.target.value)
                  }
                />
                <span>{t[`${theme.value}Theme`] ?? theme.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="field">
          <span>{t.difficulty}</span>
          <input
            max="20"
            min="2"
            type="range"
            value={settings.difficulty}
            onChange={(event) => updateSetting("difficulty", event.target.value)}
          />
          <strong>{settings.difficulty}</strong>
        </label>
      </form>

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
