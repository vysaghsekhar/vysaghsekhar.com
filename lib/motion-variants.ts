import type { Variants } from "framer-motion";

// Framer Motion respects MotionConfig reducedMotion="user" globally, but
// whileInView reveals still need an explicit reduced-motion-safe variant
// since the "reduce" setting only disables transform/scale animations that
// this library flags as such - keeping the translate distance small (8px)
// means the fallback is barely perceptible rather than needing two variant sets.
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export const panelTransition = { duration: 0.25, ease: "easeInOut" } as const;
