"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  FileDown,
  Mail,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { profile } from "@/data/profile";

const socialIcons = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  whatsapp: MessageCircle,
  email: Mail,
};

export function HeroSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 pb-20 pt-14 sm:pb-28 sm:pt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          {/* TC Monogram emblem with Siri-inspired halo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-slate-900/10 bg-white/75 px-4 py-1.5 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
          >
            <Image
              src={profile.logoSrc}
              alt="TC Logo"
              width={16}
              height={16}
              className="h-4 w-4 object-contain dark:invert"
            />
            <span>{profile.subtitle}</span>
            <Sparkles className="h-3.5 w-3.5 text-violet-500 dark:text-sky-400" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl dark:text-white"
          >
            {profile.name}
            <span className="gemini-text mt-2 block text-2xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              {profile.role}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
          >
            {profile.bio}
          </motion.p>

          {/* Primary actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 rounded-full p-[1.5px]"
            >
              <span className="siri-ring absolute inset-0 rounded-full opacity-90 blur-[1px] transition-opacity group-hover:opacity-100" />
              <span className="relative inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-2.5 text-sm font-medium text-white transition-colors group-hover:bg-slate-900 dark:bg-[#0c0c16] dark:text-white dark:group-hover:bg-[#131324]">
                Explore Projects
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>

            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-900/12 bg-white/80 px-5 py-2.5 text-sm font-medium text-slate-900 backdrop-blur-md transition-all hover:border-slate-900/25 hover:bg-white dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/[0.08]"
            >
              <FileDown className="h-4 w-4" />
              View 2026 Resume
            </a>
          </motion.div>

          {/* Social buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-7 flex items-center gap-2.5"
          >
            {profile.socials.map((social) => {
              const Icon = socialIcons[social.type];
              const isExternal = social.type !== "email";
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-900/10 bg-white/75 text-slate-700 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-blue-500/40 hover:text-blue-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-sky-400/40 dark:hover:text-sky-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </motion.div>

          {/* Key highlights bar */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36 }}
            className="mt-14 grid w-full max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {profile.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-900/8 bg-white/65 px-5 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="gemini-text text-2xl font-bold tracking-tight sm:text-3xl">
                  {item.value}
                </div>
                <div className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
