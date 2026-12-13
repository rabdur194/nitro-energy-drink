import type { Transition } from 'motion/react'

/** Figma prototype setting: Smart Animate, "ease in and out", 2300ms. */
export const SMART_ANIMATE = {
  duration: 2.3,
  ease: [0.42, 0, 0.58, 1],
} satisfies Transition

export const INSTANT = { duration: 0 } satisfies Transition
