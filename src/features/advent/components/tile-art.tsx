import styles from "@/features/advent/components/art.module.css";
import type { ArtName } from "@/features/advent/utils/tiles";

/** Clase y número de piezas de cada dibujo; las piezas se dibujan en art.module.css. */
const drawings: Record<Exclude<ArtName, "candy">, [className: string, pieces: number]> = {
  bauble: ["bauble", 4],
  "gift-gold": ["giftGold", 6],
  bird: ["bird", 9],
  hat: ["hat", 4],
  sock: ["sock", 5],
  candles: ["candles", 6],
  cup: ["cup", 7],
  snowflake: ["snowflake", 3],
  ornament: ["ornament", 5],
  "santa-hat": ["santaHat", 3],
  "gift-white": ["giftWhite", 5],
  reindeer: ["reindeer", 10],
  stars: ["stars", 3],
  wreath: ["wreath", 9],
  star: ["star", 3],
  tree: ["tree", 5],
  burst: ["burst", 0],
};

export function TileArt({ name }: { name: ArtName }) {
  if (name === "candy") {
    const path = "M30 88 L62 36 C72 18 94 34 79 48";
    return (
      <span className={`${styles.art} ${styles.candy}`}>
        <svg viewBox="0 0 100 100">
          <path className={styles.candyBase} d={path} />
          <path className={styles.candyLines} d={path} />
        </svg>
      </span>
    );
  }

  const [className, pieces] = drawings[name];
  return (
    <span className={`${styles.art} ${styles[className]}`}>
      {Array.from({ length: pieces }, (_, i) => (
        <i key={i} className={styles[`p${i + 1}`]} />
      ))}
    </span>
  );
}
