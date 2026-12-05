import styles from "@/features/advent/components/advent.module.css";
import { AdventCalendar } from "@/features/advent/components/advent-calendar";
import { BackgroundMusic } from "@/features/advent/components/background-music";
import { Snow } from "@/features/advent/components/snow";

export function AdventHome({ title }: { title: string }) {
  return (
    <main className={styles.advent}>
      <Snow />
      <hgroup className={styles.heading}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>Feliz Aniversario</p>
      </hgroup>
      <AdventCalendar />
      <BackgroundMusic />
    </main>
  );
}
