// src/components/QuizView.js

import { motion, AnimatePresence } from 'framer-motion';
import { Clock, SkipForward, ChevronsRight } from 'lucide-react';

export default function QuizView({
  questions,
  current,
  score,
  timeLeft,
  isAnswered,
  selected,
  onSelectOption,
  onSkipClick,
  onNextClick,
}) {
  const currentQuestion = questions[current];

  const getOptionClassName = (idx) => {
    if (!isAnswered) {
      return "bg-slate-700 hover:bg-slate-600";
    }
    const isCorrect = idx === currentQuestion.correctIndex;
    if (isCorrect) {
      return "bg-green-500";
    }
    if (idx === selected && !isCorrect) {
      return "bg-red-500";
    }
    return "bg-slate-700 opacity-50";
  };

  return (
    <main className="min-h-screen bg-slate-900 text-white flex justify-center items-center p-4">
      <div className="p-6 md:p-8 bg-slate-800 rounded-lg shadow-xl w-full max-w-2xl">
        <div className="flex justify-between items-center text-lg mb-2 text-slate-300">
          <p>Question <span className="font-bold text-white">{current + 1}</span> of {questions.length}</p>
          <div className="flex items-center gap-4">
            <p className="font-semibold">Score:
              <motion.span layout className="font-bold text-white ml-2">{score}</motion.span>
            </p>
            <p className="font-mono bg-slate-700 px-3 py-1 rounded flex items-center gap-2">
              <Clock size={18} /> {timeLeft}s
            </p>
          </div>
        </div>
        <div className="w-full bg-slate-700 h-2 rounded mb-6">
          <motion.div
            className="bg-purple-600 h-2 rounded"
            animate={{ width: `${((current + 1) / questions.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl md:text-3xl font-semibold mb-6 min-h-[80px] flex items-center">{currentQuestion?.question}</h2>
            <div className="flex flex-col gap-3">
              {currentQuestion?.options.map((opt, idx) => (
                <motion.button
                  key={idx}
                  whileHover={{ scale: isAnswered ? 1 : 1.02 }}
                  className={`p-3 border-2 border-transparent text-left rounded-lg transition-colors duration-300 w-full font-medium ${getOptionClassName(idx)}`}
                  onClick={() => onSelectOption(idx)}
                  disabled={isAnswered}
                >
                  {opt}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex justify-between items-center">
          <button
            onClick={onSkipClick}
            disabled={isAnswered}
            className="px-6 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-opacity"
          >
            <SkipForward size={18} /> Skip
          </button>
          <button
            onClick={onNextClick}
            disabled={!isAnswered}
            className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-lg flex items-center gap-2 transition-opacity"
          >
            {current + 1 === questions.length ? "Finish" : "Next"}
            <ChevronsRight size={22} />
          </button>
        </div>
      </div>
    </main>
  );
}