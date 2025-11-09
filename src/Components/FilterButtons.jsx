import React from "react";
import { motion } from "framer-motion";

export default function FilterButtons({ filter, onFilterChange }) {
  const filters = [
    { id: "all", label: "All Tasks", color: "from-blue-400 to-purple-500 text-white" },
    { id: "pending", label: "Pending", color: "bg-orange-400 text-white" },
    { id: "completed", label: "Completed", color: "bg-green-500 text-white" },
  ];

  return (
    <motion.div
      className="mb-6 sm:mb-8 flex justify-center gap-2 sm:gap-4 flex-wrap w-full max-w-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
    >
      {filters.map((f) => {
        const isActive = filter === f.id;

        return (
          <motion.button
            key={f.id}
            onClick={() => onFilterChange(f.id)}
            className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold shadow-md transition select-none text-sm sm:text-base ${
              isActive
                ? `bg-gradient-to-r ${f.color}`
                : "bg-gray-200 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-pressed={isActive}
            aria-label={`Show ${f.label}`}
          >
            {f.label}
          </motion.button>
        );
      })}
    </motion.div>
  );
}