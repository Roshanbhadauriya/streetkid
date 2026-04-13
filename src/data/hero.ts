// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

export interface HeroSkill {
  id: string;
  label: string;
}

export interface HeroContent {
  tagline: string;
  headingLine1: string;
  headingLine2: string;
  subheading: string;
  description: string;
}

// ─────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────

export const heroContent: HeroContent = {
  tagline: "Hey, I'm a",
  headingLine1: "Creative",
  headingLine2: "Freelancer",
  subheading: "Great content should\nfeel effortless.",
  description:
    "From viral YouTube edits and eye-catching thumbnails to compelling written copy, I bring ideas to life.",
};

export const heroSkills: HeroSkill[] = [
  { id: "01", label: "Video Editing" },
  { id: "02", label: "Thumbnail Design" },
  { id: "03", label: "Content Writing" },
  { id: "04", label: "Channel Strategy" },
];
