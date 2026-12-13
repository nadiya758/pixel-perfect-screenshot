import { Link } from "@tanstack/react-router";
import { ArrowRight, FileText, Mail, ScrollText, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

function SkeletonLines({ widths }: { widths: string[] }) {
  return (
    <div className="space-y-2">
      {widths.map((width, index) => (
        <div key={index} className={`h-1.5 rounded-full bg-border ${width}`} />
      ))}
    </div>
  );
}

/** Illustration of the flow only: it shows no generated content. */
function FlowIllustration() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="absolute -inset-x-6 -bottom-6 top-10 -z-10 rounded-[2rem] bg-accent" />
      <div className="rounded-2xl border border-border bg-card p-5 shadow-elevated sm:p-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            You provide
          </span>
          <span className="flex gap-1.5">
            <span className="size-2 rounded-full bg-border" />
            <span className="size-2 rounded-full bg-border" />
            <span className="size-2 rounded-full bg-border" />
          </span>
        </div>

        <div className="mt-4 rounded-xl border border-border bg-muted/60 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
            <ScrollText className="size-4 text-primary" />
            Job description
          </div>
          <SkeletonLines widths={["w-full", "w-11/12", "w-4/5", "w-2/3"]} />
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2.5 rounded-xl border border-border bg-muted/60 p-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-card text-primary shadow-card">
              <FileText className="size-4" />
            </span>
            <span className="min-w-0 truncate text-sm font-medium">Resume</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-border bg-muted/60 p-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-card text-primary shadow-card">
              <Mail className="size-4" />
            </span>
            <span className="min-w-0 truncate text-sm font-medium">Email</span>
          </div>
        </div>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
            <Sparkles className="size-3.5" />
            Tailored with AI
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          You receive
        </span>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {["Cover letter", "Resume summary"].map((title) => (
            <div key={title} className="rounded-xl border border-primary/20 bg-accent/60 p-4">
              <div className="mb-3 text-sm font-semibold text-accent-foreground">{title}</div>
              <SkeletonLines widths={["w-full", "w-5/6", "w-3/4"]} />
              <div className="mt-3 inline-flex rounded-md bg-card px-2 py-0.5 text-[11px] font-semibold text-muted-foreground shadow-card">
                PDF
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:pb-28 lg:pt-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-card">
            <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
            Cover letters and resume summaries, by email
          </p>
          <h1 className="mt-6 text-4xl font-bold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
            Create Job-Winning Applications <span className="text-primary">with AI</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Generate personalized cover letters and professional resume summaries tailored to every
            job opportunity.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="h-12 rounded-lg px-6 text-base">
              <Link to="/generate">
                Generate My Application
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-12 rounded-lg px-6 text-base">
              <Link to="/" hash="how-it-works">
                How It Works
              </Link>
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            No account needed. Your resume is sent for processing and never stored in your browser.
          </p>
        </div>
        <FlowIllustration />
      </div>
    </section>
  );
}
