import { StaticImageData } from "next/image";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  /** The accent dot after the brand name */
  accentMark: string;
  contactLabel: string;
}

// ─────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────

export const siteConfig: SiteConfig = {
  name: "StreetKid",
  accentMark: ".",
  contactLabel: "Get in touch",
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#work" },
];
