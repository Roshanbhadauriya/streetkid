"use client";

import { motion } from "motion/react";

export default function WorkHeader() {
  return (
    <div className="mb-16">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
        viewport={{ once: true }}
        className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight"
      >
        Here are a few things
        <br />
        <span className="italic text-white/70">I&apos;ve done recently</span>
      </motion.h2>
    </div>
  );
}
