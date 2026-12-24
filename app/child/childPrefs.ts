"use client";

import { useSyncExternalStore } from "react";
export type ChildPrefs = { dark: boolean; calm: boolean; large: boolean };

const DEFAULT: ChildPrefs = { dark: false, calm: false, large: false };
const EVENT = "nc-prefs-change";

const KEYS = { dark: "nc-theme", calm: "nc-calm", large: "nc-large" } as const;

let cacheKey = "";
let cache: ChildPrefs = DEFAULT;

function getSnapshot(): ChildPrefs {
  try {
    const theme = localStorage.getItem(KEYS.dark);
    const calm = localStorage.getItem(KEYS.calm);
    const large = localStorage.getItem(KEYS.large);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const key = `${theme}|${calm}|${large}|${reduce}`;
    if (key !== cacheKey) {
      cacheKey = key;
      cache = {
        dark: theme === "dark",
        calm: calm === "1" || (calm === null && reduce),
        large: large === "1",
      };
    }
    return cache;
  } catch {
    return DEFAULT;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function useChildPrefs() {
  return useSyncExternalStore(subscribe, getSnapshot, () => DEFAULT);
}

export function setChildPref(name: keyof ChildPrefs, on: boolean) {
  try {
    if (name === "dark") localStorage.setItem(KEYS.dark, on ? "dark" : "light");
    else localStorage.setItem(KEYS[name], on ? "1" : "0");
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}
