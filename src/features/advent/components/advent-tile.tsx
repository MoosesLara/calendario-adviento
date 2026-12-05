import styles from "@/features/advent/components/advent.module.css";
import { TileArt } from "@/features/advent/components/tile-art";
import { hangingArt, type Tile } from "@/features/advent/utils/tiles";
import type { DayStatus } from "@/features/advent/utils/unlock";

const labels: Record<DayStatus, string> = {
  redeemed: "canjeado",
  available: "disponible",
  waiting: "en espera",
  locked: "bloqueado",
};

export function AdventTile({
  tile,
  status,
  onOpen,
}: {
  tile: Tile;
  /** `null` mientras no se conozcan los canjes. */
  status: DayStatus | null;
  onOpen: () => void;
}) {
  const bigNumber = !tile.art || tile.art === "burst";
  const [row, column, rows, columns] = tile.area;
  const stageClass = !tile.art
    ? null
    : tile.art === "burst"
      ? styles.stage
      : `${styles.stage} ${hangingArt.has(tile.art) ? styles.stageTop : styles.stageBottom}`;

  return (
    <button
      type="button"
      className={[styles.tile, styles[tile.color], status && styles[status]]
        .filter(Boolean)
        .join(" ")}
      style={{ gridArea: `${row} / ${column} / span ${rows} / span ${columns}` }}
      aria-label={status ? `Día ${tile.day}, ${labels[status]}` : `Día ${tile.day}`}
      // Las casillas bloqueadas no se pueden abrir.
      disabled={status === null || status === "locked"}
      onClick={onOpen}
    >
      <span aria-hidden="true">
        <span className={`${styles.layer} ${styles[tile.pattern]}`} />
        {tile.framed && <span className={styles.frame} />}
        {tile.art && stageClass && (
          <span className={stageClass}>
            <TileArt name={tile.art} />
          </span>
        )}
        <span className={bigNumber ? styles.bigNumber : styles.number}>{tile.day}</span>
        {status === "redeemed" && <span className={styles.badge}>✓</span>}
      </span>
    </button>
  );
}
