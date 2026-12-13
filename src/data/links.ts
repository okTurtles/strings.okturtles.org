// Each address outside this site. Components take their URLs from here, not from literals.

export const libraryRepo = 'https://github.com/okTurtles/strings-js'
export const extractorRepo = 'https://github.com/okTurtles/strings'
export const siteRepo = 'https://github.com/okTurtles/strings.okturtles.org'
export const foundationSite = 'https://okturtles.org/'
/** The documentation of the library. */
export const libraryReadme = `${libraryRepo}#readme`
/** The page with the binaries of the extractor. */
export const extractorReleases = `${extractorRepo}/releases`
/** The pull requests of this site. A new project for the list of projects comes here. */
export const sitePulls = `${siteRepo}/pulls`

// The projects that use Strings (see `src/components/UsedBy.astro`).
export const groupIncomeSite = 'https://groupincome.org/'
export const groupIncomeApp = 'https://groupincome.app/'

/** The page of `strings/<stringsFile>.strings` on GitHub. `HEAD` is the default branch. */
export const stringsFileUrl = (stringsFile: string) => `${siteRepo}/blob/HEAD/strings/${stringsFile}.strings`
