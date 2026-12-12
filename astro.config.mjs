// @ts-check
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'astro/config'
import vue from '@astrojs/vue'

// https://astro.build/config
export default defineConfig({
  site: 'https://strings.okturtles.org',
  // Astro 7 removes the whitespace between elements as JSX does. That deletes the space
  // between inline elements on separate lines. `true` keeps the HTML rule: one space stays.
  compressHTML: true,
  integrations: [vue()],
  image: {
    // `src/components/Flag.astro` makes raster copies of SVG flags. Astro does not process
    // an SVG source without this option, because an SVG file from an unknown source is a
    // risk. The only SVG sources that go to `<Image>` are the files of the `flag-icons`
    // package.
    dangerouslyProcessSVG: true
  },
  vite: {
    resolve: {
      // Astro takes the `@/*` alias for module imports from tsconfig.json. Sass `@use` and
      // `@forward` do not read tsconfig.json, so they need the same alias here.
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) }
    }
  }
})
