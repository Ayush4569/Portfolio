"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Copy, Check, Linkedin, ArrowUpRight } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(DATA.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email: ", err);
    }
  };

  return (
    <section id="contact">
      <div className="grid items-center justify-center gap-4 px-4 text-center md:px-6 w-full py-12">
        <BlurFade inView={true}>
          <div className="space-y-4 max-w-xl mx-auto">
            {/* Section Eyebrow */}
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Contact
            </span>

            {/* Title */}
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Get in Touch
            </h2>

            {/* Subtitle */}
            <p className="mx-auto max-w-[600px] text-muted-foreground text-sm sm:text-base md:text-lg">
              Have a question, an opportunity, or want to discuss a project? My inbox is always open.
            </p>

            {/* Availability Indicator */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs sm:text-sm font-medium text-emerald-600 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for Full-stack, Frontend Roles or Backend roles </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
              {/* Direct Mailto */}
              <Link
                href={`mailto:${DATA.contact.email}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Mail className="size-4" />
                <span>Send Email</span>
              </Link>

              {/* Copy Email Address */}
              <button
                onClick={handleCopy}
                type="button"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border border-input bg-background px-4 py-2.5 text-sm font-medium shadow-sm transition hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {copied ? (
                  <>
                    <Check className="size-4 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      Copied!
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="size-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              {/* LinkedIn DM */}
              <Link
                href={DATA.contact.social.LinkedIn.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border border-input bg-background px-4 py-2.5 text-sm font-medium shadow-sm transition hover:bg-accent hover:text-accent-foreground group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Linkedin className="size-4 text-[#0077B5]" />
                <span>LinkedIn DM</span>
                <ArrowUpRight className="size-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}

