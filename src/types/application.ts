export type FieldName = "jobDescription" | "resume" | "email";

export type FormErrors = Partial<Record<FieldName, string>>;

export interface ApplicationPayload {
  jobDescription: string;
  email: string;
  resume: File;
}

export type StageKey = "coverLetter" | "resumeSummary" | "pdf" | "email";

export type StageStatus = "processing" | "completed" | "failed";

export type StageStatuses = Record<StageKey, StageStatus>;

export interface SubmissionResult {
  stages: StageStatuses;
  /** True when the workflow reported at least one step itself, false when it only confirmed receipt. */
  reportedByWorkflow: boolean;
}

export type SubmissionErrorKind = "not_configured" | "network" | "timeout" | "http" | "rejected";

export type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; result: SubmissionResult; email: string }
  | { status: "error"; kind: SubmissionErrorKind; message: string };
