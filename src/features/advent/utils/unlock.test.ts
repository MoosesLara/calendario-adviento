import { describe, expect, it } from "vitest";

import {
  formatRemaining,
  getDayStatus,
  msUntilNext,
  WAIT_MS,
} from "@/features/advent/utils/unlock";

const start = 1_000_000;

describe("desbloqueo de cupones", () => {
  it("al principio solo está disponible el día 1", () => {
    expect(getDayStatus(1, [], start)).toBe("available");
    expect(getDayStatus(2, [], start)).toBe("locked");
  });

  it("hace esperar 24 horas para el siguiente", () => {
    expect(getDayStatus(1, [start], start)).toBe("redeemed");
    expect(getDayStatus(2, [start], start + WAIT_MS - 1)).toBe("waiting");
    expect(getDayStatus(2, [start], start + WAIT_MS)).toBe("available");
    expect(getDayStatus(3, [start], start + WAIT_MS * 10)).toBe("locked");
  });

  it("cuenta el tiempo restante desde el último canje", () => {
    expect(msUntilNext([0, start], start + 1000)).toBe(WAIT_MS - 1000);
    expect(formatRemaining(WAIT_MS - 1000)).toBe("23:59:59");
  });
});
