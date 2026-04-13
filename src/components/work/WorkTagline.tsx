"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function WorkTagline() {
  return (
    <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-16">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true }}
        className="text-1xl md:text-2xl lg:text-3xl font-display leading-snug max-w-xl"
      >
        Focus on how it <span className="italic text-white/70">feels</span> also
        how it <span className="italic text-white/70">looks</span>
      </motion.p>
    </div>
  );
}
