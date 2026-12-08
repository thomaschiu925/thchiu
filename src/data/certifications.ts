export interface CertificationItem {
  title: string;
  issuer: string;
  issued: string;
  badge: string;
  skills: string[];
}

export const certifications: CertificationItem[] = [
  {
    title: "AWS Certified AI Practitioner Early Adopter",
    issuer: "Amazon Web Services (AWS)",
    issued: "Jan 2025",
    badge: "AI",
    skills: ["AWS Services", "Cloud Architecture", "Machine Learning", "Generative AI"],
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    issued: "Nov 2024",
    badge: "Cloud",
    skills: ["Cloud Concepts", "Cloud Security", "Cloud Architecture", "Cloud Economics"],
  },
  {
    title: "Gemini for Google Workspace",
    issuer: "Google Cloud",
    issued: "Oct 2024",
    badge: "Gemini",
    skills: ["Generative AI", "Google Workspace", "Productivity", "Collaboration"],
  },
  {
    title: "ISO/IEC 20000 IT Service Management Associate™",
    issuer: "SkillFront",
    issued: "Oct 2024",
    badge: "ITSM",
    skills: ["IT Service Management", "Service Delivery", "Incident & Change Management"],
  },
  {
    title: "Auth0 Consumer Application Prototype Champion",
    issuer: "Okta",
    issued: "Sep 2023",
    badge: "IAM",
    skills: ["Auth0", "SAML 2.0", "OIDC", "API Authentication"],
  },
];
