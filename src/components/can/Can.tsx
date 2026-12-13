import { motion, useTransform } from 'motion/react'
import canImage from '../../assets/images/can.png'
import labelImage from '../../assets/images/label.jpg'
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber'
import { useTiming } from '../../hooks/useTiming'
import { CAN_RATIO } from '../../layout/constants'
import type { CanPose, Visibility } from '../../layout/types'

// The can is built once at this size (from Figma), then moved, scaled and rotated.
const WIDTH = 340
const HEIGHT = WIDTH * CAN_RATIO

type CanProps = Visibility & {
  pose: CanPose
  hue?: string | null
  z?: number
  /** Where the soft side shadow sits, in unscaled can coordinates */
  shadow?: 'hero' | 'flavour'
}

const SHADOW_POSITION = {
  hero: 'left-[256px] top-[-56px]',
  flavour: 'left-[300px] top-[-15px]',
}

/**
 * Three layers, as in Figma:
 *  1. a blurred shadow
 *  2. the silver can
 *  3. the label wrap, blended with "color-burn" and clipped to the can shape
 * Sliding the wrap sideways is what makes the can look like it is spinning.
 */
export function Can({ pose, hue, z, shadow = 'flavour', opacity = 1, jump }: CanProps) {
  const timing = useTiming(jump)
  const cx = useAnimatedNumber(pose.cx, timing)
  const cy = useAnimatedNumber(pose.cy, timing)
  const width = useAnimatedNumber(pose.width, timing)
  const rotate = useAnimatedNumber(pose.rotate, timing)
  // Figma interpolates the label position in pixels, so animate pixels and convert
  const labelLeft = useAnimatedNumber(pose.label * pose.width, timing)

  const x = useTransform(cx, (value) => value - WIDTH / 2)
  const y = useTransform(cy, (value) => value - HEIGHT / 2)
  const scale = useTransform(width, (value) => value / WIDTH)
  const labelX = useTransform(() => (labelLeft.get() / width.get()) * WIDTH)

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute top-0 left-0"
      style={{ x, y, scale, rotate, width: WIDTH, height: HEIGHT, zIndex: z }}
      initial={false}
      animate={{ opacity }}
      transition={timing}
    >
      <div className={`absolute h-[915px] w-[89px] rounded-[50%] bg-black blur-[43.6px] ${SHADOW_POSITION[shadow]}`} />
      <div
        className="relative isolate size-full overflow-hidden mask-size-[100%_100%] mask-no-repeat"
        style={{ maskImage: `url(${canImage})` }}
      >
        <img src={canImage} alt="" draggable={false} className="absolute inset-0 size-full" />
        <motion.div
          className="absolute top-[15.5px] left-0 isolate h-[880.5px] w-[1469px] mix-blend-color-burn"
          style={{ x: labelX }}
        >
          <img src={labelImage} alt="" draggable={false} className="size-full max-w-none" />
          {hue && <span className="absolute inset-0 mix-blend-hue" style={{ backgroundColor: hue }} />}
        </motion.div>
      </div>
    </motion.div>
  )
}
