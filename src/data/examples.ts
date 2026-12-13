// The samples of the "Examples" section. A row of the section is one parameter of `L` or
// of `<i18n>`. A row has one sample for each kind of file that has the parameter, and the
// entry that the extractor writes for the string of the row.
//
// Each form comes from the README of the library. Do not add a form that the README does
// not have.
// https://github.com/okTurtles/strings-js#readme
//
// A sample is text, not code of this site. The extractor does not read a quoted string or
// a template literal in a `.ts` file, so the strings of the samples do not go into
// `strings/`.

/**
 * The kinds of file, in the order of the tabs. A name is the same in each language.
 * `lang` is the language of the highlighter (see `src/components/CodePanel.astro`).
 * Keep the list of ids the same as `$file-types` in `src/components/Examples.astro`.
 */
export const fileTypes = [
  { id: 'js', name: 'JavaScript / TypeScript', lang: 'ts' },
  // This grammar colors `<i18n>` as a tag. The `vue` grammar needs a full component.
  { id: 'vue3', name: 'Vue 3', lang: 'vue-html' },
  { id: 'vue2', name: 'Vue 2 (Pug)', lang: 'pug' },
  { id: 'astro', name: 'Astro', lang: 'astro' },
  { id: 'strings', name: '.strings', lang: 'strings' }
] as const

export type FileTypeId = typeof fileTypes[number]['id']

export interface Sample {
  /** The name of a file of an app that can have this code. */
  file: string
  code: string
}

/** The samples of one row. A kind of file that does not have the parameter has none. */
export type Samples = Partial<Record<FileTypeId, Sample>>

// The translator of the samples is French, as in the README of the library.
const translationFile = 'strings/french.strings'

// An entry as the extractor writes it: the source file in a comment, then the pair.
const entry = (sourceFile: string, english: string, translation: string): Sample => ({
  file: translationFile,
  code: `/* ${sourceFile} */\n"${english}" = "${translation}";`
})

export const samples = {
  element: {
    vue3: {
      file: 'components/NavBar.vue',
      code: '<i18n tag="button" class="logout" @click="logout">Logout</i18n>'
    },
    vue2: {
      file: 'components/NavBar.vue',
      code: "i18n.logout(tag='button' type='submit') Logout"
    },
    astro: {
      file: 'components/NavBar.astro',
      code: '<I18n tag="a" class="logout" href="/logout">Logout</I18n>'
    }
  },
  variable: {
    js: {
      file: 'notifications/welcome.js',
      code: "L('Hello {name}!', { name })"
    },
    vue3: {
      file: 'components/Greeting.vue',
      code: '<i18n :args="{ name }">Hello {name}!</i18n>'
    },
    vue2: {
      file: 'components/Greeting.vue',
      code: "i18n(:args='{ name }') Hello {name}!"
    },
    astro: {
      file: 'components/Greeting.astro',
      code: '<I18n is:raw args={{ name }}>Hello {name}!</I18n>'
    },
    strings: entry('components/Greeting.vue', 'Hello {name}!', 'Bonjour {name} !')
  },
  html: {
    js: {
      file: 'dialogs/delete.js',
      code: "L('This {strong_}cannot{_strong} be undone.', LTags('strong'))"
    },
    vue3: {
      file: 'components/DeleteDialog.vue',
      code: `<i18n :args="LTags('strong')">
  This {strong_}cannot{_strong} be undone.
</i18n>`
    },
    vue2: {
      file: 'components/DeleteDialog.vue',
      code: `i18n(:args='LTags("strong")') This {strong_}cannot{_strong} be undone.`
    },
    astro: {
      file: 'components/DeleteDialog.astro',
      code: `<I18n is:raw args={LTags('strong')}>
  This {strong_}cannot{_strong} be undone.
</I18n>`
    },
    // A short translation: the entry has room on one line of a wide screen.
    strings: entry(
      'components/DeleteDialog.vue',
      'This {strong_}cannot{_strong} be undone.',
      "C'est {strong_}irréversible{_strong}."
    )
  },
  link: {
    js: {
      file: 'dialogs/help.js',
      code: `L('Read {a_}the FAQ{_a}.', { ...LTags('a'), a_: '<a href="/faq">' })`
    },
    vue3: {
      file: 'components/HelpNote.vue',
      code: `<i18n :args="{ ...LTags('a'), a_: \`<a href='/faq'>\` }">
  Read {a_}the FAQ{_a}.
</i18n>`
    },
    vue2: {
      file: 'components/HelpNote.vue',
      code: `i18n(:args='{ ...LTags("a"), a_: \`<a href="/faq">\` }') Read {a_}the FAQ{_a}.`
    },
    astro: {
      file: 'components/HelpNote.astro',
      code: `<I18n is:raw args={{ ...LTags('a'), a_: '<a href="/faq">' }}>
  Read {a_}the FAQ{_a}.
</I18n>`
    },
    strings: entry('components/HelpNote.vue', 'Read {a_}the FAQ{_a}.', 'Lisez {a_}la FAQ{_a}.')
  },
  positions: {
    js: {
      file: 'utils/pager.js',
      code: "L('Page {0} of {1}', [page, pages])"
    },
    strings: entry('utils/pager.js', 'Page {0} of {1}', 'Page {0} sur {1}')
  },
  component: {
    vue2: {
      file: 'views/Signup.vue',
      code: `i18n(
  compile
  :args='{ r1: \`<router-link to="/login">\`, r2: "</router-link>" }'
) Go to {r1}login{r2} page.`
    },
    strings: entry('views/Signup.vue', 'Go to {r1}login{r2} page.', 'Aller à la page de {r1}connexion{r2}.')
  },
  language: {
    astro: {
      file: 'components/LanguageNote.astro',
      code: '<I18n tag="a" href="/fr/" lang="fr" locale="fr">Read this page in French</I18n>'
    }
  }
} satisfies Record<string, Samples>

export type ExampleId = keyof typeof samples
