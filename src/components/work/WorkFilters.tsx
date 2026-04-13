"use client";

import { motion } from "motion/react";

const filters = [
  "All",
  "Video Editing",
  "Thumbnails",
  "Copywriting",
  "Branding",
  "Strategy",
  "UI/UX",
];

interface WorkFiltersProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export default function WorkFilters({
  activeFilter,
  onFilterChange,
}: WorkFiltersProps) {
  return (
    <div className="mb-16 space-y-6">
      <span className="text-xs font-mono tracking-[0.2em] uppercase text-white/40">
        [ Project Type ]
      </span>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className="flex flex-wrap gap-3"
      >
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => onFilterChange(filter)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border cursor-pointer ${
              activeFilter === filter
                ? "bg-white text-black border-white"
                : "bg-transparent text-white/70 border-white/15 hover:border-white/40 hover:text-white"
            }`}
          >
            {filter}
          </button>
        ))}
      </motion.div>
    </div>
  );
}
