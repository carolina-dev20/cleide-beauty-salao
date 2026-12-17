"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EDITORIAL_EASE } from "./components/MotionPrimitives";

// Só opacidade: um transform aqui viraria o bloco de contenção da navegação
// fixa e dos elementos sticky da home durante a transição.
export default function Template({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}
