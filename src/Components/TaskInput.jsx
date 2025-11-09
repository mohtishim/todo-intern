import React, { useState } from "react";
import { motion } from "framer-motion";

export default function TaskInput({ onAddTask }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onAddTask(input.trim());
      setInput("");
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="w-full max-w-xl flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <input
        type="text"
        placeholder="✨ What needs to be done?"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="grow rounded-xl px-4 sm:px-6 py-3 sm:py-4 text-base sm:text-lg focus:outline-none focus:ring-4 focus:ring-purple-400 shadow-md dark:bg-gray-700 dark:text-white"
        aria-label="New task input"
      />
      <motion.button
        whileHover={{ scale: 1.1, boxShadow: "0 0 8px rgb(139 92 246)" }}
        whileTap={{ scale: 0.95 }}
        type="submit"
        className="rounded-xl px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 text-white font-semibold shadow-lg select-none text-sm sm:text-base"
        aria-label="Add task"
      >
        + Add Task ✨
      </motion.button>
    </motion.form>
  );
}