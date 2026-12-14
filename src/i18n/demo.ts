// The example that the page shows: one string of this site in a sample file, and its
// entry in the file of one language. The hero and the "Why" section use it.
//
// The translation is not a copy. The line `"Logout" = "...";` comes from
// `strings/<language>.strings` as the extractor wrote it, and the translation comes from
// the table that the site loads. The comment line above it names the sample file: the
// real comment line names the file of the hero, and next to the sample it looks wrong.
import { loadTranslationTable, useTranslation } from '@okturtles/strings'
import { getLocale, type Locale } from '@/i18n/locales'

const stringsFiles = import.meta.glob<string>('../../strings/*.strings', { query: '?raw', import: 'default' })

/**
 * The English text of the example. `src/components/FlowDemo.astro` marks it for the
 * extractor. The extractor reads only a literal there, so the text is in the two files:
 * keep them the same.
 */
export const demoKey = 'Logout'

/** The file of the sample code that uses `demoKey`, as the extractor writes a path. */
export const demoSourceFile = 'components/NavBar.vue'

/** The source language has no translation, so its page shows this language. */
const languageOfSourcePage = 'fr'

export interface Demo {
  /** The language of the translation. */
  locale: Locale
  /** The base name of the file of that language: `strings/<stringsFile>.strings`. */
  stringsFile: string
  /**
   * The entry of `demoKey` for the sample: a comment line with `demoSourceFile`, then the
   * line `"English text" = "translation";` of that file.
   */
  entry: string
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

  // A Windows checkout can have CRLF.
  const pair = (await readFile()).split(/\r?\n/).find(line => line.startsWith(`"${demoKey}" = "`))
  if (!pair) {
    throw new Error(`strings/${stringsFile}.strings has no entry for "${demoKey}". Run the extractor.`)
  }

  return {
    locale,
    stringsFile,
    entry: `/* ${demoSourceFile} */\n${pair}`,
    translation: useTranslation(locale.code)(demoKey)
  }
}
