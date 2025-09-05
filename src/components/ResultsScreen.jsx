// src/components/ResultsScreen.js

import { Trophy, CheckCircle, XCircle, SkipForward } from 'lucide-react';

export default function ResultsScreen({
  score,
  questions,
  results,
  highScores,
  difficulty,
  onRestart,
  onChangeDifficulty,
}) {
  return (
    <main className="min-h-screen bg-slate-900 text-white flex justify-center items-center p-4">
      <div className="p-8 bg-slate-800 rounded-lg shadow-xl w-full max-w-2xl text-center">
        <Trophy className="w-16 h-16 mx-auto text-yellow-400 mb-4" />
        <h1 className="text-4xl font-bold mb-4">Quiz Finished!</h1>
        <p className="text-2xl mb-2">Your score: <span className="font-bold text-green-400">{score}</span> / {questions.length}</p>
        <p className="text-xl mb-6">Highest score for {difficulty}: {highScores[difficulty] || 0}</p>

        <div className="text-left my-6 max-h-60 overflow-y-auto pr-2">
          <h2 className="text-2xl font-semibold mb-4">Your Answers:</h2>
          {results.map((res, i) => (
            <div key={i} className="mb-4 p-3 bg-slate-700 rounded-lg">
              <p className="font-semibold">{i + 1}. {res.question}</p>
              <div className="flex items-center mt-2">
                {res.selectedAnswer === null ? <SkipForward className="text-yellow-500 mr-2" /> : res.isCorrect ? <CheckCircle className="text-green-500 mr-2" /> : <XCircle className="text-red-500 mr-2" />}
                <p className={res.selectedAnswer === null ? "text-yellow-400" : res.isCorrect ? "text-green-400" : "text-red-400"}>
                  Your answer: {res.selectedAnswer !== null ? res.options[res.selectedAnswer] : "Skipped"}
                </p>
              </div>
              {!res.isCorrect && res.selectedAnswer !== null && (
                <p className="text-sm text-gray-300 mt-1">Correct answer: {res.options[res.correctIndex]}</p>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-4">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700" onClick={onRestart}>Restart Quiz</button>
          <button className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700" onClick={onChangeDifficulty}>Change Difficulty</button>
        </div>
      </div>
    </main>
  );
}