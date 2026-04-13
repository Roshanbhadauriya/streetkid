"use client";

import { motion, Variants } from "motion/react";
import Header from "../components/Header";
import HeroBg from "../assets/Hero.png";
import { heroContent, heroSkills } from "../data/hero";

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

      {/* Bottom Gradient Overlay */}
      <div className="absolute bottom-0 left-0 w-full h-[30%] bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none" />

      {/* Hero Section */}
      <main className="relative pt-32 pb-12 px-6 md:px-12 min-h-screen flex flex-col">
        <div className="flex-1 flex flex-col justify-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-6 gap-12 items-center"
          >
            {/* Left Content */}
            <div className="lg:col-span-7">
              <motion.p
                variants={itemVariants}
                className="text-lg md:text-3xl font-bold opacity-80 mb-4"
              >
                {heroContent.tagline}
              </motion.p>
              <motion.h1
                variants={itemVariants}
                className="text-6xl md:text-8xl lg:text-[10rem] font-display font-bold leading-[0.85] tracking-tighter"
              >
                {heroContent.headingLine1}
                <br />
                {heroContent.headingLine2}
              </motion.h1>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-3 lg:col-start-5 space-y-6">
              <motion.h2
                variants={itemVariants}
                className="text-3xl md:text-5xl font-display font-bold leading-tight"
              >
                {heroContent.subheading.split("\n").map((line, i) => (
                  <span key={i}>
                    {line}
                    {i === 0 && <br />}
                  </span>
                ))}
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-lg md:text-xl opacity-60 max-w-sm leading-relaxed"
              >
                {heroContent.description}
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
          {heroSkills.map((item) => (
            <div
              key={item.id}
              className="group cursor-default flex justify-center "
            >
              <div className="space-y-2 text-left">
                <span className="block text-sm md:text-base font-bold font-mono text-accent transition-opacity">
                  <span className="text-orange-700">#</span>
                  {item.id}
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
