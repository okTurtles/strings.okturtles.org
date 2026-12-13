/**
 * The space after a sentence, for sentences side by side in one paragraph.
 *
 * A full stop of Chinese or Japanese has its own space: its glyph is as wide as a letter,
 * and the mark is at the start of the glyph. One more space there makes a wide gap.
 */
export const gapAfter = (sentence: string) => /[。！？]$/.test(sentence) ? '' : ' '
