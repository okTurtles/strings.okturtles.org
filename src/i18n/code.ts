// Code in a translated sentence. The sentence has a placeholder for the code, so a
// translator cannot change it. The page puts the sentence in as HTML (`set:html`).

const htmlNames: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;' }

/**
 * The HTML of `text` as code, for a placeholder of a sentence.
 *
 * Code is left-to-right, also in a sentence of a right-to-left language. Without the
 * direction, a period, a slash, or a `<` at the edge of the code goes to the other side
 * of it there.
 */
export const code = (text: string) => `<code dir="ltr">${text.replace(/[&<>]/g, sign => htmlNames[sign]!)}</code>`
