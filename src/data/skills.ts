export interface SkillCategory {
  category: string;
  icon:
    | "layout"
    | "server"
    | "shield"
    | "sparkles"
    | "cloud"
    | "workflow"
    | "container"
    | "wrench";
  accent: string;
  subcategories: {
    name: string;
    skills: string[];
  }[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Authentication & IAM",
    icon: "shield",
    accent: "from-cyan-500/20 to-blue-500/20",
    subcategories: [
      {
        name: "Protocols & Standards",
        skills: ["SAML 2.0", "OIDC", "OAuth 2.0", "JWT", "Passkeys / WebAuthn", "Active Directory"],
      },
      {
        name: "Identity Platforms",
        skills: [
          "Okta",
          "Auth0",
          "Microsoft Entra ID",
          "Google Cloud Identity",
          "MFA",
          "Passwordless",
        ],
      },
    ],
  },
  {
    category: "Frontend",
    icon: "layout",
    accent: "from-blue-500/20 to-indigo-500/20",
    subcategories: [
      {
        name: "Languages",
        skills: ["TypeScript", "JavaScript"],
      },
      {
        name: "Frameworks & UI",
        skills: ["Next.js 16", "React 19", "Tailwind CSS v4", "shadcn/ui"],
      },
    ],
  },
  {
    category: "AI & ML",
    icon: "sparkles",
    accent: "from-violet-500/20 to-fuchsia-500/20",
    subcategories: [
      {
        name: "Techniques & Ecosystem",
        skills: [
          "RAG",
          "Model Context Protocol (MCP)",
          "AI Agents",
          "LLMs",
          "Hugging Face",
          "AI Chatbots & TTS",
        ],
      },
    ],
  },
  {
    category: "Backend & Data",
    icon: "server",
    accent: "from-emerald-500/20 to-teal-500/20",
    subcategories: [
      {
        name: "Languages & Frameworks",
        skills: ["Python", "Java", "Spring Boot", "Ruby on Rails", "C++", "Swift"],
      },
      {
        name: "Services & Vector DB",
        skills: ["Supabase", "Firebase", "Qdrant Vector DB"],
      },
    ],
  },
  {
    category: "Cloud & Security",
    icon: "cloud",
    accent: "from-sky-500/20 to-cyan-500/20",
    subcategories: [
      {
        name: "Platforms",
        skills: ["AWS", "Google Cloud (GCP)", "Microsoft 365"],
      },
      {
        name: "Edge & CDN",
        skills: ["Cloudflare", "Vercel"],
      },
    ],
  },
  {
    category: "Automation",
    icon: "workflow",
    accent: "from-amber-500/20 to-orange-500/20",
    subcategories: [
      {
        name: "Workflows",
        skills: [
          "n8n",
          "Dify.ai",
          "Power Automate",
          "Make",
          "Zapier",
          "Apple Shortcuts",
        ],
      },
      {
        name: "Scripting",
        skills: ["PowerShell", "Bash"],
      },
    ],
  },
  {
    category: "DevOps",
    icon: "container",
    accent: "from-indigo-500/20 to-purple-500/20",
    subcategories: [
      {
        name: "Containers & CI/CD",
        skills: ["Docker", "Kubernetes (K8s)", "GitHub Actions", "GitHub", "GitLab"],
      },
    ],
  },
  {
    category: "Tools & IDEs",
    icon: "wrench",
    accent: "from-rose-500/20 to-pink-500/20",
    subcategories: [
      {
        name: "AI & Development",
        skills: ["Antigravity", "Codex", "VS Code", "Xcode", "Vercel"],
      },
      {
        name: "API & Productivity",
        skills: ["Postman", "Notion"],
      },
    ],
  },
];
