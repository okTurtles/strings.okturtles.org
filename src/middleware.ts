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

for (const { code, stringsFile } of locales) {
  if (!stringsFile) continue
  const loader: TranslationLoader | undefined = tables[`../strings/${stringsFile}.json`]
  // Without a loader the library shows English and reports nothing.
  if (!loader) {
    throw new Error(`strings/${stringsFile}.json does not exist. Run the extractor to make it.`)
  }
  loaders[code] = loader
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
