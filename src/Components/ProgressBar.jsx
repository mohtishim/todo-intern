import React from "react";
import { motion } from "framer-motion";

export default function ProgressBar({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const percentage = total === 0 ? 0 : (completed / total) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7 }}
      className="w-full max-w-xl p-4 sm:p-5 rounded-3xl bg-white bg-opacity-70 dark:bg-gray-800 dark:bg-opacity-70 shadow-lg mb-6 sm:mb-8"
      aria-label="Progress Bar"
    >
      <div className="flex justify-between items-center mb-2 text-sm sm:text-base text-gray-700 dark:text-gray-300 font-semibold">
        <span>Your Progress</span>
        <span className="flex items-center gap-1">
          ⚡ {completed} / {total}
        </span>
      </div>
      <div className="h-3 sm:h-4 rounded-full overflow-hidden bg-gradient-to-r from-pink-300 via-purple-400 to-blue-400 dark:from-pink-700 dark:via-purple-600 dark:to-blue-600">
        <motion.div
          className="h-full bg-gradient-to-r from-pink-500 via-purple-700 to-blue-700 shadow-lg"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />
      </div>
      <div className="mt-2 flex justify-between text-xs sm:text-sm text-gray-600 dark:text-gray-400 select-none">
        <div>{percentage.toFixed(0)}% Complete</div>
        {percentage === 100 && (
          <div className="flex items-center">
            <span className="inline-block mr-1" aria-label="trophy emoji" role="img">
              🏆
            </span>
            <span className="font-bold text-orange-500">All Done!</span> 🎉
          </div>
        )}
      </div>
    </motion.div>
  );
}