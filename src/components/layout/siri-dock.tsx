"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import {
  Award,
  Briefcase,
  FileText,
  FolderKanban,
  Home,
  Layers,
  Mail,
  Monitor,
  Moon,
  Sun,
} from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "about", label: "Home", icon: Home },
  { id: "experience", label: "Journey", icon: Briefcase },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "skills", label: "Stack", icon: Layers },
  { id: "certifications", label: "Certs", icon: Award },
  { id: "contact", label: "Contact", icon: Mail },
] as const;

type ThemeMode = "light" | "dark" | "system";

export function SiriDock() {
  const [activeId, setActiveId] = React.useState<string>("about");
  const [hovered, setHovered] = React.useState(false);
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const { theme, setTheme } = useTheme();

  React.useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-28% 0px -52% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const cycleTheme = () => {
    const order: ThemeMode[] = ["dark", "light", "system"];
    const current = (theme as ThemeMode) || "system";
    const next = order[(order.indexOf(current) + 1) % order.length];
    setTheme(next);
  };

  const renderThemeIcon = () => {
    if (!mounted) return <Monitor className="h-4 w-4" />;
    if (theme === "light") return <Sun className="h-4 w-4 text-amber-500" />;
    if (theme === "dark") return <Moon className="h-4 w-4 text-sky-400" />;
    return <Monitor className="h-4 w-4 text-violet-400" />;
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-3">
      <motion.nav
        aria-label="Primary navigation"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.15 }}
        className="pointer-events-auto relative max-w-full"
      >
        {/* Outer Siri / Gemini ambient bloom */}
        <div
          aria-hidden="true"
          className={cn(
            "siri-ring pointer-events-none absolute -inset-[2px] rounded-full blur-md transition-opacity duration-500",
            hovered ? "opacity-80" : "opacity-45 dark:opacity-55"
          )}
        />

        {/* Crisp animated iridescent border */}
        <div className="siri-ring relative rounded-full p-[1.5px] shadow-[0_12px_40px_-8px_rgba(59,130,246,0.35)]">
          <div className="flex items-center gap-0.5 rounded-full bg-white/88 px-2 py-1.5 backdrop-blur-2xl sm:gap-1 sm:px-2.5 dark:bg-[#0b0b14]/88">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeId === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative flex items-center gap-1.5 rounded-full px-2.5 py-2 text-xs font-medium transition-colors sm:px-3.5",
                    isActive
                      ? "text-slate-950 dark:text-white"
                      : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="siri-dock-active"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-500/18 via-violet-500/20 to-fuchsia-500/18 ring-1 ring-inset ring-sky-500/30 dark:from-sky-400/20 dark:via-violet-500/25 dark:to-pink-500/20 dark:ring-white/20"
                    />
                  )}
                  <Icon
                    className={cn(
                      "relative z-10 h-4 w-4 transition-transform duration-200",
                      isActive && "scale-105 text-blue-600 dark:text-sky-300"
                    )}
                  />
                  <span className="relative z-10 hidden md:inline">
                    {item.label}
                  </span>
                </button>
              );
            })}

            <div className="mx-1 h-5 w-px bg-slate-900/10 dark:bg-white/12" />

            {/* Resume shortcut */}
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              title="Open 2026 Resume PDF"
              className="flex items-center gap-1.5 rounded-full px-2.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-900/5 hover:text-slate-950 sm:px-3 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <FileText className="h-4 w-4 text-amber-500 dark:text-amber-400" />
              <span className="hidden lg:inline">Resume</span>
            </a>

            {/* Theme cycle button */}
            <button
              type="button"
              onClick={cycleTheme}
              aria-label="Toggle theme"
              title={
                mounted ? `Theme: ${theme ?? "system"} (click to switch)` : "Toggle theme"
              }
              className="flex h-8 w-8 items-center justify-center rounded-full text-slate-700 transition-all hover:bg-slate-900/5 hover:scale-105 dark:text-slate-200 dark:hover:bg-white/10"
            >
              {renderThemeIcon()}
            </button>
          </div>
        </div>
      </motion.nav>
    </div>
  );
}
