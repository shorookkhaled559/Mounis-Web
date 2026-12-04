"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import {
  PROGRESS_KEY, parseProgress, withLesson, withQuizScore, type Progress,
} from "@/lib/learn/progress";

const EVENT = "mounis-learn-change";

function read(): string | null {
  try {
    return localStorage.getItem(PROGRESS_KEY);
  } catch {
    return null;
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function write(p: Progress) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
  } catch {
    /* private mode: progress simply isn't saved */
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Progress lives in localStorage (per browser); server render sees an empty one. */
export function useLearnProgress() {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  const progress = useMemo(() => parseProgress(raw), [raw]);

  const completeLesson = useCallback((id: string) => write(withLesson(parseProgress(read()), id)), []);
  const recordQuiz = useCallback(
    (id: string, correct: number) => write(withQuizScore(parseProgress(read()), id, correct)),
    [],
  );

  return { progress, completeLesson, recordQuiz };
}
