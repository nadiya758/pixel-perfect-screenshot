import { config } from "@/config";
import type {
  ApplicationPayload,
  StageKey,
  StageStatus,
  StageStatuses,
  SubmissionErrorKind,
  SubmissionResult,
} from "@/types/application";

export class ApplicationSubmissionError extends Error {
  readonly kind: SubmissionErrorKind;

  constructor(kind: SubmissionErrorKind, message: string) {
    super(message);
    this.name = "ApplicationSubmissionError";
    this.kind = kind;
  }
}

/** Messages safe to show to visitors. They never include response bodies or server details. */
const USER_MESSAGES: Record<SubmissionErrorKind, string> = {
  not_configured:
    "The application service is not connected yet, so nothing was sent. Add the n8n webhook URL to finish setup.",
  network:
    "We couldn't reach the application service. Check your internet connection and try again.",
  timeout: "The application service took too long to respond. Please try again in a moment.",
  http: "The application service couldn't accept your submission right now. Please try again.",
  rejected: "Your submission was received but could not be processed. Please try again.",
};

export function getSubmissionErrorMessage(kind: SubmissionErrorKind): string {
  return USER_MESSAGES[kind];
}

/* ------------------------------------------------------------------ */
/* Response handling: adapt this section to the actual n8n workflow.   */
/* ------------------------------------------------------------------ */

const STAGE_ALIASES: Record<StageKey, string[]> = {
  coverLetter: ["cover_letter", "coverLetter", "cover_letter_status"],
  resumeSummary: ["resume_summary", "resumeSummary", "resume_summary_status"],
  pdf: ["pdf", "pdf_generation", "pdfGeneration", "pdf_status"],
  email: ["email", "email_delivery", "emailDelivery", "email_status"],
};

const COMPLETED_VALUES = ["completed", "complete", "done", "success", "succeeded", "sent", "generated"];
const FAILED_VALUES = ["failed", "failure", "error", "errored"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function toStageStatus(value: unknown): StageStatus | null {
  if (value === true) return "completed";
  if (value === false) return "failed";
  if (isRecord(value)) return toStageStatus(value["status"]);
  if (typeof value !== "string") return null;
  const normalized = value.trim().toLowerCase();
  if (COMPLETED_VALUES.includes(normalized)) return "completed";
  if (FAILED_VALUES.includes(normalized)) return "failed";
  return normalized ? "processing" : null;
}

function isRejected(body: Record<string, unknown>): boolean {
  if (body["success"] === false || body["ok"] === false) return true;
  if (typeof body["error"] === "string" && body["error"].trim() !== "") return true;
  if (isRecord(body["error"])) return true;
  const status = body["status"];
  return typeof status === "string" && FAILED_VALUES.includes(status.trim().toLowerCase());
}

/**
 * Turns whatever the workflow returned into step statuses.
 * Steps the workflow did not report stay "processing": a 2xx response only
 * proves the submission was accepted, not that documents were generated.
 */
export function parseWebhookResponse(body: unknown): SubmissionResult {
  const stages: StageStatuses = {
    coverLetter: "processing",
    resumeSummary: "processing",
    pdf: "processing",
    email: "processing",
  };

  // n8n returns an array of items when "Respond: all items" is used.
  const first: unknown = Array.isArray(body) ? body[0] : body;
  if (!isRecord(first)) return { stages, reportedByWorkflow: false };

  if (isRejected(first)) {
    throw new ApplicationSubmissionError("rejected", "The workflow reported a failure.");
  }

  const sources = [first["stages"], first["statuses"], first["status"], first].filter(isRecord);
  let reportedByWorkflow = false;
  for (const key of Object.keys(STAGE_ALIASES) as StageKey[]) {
    for (const source of sources) {
      const alias = STAGE_ALIASES[key].find((name) => name in source);
      const status = alias ? toStageStatus(source[alias]) : null;
      if (status) {
        stages[key] = status;
        reportedByWorkflow = true;
        break;
      }
    }
  }
  return { stages, reportedByWorkflow };
}

async function readBody(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text.trim()) return null;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

/* ------------------------------------------------------------------ */
/* Request                                                             */
/* ------------------------------------------------------------------ */

export function buildFormData(payload: ApplicationPayload): FormData {
  const formData = new FormData();
  formData.append("job_description", payload.jobDescription);
  formData.append("email", payload.email);
  formData.append("resume", payload.resume, payload.resume.name);
  return formData;
}

/**
 * Sends the application to the configured n8n webhook as multipart/form-data.
 * Resolves only after a confirmed 2xx response; throws ApplicationSubmissionError otherwise.
 */
export async function submitApplication(payload: ApplicationPayload): Promise<SubmissionResult> {
  const url = config.webhookUrl;
  if (!url) {
    throw new ApplicationSubmissionError("not_configured", "Webhook URL is not configured.");
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), config.requestTimeoutMs);

  let response: Response;
  try {
    // No Content-Type header: the browser sets multipart/form-data with the correct boundary.
    response = await fetch(url, {
      method: "POST",
      body: buildFormData(payload),
      signal: controller.signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApplicationSubmissionError("timeout", "The webhook request timed out.");
    }
    throw new ApplicationSubmissionError("network", "The webhook could not be reached.");
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    // Keep the detail in the console for the developer; visitors see a generic message.
    console.error(`n8n webhook responded with status ${response.status}`);
    throw new ApplicationSubmissionError("http", `Webhook responded with ${response.status}.`);
  }

  return parseWebhookResponse(await readBody(response));
}
