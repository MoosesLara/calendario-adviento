import { useSyncExternalStore } from "react";

function subscribe(listener: () => void): () => void {
  const timer = window.setInterval(listener, 1000);
  return () => window.clearInterval(timer);
}

// Se redondea al segundo para que la instantánea no cambie en cada lectura.
const getNow = () => Math.floor(Date.now() / 1000) * 1000;
const getServerNow = () => 0;

/** Hora actual, actualizada cada segundo; `0` en el HTML estático. */
export function useNow(): number {
  return useSyncExternalStore(subscribe, getNow, getServerNow);
}
