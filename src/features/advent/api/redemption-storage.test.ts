import { describe, expect, it } from "vitest";

import {
  BACKUP_KEY,
  getRedemptions,
  redeem,
  STORAGE_KEY,
} from "@/features/advent/api/redemption-storage";
import { WAIT_MS } from "@/features/advent/utils/unlock";

describe("redemption-storage", () => {
  it("canjea de uno en uno y con 24 horas de espera", () => {
    expect(redeem(2, 1000)).toBe(false);
    expect(redeem(1, 1000)).toBe(true);
    expect(redeem(1, 1000)).toBe(false);
    expect(redeem(2, 1000 + WAIT_MS - 1)).toBe(false);
    expect(redeem(2, 1000 + WAIT_MS)).toBe(true);
    expect(getRedemptions()).toEqual([1000, 1000 + WAIT_MS]);
  });

  it("conserva una copia de los datos dañados", () => {
    window.localStorage.setItem(STORAGE_KEY, "{no es json");
    expect(redeem(1, 1000)).toBe(true);
    expect(window.localStorage.getItem(BACKUP_KEY)).toBe("{no es json");
  });
});
