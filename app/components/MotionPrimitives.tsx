"use client";

import {
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

export const EDITORIAL_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.16,
} as const;

/**
 * Global MotionConfig honoring user OS reduced-motion preference.
 */
export function LuxuryMotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Ultra-subtle top hairline scroll indicator across the page.
 */
export function EditorialScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-[#8A6748] via-[#C5A98A] to-[#8A6748]"
    />
  );
}

/**
 * Masked editorial text line reveal sliding gently out of overflow-hidden.
 */
export function TextReveal({
  children,
  delay = 0,
  className = "",
  immediate = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "105%", opacity: 0.001 }}
        {...(immediate
          ? { animate: { y: "0%", opacity: 1 } }
          : {
              whileInView: { y: "0%", opacity: 1 },
              viewport: VIEWPORT_ONCE,
            })}
        transition={{
          duration: 0.85,
          delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Image reveal using an animated directional clip-path curtain + soft scale settle.
 */
export function ImageReveal({
  children,
  delay = 0,
  className = "",
  immediate = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{
        clipPath: "inset(10% 0% 0% 0%)",
        opacity: 0.001,
      }}
      {...(immediate
        ? {
            animate: {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
            },
          }
        : {
            whileInView: {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
            },
            viewport: VIEWPORT_ONCE,
          })}
      transition={{
        duration: 1.0,
        delay,
        ease: EDITORIAL_EASE,
      }}
    >
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.08 }}
        {...(immediate
          ? { animate: { scale: 1 } }
          : {
              whileInView: { scale: 1 },
              viewport: VIEWPORT_ONCE,
            })}
        transition={{
          duration: 1.25,
          delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Scroll-linked vertical parallax wrapper for photography and atmospheric layers.
 */
export function ParallaxMedia({
  children,
  offset = 36,
  className = "",
}: {
  children: ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="h-full w-full"
        style={prefersReducedMotion ? undefined : { y }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Subtle magnetic cursor wrapper for primary CTAs and floating triggers.
 * Automatically stays inert on touch/coarse pointers and when reduced-motion is active.
 */
export function MagneticWrap({
  children,
  strength = 0.22,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hovering, setHovering] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.5 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !ref.current) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);

    rawX.set(Math.max(-10, Math.min(10, relX * strength)));
    rawY.set(Math.max(-10, Math.min(10, relY * strength)));
  }

  function handleMouseLeave() {
    setHovering(false);
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseEnter={() => setHovering(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReducedMotion ? undefined : { x, y }}
      data-magnetic-active={hovering ? "true" : "false"}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}
