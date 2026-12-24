"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useContent } from "./SiteProvider";
import styles from "./Marquee.module.css";

/**
 * Decorative ribbon of the guide's specialties between two chapters.
 * The row loops on a CSS animation (cheap, compositor-only); the whole ribbon
 * also drifts and straightens with scroll, so it reacts to the reader.
 * Hidden from assistive tech: the same words are headings elsewhere on the page.
 */
export default function Marquee() {
  const { expertise } = useContent();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], reduce ? [-1.5, -1.5] : [-3, 0]);

  if (expertise.length === 0) return null;
  const words = expertise.map((e) => e.title);
  // Two identical halves: the loop slides by exactly one half, so it never jumps.
  const half = [...words, ...words];

  return (
    <div ref={ref} className={styles.wrap} aria-hidden>
      <motion.div className={styles.ribbon} style={{ rotate }}>
        <div className={styles.track}>
          {[0, 1].map((copy) => (
            <div key={copy} className={styles.group}>
              {half.map((w, i) => (
                <span key={i} className={styles.item}>
                  <span className={i % 2 ? styles.outline : undefined}>{w}</span>
                  <span className={styles.star}>✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
