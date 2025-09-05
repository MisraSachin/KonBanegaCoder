// src/App.js

import { useState, useEffect, useRef } from "react";
import { allQuestions } from './data/questions';

// Import all our components
import NameEntry from "./components/NameEntry";
import DifficultySelector from "./components/DifficultySelector";
import QuizView from "./components/QuizView";
import ResultsScreen from "./components/ResultsScreen";

export default function App() {
  // State management
  const [playerName, setPlayerName] = useState(() => localStorage.getItem("quizPlayerName") || "");
  const [difficulty, setDifficulty] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [results, setResults] = useState([]);
  const [highScores, setHighScores] = useState(() => JSON.parse(localStorage.getItem("highScores")) || {});
  const [gameHistory, setGameHistory] = useState(() => JSON.parse(localStorage.getItem("quizGameHistory")) || []);

  // Ref for the start sound audio object
  const startSoundRef = useRef(new Audio('/kbcAudio.mp3'));

  // Timer logic
  useEffect(() => {
    if (finished || !difficulty || isAnswered) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleSkipClick();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [current, finished, difficulty, isAnswered]);

  // Handler Functions
  const handleNameSubmit = (name) => {
    setPlayerName(name);
    localStorage.setItem("quizPlayerName", name);
  };

  const changePlayer = () => {
    setPlayerName("");
    localStorage.removeItem("quizPlayerName");
  };

  const startQuiz = (level) => {
    // Play the sound effect
    startSoundRef.current.volume = 0.5; // Set volume to 50%
    startSoundRef.current.play().catch(error => console.error("Audio play failed:", error));
    
    setDifficulty(level);
    const shuffled = [...allQuestions[level]].sort(() => 0.5 - Math.random());
    setQuestions(shuffled.slice(0, 6));
    resetQuizState();
  };
  
  const resetQuizState = () => {
    setCurrent(0);
    setSelected(null);
    setIsAnswered(false);
    setScore(0);
    setFinished(false);
    setTimeLeft(30);
    setResults([]);
  };

  const handleSelectOption = (idx) => {
    if (isAnswered) return;
    setIsAnswered(true);
    setSelected(idx);

    const isCorrect = idx === questions[current].correctIndex;
    if (isCorrect) setScore(prev => prev + 1);

    setResults(prev => [...prev, {
      ...questions[current],
      selectedAnswer: idx,
      isCorrect,
    }]);
  };

  const finishQuiz = () => {
    setFinished(true);
    const newHighScores = { ...highScores };
    if (!newHighScores[difficulty] || score > newHighScores[difficulty]) {
      newHighScores[difficulty] = score;
      localStorage.setItem("highScores", JSON.stringify(newHighScores));
      setHighScores(newHighScores);
    }
    const newGameRecord = {
      id: Date.now(),
      playerName,
      difficulty,
      score,
      totalQuestions: questions.length,
      date: new Date().toISOString(),
    };
    const updatedHistory = [newGameRecord, ...gameHistory];
    setGameHistory(updatedHistory);
    localStorage.setItem("quizGameHistory", JSON.stringify(updatedHistory));
  };

  const handleNextClick = () => {
    if (current + 1 < questions.length) {
      setCurrent(prev => prev + 1);
      setSelected(null);
      setIsAnswered(false);
      setTimeLeft(30);
    } else {
      finishQuiz();
    }
  };

  const handleSkipClick = () => {
    if (isAnswered) return;
    
    setIsAnswered(true);
    setSelected(null);
    
    setResults(prev => [...prev, {
      ...questions[current],
      selectedAnswer: null, // Indicates a skip
      isCorrect: false,
    }]);
  };
  
  // Conditional Rendering Logic
  if (!playerName) {
    return <NameEntry onNameSubmit={handleNameSubmit} />;
  }

  if (!difficulty) {
    return (
      <DifficultySelector
        playerName={playerName}
        gameHistory={gameHistory}
        onSelectDifficulty={startQuiz}
        onChangePlayer={changePlayer}
      />
    );
  }

  if (finished) {
    return (
      <ResultsScreen
        score={score}
        questions={questions}
        results={results}
        highScores={highScores}
        difficulty={difficulty}
        onRestart={() => startQuiz(difficulty)}
        onChangeDifficulty={() => {
          setDifficulty(null);
          setFinished(false); // Reset finished state when changing difficulty
        }}
      />
    );
  }

  return (
    <QuizView
      questions={questions}
      current={current}
      score={score}
      timeLeft={timeLeft}
      isAnswered={isAnswered}
      selected={selected}
      onSelectOption={handleSelectOption}
      onSkipClick={handleSkipClick}
      onNextClick={handleNextClick}
    />
  );
}