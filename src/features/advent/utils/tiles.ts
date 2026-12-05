export type ArtName =
  | "bauble"
  | "gift-gold"
  | "bird"
  | "hat"
  | "sock"
  | "candles"
  | "cup"
  | "snowflake"
  | "ornament"
  | "candy"
  | "santa-hat"
  | "gift-white"
  | "reindeer"
  | "stars"
  | "wreath"
  | "star"
  | "tree"
  /** Destellos detrás de un número grande. */
  | "burst";

export type Tile = {
  day: number;
  color: "wine" | "ruby" | "crimson" | "pink" | "green" | "forest";
  pattern: "hstripes" | "vstripes" | "dots" | "zigzag" | "flakes";
  art?: ArtName;
  framed?: boolean;
  /** Posición en el tablero de 5 columnas: [fila, columna, alto, ancho] en celdas. */
  area: readonly [row: number, column: number, rows: number, columns: number];
};

/** Dibujos que cuelgan desde arriba; el resto se apoya abajo en las cajas altas. */
export const hangingArt: ReadonlySet<ArtName> = new Set(["bauble", "ornament", "stars"]);

// Tablero de 5 x 8 celdas, en orden de lectura: cajas de 1x1, anchas (2x1) y altas (1x2).
export const tiles: readonly Tile[] = [
  { day: 1, color: "wine", pattern: "hstripes", art: "bauble", area: [1, 1, 2, 1] },
  { day: 2, color: "crimson", pattern: "dots", art: "gift-gold", area: [1, 2, 1, 2] },
  { day: 3, color: "pink", pattern: "zigzag", framed: true, area: [1, 4, 1, 1] },
  { day: 4, color: "green", pattern: "flakes", art: "bird", area: [1, 5, 2, 1] },
  { day: 5, color: "forest", pattern: "hstripes", art: "hat", area: [2, 2, 1, 1] },
  { day: 6, color: "forest", pattern: "dots", framed: true, area: [2, 3, 1, 2] },
  { day: 7, color: "green", pattern: "flakes", art: "sock", area: [3, 1, 1, 2] },
  { day: 8, color: "wine", pattern: "vstripes", art: "candles", area: [3, 3, 2, 1] },
  { day: 9, color: "crimson", pattern: "zigzag", framed: true, area: [3, 4, 1, 1] },
  { day: 10, color: "pink", pattern: "vstripes", art: "cup", area: [3, 5, 1, 1] },
  { day: 11, color: "crimson", pattern: "flakes", art: "snowflake", area: [4, 1, 1, 1] },
  { day: 12, color: "wine", pattern: "dots", framed: true, area: [4, 2, 1, 1] },
  { day: 13, color: "pink", pattern: "hstripes", art: "ornament", area: [4, 4, 1, 2] },
  { day: 14, color: "green", pattern: "dots", art: "candy", area: [5, 1, 2, 1] },
  { day: 15, color: "green", pattern: "vstripes", framed: true, area: [5, 2, 1, 2] },
  { day: 16, color: "green", pattern: "flakes", art: "santa-hat", area: [5, 4, 1, 1] },
  { day: 17, color: "forest", pattern: "zigzag", art: "gift-white", area: [5, 5, 2, 1] },
  { day: 18, color: "crimson", pattern: "zigzag", area: [6, 2, 1, 1] },
  { day: 19, color: "wine", pattern: "vstripes", art: "reindeer", area: [6, 3, 1, 2] },
  { day: 20, color: "pink", pattern: "dots", art: "stars", area: [7, 1, 1, 2] },
  { day: 21, color: "forest", pattern: "dots", framed: true, area: [7, 3, 2, 1] },
  { day: 22, color: "pink", pattern: "hstripes", art: "wreath", area: [7, 4, 1, 1] },
  { day: 23, color: "wine", pattern: "dots", art: "star", area: [7, 5, 2, 1] },
  { day: 24, color: "green", pattern: "flakes", art: "tree", area: [8, 1, 1, 2] },
  { day: 25, color: "crimson", pattern: "hstripes", art: "burst", area: [8, 4, 1, 1] },
];
