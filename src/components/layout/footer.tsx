import Image from "next/image";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-slate-900/10 pb-28 pt-10 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <div className="flex items-center gap-2.5">
          <Image
            src={profile.logoSrc}
            alt="TC Logo"
            width={20}
            height={20}
            className="h-5 w-5 object-contain opacity-80 dark:invert"
          />
          <p className="text-xs text-slate-600 dark:text-slate-400">
            © {profile.copyrightYear} {profile.name} · {profile.handle}. All
            rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs text-slate-500 dark:text-slate-400">
          <a
            href={profile.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-slate-950 dark:hover:text-white"
          >
            Resume 2026
          </a>
          <a
            href="https://github.com/thomaschiu925"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-slate-950 dark:hover:text-white"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/thchiu"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-slate-950 dark:hover:text-white"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
