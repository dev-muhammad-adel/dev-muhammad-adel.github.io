/** Prefix a public asset path with the base path, so it works on GitHub Pages sub-paths. */
export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${p}`;
