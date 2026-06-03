export const LOCALE_SWITCH_KEY = "locale-switch-pending";

let skipMotionCached: boolean | undefined;

export function markLocaleSwitch() {
  sessionStorage.setItem(LOCALE_SWITCH_KEY, "1");
}

/** Skip framer-motion entrance after a locale change (read once per page load). */
export function shouldSkipEntranceMotion(): boolean {
  if (typeof window === "undefined") return false;
  if (skipMotionCached !== undefined) return skipMotionCached;
  skipMotionCached = sessionStorage.getItem(LOCALE_SWITCH_KEY) === "1";
  return skipMotionCached;
}

export function clearLocaleSwitchFlag() {
  sessionStorage.removeItem(LOCALE_SWITCH_KEY);
}

export function isLocaleSwitchPending(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(LOCALE_SWITCH_KEY) === "1";
}
