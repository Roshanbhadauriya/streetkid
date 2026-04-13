"use client";

import { motion } from "motion/react";
import Image, { StaticImageData } from "next/image";

export interface ProjectCardProps {
  image: StaticImageData;
  client: string;
  title: string;
  tags: string[];
  index: number;
}

export default function ProjectCard({
  image,
  client,
  title,
  tags,
  index,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      viewport={{ once: true, margin: "-50px" }}
      className="group cursor-pointer"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-white/5">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Card Info */}
      <div className="space-y-2">
        <h3 className="text-lg font-bold text-white/90 group-hover:text-white transition-colors">
          {client}
        </h3>
        <p className="text-base text-white/60 font-medium">{title}</p>
        <div className="flex flex-wrap gap-2 pt-1">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs text-white/40 font-mono"
            >
              {tag}
              {tags.indexOf(tag) < tags.length - 1 && (
                <span className="ml-2 text-white/20">|</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
