/**
 * Address of a file in /public. GitHub Pages serves the site from a subfolder,
 * so a plain address that starts with "/" would point outside of it.
 */
export function asset(path) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
