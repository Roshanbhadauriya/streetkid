"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import MainHeroImage from "../assets/services/mask_image.png";
import CameraIcon from "../assets/services/icon_photography.png";
import PortraitIcon from "../assets/services/icon_portrait.png";

const services = [
  {
    id: "01",
    title: "Professional Headshots",
    description: "Stand out with a polished, professional look.",
    icon: CameraIcon,
  },
  {
    id: "02",
    title: "Events",
    description: "Your day, your story—captured beautifully.",
    icon: PortraitIcon,
  },
  {
    id: "03",
    title: "Weddings",
    description: "From the first look to the final dance, you'll relive every moment.",
    icon: CameraIcon,
  },
  {
    id: "04",
    title: "Portrait Photography",
    description: "Capture your best self with beautifully composed portraits.",
    icon: PortraitIcon,
  },
  {
    id: "05",
    title: "Family Sessions",
    description: "Celebrate your family's unique bond with heartwarming photos.",
    icon: CameraIcon,
  },
  {
    id: "06",
    title: "Lifestyle Photography",
    description: "Showcase the authentic moments of your daily life with story-driven images.",
    icon: PortraitIcon,
  },
];

export default function Services() {
  return (
    <section className="bg-[#0a0a0a] text-white relative overflow-hidden border-t border-white/10">
      <div className="grid grid-cols-1 md:grid-cols-4 min-h-[800px]">
        {/* Left Section (What I can offer) */}
        <div className="md:col-span-2 border-r border-white/10 p-8 md:p-16 flex flex-col justify-between relative group">
          <div className="space-y-6">
             <div className="flex items-start justify-between">
                <span className="text-white/20 font-mono text-sm">⌜</span>
                <span className="text-white/20 font-mono text-sm">⌝</span>
             </div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-display font-bold leading-tight"
            >
              What I <br />can offer
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl text-white/60 max-w-md leading-relaxed"
            >
              I provide a range of photography services, capturing moments that matter most to you.
            </motion.p>
          </div>

          {/* Large Image Area */}
          <div className="mt-12 relative h-[400px] w-full grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden rounded-xl">
             <Image 
                src={MainHeroImage}
                alt="Artistic Photography"
                fill
                className="object-cover object-center scale-110 group-hover:scale-100 transition-transform duration-1000"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
             
             <div className="absolute bottom-8 left-8">
                <button className="flex items-center gap-2 group/btn border-b border-white pb-1">
                   <span className="text-sm font-semibold tracking-wider">Check out my work</span>
                   <ArrowUpRight size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </button>
             </div>
          </div>
          
           <div className="absolute top-0 left-0 w-full h-full pointer-events-none border-b border-white/10 md:hidden" />
        </div>

        {/* Right Section (Service Grid) */}
        <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-8 md:p-12 border-b border-white/10 flex flex-col justify-between hover:bg-white/[0.02] transition-colors group/card ${
                index % 2 === 0 ? "md:border-r border-white/10" : ""
              }`}
            >
               <div className="flex justify-between items-start mb-12">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-white/10">
                     <Image 
                        src={service.icon}
                        alt={service.title}
                        fill
                        className="object-cover grayscale group-hover/card:grayscale-0 transition-all"
                     />
                  </div>
                  <span className="text-white/30 font-mono text-sm">/ {service.id}</span>
               </div>
               
               <div className="space-y-4">
                  <h3 className="text-2xl font-display font-bold">{service.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed max-w-[200px]">
                    {service.description}
                  </p>
               </div>
            </motion.div>
          ))}
          
          {/* Empty Grid Cell for consistent border look if odd number of items, but we have 6 */}
        </div>
      </div>
      
       <div className="absolute bottom-0 right-0 p-8 opacity-20 pointer-events-none hidden md:block">
          <span className="text-white font-mono text-sm leading-none">⌟</span>
       </div>
    </section>
  );
}
