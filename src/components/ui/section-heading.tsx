"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn("mx-auto mb-12 max-w-2xl text-center", className)}
    >
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/70 px-3.5 py-1 text-xs font-medium tracking-wide text-slate-600 uppercase backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 via-violet-500 to-pink-500" />
        {eyebrow}
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
