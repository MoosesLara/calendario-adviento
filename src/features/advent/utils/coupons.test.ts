import { describe, expect, it } from "vitest";

import { coupons } from "@/features/advent/utils/coupons";
import { TOTAL_DAYS } from "@/features/advent/utils/unlock";

describe("cupones", () => {
  it("hay un acertijo distinto para cada día, en orden", () => {
    expect(coupons).toHaveLength(TOTAL_DAYS);
    expect(coupons.map((coupon) => coupon.day)).toEqual(
      Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1),
    );
    expect(new Set(coupons.map((coupon) => coupon.description)).size).toBe(TOTAL_DAYS);
    expect(coupons[0]?.description).toMatch(/^Tengo palabras sin tener voz/);
    expect(coupons[24]?.description).toMatch(/^Ninguna caja me puede envolver/);
  });
});
