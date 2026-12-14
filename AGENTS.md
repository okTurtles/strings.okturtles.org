> This file is a high-level project overview (table of contents) and project Gotchas. Keep additions at that level: name the module, file, or rule in a short line. Never nitty-gritty details, those belong in code docstrings, comments, tests, etc.

# strings.okturtles.org

The landing page for okTurtles Strings, a localization library for JavaScript projects.
It is a static Astro site. Vue 3 is for interactive islands only. Styles are SCSS.

- Library (`@okturtles/strings`): https://github.com/okTurtles/strings-js
- Extractor (`strings.linux`, `strings.mac`): https://github.com/okTurtles/strings

## Project map

| Path | Purpose |
| :--- | :------ |
| `README.md` | The guide for contributors: commands, a text change, translation, a new language, a new project for "Projects that use Strings" |
| `astro.config.mjs` | Site URL, Vue integration, the `@` alias for Sass, raster copies of SVG images |
| `tsconfig.json` | Strict TypeScript, the `@/*` alias for module imports |
| `src/i18n/locales.ts` | The one list of locales, and the match of a browser language to a locale |
| `src/i18n/demo.ts` | The example of the page: one real string of this site, the name of its sample file, and its line in a `.strings` file |
| `src/i18n/code.ts` | Code in a translated sentence: the HTML for a placeholder, left-to-right in each language |
| `src/i18n/link.ts` | A link in a translated sentence: `linkArgs()` gives its two placeholders (`{a_}`, `{_a}`) |
| `src/i18n/sentences.ts` | Sentences side by side: the space after a sentence (none after a Chinese or Japanese full stop) |
| `src/middleware.ts` | Translation loaders: each checks the placeholders of its translations. Loads the table of the page. Sets `Astro.locals.locale` and `langDir` |
| `src/env.d.ts` | Types of `Astro.locals` |
| `src/pages/index.astro` | `/`: redirect to the locale of the browser |
| `src/pages/[locale]/index.astro` | `/<locale>/`: the page, one for each locale |
| `src/pages/llms.txt.ts` | `/llms.txt`: a guide that tells LLMs how to use Strings. English only. Each fact comes from the README of the library or of the extractor |
| `strings/` | Extractor output. Translate in `<language>.strings`. The site loads `<language>.json` |
| `src/layouts/Base.astro` | The HTML document shell of each page: head, header, `<main id="content">`, footer |
| `src/components/AlternateLinks.astro` | The `hreflang` links of the locale pages and of `/`, in the head of each page |
| `src/components/SocialMeta.astro` | The Open Graph tags (the card of a shared link), in the head of each page. Has the command that makes `public/social.png` |
| `src/styles/_tokens.scss` | Colors (four grey surfaces, text greys, gold), fonts, the type scale, the space scale, the phone width, the control height, radii |
| `src/styles/_mixins.scss` | The page column, surfaces (panel, display, sheet), the row of a menu, the focus ring, rows with a label, the title of a numbered step, code in a sentence, the line breaks of a short text |
| `src/styles/global.scss` | The page background, base type, links, `.button`, the sections and their bands |
| `src/components/Mark.astro` | The Strings mark: the emblem and the name |
| `src/components/GitHubMark.astro` | The GitHub mark before the label of each link to GitHub (header, footer) |
| `src/components/Header.astro` | The header bar: the mark, the section links (a menu on a narrow screen), the language menu, and the "Try me!" hint that points at it |
| `src/components/LanguageSwitcher.vue` | Island for the language menu: keyboard use, close on outside press |
| `src/components/Flag.astro` | The flag of a locale: a small raster copy of a `flag-icons` SVG |
| `src/components/Footer.astro` | The footer: the mark, links to the source and to the translation file, licenses |
| `src/components/Hero.astro` | The hero: headline, the main button, the install command (`CommandField`), facts, and the flow demo |
| `src/components/FlowDemo.astro` | The three steps of the hero: the source line in two forms, its `.strings` entry, the translated button |
| `src/components/Compare.astro` | `#compare`: the comparison table, with a mark in each cell and a row of totals |
| `src/components/Why.astro` | `#why`: one button in two ways, then the list of claims |
| `src/components/Examples.astro` | `#examples`: one row for each parameter of `<i18n>` and `L`. Tabs select the file type, without JavaScript |
| `src/components/GetStarted.astro` | `#get-started`: the two parts, four numbered steps, the button to the documentation |
| `src/components/UsedBy.astro` | `#used-by`: one plate with a logo for each project that uses Strings |
| `src/components/CommandField.astro` | A shell command in a field, with the copy key |
| `src/components/CodePanel.astro` | A code display with a file name. Highlights at build time (Monokai). Can mark a text in gold, and give a text of the page language its direction |
| `src/components/CopyButton.vue` | Island for a key that copies text to the clipboard |
| `src/data/site.ts` | `siteUrl()`: the absolute URL of a path of this site, for the canonical link, the `hreflang` links, and the Open Graph tags |
| `src/data/links.ts` | External URLs: the repositories, the READMEs (also as Markdown), the extractor downloads, the foundation, a translation file on GitHub, the projects that use Strings |
| `src/data/examples.ts` | The file types and the sample code of the examples section |
| `src/data/commands.ts` | The shell commands that the page and `/llms.txt` show: install, extract |
| `src/data/stringsGrammar.ts` | The syntax of a `.strings` file for the highlighter |
| `src/data/comparison.ts` | The data of the comparison table: a copy of the table in the README of the library |
| `src/assets/` | Images that the build processes: the emblem (`mark.svg`), the GitHub mark (`github.svg`), the logos of the projects that use Strings |
| `public/` | Raster copies of the emblem for the site icon. `social.png`: the image of a shared link |

## Commands

| Command | Action |
| :------ | :----- |
| `npm run build` | Build the site to `dist/` |
| `npm run check` | Check the types: `astro check` for `.astro` files, `vue-tsc` for `.vue` files |
| `npm run preview` | Serve the built site |
| `./strings.linux src/` (macOS: `./strings.mac src/`) | Extract the strings and update `strings/` |

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

The dev server keeps the translations that it loaded first. Restart it after a run of the extractor.

## Rules and gotchas

- Mark each user-visible string with `L('...')` or `<I18n>...</I18n>` from `@okturtles/strings`. Do not mark text that is the same in all languages (brand names, package names).
- In an `.astro` file, give `<I18n>` the attribute `is:raw` when its text has a placeholder (`{a_}`). Without it, Astro reads the placeholder as an expression, and the render fails.
- In `.astro` files, get the translate function with `const L = useTranslation(Astro.locals.locale)`. The `L` export of the library gives English only on this site.
- Take colors, fonts, sizes, spaces, and surfaces from `src/styles/_tokens.scss` and `src/styles/_mixins.scss`. The page is dark and has two color families: neutral grey and gold. Do not add a third. A flag and the logo of another project keep their colors.
- Gold is the one accent. It shows the emblem, the main button of a screen, the focus ring, the text selection, the Strings column of the table, a marked text in code, the check mark of the current language, and the underline of a link below the pointer. Do not use it for decoration.
- No text is smaller than `$size-fine`. Each margin, padding, and gap is a `$space-*` step.
- Do not put comments in the SVG files of `src/assets/`. The visitor downloads them as they are.
- The logo of a project in `src/assets/` must be clear on a dark surface. Use the light version of the logo, not a white plate.
- The sections of the page are bands in turn, and the footer has the color of the page. Keep the count of the sections even, or change the footer.
- Run the extractor after each change of user-visible text, and commit `strings/`. Do not edit the `.json` files.
- The extractor reads each `<i18n>` and `<I18n>` element in the markup of an `.astro` file, also in an attribute. Keep sample code out of the markup: put it in a string in the frontmatter or in a `.ts` file (see `src/data/examples.ts`).
- `strings/french.strings` has the translation of "Logout" for the demo on `/en/`. `src/i18n/demo.ts` stops the build if the entry is missing.
- Show code with `src/components/CodePanel.astro`. Do not add a second highlighter or theme.
- The tabs of the examples are radio buttons and CSS `:has()`. Keep `$file-types` in `src/components/Examples.astro` the same as `fileTypes` in `src/data/examples.ts`.
- Put code in a translated sentence with `code()` from `src/i18n/code.ts`, as a placeholder. Style it with the `sentence-code` mixin.
- Put translated sentences side by side in one paragraph with `gapAfter()` from `src/i18n/sentences.ts`, not with a space or a line break in the markup.
- A translation must have each placeholder of its English text. The loaders in `src/middleware.ts` stop the build if one is missing.
- Do not put direction marks or other invisible characters in a translation. Correct the direction in the markup: the `dir` attribute, or the `prose` prop of `CodePanel.astro`.
- A translation that is the same as its English text ("Menu" in French) stays marked `MISSING TRANSLATION` in its `.strings` file. That is correct. Do not change the word to remove the mark.
- The Hebrew page gets the non-breaking hyphen U+2011 after a prefix of one letter ("ב‑GitHub", `pageText` in `src/middleware.ts`). Keep the keyboard hyphen in `strings/hebrew.strings`.
- Give a short text with balanced lines the `balanced` mixin, not `text-wrap: balance`. The mixin has the line break rule of Japanese.
- Use the extractor v2.3.3 or newer. An older version can stop with exit code 139 and no message on deeply nested TypeScript.
- Localization uses `@okturtles/strings`. Do not use the `i18n` routing option of Astro.
- A new locale needs its flag import in `src/components/Flag.astro`. The build stops if it is missing.
- A new locale that uses Latin or Cyrillic letters needs its code in the `latin-or-cyrillic` mixin of `src/styles/_mixins.scss`. Nothing reports it if it is missing.
- Take external URLs from `src/data/links.ts`. Do not write them in components.
- Import from `src/` with the `@/` alias. The alias is in `tsconfig.json` and in `astro.config.mjs`. Keep the two the same.
- Run `npm run check` and `npm run build` after each change. The two must pass.
- npm installs only package versions that are 14 days old or older (`.npmrc`). Do not change this rule. The one exception: `@okturtles/strings` is trusted, and a new version of it can be installed with `--min-release-age=0`. The rule needs npm 11.10.0 or newer: `engine-strict` in `.npmrc` and `engines` in `package.json` stop an older npm.

## Documentation

- Strings: https://github.com/okTurtles/strings-js#readme
- Astro: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding styles](https://docs.astro.build/en/guides/styling/)
