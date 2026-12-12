> This file is a high-level project overview (table of contents) and project Gotchas. Keep additions at that level: name the module, file, or rule in a short line. Never nitty-gritty details, those belong in code docstrings, comments, tests, etc.

# strings.okturtles.org

The landing page for okTurtles Strings, a localization library for JavaScript projects.
It is a static Astro site. Vue 3 is for interactive islands only. Styles are SCSS.

- Library (`@okturtles/strings`): https://github.com/okTurtles/strings-js
- Extractor (`strings.linux`, `strings.mac`): https://github.com/okTurtles/strings

## Project map

| Path | Purpose |
| :--- | :------ |
| `astro.config.mjs` | Site URL, Vue integration, the `@` alias for Sass |
| `tsconfig.json` | Strict TypeScript, the `@/*` alias for module imports |
| `src/pages/` | Routes |
| `src/layouts/Base.astro` | The HTML document shell of each page |
| `src/styles/global.scss` | Global styles |

## Commands

| Command | Action |
| :------ | :----- |
| `npm run build` | Build the site to `dist/` |
| `npm run check` | Check the types: `astro check` for `.astro` files, `vue-tsc` for `.vue` files |
| `npm run preview` | Serve the built site |

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Rules and gotchas

- Mark each user-visible string with `L('...')` or `<I18n>...</I18n>` from `@okturtles/strings`. Do not mark text that is the same in all languages (brand names, package names).
- Localization uses `@okturtles/strings`. Do not use the `i18n` routing option of Astro.
- Import from `src/` with the `@/` alias. The alias is in `tsconfig.json` and in `astro.config.mjs`. Keep the two the same.
- Run `npm run check` and `npm run build` after each change. The two must pass.
- npm installs only package versions that are 14 days old or older (`.npmrc`). Do not change this rule.

## Documentation

- Strings: https://github.com/okTurtles/strings-js#readme
- Astro: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding styles](https://docs.astro.build/en/guides/styling/)
