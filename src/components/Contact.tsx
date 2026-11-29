"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./ui/Icons";
import { Reveal } from "./ui/Reveal";
import { profile } from "@/data/profile";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable — the mailto link still works as a fallback.
    }
  };

  return (
    <section id="contact" className="border-t border-[var(--border-strong)] bg-background-soft">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal className="max-w-3xl">
          <p className="hand -rotate-1 text-2xl text-accent sm:text-3xl">so,</p>
          <h2 className="text-4xl leading-tight sm:text-6xl">Say hi.</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Data and AI delivery, a collaboration, a question about running
            fourteen websites on your own, or a badminton game in Sydney. Email
            is the fastest way to reach me.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="min-w-0 break-all font-[family-name:var(--font-display)] text-xl text-foreground underline sm:break-normal min-[380px]:text-2xl decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent sm:text-3xl"
            >
              {profile.email}
            </a>
            <button
              onClick={copyEmail}
              aria-label="Copy email address"
              title="Copy email address"
              className="btn-line !px-2.5 !py-2"
            >
              {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
            </button>
            <span aria-live="polite" className="hand text-xl text-accent">
              {copied ? "copied!" : ""}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="ink-link inline-flex items-center gap-1.5"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="ink-link inline-flex items-center gap-1.5"
            >
              <GithubIcon className="h-4 w-4" />
              @{profile.githubUser}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <span className="text-muted">{profile.location}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
