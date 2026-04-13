import { LucideIcon, Circle, Hourglass, CircleDashed, ToggleLeft } from "lucide-react";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

export interface Brand {
  name: string;
  icon: LucideIcon;
  iconProps?: {
    fill?: string;
    strokeWidth?: number;
  };
}

export interface BrandsContent {
  tagline: string;
}

// ─────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────

export const brandsContent: BrandsContent = {
  tagline: "Trusted by Creators I've\nHelped Grow",
};

export const brands: Brand[] = [
  {
    name: "Supa Blox",
    icon: Circle,
    iconProps: { strokeWidth: 2.5 },
  },
  {
    name: "Hype Blox",
    icon: Hourglass,
    iconProps: { fill: "white" },
  },
  {
    name: "Frame Blox",
    icon: CircleDashed,
    iconProps: { strokeWidth: 2.5 },
  },
  {
    name: "Ultra Blox",
    icon: ToggleLeft,
    iconProps: { fill: "white" },
  },
];
