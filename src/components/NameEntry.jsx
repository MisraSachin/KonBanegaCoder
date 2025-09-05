// src/components/NameEntry.js

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function NameEntry({ onNameSubmit }) {
  const [inputName, setInputName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputName.trim()) {
      onNameSubmit(inputName.trim());
    }
  };

  return (
    <main className="min-h-screen bg-slate-900/70 text-white flex justify-center items-center p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center bg-slate-800 p-8 rounded-lg shadow-xl w-full max-w-md"
      >
        <h1 className="text-4xl font-bold mb-6">Welcome to Quiz Master!</h1>
        <p className="mb-6 text-lg">Please enter your name to begin.</p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            placeholder="Your Name"
            className="p-3 bg-slate-700 rounded-lg text-white border-2 border-slate-600 focus:outline-none focus:border-purple-500"
          />
          <button type="submit" className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-xl font-semibold transition-colors">
            Start Playing
          </button>
        </form>
      </motion.div>
    </main>
  );
}