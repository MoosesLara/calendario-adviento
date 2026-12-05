"use client";

import { useState } from "react";

import styles from "@/features/advent/components/advent.module.css";
import { AdventTile } from "@/features/advent/components/advent-tile";
import { CouponDialog } from "@/features/advent/components/coupon-dialog";
import { useNow } from "@/features/advent/hooks/use-now";
import { useRedemptions } from "@/features/advent/hooks/use-redemptions";
import { tiles } from "@/features/advent/utils/tiles";
import {
  formatRemaining,
  getDayStatus,
  msUntilNext,
  TOTAL_DAYS,
} from "@/features/advent/utils/unlock";

function summary(redeemedAt: readonly number[], now: number): string {
  if (redeemedAt.length === TOTAL_DAYS) return "¡Canjeaste los 25 cupones!";
  const next = redeemedAt.length + 1;
  const remaining = msUntilNext(redeemedAt, now);
  return remaining === 0
    ? `¡El cupón ${next} está listo para canjear!`
    : `El cupón ${next} se habilita en ${formatRemaining(remaining)}`;
}

export function AdventCalendar() {
  const stored = useRedemptions();
  const now = useNow();
  const [openDay, setOpenDay] = useState<number | null>(null);
  // En el HTML estático todavía no se conocen ni los canjes ni la hora.
  const redeemedAt = now === 0 ? null : stored;
  const openStatus =
    openDay !== null && redeemedAt !== null
      ? getDayStatus(openDay, redeemedAt, now)
      : null;

  return (
    <>
      <div className={styles.status}>
        {redeemedAt !== null && (
          <>
            <p>
              {redeemedAt.length} de {TOTAL_DAYS} canjeados
            </p>
            <p>
              <strong>{summary(redeemedAt, now)}</strong>
            </p>
          </>
        )}
      </div>
      <div className={styles.board}>
        {tiles.map((tile) => (
          <AdventTile
            key={tile.day}
            tile={tile}
            status={redeemedAt && getDayStatus(tile.day, redeemedAt, now)}
            onOpen={() => setOpenDay(tile.day)}
          />
        ))}
      </div>
      {openDay !== null && openStatus !== null && redeemedAt !== null && (
        <CouponDialog
          key={openDay}
          day={openDay}
          status={openStatus}
          redeemedAt={redeemedAt}
          now={now}
          onClose={() => setOpenDay(null)}
        />
      )}
    </>
  );
}
