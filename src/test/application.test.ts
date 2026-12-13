import { describe, expect, it } from "vitest";

import {
  MAX_RESUME_BYTES,
  validateEmail,
  validateJobDescription,
  validateResumeFile,
} from "@/lib/applicationValidation";
import {
  ApplicationSubmissionError,
  buildFormData,
  parseWebhookResponse,
} from "@/services/applicationService";

describe("resume upload rules", () => {
  it("accepts PDF and TXT files up to 5 MB", () => {
    expect(
      validateResumeFile({ name: "cv.pdf", size: MAX_RESUME_BYTES, type: "application/pdf" }),
    ).toBeNull();
    expect(validateResumeFile({ name: "cv.TXT", size: 1200, type: "" })).toBeNull();
  });

  it("rejects other file types", () => {
    expect(
      validateResumeFile({
        name: "cv.docx",
        size: 1200,
        type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      }),
    ).toBe("Only PDF and TXT files are accepted.");
    expect(validateResumeFile({ name: "photo.pdf", size: 1200, type: "image/png" })).not.toBeNull();
  });

  it("rejects files larger than 5 MB", () => {
    expect(
      validateResumeFile({ name: "cv.pdf", size: MAX_RESUME_BYTES + 1, type: "application/pdf" }),
    ).toMatch(/larger than 5 MB/);
  });

  it("requires a file", () => {
    expect(validateResumeFile(null)).not.toBeNull();
  });
});

describe("required fields", () => {
  it("requires a job description", () => {
    expect(validateJobDescription("   ")).not.toBeNull();
    expect(validateJobDescription("x".repeat(60))).toBeNull();
  });

  it("validates the email format", () => {
    expect(validateEmail("")).not.toBeNull();
    expect(validateEmail("nadia@")).not.toBeNull();
    expect(validateEmail("nadia@example")).not.toBeNull();
    expect(validateEmail(" nadia@example.com ")).toBeNull();
  });
});

describe("webhook request", () => {
  it("sends job_description, email and the resume file as form fields", () => {
    const resume = new File(["hello"], "cv.txt", { type: "text/plain" });
    const data = buildFormData({ jobDescription: "A job", email: "a@b.co", resume });
    expect([...data.keys()].sort()).toEqual(["email", "job_description", "resume"]);
    expect(data.get("job_description")).toBe("A job");
    expect(data.get("email")).toBe("a@b.co");
    expect(data.get("resume")).toBeInstanceOf(File);
  });
});

describe("webhook response", () => {
  it("shows every step as processing when the workflow only confirms receipt", () => {
    for (const body of [null, "Workflow was started", { message: "Workflow was started" }]) {
      const result = parseWebhookResponse(body);
      expect(result.reportedByWorkflow).toBe(false);
      expect(Object.values(result.stages)).toEqual([
        "processing",
        "processing",
        "processing",
        "processing",
      ]);
    }
  });

  it("uses the statuses the workflow reports", () => {
    const result = parseWebhookResponse([
      { status: { cover_letter: "completed", resume_summary: "done", pdf: "failed" } },
    ]);
    expect(result.stages).toEqual({
      coverLetter: "completed",
      resumeSummary: "completed",
      pdf: "failed",
      email: "processing",
    });
    expect(result.reportedByWorkflow).toBe(true);
  });

  it("treats a reported failure as an error, not a success", () => {
    expect(() => parseWebhookResponse({ success: false })).toThrow(ApplicationSubmissionError);
    expect(() => parseWebhookResponse({ error: "boom" })).toThrow(ApplicationSubmissionError);
  });
});
