import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

const steps = [
  {
    title: "Paste Your Job Description",
    description: "Copy the full posting so the documents match what the employer asks for.",
  },
  {
    title: "Upload Your Resume",
    description: "Add your current resume as a PDF or TXT file, up to 5 MB.",
  },
  {
    title: "Generate with AI",
    description: "Your details are sent for processing and matched against the role.",
  },
  {
    title: "Receive Your Documents via Email",
    description: "Your cover letter and resume summary arrive as PDFs in your inbox.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            How It Works
          </p>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
            Four steps from job posting to inbox
          </h2>
        </div>

        <ol className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="relative">
              <div className="flex items-center gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-accent font-display text-lg font-semibold text-accent-foreground">
                  {index + 1}
                </span>
                {index < steps.length - 1 ? (
                  <span aria-hidden="true" className="hidden h-px flex-1 bg-border lg:block" />
                ) : null}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl bg-foreground px-7 py-9 sm:flex-row sm:items-center sm:px-10">
          <div>
            <h3 className="text-2xl font-semibold text-background">Ready for your next role?</h3>
            <p className="mt-2 text-background/70">
              It takes about a minute to submit your details.
            </p>
          </div>
          <Button asChild className="h-12 shrink-0 rounded-lg px-6 text-base">
            <Link to="/generate">
              Generate My Application
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
