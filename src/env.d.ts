/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Public n8n webhook URL that receives application submissions. Never put secrets in VITE_ variables. */
  readonly VITE_N8N_WEBHOOK_URL?: string;
}
