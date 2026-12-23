const base = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");

/** Préfixe les chemins internes avec le base Astro (ex: /wts-web), sans doubler ni omettre le slash. */
export function withBase(path = ""): string {
  if (!path) return `${base}/`;
  if (/^(https?:|mailto:|tel:|data:|#)/i.test(path)) return path;
  return `${base}/${path.replace(/^\/+/, "")}`;
}
