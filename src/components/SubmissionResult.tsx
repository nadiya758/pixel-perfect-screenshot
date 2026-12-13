import { CheckCircle2, FileSignature, FileText, MailCheck, UserRoundCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { StatusCard } from "@/components/StatusCard";
import { Button } from "@/components/ui/button";
import type { StageKey, SubmissionResult as Result } from "@/types/application";

const STAGES: { key: StageKey; icon: LucideIcon; title: string; description: string }[] = [
  {
    key: "coverLetter",
    icon: FileSignature,
    title: "Cover letter",
    description: "Written around the job description and your resume.",
  },
  {
    key: "resumeSummary",
    icon: UserRoundCheck,
    title: "Resume summary",
    description: "Highlights your most relevant skills and experience.",
  },
  {
    key: "pdf",
    icon: FileText,
    title: "PDF documents",
    description: "Both documents formatted as PDFs.",
  },
  {
    key: "email",
    icon: MailCheck,
    title: "Email delivery",
    description: "Sent to the address you provided.",
  },
];

interface SubmissionResultProps {
  result: Result;
  email: string;
  onReset: () => void;
}

export function SubmissionResult({ result, email, onReset }: SubmissionResultProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-9">
      <div role="status" className="flex flex-col items-start gap-4 sm:flex-row">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-success-soft text-success">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 className="text-2xl font-semibold text-foreground">Submission received</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            Your application documents have been successfully submitted for processing.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Documents will be sent to{" "}
            <span className="break-all font-semibold text-foreground">{email}</span>
          </p>
        </div>
      </div>

      <h3 className="mt-9 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Status
      </h3>
      <ul className="mt-4 space-y-3">
        {STAGES.map((stage) => (
          <StatusCard
            key={stage.key}
            icon={stage.icon}
            title={stage.title}
            description={stage.description}
            status={result.stages[stage.key]}
          />
        ))}
      </ul>

      {result.reportedByWorkflow ? null : (
        <p className="mt-5 rounded-lg bg-muted px-4 py-3 text-sm leading-relaxed text-muted-foreground">
          Your submission was confirmed, and the steps above are still in progress. Keep an eye on
          your inbox, including the spam folder.
        </p>
      )}

      <Button type="button" onClick={onReset} className="mt-8 h-12 rounded-lg px-6 text-base">
        Submit another application
      </Button>
    </div>
  );
}
