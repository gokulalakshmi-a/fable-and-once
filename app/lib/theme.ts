export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "fable-theme";

/**
 * Runs in <head> before first paint so the saved theme is applied
 * immediately (no light -> dark flash on reload).
 */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");document.documentElement.setAttribute("data-theme",t==="dark"?"dark":"light");}catch(e){}})();`;
