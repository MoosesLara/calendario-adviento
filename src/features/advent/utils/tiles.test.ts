import { describe, expect, it } from "vitest";

import { tiles } from "@/features/advent/utils/tiles";

describe("tablero", () => {
  it("las 25 cajas llenan el tablero de 5x8 sin huecos ni solapes", () => {
    const cells = new Map<string, number>();
    for (const { day, area } of tiles) {
      const [row, column, rows, columns] = area;
      for (let r = row; r < row + rows; r++) {
        for (let c = column; c < column + columns; c++) {
          expect(c, `día ${day} se sale del tablero`).toBeLessThanOrEqual(5);
          expect(cells.has(`${r}-${c}`), `día ${day} se solapa`).toBe(false);
          cells.set(`${r}-${c}`, day);
        }
      }
    }
    expect(tiles.map((tile) => tile.day)).toEqual(
      Array.from({ length: 25 }, (_, i) => i + 1),
    );
    expect(cells.size).toBe(5 * 8);
  });
});
