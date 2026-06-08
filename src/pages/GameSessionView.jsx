import { useCallback, useEffect, useRef, useState } from "react";
import { AnswerOption } from "../components/AnswerOption.jsx";
import { PageActions } from "../components/PageActions.jsx";
import { TimerProgress } from "../components/TimerProgress.jsx";

const totalSessionSeconds = 60;
const correctFeedbackDelay = 1000;
const wrongFeedbackDelay = 3000;

function randomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(values) {
  return [...values].sort(() => Math.random() - 0.5);
}

function normalizeDifficulty(difficulty) {
  const parsedDifficulty = Number(difficulty);

  if (!Number.isFinite(parsedDifficulty)) {
    return 10;
  }

  return Math.min(20, Math.max(2, Math.round(parsedDifficulty)));
}

function createWrongAnswers(firstFactor, secondFactor, correctAnswer) {
  const candidates = new Map();

  for (let radius = 1; radius <= 6; radius += 1) {
    for (let firstOffset = -radius; firstOffset <= radius; firstOffset += 1) {
      for (
        let secondOffset = -radius;
        secondOffset <= radius;
        secondOffset += 1
      ) {
        if (firstOffset === 0 && secondOffset === 0) {
          continue;
        }

        const nearbyFirstFactor = firstFactor + firstOffset;
        const nearbySecondFactor = secondFactor + secondOffset;

        if (nearbyFirstFactor < 1 || nearbySecondFactor < 1) {
          continue;
        }

        const product = nearbyFirstFactor * nearbySecondFactor;

        if (product === correctAnswer || candidates.has(product)) {
          continue;
        }

        candidates.set(product, {
          product,
          factorDistance: Math.abs(firstOffset) + Math.abs(secondOffset),
          answerDistance: Math.abs(product - correctAnswer),
        });
      }
    }
  }

  return shuffle(
    [...candidates.values()]
      .sort(
        (left, right) =>
          left.factorDistance - right.factorDistance ||
          left.answerDistance - right.answerDistance,
      )
      .slice(0, 8),
  )
    .slice(0, 3)
    .map((candidate) => candidate.product);
}

function createQuestion(difficulty) {
  const maxFactor = normalizeDifficulty(difficulty);
  const firstFactor = randomInteger(1, maxFactor);
  const secondFactor = randomInteger(1, maxFactor);
  const correctAnswer = firstFactor * secondFactor;
  const wrongAnswers = createWrongAnswers(
    firstFactor,
    secondFactor,
    correctAnswer,
  );

  return {
    firstFactor,
    secondFactor,
    correctAnswer,
    answerOptions: shuffle([correctAnswer, ...wrongAnswers]),
  };
}

export function GameSessionView({ settings, t, onGameFinish, onNavigate }) {
  const difficulty = normalizeDifficulty(settings.difficulty);
  const [question, setQuestion] = useState(() => createQuestion(difficulty));
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(totalSessionSeconds);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isFeedbackVisible, setIsFeedbackVisible] = useState(false);
  const correctAnswersRef = useRef(0);
  const difficultyRef = useRef(difficulty);
  const feedbackTimeout = useRef(null);
  const hasFinished = useRef(false);

  const finishSession = useCallback(() => {
    if (hasFinished.current) {
      return;
    }

    hasFinished.current = true;
    window.clearTimeout(feedbackTimeout.current);
    feedbackTimeout.current = null;

    const finalDifficulty = difficultyRef.current;
    const finalCorrectAnswers = correctAnswersRef.current;

    onGameFinish({
      difficulty: finalDifficulty,
      correctAnswers: finalCorrectAnswers,
      score: finalDifficulty * finalCorrectAnswers,
    });
  }, [onGameFinish]);

  useEffect(() => {
    window.clearTimeout(feedbackTimeout.current);
    feedbackTimeout.current = null;
    hasFinished.current = false;
    difficultyRef.current = difficulty;
    setQuestion(createQuestion(difficulty));
    setCorrectAnswers(0);
    setTimeRemaining(totalSessionSeconds);
    setSelectedAnswer(null);
    setIsFeedbackVisible(false);
  }, [difficulty]);

  useEffect(() => {
    correctAnswersRef.current = correctAnswers;
  }, [correctAnswers]);

  useEffect(() => {
    const timerInterval = window.setInterval(() => {
      setTimeRemaining((currentTime) => Math.max(0, currentTime - 1));
    }, 1000);

    return () => {
      window.clearInterval(timerInterval);
    };
  }, []);

  useEffect(() => {
    if (timeRemaining === 0) {
      finishSession();
    }
  }, [finishSession, timeRemaining]);

  useEffect(() => {
    return () => {
      window.clearTimeout(feedbackTimeout.current);
    };
  }, []);

  function showNextQuestion() {
    setQuestion(createQuestion(difficulty));
    setSelectedAnswer(null);
    setIsFeedbackVisible(false);
    feedbackTimeout.current = null;
  }

  function handleAnswerSelect(answer) {
    if (
      hasFinished.current ||
      isFeedbackVisible ||
      feedbackTimeout.current !== null
    ) {
      return;
    }

    const isCorrectAnswer = answer === question.correctAnswer;

    setSelectedAnswer(answer);
    setIsFeedbackVisible(true);

    if (isCorrectAnswer) {
      setCorrectAnswers((currentCorrectAnswers) => currentCorrectAnswers + 1);
    }

    feedbackTimeout.current = window.setTimeout(
      showNextQuestion,
      isCorrectAnswer ? correctFeedbackDelay : wrongFeedbackDelay,
    );
  }

  function getAnswerState(answer) {
    if (selectedAnswer === null) {
      return "idle";
    }

    if (answer === question.correctAnswer) {
      return "correct";
    }

    if (answer === selectedAnswer) {
      return "wrong";
    }

    return "idle";
  }

  const score = difficulty * correctAnswers;

  return (
    <section className="page-section" aria-labelledby="session-title">
      <div className="session-topbar">
        <div>
          <h1 id="session-title">
            {question.firstFactor} x {question.secondFactor}
          </h1>
        </div>
        <button type="button" onClick={finishSession}>
          {t.endGame}
        </button>
      </div>

      <TimerProgress
        label={t.timeline}
        max={totalSessionSeconds}
        value={timeRemaining}
      />

      <div className="score-strip">
        <span>
          {t.difficulty}: {difficulty}
        </span>
        <span>{t.score}: {score}</span>
      </div>

      <div className="answer-grid">
        {question.answerOptions.map((answer) => (
          <AnswerOption
            disabled={isFeedbackVisible || hasFinished.current}
            key={answer}
            label={answer}
            state={getAnswerState(answer)}
            onSelect={() => handleAnswerSelect(answer)}
          />
        ))}
      </div>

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
