"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function ContactSection() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[thchiu.com] Message from ${name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let’s Build Something Secure & Smart"
          description="Have an IAM challenge, AI automation idea, or collaboration in mind? Reach out directly."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
        >
          <GlassCard className="p-6 sm:p-8" hoverGlow={false}>
            <div className="grid gap-8 md:grid-cols-5">
              {/* Direct channels */}
              <div className="flex flex-col justify-between space-y-5 md:col-span-2">
                <div>
                  <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                    Direct Channels
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                    Based in {profile.location}. Fluent in Cantonese, Mandarin,
                    and English.
                  </p>
                </div>

                <div className="space-y-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 rounded-xl border border-slate-900/8 bg-slate-900/[0.03] px-4 py-3 text-sm text-slate-800 transition-colors hover:border-blue-500/40 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-sky-400/40"
                  >
                    <Mail className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                    <span className="truncate font-mono text-xs">
                      {profile.email}
                    </span>
                  </a>

                  <a
                    href={profile.socials[2].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-slate-900/8 bg-slate-900/[0.03] px-4 py-3 text-sm text-slate-800 transition-colors hover:border-emerald-500/40 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-emerald-400/40"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="font-mono text-xs">WhatsApp Direct</span>
                  </a>
                </div>
              </div>

              {/* Form */}
              <form
                onSubmit={handleSubmit}
                className="space-y-4 md:col-span-3"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-slate-900/12 bg-white/80 px-3.5 py-2.5 text-sm text-slate-950 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-500 dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:focus:border-sky-400"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-slate-900/12 bg-white/80 px-3.5 py-2.5 text-sm text-slate-950 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-500 dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:focus:border-sky-400"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full resize-none rounded-xl border border-slate-900/12 bg-white/80 px-3.5 py-2.5 text-sm text-slate-950 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-500 dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:focus:border-sky-400"
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-medium text-white transition-all hover:scale-[1.02] hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-300"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>

                  {submitted ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" />
                      Mail client opened
                    </span>
                  ) : null}
                </div>
              </form>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
