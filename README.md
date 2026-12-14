# strings.okturtles.org

The website of okTurtles Strings, a localization library for JavaScript projects: https://strings.okturtles.org

It is one static page in 12 languages. The page is translated with Strings.

Strings has two parts:

- The library, [`@okturtles/strings`](https://github.com/okTurtles/strings-js): the `L()` function, and the `<i18n>` components for Vue 3, Vue 2, and Astro.
- The extractor, [`strings`](https://github.com/okTurtles/strings): one program that reads the source code and writes the translation files.

## Requirements

- Node.js 22.23.4 or newer, and npm 11.10.0 or newer. An older npm does not know the 14-day rule below. Node.js 22 comes with npm 10, so update npm first: `npm install -g npm@11`.
- The extractor v2.3.3 or newer, if you change a text of the page. Get it from the [releases of the extractor](https://github.com/okTurtles/strings/releases), and put it in the root of this project (Git ignores it there) or in a directory of your `PATH`:
  - Linux (x86_64 or aarch64): download `strings.linux-<arch>.tar.gz`. Then run `tar xzf strings.linux-$(uname -m).tar.gz`. It gives the file `strings.linux`.
  - macOS: download `strings.mac`. Then run `chmod +x strings.mac`. If macOS stops the program ("cannot be verified"), run `xattr -d com.apple.quarantine strings.mac`.

npm installs only package versions that are 14 days old or older (`.npmrc`). If npm is older than 11.10.0, `npm install` stops with the error `EBADENGINE`.

## Commands

Run these commands in the root of the project:

| Command | Action |
| :--- | :--- |
| `npm install` | Install the dependencies |
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm run build` | Build the site to `dist/` |
| `npm run preview` | Serve the built site |
| `npm run check` | Check the types |
| `./strings.linux src/` (macOS: `./strings.mac src/`) | Extract the strings and update `strings/` |

Before you send a change, run `npm run check` and `npm run build`. The two must pass.

`dist/` is a static site. Each web server can serve it.

## Project structure

| Path | Contents |
| :--- | :--- |
| `src/pages/` | `/` sends the visitor to the page in the language of the browser. `/<locale>/` is the page. `/llms.txt` is a guide to Strings for LLMs (English only). |
| `src/components/` | The parts of the page. The two Vue files are the interactive parts: the language menu and the copy key. |
| `src/data/` | The external addresses, the sample code, the shell commands, and the data of the comparison table |
| `src/i18n/locales.ts` | The list of the languages |
| `src/middleware.ts` | Loads the translations of each page and checks their placeholders |
| `src/styles/` | The colors, the fonts, the sizes, and the shared styles (SCSS) |
| `strings/` | The translation files |

[`AGENTS.md`](AGENTS.md) has the map of all files and the rules of the project.

## Change a text of the page

1. Write the English text in the source, in `L('...')` or between `<I18n>` tags. Give `<I18n>` the attribute `is:raw` when the text has a placeholder such as `{a_}`. In an `.astro` file, get `L` with `const L = useTranslation(Astro.locals.locale)`.
2. Run the extractor. It updates `strings/english.strings` and each `strings/<language>.strings`. Each new text is a new line in each file.
3. Translate the new lines (see [Translate](#translate)).
4. Run the extractor again. It writes the `.json` file of each language. The site loads these files.
5. Commit the `.strings` files and the `.json` files. Do not edit a `.json` file.

A good run of the extractor ends with `Completed.`, and shows `0 unused strings` for each language.

The dev server keeps the translations that it loaded first. Restart `npm run dev` to see new translations.

## Translate

Each language has the file `strings/<language>.strings`. Each entry has the source file of the text, the English text, and the translation:

```
/* components/Footer.astro */
"The {a_}extractor{_a} has the MPL 2.0 license." = "L’{a_}extracteur{_a} est sous licence MPL 2.0.";
```

- Change only the text at the right of `=`.
- Keep each placeholder, for example `{a_}`, `{_a}`, or `{L}`. `{a_}` and `{_a}` are the start and the end of a link. Other placeholders are code or values. The build stops when a translation does not have the placeholders of its English text.
- Write `"` as `\"`, and `\` as `\\`.
- Do not add direction marks or other invisible characters.
- When the translation is the same as the English text, the extractor marks the entry `MISSING TRANSLATION`. That is correct for a word that is the same in the language (for example "Menu" in French). The page shows the word.
- Run the extractor after the change.

The translations are machine translations. No person who speaks each language has checked them. If you speak one of these languages, please correct its file and send a pull request. On each page that is not English, the footer has the link "Improve this translation" to the file of that language.

## Add a language

1. Add the language to `locales` in `src/i18n/locales.ts`.
2. Import its flag from `flag-icons` in `src/components/Flag.astro`, and add it to `flags`. The build stops when the flag is missing.
3. Create the empty file `strings/<language>.strings`. Its name is the `stringsFile` of the language.
4. If the language uses Latin or Cyrillic letters, add it to the `latin-or-cyrillic` mixin in `src/styles/_mixins.scss`. This mixin gives the headings their line height and letter spacing. Nothing reports a missing language.
5. Run the extractor, translate the new file, and run the extractor again.

## Add a project to "Projects that use Strings"

Does your project use Strings? Send a pull request with these changes:

1. Put the logo of the project in `src/assets/`. Use a version that is clear on a dark surface, not a logo on a white plate. Remove the comments from the SVG file.
2. Add the address of the project to `src/data/links.ts`.
3. Add a line to `projects` in `src/components/UsedBy.astro`.

If the line has a new text for the kind of the project (for example `L('A Vue 3 app')`), run the extractor.

## The comparison table

The data of the table is in `src/data/comparison.ts`. It is a copy of the table "How it compares" in the [README of the library](https://github.com/okTurtles/strings-js#how-it-compares). When that table changes, make the same change in `src/data/comparison.ts`, and copy its date.
