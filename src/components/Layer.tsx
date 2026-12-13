import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { useTiming } from '../hooks/useTiming'
import type { Box, Pin, Visibility } from '../layout/types'

type LayerProps = {
  to: (Box | Pin) & Visibility
  /** Stacking order within the scene */
  z?: number
  className?: string
  children?: ReactNode
}

/** An absolutely positioned element that animates to its place in the current scene. */
export function Layer({ to, z, className = '', children }: LayerProps) {
  const { jump, opacity = 1, ...geometry } = to
  const transition = useTiming(jump)

  return (
    <motion.div
      className={`absolute top-0 left-0 origin-top-left ${opacity === 0 ? 'pointer-events-none' : ''} ${className}`}
      style={{ zIndex: z }}
      initial={false}
      animate={{ ...geometry, opacity }}
      transition={transition}
      inert={opacity === 0}
    >
      {children}
    </motion.div>
  )
}
