import type { MotionProps } from "framer-motion";

export const easeOut = [0.22, 1, 0.36, 1] as const;

// Keep content readable before hydration and when navigating directly to an anchor.
export const reveal = {
  initial: { y: 20, opacity: 0.72 },
  whileInView: { y: 0, opacity: 1 },
  viewport: { once: true, margin: "0px 0px 24px 0px" },
  transition: { duration: 0.48, ease: easeOut },
} satisfies MotionProps;

export const dropdown = {
  initial: { y: -8, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: -4, opacity: 0 },
  transition: { duration: 0.16, ease: easeOut },
} satisfies MotionProps;

export const press = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.96 },
  transition: { duration: 0.16 },
} satisfies MotionProps;
