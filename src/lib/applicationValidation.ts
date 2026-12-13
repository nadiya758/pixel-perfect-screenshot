import type { ApplicationPayload, FormErrors } from "@/types/application";

export const MAX_RESUME_BYTES = 5 * 1024 * 1024;
export const MIN_JOB_DESCRIPTION_LENGTH = 50;
export const MAX_JOB_DESCRIPTION_LENGTH = 20_000;
export const RESUME_ACCEPT = ".pdf,.txt,application/pdf,text/plain";

const ALLOWED_EXTENSIONS = ["pdf", "txt"] as const;
const ALLOWED_MIME_TYPES = ["application/pdf", "text/plain"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type FileLike = Pick<File, "name" | "size" | "type">;

function getExtension(name: string): string {
  const dot = name.lastIndexOf(".");
  return dot === -1 ? "" : name.slice(dot + 1).toLowerCase();
}

export function validateJobDescription(value: string): string | null {
  const length = value.trim().length;
  if (length === 0) return "Please paste the job description.";
  if (length < MIN_JOB_DESCRIPTION_LENGTH) {
    return `This looks too short. Paste the complete job description (at least ${MIN_JOB_DESCRIPTION_LENGTH} characters).`;
  }
  if (length > MAX_JOB_DESCRIPTION_LENGTH) {
    return `Please shorten the job description to ${MAX_JOB_DESCRIPTION_LENGTH.toLocaleString("en-US")} characters or fewer.`;
  }
  return null;
}

export function validateEmail(value: string): string | null {
  const email = value.trim();
  if (!email) return "Please enter your email address.";
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return "Please enter a valid email address, like name@example.com.";
  }
  return null;
}

export function validateResumeFile(file: FileLike | null): string | null {
  if (!file) return "Please upload your resume.";
  const extension = getExtension(file.name);
  const extensionAllowed = (ALLOWED_EXTENSIONS as readonly string[]).includes(extension);
  // Some browsers report an empty MIME type for .txt files, so only reject a type that is present and wrong.
  const mimeAllowed = file.type === "" || ALLOWED_MIME_TYPES.includes(file.type);
  if (!extensionAllowed || !mimeAllowed) return "Only PDF and TXT files are accepted.";
  if (file.size === 0) return "This file is empty. Please choose another one.";
  if (file.size > MAX_RESUME_BYTES) return "This file is larger than 5 MB. Please upload a smaller file.";
  return null;
}

export function validateApplication(values: {
  jobDescription: string;
  email: string;
  resume: File | null;
}): { errors: FormErrors; payload: ApplicationPayload | null } {
  const errors: FormErrors = {};
  const jobDescription = validateJobDescription(values.jobDescription);
  const resume = validateResumeFile(values.resume);
  const email = validateEmail(values.email);
  if (jobDescription) errors.jobDescription = jobDescription;
  if (resume) errors.resume = resume;
  if (email) errors.email = email;

  if (Object.keys(errors).length > 0 || !values.resume) return { errors, payload: null };
  return {
    errors,
    payload: {
      jobDescription: values.jobDescription.trim(),
      email: values.email.trim(),
      resume: values.resume,
    },
  };
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function getFileTypeLabel(file: FileLike): string {
  const extension = getExtension(file.name);
  if (extension === "pdf") return "PDF document";
  if (extension === "txt") return "Plain text";
  return "Unknown";
}
