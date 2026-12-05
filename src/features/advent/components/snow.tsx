import styles from "@/features/advent/components/advent.module.css";

// Posiciones calculadas, sin azar, para que el HTML estático y el cliente coincidan.
const flakes = Array.from({ length: 150 }, (_, i) => {
  const size = 2 + (i % 6);
  return {
    left: `${((i * 61) % 197) / 1.97}%`,
    width: `${size}px`,
    height: `${size}px`,
    opacity: 0.45 + (i % 4) * 0.15,
    animationDuration: `${6 + (i % 9)}s`,
    animationDelay: `-${(i * 7) % 15}s`,
  };
});

export function Snow() {
  return (
    <div className={styles.snow} aria-hidden="true">
      {flakes.map((style, i) => (
        <i key={i} style={style} className={i % 2 ? styles.drift : undefined} />
      ))}
    </div>
  );
}
