# Nitro Energy Drink

An animated, responsive landing page built from the Figma file "3d Animation Energy Drink Website".

**Stack:** React 19, TypeScript, Tailwind CSS 4, Motion, Vite. Frontend only, no backend.

## Run it

You need Node.js 20.19+ or 22.12+ (check with `node -v`).

```bash
npm install
npm run dev        # development server, usually http://localhost:5173
```

```bash
npm run build      # type check + production build into dist/
npm run preview    # serve the production build locally
```

## Controls

| Action | Result |
| --- | --- |
| Click or tap the page | Next scene (1 → 2 → 3 → 1) |
| Scroll, swipe, arrow keys | Next or previous scene |
| Navigation links and buttons | Jump to a scene |

## Folder structure

```
src/
  main.tsx              entry point
  App.tsx               puts the layers on screen
  index.css             Tailwind import and design tokens
  config/
    content.ts          text, prices, flavour colours, nav links
    motion.ts           animation duration and easing
    layers.ts           which layer is on top in each scene
  layout/
    desktop.ts          Figma positions for every scene, scaled to the window
    compact.ts          phone and tablet arrangement
    index.ts            chooses between the two
    constants.ts        design size and can measurements
    types.ts
  components/
    Layer.tsx           an element that animates between scene positions
    can/Can.tsx         the can: shadow, silver body, spinning label
    scene/              wordmark, photo, headline, hero content, products
    navigation/         navbar and mobile menu
    ui/                 button and social icons
  hooks/                window size, scene navigation, animation helpers
  assets/               images and SVG lettering exported from Figma
```

## How it works

There are three scenes, one per Figma frame. Each layout function returns where every
element belongs in the current scene. When the scene changes, `Layer` and `Can` animate
from the old position to the new one with the prototype's settings (2.3s, ease in and out).
The can's "3D" spin is the label image sliding sideways inside a can-shaped mask.

## Common changes

| I want to change... | Edit |
| --- | --- |
| Text, prices, flavour colours | `src/config/content.ts` |
| Animation speed or easing | `src/config/motion.ts` |
| Desktop positions | `src/layout/desktop.ts` |
| Mobile and tablet positions | `src/layout/compact.ts` |
| Brand yellow or font | `@theme` in `src/index.css` |

## Deploy

### 1. Push to GitHub

Create an empty repository on github.com, then run inside this folder:

```bash
git init
git add .
git commit -m "Nitro energy drink landing page"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

### 2a. Vercel

1. Sign in at vercel.com with GitHub.
2. **Add New > Project**, then import the repository.
3. Vercel detects Vite. Build command `npm run build`, output directory `dist`.
4. Click **Deploy**. The URL shown is your live link.

### 2b. Netlify (alternative)

**Add new project > Import an existing project**, pick the repository, set build command
`npm run build` and publish directory `dist`, then deploy.

## Design notes

- Desktop (1024px wide and up, landscape) follows the 1920×1098 Figma frames, scaled to fit.
- Phones and tablets use an adapted arrangement, as the Figma file has no mobile design.
- The nav link spelled "Galleru" in Figma is written "Gallery". The can artwork is unchanged.
- The headline and social lettering are SVG exports, because the Sakana font is not available on the web here.
