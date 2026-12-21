/** Resolve a file inside the `images/` public folder to a safe URL
 *  (handles spaces, parentheses and Arabic file names). */
export const img = (path: string) => encodeURI(`${import.meta.env.BASE_URL}${path}`);
