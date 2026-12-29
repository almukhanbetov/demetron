"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";

/** Прокручивает к блоку, если он есть на текущей странице, иначе открывает страницу с ним. */
export function useGoTo() {
  const router = useRouter();
  return useCallback(
    (anchor: string, fallbackHref: string) => {
      const target = document.getElementById(anchor);
      if (target) target.scrollIntoView();
      else router.push(fallbackHref);
    },
    [router],
  );
}
