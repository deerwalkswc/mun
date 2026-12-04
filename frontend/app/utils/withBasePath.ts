/**
 * Prefix a path to a file in /public with the app's basePath.
 *
 * Next.js applies basePath to <Link> and router navigation, but not to
 * plain CSS `url()` values or raw asset paths, so those must be prefixed
 * manually (the site is served from /mun_4.0 on GitHub Pages).
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string): string {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
