import { StaticImageData } from "next/image";
import CameraIcon from "../assets/services/icon_photography.png";
import PortraitIcon from "../assets/services/icon_portrait.png";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: StaticImageData;
}

export interface ServicesContent {
  heading: string;
  description: string;
  ctaLabel: string;
}

// ─────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────

export const servicesContent: ServicesContent = {
  heading: "What I\ncan offer",
  description:
    "I provide a range of photography services, capturing moments that matter most to you.",
  ctaLabel: "Check out my work",
};

export const services: ServiceItem[] = [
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
    description:
      "From the first look to the final dance, you'll relive every moment.",
    icon: CameraIcon,
  },
  {
    id: "04",
    title: "Portrait Photography",
    description:
      "Capture your best self with beautifully composed portraits.",
    icon: PortraitIcon,
  },
  {
    id: "05",
    title: "Family Sessions",
    description:
      "Celebrate your family's unique bond with heartwarming photos.",
    icon: CameraIcon,
  },
  {
    id: "06",
    title: "Lifestyle Photography",
    description:
      "Showcase the authentic moments of your daily life with story-driven images.",
    icon: PortraitIcon,
  },
];
