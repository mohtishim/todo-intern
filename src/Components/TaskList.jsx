import React from "react";
import { motion } from "framer-motion";

export default function TaskList({ task, onToggle, onDelete, onToggleFavorite, custom }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -40, scale: 0.7 }}
      transition={{ duration: 0.6, delay: custom * 0.1 }}
      className={`flex items-center justify-between w-full max-w-xl bg-white bg-opacity-70 dark:bg-gray-800 dark:bg-opacity-70 rounded-3xl px-4 sm:px-6 py-3 sm:py-4 shadow-xl mt-3 sm:mt-4 border-l-8 ${
        task.completed ? "border-green-400 opacity-70" : "border-purple-400"
      } select-none cursor-pointer`}
      aria-label={`${task.title} task`}
    >
      <div
        onClick={() => onToggle(task.id)}
        className={`flex items-center gap-3 sm:gap-4 flex-1 ${
          task.completed
            ? "line-through text-gray-500 dark:text-gray-400"
            : "text-gray-700 dark:text-gray-200"
        }`}
        aria-pressed={task.completed}
        role="checkbox"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && onToggle(task.id)}
      >
        <div
          className={`w-6 sm:w-7 h-6 sm:h-7 rounded-full flex items-center justify-center border-2 ${
            task.completed ? "bg-green-400 border-green-400 text-white" : "border-gray-400 dark:border-gray-600"
          }`}
          aria-hidden="true"
        >
          {task.completed && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1, rotate: 360 }}
              transition={{ duration: 0.4 }}
            >
              ✓
            </motion.span>
          )}
        </div>
        <span className="text-base sm:text-lg font-semibold">{task.title}</span>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <motion.button
          onClick={() => onToggleFavorite(task.id)}
          whileHover={{ scale: 1.3, color: "#facc15" }}
          whileTap={{ scale: 0.9 }}
          aria-label={task.favorite ? "Unfavorite task" : "Favorite task"}
          className={`text-lg sm:text-xl select-none focus:outline-none ${
            task.favorite ? "text-yellow-400" : "text-gray-300 dark:text-gray-600"
          }`}
          title={task.favorite ? "Remove favorite" : "Mark favorite"}
        >
          ★
        </motion.button>

        <motion.button
          onClick={() => onDelete(task.id)}
          whileHover={{ scale: 1.2, color: "#ef4444" }}
          whileTap={{ scale: 0.9 }}
          aria-label="Delete task"
          className="text-red-500 dark:text-red-400 select-none focus:outline-none text-lg sm:text-xl"
        >
          🗑️
        </motion.button>
      </div>
    </motion.div>
  );
}