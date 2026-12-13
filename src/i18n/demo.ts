// The example that the page shows: one string of this site, and its entry in the file of
// one language. The hero and the "Why" section use it.
//
// The example is not a copy. The entry comes from `strings/<language>.strings` as the
// extractor wrote it, and the translation comes from the table that the site loads.
import { loadTranslationTable, useTranslation } from '@okturtles/strings'
import { getLocale, type Locale } from '@/i18n/locales'

const stringsFiles = import.meta.glob<string>('../../strings/*.strings', { query: '?raw', import: 'default' })

/**
 * The English text of the example. `src/components/FlowDemo.astro` marks it for the
 * extractor. The extractor reads only a literal there, so the text is in the two files:
 * keep them the same.
 */
export const demoKey = 'Logout'

/** The source language has no translation, so its page shows this language. */
const languageOfSourcePage = 'fr'

export interface Demo {
  /** The language of the translation. */
  locale: Locale
  /** The base name of the file of that language: `strings/<stringsFile>.strings`. */
  stringsFile: string
  /** The entry of `demoKey` in that file: the comment line with the source file. */
  comment: string
  /** The entry of `demoKey` in that file: the line `"English text" = "translation";`. */
  pair: string
  /** `demoKey` in the language of `locale`. */
  translation: string
}

/** Makes the example for the page of `pageLocale`. It loads the table of the language. */
export async function getDemo (pageLocale: string): Promise<Demo> {
  const page = getLocale(pageLocale)
  const locale = page.stringsFile ? page : getLocale(languageOfSourcePage)
  const { stringsFile } = locale
  const readFile = stringsFile && stringsFiles[`../../strings/${stringsFile}.strings`]
  if (!readFile) {
    throw new Error(`The language "${locale.code}" of the example has no strings/<language>.strings file.`)
  }

  // The middleware loads only the table of the page, and this can be a different language.
  await loadTranslationTable(locale.code)

  // A blank line divides the entries of the file. A Windows checkout can have CRLF.
  const entries = (await readFile()).replaceAll('\r\n', '\n').split('\n\n')
  const entry = entries.find(lines => lines.includes(`\n"${demoKey}" = "`))
  if (!entry) {
    throw new Error(`strings/${stringsFile}.strings has no entry for "${demoKey}". Run the extractor.`)
  }
  const [comment, pair] = entry.trim().split('\n')

  return { locale, stringsFile, comment, pair, translation: useTranslation(locale.code)(demoKey) }
}
