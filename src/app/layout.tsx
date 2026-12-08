import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ui/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thchiu.com"),
  title: "Thomas Chiu — Cybersecurity & Full Stack Engineer",
  description:
    "Portfolio of Thomas Chiu (thchiu.com): Cybersecurity & IAM Specialist at Deloitte, Full Stack Developer, and AI Automation Builder.",
  icons: {
    icon: "/favicon.ico",
    apple: "/Picture1.png",
  },
  openGraph: {
    title: "Thomas Chiu — Cybersecurity & Full Stack Engineer",
    description:
      "IAM, Okta/Auth0, Next.js 16, AI Automation, and modern web utilities including ChequeConvert & ChineseQuickMapping.",
    url: "https://thchiu.com",
    siteName: "thchiu.com",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground selection:bg-violet-500/30">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
