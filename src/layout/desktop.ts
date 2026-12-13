import type { Scene } from '../config/content'
import { CAN_RATIO, DESIGN, FLAVOUR_LABEL, HERO_LABEL } from './constants'
import type { Box, CanPose, Pin, SceneLayout } from './types'

/** Flavour row in scene 3, in Figma coordinates */
const ROW = [
  { cx: 204.1, top: 392, width: 167.655, info: [123, 880], base: [125, 818.6, 169, 25.5] },
  { cx: 566.1, top: 312, width: 198, info: [496, 880], base: [462, 815, 217, 32.75] },
  { cx: 960, top: 203, width: 256.62, info: [880, 915], base: [828, 852, 265, 40] },
  { cx: 1387, top: 312, width: 198, info: [1303, 880], base: [1282, 815, 217, 32.75] },
  { cx: 1718, top: 392, width: 167.655, info: [1634, 880], base: [1633, 818.6, 169, 25.5] },
] as const

/** How far below its place the flavour row waits during scene 2 */
const ROW_DROP = 1071

/** The exact Figma positions, scaled to fit the window. */
export function desktopLayout(scene: Scene, vw: number, vh: number): SceneLayout {
  const s = Math.min(vw / DESIGN.width, vh / DESIGN.height)
  const box = (x: number, y: number, width: number, height: number): Box => ({
    x: x * s,
    y: y * s,
    width: width * s,
    height: height * s,
  })
  const pin = (x: number, y: number): Pin => ({ x: x * s, y: y * s, scale: s })
  const can = (cx: number, cy: number, width: number, rotate: number, label: number): CanPose => ({
    cx: cx * s,
    cy: cy * s,
    width: width * s,
    rotate,
    label,
  })
  /** Pick the value for the current scene */
  const at = <T,>(values: [T, T, T]) => values[scene]

  return {
    mode: 'desktop',
    frame: {
      x: (vw - DESIGN.width * s) / 2,
      y: (vh - DESIGN.height * s) / 2,
      width: DESIGN.width * s,
      height: DESIGN.height * s,
    },
    nav: pin(88, 32),
    wordmark: box(80 + 29, at([299, -771, -771]), 1760, 398),
    photo: box(64, at([1301, 122, -1181]), 884, 920),
    headline: box(1268, at([1454, 232, -1028]), 570, 646),
    copy: pin(88, at([892, -178, -178])),
    actions: {
      ...pin(787, at([898, -417, -417])),
      opacity: at([1, 1, 0]),
    },
    socials: pin(1569, at([894, -176, -176])),
    heroCan: at([
      can(960, 487.9, 339.862, 90, HERO_LABEL[0]),
      can(960, 571, 564.414, 90, HERO_LABEL[1]),
      can(960, 541.3, 256.621, 0, HERO_LABEL[2]),
    ]),
    products: ROW.map((item) => {
      const drop = scene === 1 ? ROW_DROP : 0
      const [bx, by, bw, bh] = item.base
      return {
        can: can(item.cx, item.top + (item.width * CAN_RATIO) / 2 + drop, item.width, 0, FLAVOUR_LABEL),
        base: box(bx, by + drop, bw, bh),
        info: { ...pin(item.info[0], item.info[1] + drop), width: 168 },
        opacity: scene === 0 ? 0 : 1,
        jump: scene === 1 ? 'all' : undefined,
      }
    }),
  }
}
