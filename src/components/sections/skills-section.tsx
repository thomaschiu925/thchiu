"use client";

import { motion } from "framer-motion";
import {
  Cloud,
  Container,
  Layout,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow,
  Wrench,
} from "lucide-react";
import { skillCategories } from "@/data/skills";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

const iconMap = {
  layout: Layout,
  server: Server,
  shield: ShieldCheck,
  sparkles: Sparkles,
  cloud: Cloud,
  workflow: Workflow,
  container: Container,
  wrench: Wrench,
};

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Capabilities"
          title="Tech Stack & Expertise"
          description="Spanning enterprise IAM protocols, modern full-stack engineering, cloud security, and AI workflows."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon];
            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="flex"
              >
                <GlassCard className="flex w-full flex-col p-5">
                  <div className="mb-4 flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${category.accent} text-slate-900 dark:text-white`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                      {category.category}
                    </h3>
                  </div>

                  <div className="space-y-3.5">
                    {category.subcategories.map((sub) => (
                      <div key={sub.name}>
                        <div className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {sub.name}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {sub.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-lg border border-slate-900/8 bg-slate-900/[0.035] px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/30 hover:text-blue-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-sky-400/35 dark:hover:text-sky-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
