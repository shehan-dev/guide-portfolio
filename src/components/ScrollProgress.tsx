"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Hairline at the very top that fills as the page is read (transform-only scaleX). */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      className="no-print"
      style={{
        scaleX,
        position: "fixed",
        inset: "0 0 auto 0",
        height: 3,
        zIndex: 90,
        transformOrigin: "0 50%",
        background: "linear-gradient(90deg, var(--primary), var(--accent))",
        pointerEvents: "none",
      }}
    />
  );
}
