declare namespace App {
  // Set by `src/middleware.ts` for each route.
  interface Locals {
    /** Locale code of the page. `<I18n>` reads it. */
    locale: string
    langDir: import('./i18n/locales').Locale['dir']
  }
}
