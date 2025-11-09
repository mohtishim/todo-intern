import React from "react";
import { motion } from "framer-motion";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className={`flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border-l-4 hover:shadow-lg transition-shadow ${
        task.completed ? "border-green-500 opacity-70" : "border-blue-500"
      }`}
      whileHover={{ scale: 1.02 }}
    >
      <motion.button
        onClick={() => onToggle(task.id)}
        className={`w-6 h-6 flex items-center justify-center rounded-full border-2 transition ${
          task.completed
            ? "bg-green-500 border-green-500 text-white"
            : "border-gray-300 dark:border-gray-600 hover:border-blue-500"
        }`}
        whileTap={{ scale: 0.9 }}
      >
        {task.completed && <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.5 }}>✓</motion.span>}
      </motion.button>

      <p
        className={`flex-1 text-gray-800 dark:text-white ${
          task.completed ? "line-through text-gray-400 dark:text-gray-500" : ""
        }`}
      >
        {task.title}
      </p>

      <motion.button
        onClick={() => onDelete(task.id)}
        className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        🗑️
      </motion.button>
    </motion.div>
  );
}