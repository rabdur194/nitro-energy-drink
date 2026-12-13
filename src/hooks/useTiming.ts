import type { Transition } from 'motion/react'
import { createContext, useContext } from 'react'
import { INSTANT, SMART_ANIMATE } from '../config/motion'

/** Shared animation timing, so every layer moves in step. */
export const TimingContext = createContext<Transition>(SMART_ANIMATE)

export function useTiming(jump?: 'all' | 'y'): Transition {
  const timing = useContext(TimingContext)
  if (jump === 'all') return INSTANT
  if (jump === 'y') return { ...timing, y: INSTANT }
  return timing
}
