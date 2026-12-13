import nameBlue from '../assets/brand/name-blue.svg'
import nameEng from '../assets/brand/name-eng.svg'
import nameGreen from '../assets/brand/name-green.svg'
import nameRed from '../assets/brand/name-red.svg'
import nameSky from '../assets/brand/name-sky.svg'

/** 0 = hero, 1 = brand story, 2 = flavours */
export type Scene = 0 | 1 | 2
export const SCENE_COUNT = 3

export type Flavour = {
  id: 'eng' | 'red' | 'green' | 'sky' | 'blue'
  name: string
  nameArt: string
  price: string
  /** Colour blended over the green artwork. The green (centre) can has none. */
  hue: string | null
}

/** Listed left to right, as in the design. */
export const FLAVOURS: Flavour[] = [
  { id: 'eng', name: 'Nitro ENG', nameArt: nameEng, price: '10.58 $', hue: '#ff8000' },
  { id: 'red', name: 'Nitro Red', nameArt: nameRed, price: '11.00 $', hue: '#ff0000' },
  { id: 'green', name: 'Nitro Green', nameArt: nameGreen, price: '12.00 $', hue: null },
  { id: 'sky', name: 'Nitro Sky', nameArt: nameSky, price: '11.00 $', hue: '#00b2ff' },
  { id: 'blue', name: 'Nitro Blue', nameArt: nameBlue, price: '10.58 $', hue: '#0004ff' },
]

export const NAV_LINKS: { label: string; scene: Scene }[] = [
  { label: 'Home', scene: 0 },
  { label: 'Shop', scene: 2 },
  { label: 'About', scene: 1 },
  { label: 'Gallery', scene: 2 },
  { label: 'Contact', scene: 0 },
]

export const BODY_COPY =
  'Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac.'
