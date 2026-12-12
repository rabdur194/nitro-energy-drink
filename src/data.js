// All artwork lives in /public/assets so it can be swapped without touching code.
const a = (file) => `${import.meta.env.BASE_URL}assets/${file}`

export const ASSETS = {
  can: a('can.png'),
  label: a('label.png'),
  player: a('player.png'),
  wordmark: a('wordmark.svg'),
  headline: a('headline.svg'),
  logo: a('logo.svg'),
}

// Order matches the design, left to right. The centre (green) can is the hero can.
export const FLAVOURS = [
  { id: 'eng', name: 'Nitro ENG', price: '10.58 $', hue: '#ff8000', art: a('name-eng.svg') },
  { id: 'red', name: 'Nitro Red', price: '11.00 $', hue: '#ff0000', art: a('name-red.svg') },
  { id: 'green', name: 'Nitro Green', price: '12.00 $', hue: null, art: a('name-green.svg') },
  { id: 'sky', name: 'Nitro Sky', price: '11.00 $', hue: '#00b2ff', art: a('name-sky.svg') },
  { id: 'blue', name: 'Nitro Blue', price: '10.58 $', hue: '#0004ff', art: a('name-blue.svg') },
]

export const NAV = [
  { label: 'Home', step: 0 },
  { label: 'Shop', step: 2 },
  { label: 'About', step: 1 },
  { label: 'Gallery', step: 2 },
  { label: 'Contact', step: 0 },
]
