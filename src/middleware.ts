import { defineMiddleware } from 'astro:middleware'
import {
  loadTranslationTable,
  setTranslationLoaders,
  type TranslationLoader,
  type TranslationTable
} from '@okturtles/strings'
import { getLocale, locales } from '@/i18n/locales'

const tables = import.meta.glob<TranslationTable>('../strings/*.json', { import: 'default' })
const loaders: Record<string, TranslationLoader> = {}

/** The placeholders of a text, as the library reads them: `{name}`. */
const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort().join(' ')

// Changes that a language makes to each of its translations for the page.
//
// Hebrew puts a word of one letter and a hyphen before a name in Latin letters, a number,
// or code: "ב-GitHub". A line must not end after that hyphen. Thus the page gets the
// hyphen that permits no line break (U+2011). The translation file keeps the hyphen of
// the keyboard.
const pageText: Record<string, (translation: string) => string> = {
  he: translation => translation.replace(/(?<=\p{Script=Hebrew})-(?=[\w{])/gu, '\u2011')
}

for (const { code, stringsFile } of locales) {
  if (!stringsFile) continue
  const readTable: (() => Promise<TranslationTable>) | undefined = tables[`../strings/${stringsFile}.json`]
  // Without a loader the library shows English and reports nothing.
  if (!readTable) {
    throw new Error(`strings/${stringsFile}.json does not exist. Run the extractor to make it.`)
  }
  loaders[code] = async () => {
    const table = await readTable()
    // A translation that does not have a placeholder of its English text loses a link, a
    // value, or code on the page, and the library reports nothing. Thus the build stops.
    for (const [english, translation] of Object.entries(table)) {
      if (placeholders(english) !== placeholders(translation)) {
        throw new Error(`strings/${stringsFile}.strings: the translation of "${english}" does not have the placeholders of the English text.`)
      }
    }
    const change = pageText[code]
    if (!change) return table
    return Object.fromEntries(Object.entries(table).map(([english, translation]) => [english, change(translation)]))
  }
}

setTranslationLoaders(loaders)

// `<I18n>` and `useTranslation()` do not load tables, so the table of the page must be
// loaded here, before the page renders.
export const onRequest = defineMiddleware(async (context, next) => {
  const locale = getLocale(context.params.locale)
  await loadTranslationTable(locale.code)
  context.locals.locale = locale.code
  context.locals.langDir = locale.dir
  return next()
})
