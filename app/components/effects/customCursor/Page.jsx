"use client";
import { useEffect, useRef } from "react";
import styles from "./customCursor.module.css";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const dotsRef = useRef([]);

  useEffect(() => {
    const mouse = { x: 0, y: 0 };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    let positions = dotsRef.current.map(() => ({
      x: mouse.x,
      y: mouse.y,
    }));

    const animate = () => {
      // main cursor
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
      }

      // trailing dots
      positions = positions.map((pos, i) => {
        const prev = i === 0 ? mouse : positions[i - 1];
        const speed = 0.15 + i * 0.02;

        pos.x += (prev.x - pos.x) * speed;
        pos.y += (prev.y - pos.y) * speed;

        const el = dotsRef.current[i];
        if (el) {
          el.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
        }

        return pos;
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* Main Cursor */}
      <div ref={cursorRef} className={styles.mainCursor} />

      {/* Trailing particles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          ref={(el) => (dotsRef.current[i] = el)}
          className={`${styles.trail} ${i % 3 === 0 ? styles.medium : styles.tiny}`}
        />
      ))}
    </>
  );
}
