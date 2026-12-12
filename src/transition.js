import { createContext, useContext } from "react";

// Same as the Figma prototype: Smart Animate, ease in and out, 2.3s
export const SMART_ANIMATE = { duration: 2.3, ease: [0.42, 0, 0.58, 1] };
export const TransitionContext = createContext(SMART_ANIMATE);

// Per-layer overrides are merged on top of the shared timing
export const useTransition = (override) => ({
  ...useContext(TransitionContext),
  ...override,
});
