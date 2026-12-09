export type DisplayMode = "web" | "a4";

export const DEFAULT_MODE: DisplayMode = "web";
export const MODE_PARAM = "mode";

/** A4 mode exists only on worksheets, review pages and weekly packs. */
export const A4_PATH_PREFIXES = ["/worksheets", "/review", "/igcse/packs", "/aia/packs"];

export function supportsA4(pathname: string): boolean {
  return A4_PATH_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

export function parseMode(value: string | null | undefined): DisplayMode {
  return value === "a4" ? "a4" : "web";
}

/** Append the current mode to an internal href (omitted for the default `web`). */
export function withMode(href: string, mode: DisplayMode): string {
  if (mode === DEFAULT_MODE || !href.startsWith("/") || !supportsA4(href.split(/[?#]/)[0])) return href;
  const hashAt = href.indexOf("#");
  const hash = hashAt >= 0 ? href.slice(hashAt) : "";
  const rest = hashAt >= 0 ? href.slice(0, hashAt) : href;
  const [path, query = ""] = rest.split("?");
  const params = new URLSearchParams(query);
  params.set(MODE_PARAM, mode);
  return `${path}?${params.toString()}${hash}`;
}

/** Inline <head> script: sets data-mode from ?mode before first paint. */
export const MODE_INIT_SCRIPT = `(function(){try{var p=location.pathname,ok=${JSON.stringify(A4_PATH_PREFIXES)}.some(function(x){return p===x||p.indexOf(x+"/")===0;});var m=new URLSearchParams(location.search).get("${MODE_PARAM}");document.documentElement.setAttribute("data-mode",ok&&m==="a4"?"a4":"web");}catch(e){document.documentElement.setAttribute("data-mode","web");}})();`;
