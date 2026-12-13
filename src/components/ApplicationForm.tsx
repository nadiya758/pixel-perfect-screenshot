import { AlertCircle, Loader2, Settings2, Sparkles } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

import { FileUpload } from "@/components/FileUpload";
import { SubmissionResult } from "@/components/SubmissionResult";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { config, isWebhookConfigured } from "@/config";
import {
  MAX_JOB_DESCRIPTION_LENGTH,
  validateApplication,
  validateEmail,
  validateJobDescription,
  validateResumeFile,
} from "@/lib/applicationValidation";
import {
  ApplicationSubmissionError,
  getSubmissionErrorMessage,
  submitApplication,
} from "@/services/applicationService";
import type { FieldName, FormErrors, SubmissionState } from "@/types/application";

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 flex items-start gap-1.5 text-sm text-destructive">
      <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

function ConfigurationNotice() {
  return (
    <div
      role="note"
      className="mb-6 flex items-start gap-3 rounded-xl border border-warning/30 bg-warning-soft p-4 text-sm"
    >
      <Settings2 className="mt-0.5 size-5 shrink-0 text-warning" aria-hidden="true" />
      <div className="min-w-0">
        <p className="font-semibold text-foreground">Setup required: webhook not configured</p>
        <p className="mt-1 leading-relaxed text-muted-foreground">
          Submissions are not being sent anywhere yet. Set{" "}
          <code className="break-all rounded bg-card px-1 py-0.5 font-mono text-xs text-foreground">
            {config.webhookEnvVar}
          </code>{" "}
          to your n8n webhook URL to enable this form.
        </p>
      </div>
    </div>
  );
}

export function ApplicationForm() {
  const [jobDescription, setJobDescription] = useState("");
  const [email, setEmail] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [state, setState] = useState<SubmissionState>({ status: "idle" });
  const inFlight = useRef(false);

  const submitting = state.status === "submitting";

  const setFieldError = (field: FieldName, message: string | null) => {
    setErrors((previous) => {
      const next = { ...previous };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
  };

  const handleFile = (file: File | null) => {
    if (!file) {
      setResume(null);
      setFieldError("resume", null);
      return;
    }
    const problem = validateResumeFile(file);
    if (problem) {
      // Keep any valid file that is already selected; only report why the new one was refused.
      setFieldError("resume", problem);
      return;
    }
    setResume(file);
    setFieldError("resume", null);
  };

  const submit = async () => {
    if (inFlight.current) return;

    const { errors: found, payload } = validateApplication({ jobDescription, email, resume });
    setErrors(found);
    if (!payload) {
      const first = (["jobDescription", "resume", "email"] as const).find((name) => found[name]);
      if (first) document.getElementById(first === "resume" ? "resume-field" : first)?.focus();
      return;
    }

    inFlight.current = true;
    setState({ status: "submitting" });
    try {
      const result = await submitApplication(payload);
      setState({ status: "success", result, email: payload.email });
    } catch (error) {
      const kind = error instanceof ApplicationSubmissionError ? error.kind : "network";
      setState({ status: "error", kind, message: getSubmissionErrorMessage(kind) });
    } finally {
      inFlight.current = false;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submit();
  };

  const reset = () => {
    setJobDescription("");
    setEmail("");
    setResume(null);
    setErrors({});
    setState({ status: "idle" });
  };

  if (state.status === "success") {
    return <SubmissionResult result={state.result} email={state.email} onReset={reset} />;
  }

  const characterCount = jobDescription.length;
  const overLimit = characterCount > MAX_JOB_DESCRIPTION_LENGTH;

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-9">
      {isWebhookConfigured ? null : <ConfigurationNotice />}

      {state.status === "error" ? (
        <div
          role="alert"
          className="mb-6 flex flex-col gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex min-w-0 items-start gap-3">
            <AlertCircle className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden="true" />
            <div className="min-w-0">
              <p className="font-semibold text-foreground">
                {state.kind === "not_configured"
                  ? "Your application was not submitted"
                  : "Something went wrong"}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{state.message}</p>
            </div>
          </div>
          {state.kind === "not_configured" ? null : (
            <Button
              type="button"
              variant="outline"
              className="shrink-0 rounded-lg"
              onClick={() => void submit()}
            >
              Try again
            </Button>
          )}
        </div>
      ) : null}

      <form noValidate onSubmit={handleSubmit} aria-busy={submitting}>
        <fieldset disabled={submitting} className="space-y-8">
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <Label htmlFor="jobDescription" className="text-base font-semibold">
                Job Description <span className="text-destructive">*</span>
              </Label>
              <span
                className={
                  overLimit
                    ? "text-sm font-medium text-destructive"
                    : "text-sm text-muted-foreground"
                }
                aria-live="polite"
              >
                {characterCount.toLocaleString("en-US")} characters
              </span>
            </div>
            <Textarea
              id="jobDescription"
              name="job_description"
              required
              rows={10}
              value={jobDescription}
              placeholder="Paste the complete job description here..."
              aria-invalid={errors.jobDescription ? true : undefined}
              aria-describedby={errors.jobDescription ? "jobDescription-error" : "jobDescription-help"}
              className="mt-2.5 min-h-56 resize-y rounded-xl bg-background p-4 text-base leading-relaxed aria-invalid:border-destructive md:text-base"
              onChange={(event) => {
                setJobDescription(event.target.value);
                if (errors.jobDescription) {
                  setFieldError("jobDescription", validateJobDescription(event.target.value));
                }
              }}
              onBlur={() => {
                if (jobDescription.trim()) {
                  setFieldError("jobDescription", validateJobDescription(jobDescription));
                }
              }}
            />
            {errors.jobDescription ? (
              <FieldError id="jobDescription-error" message={errors.jobDescription} />
            ) : (
              <p id="jobDescription-help" className="mt-2 text-sm text-muted-foreground">
                Include responsibilities and requirements for the best match.
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="resume" className="text-base font-semibold">
              Upload Your Resume <span className="text-destructive">*</span>
            </Label>
            <div id="resume-field" tabIndex={-1} className="mt-2.5 rounded-xl outline-hidden">
              <FileUpload
                id="resume"
                file={resume}
                error={errors.resume}
                disabled={submitting}
                {...(errors.resume ? { describedBy: "resume-error" } : {})}
                onSelect={handleFile}
              />
            </div>
            <FieldError id="resume-error" message={errors.resume} />
          </div>

          <div>
            <Label htmlFor="email" className="text-base font-semibold">
              Your Email Address <span className="text-destructive">*</span>
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              value={email}
              placeholder="Enter your email address"
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? "email-error" : "email-help"}
              className="mt-2.5 h-12 rounded-xl bg-background px-4 text-base aria-invalid:border-destructive md:text-base"
              onChange={(event) => {
                setEmail(event.target.value);
                if (errors.email) setFieldError("email", validateEmail(event.target.value));
              }}
              onBlur={() => {
                if (email.trim()) setFieldError("email", validateEmail(email));
              }}
            />
            {errors.email ? (
              <FieldError id="email-error" message={errors.email} />
            ) : (
              <p id="email-help" className="mt-2 text-sm text-muted-foreground">
                Your generated PDF documents will be sent to this email.
              </p>
            )}
          </div>
        </fieldset>

        <div className="mt-9 border-t border-border pt-7">
          <Button
            type="submit"
            disabled={submitting}
            className="h-12 w-full rounded-lg px-6 text-base sm:w-auto"
          >
            {submitting ? (
              <Loader2 className="animate-spin" aria-hidden="true" />
            ) : (
              <Sparkles aria-hidden="true" />
            )}
            {submitting ? "Processing..." : "Generate My Application"}
          </Button>
          <p role="status" className="mt-4 text-sm text-muted-foreground">
            {submitting
              ? "Your application is being processed..."
              : "Your resume is sent securely for processing and is not saved in this browser."}
          </p>
        </div>
      </form>
    </div>
  );
}
