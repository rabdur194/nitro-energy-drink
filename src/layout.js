// Returns where every layer sits for a given step and viewport size.
// Desktop uses the exact Figma coordinates (1920 x 1098) scaled to fit.
export const RATIO = 2.6364; // can height / width

const JUMP = { duration: 0 }; // reposition while invisible, without sliding

export const isDesktop = (w, h) => w >= 1024 && w / h >= 1.25;

export function getLayout(step, w, h) {
  return isDesktop(w, h) ? desktop(step, w, h) : compact(step, w, h);
}

function desktop(step, vw, vh) {
  const s = Math.min(vw / 1920, vh / 1098);
  const ox = (vw - 1920 * s) / 2;
  const oy = (vh - 1098 * s) / 2;
  const box = (x, y, width, height) => ({
    x: ox + x * s,
    y: oy + y * s,
    width: width * s,
    height: height * s,
  });
  const dom = (x, y) => ({ x: ox + x * s, y: oy + y * s, scale: s });
  const can = (cx, cy, width, rotate, label) => ({
    cx: ox + cx * s,
    cy: oy + cy * s,
    width: width * s,
    rotate,
    label,
  });
  const at = (values) => values[step];

  const slots = [
    {
      cx: 204,
      top: 392,
      width: 167.655,
      info: [123, 880],
      shadow: [125, 818.6, 169, 25.5],
    },
    {
      cx: 566,
      top: 312,
      width: 198,
      info: [496, 880],
      shadow: [462, 815, 217, 32.75],
    },
    {
      cx: 960,
      top: 203,
      width: 256.62,
      info: [880, 915],
      shadow: [828, 852, 265, 40],
    },
    {
      cx: 1387,
      top: 312,
      width: 198,
      info: [1303, 880],
      shadow: [1282, 815, 217, 32.75],
    },
    {
      cx: 1718,
      top: 392,
      width: 167.655,
      info: [1634, 880],
      shadow: [1633, 818.6, 169, 25.5],
    },
  ];

  return {
    mode: "desktop",
    nav: dom(88, 32),
    wordmark: box(109, at([299, -771, -771]), 1758, 398),
    photo: box(64, at([1301, 122, -1181]), 884, 920),
    headline: box(1269, at([1454, 232, -1028]), 563, 649),
    body: dom(88, at([892, -178, -178])),
    cta: {
      ...dom(787, at([898, -417, 898])),
      opacity: at([1, 1, 0]),
      transition: step === 2 ? { y: JUMP } : undefined,
    },
    social: dom(1569, at([894, -176, -176])),
    can: at([
      can(960, 487.9, 339.86, 90, -0.276),
      can(960, 571, 564.41, 90, -2.953),
      can(960, 541.3, 256.62, 0, -1.635),
    ]),
    products: slots.map((p) => {
      const drop = step === 1 ? 1071 : 0;
      const height = p.width * RATIO;
      const [sx, sy, sw, sh] = p.shadow;
      const [ix, iy] = p.info;
      return {
        can: can(p.cx, p.top + height / 2 + drop, p.width, 0, -1.662),
        shadow: box(sx, sy + drop, sw, sh),
        info: { ...dom(ix, iy + drop), width: 168 },
        opacity: step === 0 ? 0 : 1,
        transition: step === 1 ? { default: JUMP } : undefined,
      };
    }),
  };
}

function compact(step, w, h) {
  const wide = w > h;
  const at = (values) => values[step];
  const can = (cx, cy, length, rotate, label) => ({
    cx,
    cy,
    width: length / RATIO,
    rotate,
    label,
  });
  const center = (width, height, cx, y) => ({
    x: cx - width / 2,
    y,
    width,
    height,
  });

  // Step 1 - hero
  const wmW = Math.min(w * 0.94, h * 1.5);
  const wmH = wmW * (398 / 1758);
  const heroY = h * (wide ? 0.4 : 0.43);
  // Portrait screens lift the word above the can so it stays readable
  const wordY = wide ? heroY : h * 0.27;

  // Step 2 - story
  const hlH = wide ? h * 0.7 : Math.min(h * 0.34, w * 0.75);
  const hlW = hlH * (563 / 649);

  // Step 3 - products
  const bigW = wide
    ? Math.min(w * 0.13, (h * 0.52) / RATIO)
    : Math.min(w * 0.34, (h * 0.34) / RATIO);
  const smallW = wide ? bigW * 0.77 : Math.min(w * 0.17, (h * 0.19) / RATIO);
  const bigBottom = wide ? h * 0.74 : h * 0.14 + bigW * RATIO;
  const smallBottom = wide ? h * 0.72 : h * 0.86;

  const colX = wide
    ? [0.1, 0.29, 0.5, 0.71, 0.9]
    : [0.14, 0.38, 0.5, 0.62, 0.86];
  const infoW = wide ? w * 0.18 : w * 0.24;

  return {
    mode: "compact",
    wide,
    nav: { x: 0, y: 0, scale: 1 },
    wordmark: center(
      wmW,
      wmH,
      w / 2,
      at([wordY - wmH / 2, -wmH - 80, -wmH - 80]),
    ),
    photo: wide
      ? { x: 16, y: at([h + 60, 72, -h]), width: w * 0.52, height: h - 88 }
      : { x: 16, y: at([h + 60, 76, -h]), width: w - 32, height: h * 0.52 },
    headline: {
      x: wide ? w - hlW - 20 : (w - hlW) / 2,
      y: at([h + 100, wide ? h * 0.18 : h * 0.62, -hlH - 80]),
      width: hlW,
      height: hlH,
    },
    body: {
      x: w / 2 - Math.min(w - 32, 420) / 2,
      y: at([h * 0.64, -120, -120]),
      width: Math.min(w - 32, 420),
      scale: 1,
    },
    cta: {
      x: w / 2 - 148,
      y: at([h * (wide ? 0.69 : 0.76), -120, h * (wide ? 0.69 : 0.76)]),
      scale: 1,
      opacity: at([1, 1, 0]),
      transition: step === 2 ? { y: JUMP } : undefined,
    },
    social: { x: w / 2 - 108, y: at([h * 0.87, -120, -120]), scale: 1 },
    can: at([
      can(w / 2, heroY, wide ? wmW * 0.52 : w * 0.88, 90, -0.276),
      wide
        ? can(w * 0.44, h * 0.54, w * 0.72, 90, -2.953)
        : can(w / 2, h * 0.42, w * 1.08, 90, -2.953),
      can(w / 2, bigBottom - (bigW * RATIO) / 2, bigW * RATIO, 0, -1.635),
    ]),
    products: colX.map((fx, i) => {
      const big = i === 2;
      const width = big ? bigW : smallW;
      const bottom = big ? bigBottom : smallBottom;
      const drop = step === 1 ? h : 0;
      const cx = fx * w;
      const col = !wide && !big ? [0.125, 0.375, 0, 0.625, 0.875][i] * w : cx;
      const iw = !wide && big ? 168 : infoW;
      return {
        can: can(
          wide ? cx : col,
          bottom - (width * RATIO) / 2 + drop,
          width * RATIO,
          0,
          -1.662,
        ),
        shadow: center(
          width * 1.05,
          width * 0.15,
          wide ? cx : col,
          bottom - width * 0.06 + drop,
        ),
        info: {
          x: (wide ? cx : col) - iw / 2,
          y: bottom + 12 + drop,
          width: iw,
          scale: 1,
        },
        opacity: step === 0 ? 0 : 1,
        transition: step === 1 ? { default: JUMP } : undefined,
      };
    }),
  };
}
