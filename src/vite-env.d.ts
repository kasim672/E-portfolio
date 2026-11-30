/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Overrides the Formspree endpoint the contact form posts to. */
  readonly VITE_CONTACT_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
