// The shell commands that the page shows.

export const installCommand = 'npm install @okturtles/strings'

/** The extractor on the source directory of an app, for each system that has a binary. */
export const extractorCommands = {
  linux: './strings.linux src/',
  mac: './strings.mac src/'
}
