export interface ExperienceItem {
  organization: string;
  role: string;
  period: string;
  type: "work" | "education" | "achievement";
  summary: string;
  highlights?: string[];
}

export const experiences: ExperienceItem[] = [
  {
    organization: "Deloitte",
    role: "Cyber Strategy & Transformation — Analyst II",
    period: "Jun 2023 – Present",
    type: "work",
    summary:
      "Architecting and delivering enterprise Single Sign-On (SSO) and Identity & Access Management (IAM) transformations for major insurance institutions across hundreds of production integrations.",
    highlights: [
      "Okta & Auth0 Enterprise SSO",
      "SAML 2.0, OIDC & Active Directory",
      "MFA & Passwordless Authentication",
      "Security-First Automation",
    ],
  },
  {
    organization: "Hong Kong Science & Technology Parks (HKSTP)",
    role: "Youth Start-up Internship Programme",
    period: "Summer 2022",
    type: "work",
    summary:
      "Collaborated inside Hong Kong's flagship innovation ecosystem, shipping full-stack prototypes and validating emerging tech solutions for startup teams.",
  },
  {
    organization: "City University of Hong Kong",
    role: "Bachelor of Information Engineering",
    period: "2019 – 2023",
    type: "education",
    summary:
      "Graduated with hands-on systems engineering projects spanning IoT Smart Farm (Arduino/ESP32 full-stack), Assembly/C++ Pac-Man, Micro:Bit Heart Rate Monitor, Robocon HK, and two-time CityU EE Programming Contest Merit awards (2021 & 2022).",
  },
];
