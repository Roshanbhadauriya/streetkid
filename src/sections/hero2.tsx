"use client";

import { motion, Variants } from "motion/react";
import Header from "../components/Header";
import HeroBg from "../assets/Hero.png";

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] },
    },
  };

  return (
    <div
      className="min-h-[90vh] bg-black text-white selection:bg-accent selection:text-black overflow-hidden bg-cover bg-center bg-no-repeat relative rounded-b-[2.5rem] md:rounded-b-[4rem] z-20 shadow-2xl"
      style={{ backgroundImage: `url(${HeroBg.src})` }}
    >
      <Header />

      {/* Hero Section */}
      <main className="relative pt-32 pb-12 px-6 md:px-12 min-h-screen flex flex-col">
        <div className="flex-1 flex flex-col justify-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            {/* Left Content */}
            <div className="lg:col-span-7">
              <motion.p
                variants={itemVariants}
                className="text-lg md:text-2xl font-bold opacity-80 mb-4"
              >
                Hey, I&apos;m a
              </motion.p>
              <motion.h1
                variants={itemVariants}
                className="text-6xl md:text-8xl lg:text-[10rem] font-display font-bold leading-[0.85] tracking-tighter"
              >
                Creative
                <br />
                Freelancer
              </motion.h1>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-3 lg:col-start-10 space-y-6">
              <motion.h2
                variants={itemVariants}
                className="text-3xl md:text-4xl font-display font-bold leading-tight"
              >
                Great content should
                <br />
                feel effortless.
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-lg md:text-xl opacity-60 max-w-sm leading-relaxed"
              >
                From viral YouTube edits and eye-catching thumbnails to
                compelling written copy, I bring ideas to life.
              </motion.p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 w-full justify-between gap-8 pt-8 mt-12 mx-auto"
        >
          {[
            { id: "01", label: "Video Editing" },
            { id: "02", label: "Thumbnail Design" },
            { id: "03", label: "Content Writing" },
            { id: "04", label: "Channel Strategy" },
          ].map((item) => (
            <div
              key={item.id}
              className="group cursor-default flex justify-center"
            >
              <div className="space-y-2 text-left">
                <span className="block text-sm md:text-base font-bold font-mono text-accent transition-opacity">
                  #{item.id}
                </span>
                <p className="text-sm md:text-base font-bold opacity-90 group-hover:opacity-100 transition-opacity">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </main>

      {/* Decorative Background Element (Subtle) */}
      <div className="fixed top-0 right-0 w-[50vw] h-[50vw] bg-accent/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[30vw] h-[30vw] bg-accent/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />
    </div>
  );
}
