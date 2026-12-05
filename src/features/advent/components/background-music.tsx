"use client";

import { useEffect, useRef } from "react";

import { env } from "@/config/env";

// «Deck the Halls», USAF Concert Band: obra del gobierno de EE. UU., dominio público.
const base = `${env.NEXT_PUBLIC_BASE_PATH}/audio/deck-the-halls`;
const firstGestures = ["pointerdown", "keydown", "touchstart"] as const;

/**
 * Música de fondo en bucle. Intenta sonar al cargar la página; si el navegador lo
 * bloquea (lo normal sin una acción previa de la persona), empieza con su primer
 * toque, clic o tecla.
 */
export function BackgroundMusic() {
  const audio = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const element = audio.current;
    if (!element) return;
    element.volume = 0.4;

    function startOnGesture() {
      element!.play().then(removeListeners, () => {});
    }
    function removeListeners() {
      firstGestures.forEach((type) => document.removeEventListener(type, startOnGesture));
    }

    firstGestures.forEach((type) => document.addEventListener(type, startOnGesture));
    element.play().then(removeListeners, () => {});
    return removeListeners;
  }, []);

  return (
    <audio ref={audio} loop preload="auto" aria-hidden="true">
      <source src={`${base}.ogg`} type="audio/ogg" />
      <source src={`${base}.mp3`} type="audio/mpeg" />
    </audio>
  );
}
