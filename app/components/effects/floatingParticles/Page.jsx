'use client'

import styles from "./floatingParticles.module.css";

export default function FloatingParticles() {
  return (
    <div className={styles.particles}>
      {Array.from({ length: 45 }).map((_, i) => {
        const size =
          Math.random() < 0.4 ? styles.tiny :
          Math.random() < 0.7 ? styles.small :
          styles.medium;

        return (
          <span
            key={i}
            className={`${styles.particle} ${size}`}
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${18 + Math.random() * 20}s`,
            }}
          />
        );
      })}
    </div>
  );
}
