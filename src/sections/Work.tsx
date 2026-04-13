"use client";

import { useState } from "react";
import WorkHeader from "../components/work/WorkHeader";
import WorkFilters from "../components/work/WorkFilters";
import WorkTagline from "../components/work/WorkTagline";
import ProjectCard from "../components/work/ProjectCard";

import Project1 from "../assets/work/project1.png";
import Project2 from "../assets/work/project2.png";
import Project3 from "../assets/work/project3.png";

const projects = [
  {
    image: Project1,
    client: "CinemaRig®",
    title: "The Cinematic Secret",
    tags: ["Video Editing", "Thumbnails"],
    category: "Video Editing",
  },
  {
    image: Project2,
    client: "CreatorPulse®",
    title: "Channel Branding Suite",
    tags: ["Branding", "Strategy", "Thumbnails"],
    category: "Branding",
  },
  {
    image: Project3,
    client: "StratosIQ®",
    title: "Analytics Dashboard",
    tags: ["UI/UX", "Strategy"],
    category: "UI/UX",
  },
  {
    image: Project1,
    client: "NovaEdits®",
    title: "Viral Shorts Package",
    tags: ["Video Editing", "Copywriting"],
    category: "Video Editing",
  },
  {
    image: Project2,
    client: "HypeStack®",
    title: "Community Growth Kit",
    tags: ["Strategy", "Branding"],
    category: "Strategy",
  },
  {
    image: Project3,
    client: "FrameForge®",
    title: "Thumbnail System",
    tags: ["Thumbnails", "UI/UX"],
    category: "Thumbnails",
  },
];

export default function Work() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (p) => p.category === activeFilter || p.tags.includes(activeFilter),
        );

  return (
    <section className="bg-[#0a0a0a] text-white px-6 md:px-12 lg:px-20 py-24 md:py-36 relative overflow-hidden">
      {/* Side nav labels */}
      {/* <div className="hidden lg:flex flex-col items-end gap-3 fixed right-8 top-1/2 -translate-y-1/2 z-30 text-xs font-mono text-white/30">
        <span className="hover:text-white/80 transition-colors cursor-pointer">
          →WORK
        </span>
        <span className="hover:text-white/80 transition-colors cursor-pointer">
          SERVICES
        </span>
        <span className="hover:text-white/80 transition-colors cursor-pointer">
          ABOUT
        </span>
        <span className="hover:text-white/80 transition-colors cursor-pointer">
          INSIGHT
        </span>
        <span className="text-white/20 text-lg mt-2">↓</span>
      </div> */}

      <div className="max-w-full mx-auto">
        <WorkHeader />
        <div className="flex flex-row gap-6 justify-between">
          <WorkFilters
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
          <WorkTagline />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-x-8 gap-y-14">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={`${project.client}-${index}`}
              image={project.image}
              client={project.client}
              title={project.title}
              tags={project.tags}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
