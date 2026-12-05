"use client";

import { Dialog } from "radix-ui";
import { type AnimationEvent, useEffect, useState } from "react";

import { redeem } from "@/features/advent/api/redemption-storage";
import styles from "@/features/advent/components/advent.module.css";
import { coupons } from "@/features/advent/utils/coupons";
import {
  type DayStatus,
  formatRemaining,
  msUntilNext,
} from "@/features/advent/utils/unlock";

const dateTime = new Intl.DateTimeFormat("es", {
  dateStyle: "long",
  timeStyle: "short",
});

/** `spinning`: la tarjeta está girando; `revealed`: se acaba de mostrar el regalo. */
type Phase = "idle" | "spinning" | "revealed";

/** Algo más que el giro (1,2 s): muestra el regalo aunque no llegue `animationend`. */
const SPIN_FALLBACK_MS = 1500;

export function CouponDialog({
  day,
  status,
  redeemedAt,
  now,
  onClose,
}: {
  day: number;
  status: DayStatus;
  redeemedAt: readonly number[];
  now: number;
  onClose: () => void;
}) {
  const [failed, setFailed] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const coupon = coupons[day - 1];
  const redeemedOn = redeemedAt[day - 1];

  useEffect(() => {
    if (phase !== "spinning") return;
    const timer = window.setTimeout(() => setPhase("revealed"), SPIN_FALLBACK_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  function redeemNow() {
    try {
      redeem(day);
      setFailed(false);
      setPhase("spinning");
    } catch {
      setFailed(true);
    }
  }

  function handleAnimationEnd(event: AnimationEvent<HTMLDivElement>) {
    // Solo cuenta el giro de la propia tarjeta, no las animaciones de su contenido.
    if (event.target === event.currentTarget && phase === "spinning") {
      setPhase("revealed");
    }
  }

  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content
          className={
            phase === "spinning" ? `${styles.coupon} ${styles.spinning}` : styles.coupon
          }
          aria-describedby={undefined}
          onAnimationEnd={handleAnimationEnd}
        >
          <Dialog.Title className={styles.couponHeading}>Día {day}</Dialog.Title>

          <div aria-live="polite">
            {phase === "spinning" && (
              <>
                <p className={styles.opening} aria-hidden="true">
                  🎁
                </p>
                <p>Abriendo tu regalo…</p>
              </>
            )}

            {phase !== "spinning" &&
              status === "redeemed" &&
              coupon &&
              redeemedOn !== undefined && (
                <div
                  className={
                    phase === "revealed"
                      ? `${styles.ticket} ${styles.reveal}`
                      : styles.ticket
                  }
                >
                  <p className={styles.ticketTitle}>{coupon.title}</p>
                  <p>{coupon.description}</p>
                  <p className={styles.stamp}>Canjeado</p>
                  <p>{dateTime.format(redeemedOn)}</p>
                </div>
              )}
          </div>

          {status === "available" && coupon && (
            <div className={styles.ticket}>
              <p className={styles.ticketTitle}>{coupon.title}</p>
              <p>{coupon.description}</p>
            </div>
          )}

          {status === "waiting" && (
            <div className={styles.ticket}>
              <p>Este cupón se habilita en</p>
              <p className={styles.timer} role="timer">
                {formatRemaining(msUntilNext(redeemedAt, now))}
              </p>
            </div>
          )}

          {failed && (
            <p role="alert">
              No se pudo guardar. Revisa que el navegador permita almacenar datos.
            </p>
          )}

          <div className={styles.actions}>
            {status === "available" && (
              <button
                type="button"
                className={`${styles.button} ${styles.primary}`}
                onClick={redeemNow}
              >
                Canjear cupón
              </button>
            )}
            <Dialog.Close className={styles.button}>Cerrar</Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
