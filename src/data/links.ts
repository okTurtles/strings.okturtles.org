// Addresses outside this site that more than one component uses.

export const libraryRepo = 'https://github.com/okTurtles/strings-js'
export const extractorRepo = 'https://github.com/okTurtles/strings'
export const siteRepo = 'https://github.com/okTurtles/strings.okturtles.org'
export const foundationSite = 'https://okturtles.org/'
/** The documentation of the library. */
export const libraryReadme = `${libraryRepo}#readme`
/** The page with the binaries of the extractor. */
export const extractorReleases = `${extractorRepo}/releases`

/** The page of `strings/<stringsFile>.strings` on GitHub. `HEAD` is the default branch. */
export const stringsFileUrl = (stringsFile: string) => `${siteRepo}/blob/HEAD/strings/${stringsFile}.strings`
