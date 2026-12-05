import { useSyncExternalStore } from "react";

import { getRedemptions, subscribe } from "@/features/advent/api/redemption-storage";

const getServerSnapshot = () => null;

/** `null` mientras no se haya leído el almacenamiento del navegador. */
export function useRedemptions(): number[] | null {
  return useSyncExternalStore<number[] | null>(
    subscribe,
    getRedemptions,
    getServerSnapshot,
  );
}
