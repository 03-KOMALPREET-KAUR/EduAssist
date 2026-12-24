"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

/*
 * Progress lives in the browser only (localStorage), so it works without an
 * account. If storage is blocked we fall back to memory, which keeps stamps
 * for the current visit.
 *
 * Stamps for every subject share one list; keys start with the chapter id
 * (e.g. "class7-science-chapter3/2"), so they never collide. Each subject
 * has its own "last visited" entry, named by its scope.
 */

// Older list of finished stops (from the stamp button); still read so no progress is lost.
const DONE_KEY = "neuroconnect.class6sst.done.v1";

export type ProgressScope = "class5evs" | "class6sst" | "class7science" | "class8science";

const lastKeyFor = (scope: ProgressScope) => `neuroconnect.${scope}.last.v1`;

export type LastVisit = {
  href: string;
  title: string;
};

const memory = new Map<string, string>();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function readRaw(key: string): string | null {
  try {
    return window.localStorage.getItem(key) ?? memory.get(key) ?? null;
  } catch {
    return memory.get(key) ?? null;
  }
}

function writeValue(key: string, value: unknown) {
  const raw = JSON.stringify(value);
  memory.set(key, raw);
  try {
    window.localStorage.setItem(key, raw);
  } catch {
    // storage unavailable: the memory copy is enough for this visit
  }
  listeners.forEach((listener) => listener());
}

function parse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

// Visits saved before "href" existed only had the Class 6 ids.
function toLastVisit(value: unknown): LastVisit | null {
  if (!value || typeof value !== "object") return null;
  const v = value as Partial<LastVisit> & { chapterId?: string; sectionId?: string };
  if (v.href && v.title) return { href: v.href, title: v.title };
  if (v.chapterId && v.sectionId && v.title) {
    return { href: `/child/learn/class6/sst/chapter/${v.chapterId}/section/${v.sectionId}`, title: v.title };
  }
  return null;
}

function useStored(key: string) {
  return useSyncExternalStore(subscribe, () => readRaw(key), () => null);
}

export const sectionKey = (chapterId: string, sectionId: string) => `${chapterId}/${sectionId}`;

/*
 * Finished stops, keyed "<chapterId>/<sectionId>". A stop is finished when
 * the child reaches the end of the lesson. Values other than "got" may exist
 * from earlier versions and still count as finished.
 */
export type Feeling = "got" | "unsure" | "again";

const FEELINGS_KEY = "neuroconnect.feelings.v1";

export function useJournalProgress(scope: ProgressScope = "class6sst") {
  const lastKey = lastKeyFor(scope);
  const doneRaw = useStored(DONE_KEY);
  const feelingsRaw = useStored(FEELINGS_KEY);
  const lastRaw = useStored(lastKey);

  const feelings = useMemo(() => {
    // Stops finished with the old stamp button count as "got".
    const map: Record<string, Feeling> = {};
    for (const key of parse<string[]>(doneRaw, [])) map[key] = "got";
    return { ...map, ...parse<Record<string, Feeling>>(feelingsRaw, {}) };
  }, [doneRaw, feelingsRaw]);

  const done = useMemo(() => new Set(Object.keys(feelings)), [feelings]);
  const last = useMemo(() => toLastVisit(parse<unknown>(lastRaw, null)), [lastRaw]);

  const setFeeling = useCallback((key: string, feeling: Feeling) => {
    const current = parse<Record<string, Feeling>>(readRaw(FEELINGS_KEY), {});
    writeValue(FEELINGS_KEY, { ...current, [key]: feeling });
  }, []);

  const rememberVisit = useCallback((visit: LastVisit) => {
    writeValue(lastKey, visit);
  }, [lastKey]);

  return { done, feelings, last, setFeeling, rememberVisit };
}
