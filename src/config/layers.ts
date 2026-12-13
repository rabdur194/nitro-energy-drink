import type { Scene } from './content'

export type LayerName =
  | 'wordmark'
  | 'nav'
  | 'actions'
  | 'socials'
  | 'copy'
  | 'centerBase'
  | 'can'
  | 'photo'
  | 'headline'
  | 'products'

/**
 * Stacking order for each scene, bottom to top, taken from the three Figma frames.
 * Figma's Smart Animate uses the order of the frame you are moving to.
 */
export const STACKING: Record<Scene, readonly LayerName[]> = {
  0: ['wordmark', 'nav', 'actions', 'socials', 'copy', 'centerBase', 'can', 'photo', 'headline', 'products'],
  1: ['wordmark', 'socials', 'actions', 'photo', 'copy', 'centerBase', 'can', 'nav', 'headline', 'products'],
  2: ['wordmark', 'socials', 'actions', 'photo', 'copy', 'centerBase', 'can', 'nav', 'headline', 'products'],
}
