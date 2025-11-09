import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "./Components/Header";
import TaskInput from "./Components/TaskInput";
import TaskList from "./Components/TaskList";
import FilterButtons from "./Components/FilterButtons";
import ProgressBar from "./Components/ProgressBar";

export default function App() {
  // Dark Mode State with localStorage persistence
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : false;
  });

  // Apply dark mode class on state change
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Toggle Dark Mode and save to localStorage
  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem("darkMode", JSON.stringify(newDarkMode));
  };

  // Tasks State
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  // Filter state
  const [filter, setFilter] = useState("all");

  // Save tasks to localStorage on change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add task
  const handleAddTask = (title) => {
    setTasks((prev) => [
      { id: Date.now(), title, completed: false, favorite: false },
      ...prev,
    ]);
  };

  // Toggle Completed
  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Toggle Favorite Star
  const handleToggleFavorite = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, favorite: !task.favorite } : task
      )
    );
  };

  // Delete Task
  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div
      className={`min-h-screen p-4 sm:p-6 flex flex-col items-center font-sans transition-colors duration-700 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900`}
    >
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <ProgressBar tasks={tasks} />

      <TaskInput onAddTask={handleAddTask} />

      <FilterButtons filter={filter} onFilterChange={setFilter} />

      <div className="w-full max-w-xl">
        <AnimatePresence>
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task, i) => (
              <TaskList
                key={task.id}
                task={task}
                onToggle={handleToggleTask}
                onDelete={handleDeleteTask}
                onToggleFavorite={handleToggleFavorite}
                custom={i}
              />
            ))
          ) : (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-4 sm:p-6 bg-white bg-opacity-70 dark:bg-gray-800 rounded-xl shadow-md mt-4 sm:mt-6 text-center text-sm sm:text-base text-gray-600 dark:text-gray-400 select-none"
            >
              No tasks found. Add one! ✨
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}