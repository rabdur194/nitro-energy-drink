import type { Scene } from '../config/content'
import { CAN_RATIO, FLAVOUR_LABEL, HERO_LABEL } from './constants'
import type { Box, CanPose, SceneLayout } from './types'

/** Phones, tablets and narrow windows: the same scenes, rearranged. */
export function compactLayout(scene: Scene, w: number, h: number): SceneLayout {
  const landscape = w > h
  const short = h < 500
  const at = <T,>(values: [T, T, T]) => values[scene]
  const centred = (width: number, height: number, cx: number, y: number): Box => ({
    x: cx - width / 2,
    y,
    width,
    height,
  })
  const can = (cx: number, cy: number, length: number, rotate: number, label: number): CanPose => ({
    cx,
    cy,
    width: length / CAN_RATIO,
    rotate,
    label,
  })
  const pin = (x: number, y: number, width?: number) => ({ x, y, width, scale: 1 })

  // Hero
  const wordWidth = Math.min(w * 0.94, h * 1.5)
  const wordHeight = wordWidth * (398 / 1760)
  const heroY = h * (landscape ? 0.4 : 0.43)
  // Portrait screens lift the word above the can so it stays readable
  const wordY = landscape ? heroY : h * 0.27

  // Story
  const headHeight = landscape ? h * 0.7 : Math.min(h * 0.32, w * 0.75)
  const headWidth = headHeight * (570 / 646)

  // Flavours: five in a row when wide, one large over four small when tall
  const bigWidth = landscape
    ? Math.min(w * 0.13, (h * 0.5) / CAN_RATIO)
    : Math.min(w * 0.34, (h * 0.34) / CAN_RATIO)
  const smallWidth = landscape ? bigWidth * 0.77 : Math.min(w * 0.17, (h * 0.19) / CAN_RATIO)
  const bigBottom = landscape ? h * 0.72 : h * 0.14 + bigWidth * CAN_RATIO
  const smallBottom = landscape ? h * 0.7 : h * 0.84
  const columns = landscape ? [0.1, 0.29, 0.5, 0.71, 0.9] : [0.125, 0.375, 0.5, 0.625, 0.875]

  const copyWidth = Math.min(w - 32, 440)

  return {
    mode: 'compact',
    frame: { x: 0, y: 0, width: w, height: h },
    nav: pin(0, 0, w),
    wordmark: centred(wordWidth, wordHeight, w / 2, at([wordY - wordHeight / 2, -h, -h])),
    photo: {
      x: 16,
      y: at([h * 1.1, 76, -h]),
      width: landscape ? w * 0.52 : w - 32,
      height: landscape ? h - 92 : h * 0.52,
    },
    headline: {
      x: landscape ? w - headWidth - 24 : (w - headWidth) / 2,
      y: at([h * 1.2, landscape ? h * 0.2 : h * 0.63, -h]),
      width: headWidth,
      height: headHeight,
    },
    copy: { ...pin((w - copyWidth) / 2, at([h * (h < 600 ? 0.62 : 0.64), -h, -h]), copyWidth), opacity: short ? 0 : 1 },
    actions: {
      ...pin((w - 296) / 2, at([h * (landscape ? 0.68 : 0.75), -h, -h])),
      opacity: at([1, 1, 0]),
    },
    socials: pin((w - 216) / 2, at([h - (short ? 54 : 84), -h, -h])),
    heroCan: at([
      can(w / 2, heroY, landscape ? wordWidth * 0.52 : w * 0.88, 90, HERO_LABEL[0]),
      can(w * (landscape ? 0.44 : 0.5), h * (landscape ? 0.54 : 0.42), w * (landscape ? 0.72 : 1.08), 90, HERO_LABEL[1]),
      can(w / 2, bigBottom - (bigWidth * CAN_RATIO) / 2, bigWidth * CAN_RATIO, 0, HERO_LABEL[2]),
    ]),
    products: columns.map((column, i) => {
      const big = i === 2
      const width = big ? bigWidth : smallWidth
      const bottom = (big ? bigBottom : smallBottom) + (scene === 1 ? h : 0)
      const cx = column * w
      const infoWidth = landscape ? w * 0.19 : big ? 168 : w * 0.24
      return {
        can: can(cx, bottom - (width * CAN_RATIO) / 2, width * CAN_RATIO, 0, FLAVOUR_LABEL),
        base: centred(width * 1.03, width * 0.15, cx, bottom - width * 0.08),
        info: pin(cx - infoWidth / 2, bottom + 10, infoWidth),
        opacity: scene === 0 ? 0 : 1,
        jump: scene === 1 ? 'all' : undefined,
      }
    }),
  }
}
