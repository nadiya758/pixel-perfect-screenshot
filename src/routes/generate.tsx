import { createFileRoute } from "@tanstack/react-router";
import { Clock, FileCheck2, ShieldCheck } from "lucide-react";

import { ApplicationForm } from "@/components/ApplicationForm";

const title = "Generate Your Application | AI Job Assistant";
const description =
  "Paste a job description, upload your resume and get a tailored cover letter and resume summary sent to your email.";

export const Route = createFileRoute("/generate")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GeneratePage,
});

const notes = [
  {
    icon: FileCheck2,
    title: "What you'll get",
    text: "A tailored cover letter and a resume summary, formatted as PDFs.",
  },
  {
    icon: Clock,
    title: "How long it takes",
    text: "Documents are prepared after you submit and arrive by email.",
  },
  {
    icon: ShieldCheck,
    title: "Your privacy",
    text: "Your resume is only sent for processing. Nothing is saved in this browser.",
  },
];

function GeneratePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Application generator
        </p>
        <h1 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
          Generate your application
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Share the job and your resume. Your documents will be sent to your email.
        </p>
      </div>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <ApplicationForm />
        <aside className="rounded-2xl border border-border bg-card p-6 shadow-card lg:sticky lg:top-24">
          <ul className="space-y-6">
            {notes.map(({ icon: Icon, title: noteTitle, text }) => (
              <li key={noteTitle} className="flex gap-3.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Icon className="size-[18px]" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-foreground">{noteTitle}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
