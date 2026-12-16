"use client";

import { useSyncExternalStore } from "react";
import { computeValues, SCENES, type MissionRecord } from "@/content/mission";

/** Демо-хранилище ULKA: всё остаётся в браузере (localStorage), на сервер ничего не уходит. */
export type Draft = {
  phase: "setup" | "play" | "result";
  age: number | null;
  interests: string[];
  scene: number;
  answers: Record<string, string>;
  resultId?: string;
};
export type State = {
  draft: Draft;
  missions: MissionRecord[];
  /** ключ `${missionId}:${practiceId}` → ISO-дата отметки */
  practices: Record<string, string>;
};

const KEY = "ulka-demo-v1";
const EMPTY_DRAFT: Draft = { phase: "setup", age: null, interests: [], scene: 0, answers: {} };
const EMPTY: State = { draft: EMPTY_DRAFT, missions: [], practices: {} };

let cacheRaw: string | null | undefined;
let cache: State = EMPTY;
let mem: State | null = null;
const listeners = new Set<() => void>();

function read(): State {
  if (typeof window === "undefined") return EMPTY;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return mem ?? EMPTY;
  }
  if (raw === cacheRaw) return cache;
  cacheRaw = raw;
  try {
    const parsed = raw ? (JSON.parse(raw) as Partial<State>) : null;
    cache = parsed ? { ...EMPTY, ...parsed, draft: { ...EMPTY_DRAFT, ...(parsed.draft ?? {}) } } : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: State) {
  mem = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* приватный режим / встроенный браузер: работаем в памяти */
  }
  cacheRaw = undefined;
  listeners.forEach((l) => l());
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) {
      cacheRaw = undefined;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
};

export function useUlka() {
  const state = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  return { state, ready };
}

export function patchDraft(p: Partial<Draft>) {
  const s = read();
  write({ ...s, draft: { ...s.draft, ...p } });
}

export function finishMission() {
  const s = read();
  const d = s.draft;
  if (d.age == null || !d.interests.length) return;
  const answers: Record<string, string> = {};
  for (const sc of SCENES) if (d.answers[sc.id]) answers[sc.id] = d.answers[sc.id];
  const rec: MissionRecord = {
    id: `m${Date.now().toString(36)}`,
    date: new Date().toISOString(),
    age: d.age,
    interests: d.interests,
    answers,
    values: computeValues(answers),
  };
  write({ ...s, missions: [rec, ...s.missions].slice(0, 20), draft: { ...d, phase: "result", resultId: rec.id } });
}

/** Новая попытка: параметры (возраст, интересы) сохраняются. */
export function restartKeepingParams() {
  const s = read();
  write({ ...s, draft: { ...EMPTY_DRAFT, age: s.draft.age, interests: s.draft.interests } });
}

export function togglePractice(key: string) {
  const s = read();
  const next = { ...s.practices };
  if (next[key]) delete next[key];
  else next[key] = new Date().toISOString();
  write({ ...s, practices: next });
}

export function clearAll() {
  write({ draft: EMPTY_DRAFT, missions: [], practices: {} });
}
