"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { certifications } from "@/data/certifications";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function CertificationsSection() {
  return (
    <section id="certifications" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          description="Verified expertise across AWS AI & Cloud, Google Workspace Gemini, IT Service Management, and Auth0 IAM."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="flex"
            >
              <GlassCard className="flex w-full flex-col justify-between p-6">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/15 via-violet-500/15 to-pink-500/15 text-blue-600 dark:text-sky-300">
                      <Award className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-slate-900/10 bg-slate-900/5 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300">
                      {cert.issued}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold leading-snug text-slate-950 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-900/8 pt-4 dark:border-white/10">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-slate-900/[0.04] px-2 py-0.5 text-[11px] text-slate-600 dark:bg-white/[0.05] dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
