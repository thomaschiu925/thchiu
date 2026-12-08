"use client";

import Image from "next/image";
import Link from "next/link";
import { FileDown } from "lucide-react";
import { profile } from "@/data/profile";

export function TopBar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-900/5 bg-white/70 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#05050a]/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="#about"
          className="group flex items-center gap-3 focus:outline-none"
        >
          {/* Preserved TC monogram logo with Siri-style subtle glow ring */}
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl p-[1.5px]">
            <span className="siri-ring-slow absolute inset-0 rounded-xl opacity-75 transition-opacity group-hover:opacity-100" />
            <span className="relative flex h-full w-full items-center justify-center rounded-[10.5px] bg-white dark:bg-[#0c0c14]">
              <Image
                src={profile.logoSrc}
                alt="Thomas Chiu Logo"
                width={22}
                height={22}
                priority
                className="h-5 w-5 object-contain dark:invert"
              />
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-slate-950 dark:text-white">
              {profile.name}
            </span>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              {profile.handle}
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 sm:inline-flex dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.location}
          </span>

          <a
            href={profile.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-slate-950 px-3.5 py-1.5 text-xs font-medium text-white shadow-sm transition-all hover:scale-[1.02] hover:bg-slate-800 dark:border-white/15 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>Resume 2026</span>
          </a>
        </div>
      </div>
    </header>
  );
}
