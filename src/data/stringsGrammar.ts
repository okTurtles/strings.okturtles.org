// The syntax of a `strings/<language>.strings` file, as a TextMate grammar. Shiki has no
// grammar for this format. `src/components/CodePanel.astro` gives this one to the
// highlighter.
//
// An entry of the file has two lines:
//
//   /* components/NavBar.vue */
//   "Hello {name}!" = "Bonjour {name} !";
export const stringsGrammar = {
  name: 'strings',
  scopeName: 'source.strings',
  // This grammar has no named rules, but the grammar type of Shiki needs the property.
  repository: {},
  patterns: [
    { name: 'comment.block.strings', begin: '/\\*', end: '\\*/' },
    {
      name: 'string.quoted.double.strings',
      begin: '"',
      end: '"',
      patterns: [
        { name: 'constant.character.escape.strings', match: '\\\\.' },
        { name: 'constant.other.placeholder.strings', match: '\\{\\w+\\}' }
      ]
    },
    { name: 'keyword.operator.assignment.strings', match: '=' },
    { name: 'punctuation.terminator.strings', match: ';' }
  ]
}
