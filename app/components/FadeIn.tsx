"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "./MotionPrimitives";

type FadeInProps = {
  children: ReactNode;
  delay?: number;
  distance?: number;
  className?: string;
  immediate?: boolean;
};

/**
 * Smooth Fade In + Slide Up reveal powered by Motion, preserving the
 * millisecond delay API of the original FadeIn component.
 */
export default function FadeIn({
  children,
  delay = 0,
  distance = 26,
  className = "",
  immediate = false,
}: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: VIEWPORT_ONCE,
          })}
      transition={{
        duration: 0.8,
        delay: delay / 1000,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
