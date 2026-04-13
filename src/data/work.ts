import { StaticImageData } from "next/image";
import Project1 from "../assets/work/project1.png";
import Project2 from "../assets/work/project2.png";
import Project3 from "../assets/work/project3.png";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

export type ProjectCategory =
  | "Video Editing"
  | "Thumbnails"
  | "Copywriting"
  | "Branding"
  | "Strategy"
  | "UI/UX";

export interface Project {
  image: StaticImageData;
  client: string;
  title: string;
  tags: ProjectCategory[];
  /** Primary category used for filtering */
  category: ProjectCategory;
}

export interface WorkContent {
  heading: string;
  headingItalic: string;
  tagline: string;
}

// ─────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────

export const workContent: WorkContent = {
  heading: "Here are a few things",
  headingItalic: "I've done recently",
  tagline: "Focus on how it feels also how it looks",
};

export const projectFilters: ("All" | ProjectCategory)[] = [
  "All",
  "Video Editing",
  "Thumbnails",
  "Copywriting",
  "Branding",
  "Strategy",
  "UI/UX",
];

export const projects: Project[] = [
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
