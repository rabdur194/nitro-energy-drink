// All artwork lives in /public/assets so it can be swapped without touching code.
const a = (file) => `${import.meta.env.BASE_URL}assets/${file}`;

export const ASSETS = {
  // Keep for backwards-compat only - DO NOT use for product cans.
  // Each flavour now has its own can image below.
  can: a("nitro-green.png"),
  player: a("Hero-image.jpg"),
  wordmark: a("wordmark.svg"),
  headline: a("headline.svg"),
  logo: a("logo.svg"),
};

// Order matches the design, left to right. The centre (green) can is the hero can.
// IMPORTANT: can = the full can PNG exported from Figma (can + lightning + NITRO logo).
// art = only the small name text under the can. Never use art as the can image.
export const FLAVOURS = [
  {
    id: "eng",
    name: "Nitro ENG",
    price: "10.58 $",
    hue: "#ff8000",
    can: a("nitro-eng.png"),
    art: a("name-eng.svg"),
  },
  {
    id: "red",
    name: "Nitro Red",
    price: "11.00 $",
    hue: "#ff0000",
    can: a("nitro-red.png"),
    art: a("name-red.svg"),
  },
  {
    id: "green",
    name: "Nitro Green",
    price: "12.00 $",
    hue: "#c6ff00",
    can: a("nitro-green.png"),
    art: a("name-green.svg"),
  },
  {
    id: "sky",
    name: "Nitro Sky",
    price: "11.00 $",
    hue: "#00b2ff",
    can: a("nitro-sky.png"),
    art: a("name-sky.svg"),
  },
  {
    id: "blue",
    name: "Nitro Blue",
    price: "10.58 $",
    hue: "#0004ff",
    can: a("nitro-blue.png"),
    art: a("name-blue.svg"),
  },
];

export const NAV = [
  { label: "Home", step: 0 },
  { label: "Shop", step: 2 },
  { label: "About", step: 1 },
  { label: "Gallery", step: 2 },
  { label: "Contact", step: 0 },
];
