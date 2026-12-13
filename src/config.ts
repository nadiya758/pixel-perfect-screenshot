/**
 * Frontend configuration.
 *
 * Only public values belong here. The n8n webhook URL is public by design;
 * AI provider keys and other secrets live inside the n8n workflow, never in
 * VITE_ variables or frontend code.
 */

function readWebhookUrl(): string | null {
  const raw = import.meta.env.VITE_N8N_WEBHOOK_URL;
  if (typeof raw !== "string") return null;
  const value = raw.trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export const config = {
  /** Name of the environment variable that holds the webhook URL. */
  webhookEnvVar: "VITE_N8N_WEBHOOK_URL",
  /** Validated n8n webhook URL, or null when it is missing or malformed. */
  webhookUrl: readWebhookUrl(),
  /** How long to wait for the workflow to respond before giving up. */
  requestTimeoutMs: 120_000,
} as const;

export const isWebhookConfigured = config.webhookUrl !== null;
