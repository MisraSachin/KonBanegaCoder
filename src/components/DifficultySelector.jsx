// src/components/DifficultySelector.js

import { motion } from 'framer-motion';

export default function DifficultySelector({ playerName, gameHistory, onSelectDifficulty, onChangePlayer }) {
  return (
    <main className="min-h-screen bg-slate-900/70 text-white flex flex-col justify-center items-center p-4 gap-8 backdrop-blur-sm">
      <div className="text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-2"
        >
          Hello, {playerName}!
        </motion.h1>
        <p className="text-lg text-slate-400">
          Select your challenge or <button onClick={onChangePlayer} className="text-purple-400 underline hover:text-purple-300">change player</button>.
        </p>
      </div>

      <motion.div
        className="flex flex-col sm:flex-row justify-center gap-4"
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.1 } }
        }}
      >
        <motion.button variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} whileHover={{ scale: 1.05 }} className="px-8 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 text-2xl font-semibold" onClick={() => onSelectDifficulty("easy")}>Easy</motion.button>
        <motion.button variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} whileHover={{ scale: 1.05 }} className="px-8 py-4 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 text-2xl font-semibold" onClick={() => onSelectDifficulty("medium")}>Medium</motion.button>
        <motion.button variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} whileHover={{ scale: 1.05 }} className="px-8 py-4 bg-red-600 text-white rounded-lg hover:bg-red-700 text-2xl font-semibold" onClick={() => onSelectDifficulty("hard")}>Hard</motion.button>
      </motion.div>

      <div className="mt-8 w-full max-w-2xl">
        <h2 className="text-3xl font-bold mb-4 text-center">Game History</h2>
        {gameHistory.length > 0 ? (
          <div className="space-y-4 max-h-[40vh] overflow-y-auto bg-slate-800 p-4 rounded-lg">
            {gameHistory.map(game => (
              <div key={game.id} className="p-4 bg-slate-700 rounded-lg flex justify-between items-center">
                <div>
                  <p className="font-bold capitalize text-purple-400">{game.difficulty}</p>
                  <p className="text-sm text-slate-400">{new Date(game.date).toLocaleString()}</p>
                </div>
                <p className="text-xl font-semibold">Score: {game.score}/{game.totalQuestions}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-slate-400">No games played yet. Let's change that!</p>
        )}
      </div>
    </main>
  );
}