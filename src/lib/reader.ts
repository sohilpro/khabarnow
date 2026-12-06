"use client";

import { useMemo, useSyncExternalStore } from "react";

const KEY = "kn_reader";
const DEFAULT_RAW = '{"on":false,"scale":1}';
export const SCALES = [0.9, 1, 1.15, 1.3, 1.5];
const listeners = new Set<() => void>();

export type ReaderSettings = { on: boolean; scale: number };

function readRaw(): string {
  try {
    return window.localStorage.getItem(KEY) ?? DEFAULT_RAW;
  } catch {
    return DEFAULT_RAW;
  }
}

function parse(raw: string): ReaderSettings {
  try {
    const v = JSON.parse(raw) as Partial<ReaderSettings>;
    return {
      on: v.on === true,
      scale: SCALES.includes(Number(v.scale)) ? Number(v.scale) : 1,
    };
  } catch {
    return { on: false, scale: 1 };
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function updateReader(patch: Partial<ReaderSettings>) {
  const next = { ...parse(readRaw()), ...patch };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

export function stepScale(dir: 1 | -1) {
  const current = parse(readRaw()).scale;
  const i = SCALES.indexOf(current);
  const next = SCALES[Math.min(SCALES.length - 1, Math.max(0, i + dir))];
  updateReader({ scale: next });
}

export function useReaderSettings(): ReaderSettings {
  const raw = useSyncExternalStore(subscribe, readRaw, () => DEFAULT_RAW);
  return useMemo(() => parse(raw), [raw]);
}