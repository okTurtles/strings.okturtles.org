// `/llms.txt`: a guide that tells an LLM how to use Strings, in the llms.txt format.
//
// Each fact comes from the README of the library or of the extractor, or from a test of the
// extractor. The guide is English only. The extractor does not read a template literal in
// a `.ts` file, so the samples below do not go into `strings/`.
// https://llmstxt.org/
import type { APIRoute } from 'astro'
import { extractorCommands, installCommand } from '@/data/commands'
import { extractorReadmeMarkdown, extractorReleases, libraryReadmeMarkdown, siteRepo } from '@/data/links'
import { locales } from '@/i18n/locales'

const guide = `# Strings

> okTurtles Strings localizes JavaScript and TypeScript apps. You write the English text in the source code, where the text shows. The English text is the key, so there are no keys to invent. The extractor \`strings\` reads the source code and writes one translation file for each language. The library \`@okturtles/strings\` shows the translations in the app: \`L()\` and \`LTags()\` for JavaScript and TypeScript, and \`<i18n>\` components for Vue 3, Vue 2, and Astro.

Strings has two parts. Use them together:

- The library, \`@okturtles/strings\` (npm): the code that runs in the app. It is ESM only.
- The extractor, \`strings\`: one program that reads \`.js\` (JavaScript and Flow), \`.ts\`, \`.vue\` (HTML or Pug templates), \`.html\`, \`.pug\`, and \`.astro\` files. It writes the folder \`strings/\` in the root of the project.

### Install

Install the library:

\`\`\`sh
${installCommand}
\`\`\`

Each entry of the package also exports all of the core:

- \`@okturtles/strings\`: the core. \`L\`, \`LTags\`, and the loading of languages. It needs nothing.
- \`@okturtles/strings/vue\`: the Vue 3 \`<i18n>\` component, \`StringsPlugin\`, \`useL\`, and \`LKey\`. It needs Vue 3.
- \`@okturtles/strings/vue2\`: the Vue 2 \`<i18n>\` component and \`StringsPlugin\`. It needs Vue 2.6 or 2.7 (the full build for the \`compile\` prop).
- \`@okturtles/strings/astro\`: the Astro \`<I18n>\` component. It needs Astro.

Get the extractor from its releases (see Downloads below), and put it in the root of the project. Use v2.3.3 or newer: an older version can crash on deeply nested TypeScript.

- Linux (x86_64 or aarch64): download \`strings.linux-<arch>.tar.gz\`. Then run \`tar xzf strings.linux-$(uname -m).tar.gz\`. It gives the file \`strings.linux\`.
- macOS (Monterey or newer): download \`strings.mac\`. Then run \`chmod +x strings.mac\`. If macOS stops the program ("cannot be verified"), run \`xattr -d com.apple.quarantine strings.mac\`.

### Workflow

1. Mark the English text: \`L('Logout')\` in \`.js\` and \`.ts\` code, \`<i18n>Logout</i18n>\` in Vue templates (HTML or Pug), and \`<I18n>Logout</I18n>\` in \`.astro\` files.
2. Run the extractor in the root of the project, on the source folder: \`${extractorCommands.linux}\` (macOS: \`${extractorCommands.mac}\`). It writes \`strings/english.strings\` and \`strings/english.json\`.
3. To add a language, copy \`strings/english.strings\` to \`strings/<language>.strings\` (for example \`french.strings\`). Translate the right side of each entry.
4. Run the extractor again after each change of a text or a translation. It adds each new string to the \`.strings\` file of each language, and writes \`strings/<language>.json\`: a flat \`{ "English text": "translation" }\` object. Do not edit the \`.json\` files.
5. In the app, give the library one loader for each \`<language>.json\`. Then load the language before the app renders.

A good run of the extractor ends with \`Completed.\`. Also read the lines above it: when the extractor cannot parse a file, or the template or the script of a \`.vue\` file, it prints an error line (\`❌ 1 error in <file>\`), and no string of that part is extracted. The run still ends with \`Completed.\` and exit code 0.

### Rules of the extractor

The extractor reads the source code. It does not run it. A text that does not obey these rules is not extracted:

- Call \`L\` by that exact name, with a string literal as the first argument. \`L(message)\`, \`\`L(\`...\`)\`\`, and \`this.L('...')\` are not extracted. A translate function from \`useTranslation()\` or \`useL()\` must also have the name \`L\`.
- In \`.js\` files and in Vue \`<script>\` blocks without \`lang="ts"\`, do not put \`L('...')\` in a script that has a top-level \`await\`. The extractor cannot parse that script. It parses TypeScript correctly.
- In Vue templates, write the lowercase \`<i18n>\`, and keep one root element. The extractor cannot parse a template with more than one root element.
- In \`.astro\` files, import the component with the name \`I18n\`.
- The \`text\` prop of the components is not extracted. Put the text between the tags.
- In the scripts of Vue 2 components, import \`L\` from \`@okturtles/strings\`. Do not call \`this.L()\`.

### Placeholders and translations

- \`{name}\` takes \`args.name\`. \`{0}\` takes \`args[0]\` (args in an array). A missing, \`null\`, or \`undefined\` value gives \`''\`. \`{{name}}\` gives the text \`{name}\`.
- \`LTags('strong')\` gives \`{ br_: '<br/>', strong_: '<strong>', _strong: '</strong>' }\`. For a link, replace the start tag: \`{ ...LTags('a'), a_: '<a href="/faq">' }\`.
- A translation must keep each placeholder of its English text. It can move them.
- A missing or empty translation shows the English text. A language without a loader (English, for example) shows the English text and loads nothing.
- A whitespace character before \`;\`, \`:\`, \`?\`, or \`!\` becomes a non-breaking space, as French typography needs.
- The components insert the translation as HTML. It is not sanitized. Escape each value from a user before you put it in \`args\`. Only the Vue 2 plugin has a \`sanitize\` option.
- \`L()\` is not reactive. Set the language before the app renders. To change the language later, set it, then mount the app again.

A translation file, for example \`strings/french.strings\`, has one entry for each string. The comment above the entry names the source file:

\`\`\`
/* components/NavBar.vue */
"Logout" = "Déconnexion";
\`\`\`

- Change only the text at the right of \`=\`. Do not change the English text at the left.
- Write \`"\` as \`\\"\`, and \`\\\` as \`\\\\\`.
- An entry without a translation has \`MISSING TRANSLATION\` in its comment. It is not necessary to remove this mark.

### Core: \`@okturtles/strings\`

\`\`\`js
import { L, LTags, setLanguage, setTranslationLoaders } from '@okturtles/strings'

setTranslationLoaders({
  fr: () => import('./strings/french.json').then(module => module.default),
  'pt-BR': () => fetch('/strings/br-portuguese.json').then(response => response.json())
})

setLanguage(navigator.language).then(() => { // 'fr-CA' uses the 'fr' loader
  L('Logout') // 'Déconnexion'
  L('Hello {name}!', { name: 'Ana' }) // 'Bonjour Ana !' (a non-breaking space before '!')
  L('Read {a_}the FAQ{_a}.', { ...LTags('a'), a_: '<a href="/faq">' }) // 'Lisez <a href="/faq">la FAQ</a>.'
})
\`\`\`

- \`L(key, args?)\`: translates \`key\` into the current language.
- \`setTranslationLoaders(loaders)\`: sets the loaders, \`{ [languageTag]: () => Promise<table> }\`. It replaces the previous loaders.
- \`setLanguage(lang)\`: loads the table of \`lang\`, then makes it the language of \`L\`. If the loader fails, the promise rejects, and the previous language stays.
- \`loadTranslationTable(lang)\`: loads the table of \`lang\`. It does not change the language of \`L\`.
- \`useTranslation(lang?)\`: returns a translate function for \`lang\`, for code that renders many languages at once (server rendering). It does not load anything: load the table first.
- \`template(string, ...args)\`: fills the placeholders of \`string\`.
- A language tag finds its loader by a case-insensitive match on the loader key, then by the first part of the tag (\`fr-CA\` → \`fr\`).
- Register the loaders in one module, and import the library through that module everywhere else. Then each entry point (a page, a middleware, a client script) registers the loaders before it translates.

### Vue 3: \`@okturtles/strings/vue\`

\`\`\`js
import { createApp } from 'vue'
import { StringsPlugin, setLanguage, setTranslationLoaders } from '@okturtles/strings/vue'
import App from './App.vue'

setTranslationLoaders({ fr: () => import('../strings/french.json').then(module => module.default) })
await setLanguage(navigator.language)
createApp(App).use(StringsPlugin).mount('#app')
\`\`\`

\`\`\`vue
<template>
  <div>
    <i18n tag="h1" class="title">Welcome back!</i18n>
    <i18n :args="{ ...LTags('strong'), name }">Hello {strong_}{name}{_strong}!</i18n>
    <button>{{ L('Save') }}</button>
  </div>
</template>

<script setup>
import { useL } from '@okturtles/strings/vue'

const L = useL()
const name = 'Ana'
const tabs = [L('General'), L('Groups')]
</script>
\`\`\`

- \`app.use(StringsPlugin, { L? })\` registers the \`<i18n>\` component, and adds \`L\` and \`LTags\` to each template. A given \`L\` (for example \`useTranslation(locale)\`) is used by \`<i18n>\` and \`useL()\`.
- \`<i18n>\` props: \`tag\` (default \`'span'\`), \`text\`, \`args\`. Other attributes and listeners go on the rendered element.

### Vue 2: \`@okturtles/strings/vue2\`

\`Vue.use(StringsPlugin, { sanitize? })\` sets \`Vue.prototype.L\` and \`Vue.prototype.LTags\`, and registers the \`<i18n>\` component. Its props: \`tag\`, \`text\`, \`args\`, and \`compile\` (the translation is compiled as a Vue template, so it can contain components such as \`<router-link>\`). See the README of the library for the full setup.

\`\`\`pug
i18n Hello
i18n.title(tag='p' :args='{ ...LTags("strong"), name }') Hello {strong_}{name}{_strong}!
\`\`\`

### Astro: \`@okturtles/strings/astro\`

Register the loaders and load the language of the page in a middleware:

\`\`\`ts
// src/middleware.ts
import { defineMiddleware } from 'astro:middleware'
import { loadTranslationTable, setTranslationLoaders } from '@okturtles/strings'

setTranslationLoaders({
  fr: () => import('../strings/french.json').then(module => module.default)
})

export const onRequest = defineMiddleware(async (context, next) => {
  const { locale } = context.params
  if (locale) {
    await loadTranslationTable(locale)
    context.locals.locale = locale
  }
  return next()
})
\`\`\`

\`\`\`astro
---
// src/pages/[locale]/index.astro
import I18n, { LTags, useTranslation } from '@okturtles/strings/astro'

export function getStaticPaths () {
  return ['en', 'fr'].map(locale => ({ params: { locale } }))
}

const L = useTranslation(Astro.locals.locale)
---
<h1>{L('Create a group')}</h1>
<I18n tag="p" class="subtitle">Welcome to our site</I18n>
<I18n is:raw tag="p" args={{ ...LTags('a'), a_: '<a href="/faq">' }}>
  Read {a_}the FAQ{_a}.
</I18n>
\`\`\`

- Declare \`locale\` in \`App.Locals\` in \`src/env.d.ts\`.
- Give \`<I18n>\` the attribute \`is:raw\` when its text has \`{placeholders}\`. Without it, Astro evaluates the placeholders as expressions, and the render fails. The extractor still extracts the text and prints a warning.
- \`<I18n>\` props: \`tag\` (default \`'span'\`), \`text\`, \`args\`, \`locale\`, \`class\`. The language comes from the \`locale\` prop, then \`Astro.locals.locale\`, then \`Astro.currentLocale\`, then the language of \`L\`. The component does not load tables: load them first.
- The middleware and \`<I18n>\` must share one copy of the library. If the build fails with \`Unknown file extension ".astro"\`, add \`vite: { resolve: { noExternal: ['@okturtles/strings'] } }\` to \`astro.config.mjs\`.
- For Vue islands, use the \`appEntrypoint\` of \`@astrojs/vue\`: find the language of the page, then \`await loadTranslationTable(locale)\` and \`app.use(StringsPlugin, { L: useTranslation(locale) })\`.

## Docs

- [README of the library](${libraryReadmeMarkdown}): the full API of \`@okturtles/strings\` (the core, Vue 3, Vue 2, Astro), and common setups: one module for the loaders, tables from an API, a change of language at run time, several languages in one server process, Flow.
- [README of the extractor](${extractorReadmeMarkdown}): what the extractor reads in each type of file, and the format of a translation file.

## Downloads

- [Releases of the extractor](${extractorReleases}): \`strings.linux-x86_64.tar.gz\`, \`strings.linux-aarch64.tar.gz\`, and \`strings.mac\`.

## Examples

- [Source of strings.okturtles.org](${siteRepo}): an Astro site in ${locales.length} languages that uses Strings. \`src/middleware.ts\` registers the loaders and loads the table of each page. \`strings/\` has the translation files.
`

export const GET: APIRoute = () => new Response(guide, {
  headers: { 'Content-Type': 'text/plain; charset=utf-8' }
})
