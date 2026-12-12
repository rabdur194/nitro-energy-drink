# Nitro Energy Drink — animated landing page

React + Vite implementation of the "3D Animation Energy Drink Website" Figma design.

## Run locally
    npm install
    npm run dev      # development
    npm run build    # production build in dist/

## Features
- Three animated scenes: hero, brand story, flavours (2.3s ease-in-out, as in the Figma prototype)
- Can "spin" effect: the label slides inside a masked can shape (CSS only, no 3D library)
- One artwork recoloured for five flavours with `mix-blend-mode`
- Responsive desktop, tablet, mobile and landscape-phone layouts
- Click, keyboard (arrows / Enter / Space), swipe and navigation links
- Respects the reduced-motion setting

## Structure
- `src/layout.js` — position of every layer for each scene and screen size
- `src/components/` — `Can`, `Navbar`
- `src/data.js` — flavours, navigation and asset paths
- `public/assets/` — artwork

## Deploy
Import the repository into Vercel or Netlify. Build command `npm run build`, output folder `dist`.
