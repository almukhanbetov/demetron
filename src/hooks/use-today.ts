"use client";

import { useSyncExternalStore } from "react";
import { toIsoDate } from "@/lib/format";

const subscribe = () => () => {};

/** Сегодняшняя дата только в браузере: страница собрана заранее, на сервере она устареет. */
export function useToday(): string | undefined {
  return useSyncExternalStore(
    subscribe,
    () => toIsoDate(new Date()),
    () => undefined,
  );
}
