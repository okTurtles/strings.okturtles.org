/** The absolute URL of a path of this site (`site` in `astro.config.mjs`). */
export const siteUrl = (path: string) => new URL(path, import.meta.env.SITE).href
