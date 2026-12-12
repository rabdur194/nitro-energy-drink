import { motion } from 'motion/react'
import { ASSETS } from '../data.js'
import { useTransition } from '../transition.js'

// The can is drawn once at the Figma size (340 x 896) and then scaled.
const W = 340
const H = 896
const LABEL_W = W * 4.322

/**
 * Layers: base can, then the label wrap (color-burn), both clipped to the can shape.
 * Sliding the wrap sideways is what makes the can look like it is spinning.
 * `hue` recolours the same artwork for the other flavours.
 */
export default function Can({ pose, hue, opacity = 1, transition: override }) {
  const transition = useTransition(override)
  return (
    <motion.div
      className="can"
      initial={false}
      animate={{
        x: pose.cx - W / 2,
        y: pose.cy - H / 2,
        scale: pose.width / W,
        rotate: pose.rotate,
        opacity,
      }}
      transition={transition}
      style={{ width: W, height: H }}
    >
      <div className="can-body" style={{ maskImage: `url(${ASSETS.can})`, WebkitMaskImage: `url(${ASSETS.can})` }}>
        <img className="can-base" src={ASSETS.can} alt="" draggable="false" />
        <motion.div
          className="can-wrap"
          initial={false}
          animate={{ x: pose.label * W }}
          transition={transition}
          style={{ width: LABEL_W }}
        >
          <img src={ASSETS.label} alt="" draggable="false" />
          {hue && <span style={{ background: hue }} />}
        </motion.div>
      </div>
    </motion.div>
  )
}
