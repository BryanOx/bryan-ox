/**
 * Two visual themes: "classic" (light, retro grey console) and "modern"
 * (dark, sleek console). The active one lives in `<html data-theme>`.
 */
export const themes = ["classic", "modern"] as const;

export type Theme = (typeof themes)[number];

export const THEME_STORAGE_KEY = "theme";

/** Fired on `window` whenever the theme attribute changes. */
export const THEME_CHANGE_EVENT = "themechange";

export function isTheme(value: unknown): value is Theme {
  return value === "classic" || value === "modern";
}

/**
 * Runs before the first paint (inline in `<head>`): applies the stored choice,
 * or the system `prefers-color-scheme` when nothing was chosen yet.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="classic"&&t!=="modern")t=matchMedia("(prefers-color-scheme: dark)").matches?"modern":"classic";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
