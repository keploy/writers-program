// Prefix for assets in /public when the site is served from a sub-path
// (PR previews). Empty in production. Inlined at build time.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const withBasePath = (path: string) => `${basePath}${path}`;
