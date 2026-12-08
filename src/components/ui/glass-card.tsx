"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverGlow?: boolean;
}

export function GlassCard({
  className,
  hoverGlow = true,
  children,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "group relative rounded-2xl border border-slate-900/10 bg-white/75 backdrop-blur-xl transition-all duration-300",
        "dark:border-white/10 dark:bg-white/[0.035]",
        hoverGlow &&
          "hover:border-blue-500/30 hover:shadow-[0_12px_40px_-15px_rgba(99,102,241,0.28)] dark:hover:border-violet-400/30 dark:hover:bg-white/[0.055]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
