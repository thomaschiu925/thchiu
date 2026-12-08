"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { experiences } from "@/data/experience";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience & Education"
          title="Security-First Engineering Journey"
          description="Delivering enterprise identity architectures at Deloitte while building practical web tools and AI automations."
        />

        <div className="space-y-4">
          {experiences.map((item, idx) => {
            const Icon =
              item.type === "education" ? GraduationCap : Briefcase;
            return (
              <motion.div
                key={`${item.organization}-${item.period}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <GlassCard className="p-6 sm:p-7">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-900/10 bg-gradient-to-br from-sky-500/15 via-violet-500/15 to-pink-500/15 text-blue-600 dark:border-white/10 dark:text-sky-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                          {item.organization}
                        </h3>
                        <p className="text-sm font-medium text-blue-600 dark:text-sky-400">
                          {item.role}
                        </p>
                      </div>
                    </div>

                    <span className="w-fit rounded-full border border-slate-900/10 bg-slate-900/5 px-3 py-1 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.summary}
                  </p>

                  {item.highlights ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="rounded-full border border-slate-900/8 bg-slate-900/[0.04] px-3 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
