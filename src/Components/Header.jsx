import React from "react";
import { motion } from "framer-motion";

export default function Header({ darkMode, toggleDarkMode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="text-center mb-8 sm:mb-12 max-w-xl w-full px-4 sm:px-0"
    >
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 bg-clip-text text-transparent select-none">
        Amazing{" "}
        <span className="text-gray-800 dark:text-gray-300">To-Do List</span> ✨
      </h1>
      <p className="mt-2 sm:mt-3 text-base sm:text-lg text-gray-600 dark:text-gray-400">
        Organize your tasks and boost your productivity
      </p>
      {/* <button
        onClick={toggleDarkMode}
        aria-label="Toggle dark mode"
        className="mt-6 px-6 py-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold shadow-lg hover:scale-105 active:scale-95 transform transition-transform focus:outline-none"
      >
        {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
      </button> */}
    </motion.div>
  );
}