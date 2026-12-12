// The comparison table of the library README ("How it compares"):
// https://github.com/okTurtles/strings-js#how-it-compares
//
// When that table changes, make the same change here, and copy its date.
import type { TranslationFn } from '@okturtles/strings'

export interface Library {
  /** A brand name: it has no translation. */
  name: string
  /** The site of the library. Strings has none: the visitor is on it. */
  url?: string
}

/** The columns of the table. The first one is Strings. */
export const libraries = [
  { name: 'Strings' },
  { name: 'i18next', url: 'https://www.i18next.com' },
  { name: 'next-intl', url: 'https://next-intl.dev' },
  { name: 'vue-i18n', url: 'https://vue-i18n.intlify.dev' },
  { name: 'react-intl', url: 'https://formatjs.github.io/docs/react-intl' },
  { name: 'Lingui', url: 'https://lingui.dev' },
  { name: 'Paraglide JS', url: 'https://paraglidejs.com' }
] as const satisfies readonly Library[]

/** The day of the last comparison with the documentation of each library (ISO 8601). */
export const checkedOn = '2026-11-30'

// A tuple with one `Value` for each element of `Tuple`. With it, a row that does not have
// one value for each library is a type error.
type ForEach<Tuple, Value> = { readonly [Index in keyof Tuple]: Value }

export interface Feature {
  label: string
  /** For each library, in the order of `libraries`: does it have this feature? */
  support: ForEach<typeof libraries, boolean>
}

const yes = true
const no = false

/**
 * The rows of the table. The parameter must have the name `L`: the extractor finds the
 * labels by that name.
 */
export const features = (L: TranslationFn): Feature[] => [
  { label: L('Write UI text where it is shown'), support: [yes, no, no, no, yes, yes, no] },
  { label: L('No keys or IDs to invent'), support: [yes, no, no, no, yes, yes, no] },
  { label: L('No compiler, macro, or bundler plugin'), support: [yes, yes, no, yes, no, no, no] },
  { label: L('Zero runtime dependencies'), support: [yes, yes, no, no, no, no, yes] },
  { label: L('Official Vue 3 support'), support: [yes, yes, no, yes, yes, yes, yes] },
  { label: L('Official Vue 2 support'), support: [yes, no, no, no, no, no, no] },
  { label: L('Official Astro support'), support: [yes, yes, no, no, no, no, yes] },
  { label: L("Extractor updates every language's file"), support: [yes, yes, no, no, no, yes, no] },
  { label: L('Translation files show where each string is used'), support: [yes, no, no, no, no, yes, no] },
  { label: L('Extracts from TypeScript'), support: [yes, yes, no, no, yes, yes, no] },
  { label: L('Extracts from Flow'), support: [yes, no, no, no, no, yes, no] },
  { label: L('Extracts from Vue HTML templates'), support: [yes, no, no, no, yes, yes, no] },
  { label: L('Extracts from Vue Pug templates'), support: [yes, no, no, no, no, no, no] },
  { label: L('Extracts from Astro files'), support: [yes, yes, no, no, no, no, no] },
  { label: L('Extracts from plain HTML and Pug files'), support: [yes, no, no, no, no, no, no] }
]

/** For each library, the number of the features that it has. */
export const totals = (rows: readonly Feature[]): number[] =>
  libraries.map((_, column) => rows.filter(({ support }) => support[column]).length)
