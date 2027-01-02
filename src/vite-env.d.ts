/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string
  readonly VITE_APP_ENVIRONMENT?: string
  /** 'true' hides the aggregate statistics behind a notice. */
  readonly VITE_HIDE_AGGREGATE_STATS?: string
  /** Public origin without trailing slash. Always set (vite.config.ts provides a default). */
  readonly VITE_SITE_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

