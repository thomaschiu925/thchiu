"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Globe } from "lucide-react";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { projects } from "@/data/projects";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Selected Work"
          title="Featured Projects"
          description="Fast, focused web applications crafted with modern React, Next.js, and thoughtful UX."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex"
            >
              <GlassCard className="flex w-full flex-col overflow-hidden">
                {/* Media / Real Screenshot */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-900/8 bg-slate-950 dark:border-white/10">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />

                  <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-slate-950/70 px-2.5 py-0.5 font-mono text-[11px] text-white backdrop-blur-md">
                    {project.year}
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-blue-600 dark:text-sky-400">
                      {project.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-900/8 bg-slate-900/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-6 flex flex-col gap-2 border-t border-slate-900/8 pt-4 dark:border-white/10">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.liveLinks.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={
                            link.primary
                              ? "inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-3.5 py-1.5 text-xs font-medium text-white transition-all hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-300"
                              : "inline-flex items-center gap-1.5 rounded-full border border-slate-900/12 bg-white/70 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-sky-400/40 dark:hover:text-sky-300"
                          }
                        >
                          <Globe className="h-3.5 w-3.5" />
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ))}
                    </div>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex w-fit items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>View source on GitHub</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
