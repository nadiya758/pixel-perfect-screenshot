# AI Job Application Assistant

A web front end for an n8n automation that turns a job description and a resume into a tailored application. The visitor pastes a job description, uploads a resume and enters an email address; the site sends these to an n8n webhook, and the n8n workflow does the AI work (cover letter, resume summary, PDF generation and email delivery).

This repository contains the front end only. It does not generate any AI content itself and does not simulate workflow results: it shows only what the webhook response reports.

## Pages

- `/` – landing page (hero, features, how it works)
- `/generate` – the application form and submission status

## Technology stack

- [TanStack Start](https://tanstack.com/start) v1 with TanStack Router (file-based routes in `src/routes`)
- React 19 and TypeScript (strict)
- Vite
- Tailwind CSS v4 and shadcn/ui components
- Vitest and Testing Library for tests
- n8n (external) for the automation workflow

There is no database, no authentication and no server-side API in this project. The browser posts directly to the n8n webhook.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/config.ts` | The only place that reads `VITE_N8N_WEBHOOK_URL` |
| `src/services/applicationService.ts` | The webhook request and response parsing |
| `src/lib/applicationValidation.ts` | Field rules (job description, email, resume file) |
| `src/components/` | Page sections, the form and the status cards |
| `src/routes/` | Pages |
| `src/test/` | Tests |

## Setup

Requirements: Node.js 20 or newer and npm (or bun).

```sh
git clone <this-repository-url>
cd <repository-name>
npm install
cp .env.example .env
```

Then set the webhook URL in `.env`:

```sh
VITE_N8N_WEBHOOK_URL=https://your-n8n-host/webhook/your-webhook-id
```

Run the app:

```sh
npm run dev
```

Other commands:

```sh
npm test        # run the tests
npm run build   # production build
npm run lint    # lint
```

If `VITE_N8N_WEBHOOK_URL` is missing or not a valid http(s) URL, the form shows a "not connected" notice and sends nothing.

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_N8N_WEBHOOK_URL` | Yes | URL of the n8n Webhook node that receives submissions |

`VITE_` variables are bundled into the browser code and are visible to every visitor. Never put a Gemini API key or any other private credential in a `VITE_` variable or anywhere in this repository. AI provider keys belong in n8n credentials.

## n8n integration requirements

The n8n workflow is built and maintained separately. For the form to work, the workflow must meet the following.

### Request

The site sends one `POST` request as `multipart/form-data` with these fields:

| Field | Type | Description |
| --- | --- | --- |
| `job_description` | text | The job description |
| `email` | text | Where the results should be sent |
| `resume` | file | PDF or TXT, up to 5 MB |

### Webhook node

- HTTP method: `POST`.
- The resume arrives as binary data in the `resume` field.
- Allow the site's origin under **Allowed Origins (CORS)**. Without it the browser blocks the response and the form shows an error even if n8n received the data.
- Use the production URL (`/webhook/...`) with the workflow activated. A test URL (`/webhook-test/...`) accepts only one call after **Execute workflow** is clicked in the n8n editor.
- Respond within 120 seconds; the site gives up after that.

### Response

Any 2xx response means the submission was accepted. The four steps (cover letter, resume summary, PDF, email) are shown as "Processing" unless the response reports them. To report them, return JSON such as:

```json
{
  "status": {
    "cover_letter": "completed",
    "resume_summary": "completed",
    "pdf": "completed",
    "email": "sent"
  }
}
```

- Accepted "completed" values: `completed`, `complete`, `done`, `success`, `succeeded`, `sent`, `generated`, or `true`.
- Accepted "failed" values: `failed`, `failure`, `error`, `errored`, or `false`.
- A response with `"success": false`, `"ok": false`, an `error` value, or a failed top-level `status` is shown as a failed submission.
- A non-2xx status is shown as an error.

If the workflow's response format differs, adapt `parseWebhookResponse` in `src/services/applicationService.ts`; nothing else needs to change.

## Status

The front end is complete and tested against a stand-in webhook. The end-to-end connection to a live n8n workflow has not been verified.
