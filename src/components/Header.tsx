"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { siteConfig, navLinks } from "../data/header";

export default function Header() {
  return (
    <nav className="sticky top-0 left-0 w-full z-50 px-6 py-8 md:px-12 flex justify-between items-center">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-2xl font-display font-bold tracking-tighter"
      >
        {siteConfig.name}<span className="text-accent">{siteConfig.accentMark}</span>
      </motion.div>

      <div className="flex items-center gap-8">
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium opacity-70">
          {navLinks.map((link) => (
            <li
              key={link.label}
              className="hover:opacity-100 transition-opacity cursor-pointer"
            >
              {link.label}
            </li>
          ))}
        </ul>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-black pl-6 pr-2 py-2 rounded-full flex items-center gap-3 text-sm font-semibold group shadow-sm"
        >
          {siteConfig.contactLabel}
          <div className="bg-[#f05601] p-2 rounded-full text-white group-hover:-rotate-45 transition-transform duration-300 flex items-center justify-center">
            <ArrowRight size={18} strokeWidth={2.5} />
          </div>
        </motion.button>
      </div>
    </nav>
  );
}
