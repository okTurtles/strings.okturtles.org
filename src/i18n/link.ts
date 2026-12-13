// A link in a translated sentence. The link text is between two placeholders, so the
// translation file has no HTML, and a translator cannot change the address.

/**
 * The placeholders `{<name>_}` and `{_<name>}` of a link to `address`. A sentence with
 * two links gives each link its own `name`.
 */
export const linkArgs = (address: string, name = 'a') => ({
  [`${name}_`]: `<a href="${address}">`,
  [`_${name}`]: '</a>'
})
