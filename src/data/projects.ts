export interface ProjectLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  tags: string[];
  liveLinks: ProjectLink[];
  githubUrl?: string;
  accent: "blue" | "violet" | "emerald";
  year: string;
}

export const projects: ProjectItem[] = [
  {
    id: "chequeconvert",
    title: "ChequeConvert",
    tagline: "Instant HK/CN & English Cheque Amount Converter",
    description:
      "Converts numerical amounts into standardized Traditional Chinese (繁體中文大寫) and English cheque wording in real time, engineered for speed, accuracy, and zero-friction financial workflows.",
    image: "/chequeconvert.png",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "FinTech Utility"],
    liveLinks: [
      { label: "cc.thchiu.com", href: "https://cc.thchiu.com/", primary: true },
      {
        label: "chequeconvert.thchiu.com",
        href: "https://chequeconvert.thchiu.com/",
      },
    ],
    accent: "emerald",
    year: "2026",
  },
  {
    id: "chinesequickmapping",
    title: "ChineseQuickMapping (速成字典)",
    tagline: "Fast Quick & Cangjie Character Lookup Tool",
    description:
      "Lightning-fast, cross-platform Quick (速成) and Cangjie (倉頡) character code dictionary featuring English key mapping, Cangjie keyboard reference, Traditional-to-Simplified conversion, and dark mode.",
    image: "/chinesequickmapping.png",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    liveLinks: [
      {
        label: "cqm.thchiu.com",
        href: "https://cqm.thchiu.com/",
        primary: true,
      },
      {
        label: "chinesequickmapping.thchiu.com",
        href: "https://chinesequickmapping.thchiu.com/",
      },
    ],
    githubUrl: "https://github.com/thomaschiu925/chinesequickmapping.info",
    accent: "violet",
    year: "2025",
  },
  {
    id: "thchiu-portfolio",
    title: "thchiu.com",
    tagline: "Personal Portfolio & Digital Identity",
    description:
      "Revamped with Next.js 16, React 19, Tailwind CSS v4, and Framer Motion. Features a Siri & Gemini-inspired iridescent floating dock, glassmorphic Bento architecture, and instant dark/light theming.",
    image: "/thchiu-2026.png",
    tags: ["Next.js 16", "React 19", "Tailwind CSS v4", "Framer Motion"],
    liveLinks: [
      { label: "thchiu.com", href: "https://thchiu.com", primary: true },
    ],
    githubUrl: "https://github.com/thomaschiu925/thchiu.com",
    accent: "blue",
    year: "2026",
  },
];
