export interface SocialLink {
  label: string;
  href: string;
  type: "linkedin" | "whatsapp" | "email" | "github";
}

export const profile = {
  name: "Thomas Chiu",
  handle: "thchiu.com",
  role: "Cybersecurity & Full Stack Engineer",
  subtitle: "IAM · AI Automation · Modern Web",
  location: "Hong Kong",
  availability: "Open to interesting collaborations",
  bio: "Cybersecurity-focused Full Stack Engineer at Deloitte specializing in Identity & Access Management (Okta, Auth0, SAML, OIDC), intelligent workflow automation, and AI-driven digital transformation.",
  logoSrc: "/Picture1.png",
  resumePath: "/Resume - Thomas Chiu 2026.pdf",
  email: "thchiu2001@gmail.com",
  phone: "+852 56822063",
  copyrightYear: 2026,
  languages: [
    { name: "Cantonese", level: "Native" },
    { name: "Mandarin", level: "Native" },
    { name: "English", level: "Full Professional" },
  ],
  highlights: [
    { value: "100+", label: "Enterprise SSO Integrations" },
    { value: "5", label: "Cloud & Security Certs" },
    { value: "3+", label: "Years in Cyber & IAM" },
  ],
  socials: [
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/thchiu",
      type: "linkedin",
    },
    {
      label: "GitHub",
      href: "https://github.com/thomaschiu925",
      type: "github",
    },
    {
      label: "WhatsApp",
      href: "https://api.whatsapp.com/send?phone=85256822063&text=Hi%20Thomas%2C%0A%0AI%20came%20across%20your%20portfolio%20on%20thchiu.com%20and%20would%20love%20to%20connect.",
      type: "whatsapp",
    },
    {
      label: "Email",
      href: "mailto:thchiu2001@gmail.com",
      type: "email",
    },
  ] satisfies SocialLink[],
} as const;
