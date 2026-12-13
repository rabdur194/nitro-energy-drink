import { animate, useMotionValue, type Transition } from 'motion/react'
import { useEffect } from 'react'

/** A motion value that animates to `target` whenever it changes. */
export function useAnimatedNumber(target: number, transition: Transition) {
  const value = useMotionValue(target)
  const duration = 'duration' in transition ? transition.duration : undefined

  useEffect(() => {
    const controls = animate(value, target, transition)
    return () => controls.stop()
    // `transition` is a new object on each render; its duration is what matters
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, target, duration])

  return value
}
