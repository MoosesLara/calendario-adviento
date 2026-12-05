export const TOTAL_DAYS = 25;
export const WAIT_MS = 24 * 60 * 60 * 1000;

export type DayStatus = "redeemed" | "available" | "waiting" | "locked";

/** `redeemedAt[0]` es el momento del canje del día 1, y así sucesivamente. */
export function getDayStatus(
  day: number,
  redeemedAt: readonly number[],
  now: number,
): DayStatus {
  if (day <= redeemedAt.length) return "redeemed";
  if (day > redeemedAt.length + 1) return "locked";
  return msUntilNext(redeemedAt, now) === 0 ? "available" : "waiting";
}

/** Milisegundos que faltan para poder canjear el siguiente cupón. */
export function msUntilNext(redeemedAt: readonly number[], now: number): number {
  const last = redeemedAt.at(-1);
  return last === undefined ? 0 : Math.max(0, last + WAIT_MS - now);
}

/** Tiempo restante con la forma "hh:mm:ss". */
export function formatRemaining(ms: number): string {
  const total = Math.floor(ms / 1000);
  return [Math.floor(total / 3600), Math.floor((total % 3600) / 60), total % 60]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");
}
