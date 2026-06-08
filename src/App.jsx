import { useCallback, useEffect, useState } from "react";
import { AppHeader } from "./components/AppHeader.jsx";
import { PageShell } from "./components/PageShell.jsx";
import { getTranslation } from "./i18n/translations.js";
import { GamePage } from "./pages/GamePage.jsx";
import { GameSessionView } from "./pages/GameSessionView.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { ResultsPage } from "./pages/ResultsPage.jsx";
import { SaveResultView } from "./pages/SaveResultView.jsx";
import { SettingsPage } from "./pages/SettingsPage.jsx";

const pages = {
  home: HomePage,
  settings: SettingsPage,
  results: ResultsPage,
  game: GamePage,
  session: GameSessionView,
  saveResult: SaveResultView,
};

const initialSettings = {
  language: "et",
  theme: "light",
  difficulty: 10,
};

const initialGameResult = {
  difficulty: initialSettings.difficulty,
  correctAnswers: 0,
  score: 0,
};

const settingsStorageKey = "number-game-settings";

function readStoredSettings() {
  try {
    const storedSettings = window.localStorage.getItem(settingsStorageKey);

    if (!storedSettings) {
      return initialSettings;
    }

    return {
      ...initialSettings,
      ...JSON.parse(storedSettings),
    };
  } catch {
    return initialSettings;
  }
}

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [settings, setSettings] = useState(readStoredSettings);
  const [gameResult, setGameResult] = useState(initialGameResult);

  const CurrentPage = pages[currentPage];
  const t = getTranslation(settings.language);

  useEffect(() => {
    window.localStorage.setItem(settingsStorageKey, JSON.stringify(settings));
  }, [settings]);

  const navigate = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  const handleGameFinish = useCallback((result) => {
    setGameResult(result);
    setCurrentPage("saveResult");
  }, []);

  return (
    <PageShell theme={settings.theme}>
      <AppHeader title={t.appName} onNavigateHome={() => navigate("home")} />
      <main className="app-main">
        <CurrentPage
          gameResult={gameResult}
          settings={settings}
          t={t}
          onGameFinish={handleGameFinish}
          onNavigate={navigate}
          onSettingsChange={setSettings}
        />
      </main>
    </PageShell>
  );
}

export default App;
