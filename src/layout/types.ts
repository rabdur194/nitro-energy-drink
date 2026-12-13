/** A layer sized by width and height (images). */
export type Box = { x: number; y: number; width: number; height: number }

/** A layer placed by its top-left corner and scaled (text and controls). */
export type Pin = { x: number; y: number; scale: number; width?: number }

export type Visibility = {
  opacity?: number
  /** Move without animating. Used to reposition a layer while nobody can see it. */
  jump?: 'all' | 'y'
}

export type CanPose = {
  /** Centre point of the can on screen */
  cx: number
  cy: number
  /** Width of the upright can. Height follows from CAN_RATIO. */
  width: number
  rotate: number
  /** Left edge of the label wrap, as a multiple of the can width. Changing it spins the can. */
  label: number
}

export type Product = Visibility & {
  can: CanPose
  base: Box
  info: Pin
}

export type SceneLayout = {
  mode: 'desktop' | 'compact'
  /** The area everything is drawn in (and clipped to) */
  frame: Box
  nav: Pin
  wordmark: Box
  photo: Box
  headline: Box
  copy: Pin & Visibility
  actions: Pin & Visibility
  socials: Pin & Visibility
  heroCan: CanPose
  products: Product[]
}
