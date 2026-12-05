import { redemptionsSchema } from "@/features/advent/schemas/redemption-schema";
import { getDayStatus } from "@/features/advent/utils/unlock";

export const STORAGE_KEY = "adviento:canjes";
export const BACKUP_KEY = `${STORAGE_KEY}:backup`;

const empty: number[] = [];
const listeners = new Set<() => void>();

let cachedRaw: string | null = null;
let cached: number[] = empty;

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** `null` si los datos guardados están dañados. */
function parse(raw: string | null): number[] | null {
  if (raw === null) return empty;
  try {
    const result = redemptionsSchema.safeParse(JSON.parse(raw));
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

/** Devuelve la misma referencia mientras los datos guardados no cambien. */
export function getRedemptions(): number[] {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cached = parse(raw) ?? empty;
  }
  return cached;
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/**
 * Canjea el cupón solo si es el que toca y ya pasaron 24 horas desde el anterior.
 * Lanza un error si el navegador no permite guardar.
 */
export function redeem(day: number, now = Date.now()): boolean {
  const current = getRedemptions();
  if (getDayStatus(day, current, now) !== "available") return false;
  // Antes de sobrescribir datos que no se pudieron leer, se guarda una copia.
  const raw = readRaw();
  if (raw !== null && parse(raw) === null) {
    window.localStorage.setItem(BACKUP_KEY, raw);
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...current, now]));
  listeners.forEach((listener) => listener());
  return true;
}
