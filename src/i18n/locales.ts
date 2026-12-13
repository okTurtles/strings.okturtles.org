// This module must not import other modules: the browser script of the `/` redirect page
// bundles it. Translation loaders are in `src/middleware.ts`.

export interface Locale {
  /** BCP 47 tag. It is the URL segment, the `lang` attribute, and the translation loader key. */
  code: string
  /** The name of the language, in that language. */
  name: string
  /** ISO 3166-1 alpha-2 code of the country whose flag shows this language. */
  flag: string
  dir: 'ltr' | 'rtl'
  /**
   * Base name of `strings/<stringsFile>.strings` and `strings/<stringsFile>.json`.
   * The source language has none.
   */
  stringsFile?: string
}

/** The language of the source text. `/` falls back to it. */
export const defaultLocale: Locale = { code: 'en', name: 'English', flag: 'gb', dir: 'ltr' }

// To add a language: add it here, import its flag in `src/components/Flag.astro`, add a
// language in Latin or Cyrillic letters to the `latin-or-cyrillic` mixin in
// `src/styles/_mixins.scss`, create an empty `strings/<stringsFile>.strings`, and run the
// extractor.
export const locales: readonly Locale[] = [
  defaultLocale,
  { code: 'ko', name: '한국어', flag: 'kr', dir: 'ltr', stringsFile: 'korean' },
  { code: 'fr', name: 'Français', flag: 'fr', dir: 'ltr', stringsFile: 'french' },
  { code: 'zh', name: '中文', flag: 'cn', dir: 'ltr', stringsFile: 'chinese' },
  { code: 'de', name: 'Deutsch', flag: 'de', dir: 'ltr', stringsFile: 'german' },
  { code: 'ja', name: '日本語', flag: 'jp', dir: 'ltr', stringsFile: 'japanese' },
  { code: 'ru', name: 'Русский', flag: 'ru', dir: 'ltr', stringsFile: 'russian' },
  { code: 'es', name: 'Español', flag: 'es', dir: 'ltr', stringsFile: 'spanish' },
  { code: 'pt', name: 'Português', flag: 'pt', dir: 'ltr', stringsFile: 'portuguese' },
  { code: 'pt-BR', name: 'Português (BR)', flag: 'br', dir: 'ltr', stringsFile: 'br-portuguese' },
  { code: 'he', name: 'עברית', flag: 'il', dir: 'rtl', stringsFile: 'hebrew' },
  { code: 'ar', name: 'العربية', flag: 'sa', dir: 'rtl', stringsFile: 'arabic' }
]

export function localePath (code: string): string {
  return `/${code}/`
}

/** Returns the default locale for an absent code (the `/` route) or an unknown code. */
export function getLocale (code: string | undefined): Locale {
  return locales.find(locale => locale.code === code) ?? defaultLocale
}

/**
 * Matches the visitor's language tags (`navigator.languages`, most preferred first) to a
 * locale code.
 *
 * Each tag is tried in three ways before the next tag: the whole tag (`pt-BR` → `pt-BR`),
 * its language (`fr-CA` → `fr`), then any locale of that language (`pt` → `pt-BR`, if
 * there is no `pt`). So the visitor's order of preference is more important than the
 * precision of the match. BCP 47 tags are not case-sensitive.
 */
export function getRedirectLocale (preferredTags: readonly string[]): string {
  for (const tag of preferredTags) {
    const wanted = tag.toLowerCase()
    const language = wanted.split('-')[0]
    const match =
      locales.find(({ code }) => code.toLowerCase() === wanted) ??
      locales.find(({ code }) => code.toLowerCase() === language) ??
      locales.find(({ code }) => code.toLowerCase().startsWith(`${language}-`))
    if (match) return match.code
  }
  return defaultLocale.code
}
