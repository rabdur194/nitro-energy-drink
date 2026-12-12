import { writeFileSync } from "node:fs";
import { chromium } from "playwright";
const out = "public/assets/";
const text = (w, h, lines, size, fill = "#e0e600") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${lines
    .map(
      (l, i) =>
        `<text x="0" y="${(h / lines.length) * (i + 0.9)}" textLength="${w * (l.length / Math.max(...lines.map((x) => x.length)))}" lengthAdjust="spacingAndGlyphs" font-family="Arial Black, Arial" font-style="italic" font-weight="900" font-size="${size}" fill="${fill}">${l}</text>`,
    )
    .join("")}</svg>`;
writeFileSync(out + "wordmark.svg", text(1758, 398, ["NITRO"], 500));
writeFileSync(
  out + "headline.svg",
  text(563, 649, ["SINCE", "2002", "PROD", "UCING"], 170),
);
writeFileSync(out + "logo.svg", text(72, 16, ["NITRO"], 20));
for (const [id, name] of [
  ["eng", "NITRO ENG"],
  ["red", "NITRO RED"],
  ["green", "NITRO GREEN"],
  ["sky", "NITRO SKY"],
  ["blue", "NITRO BLUE"],
])
  writeFileSync(
    out + `name-${id}.svg`,
    text(name.length * 15, 20, [name], 24, "#fff"),
  );

const browser = await chromium.launch();
const page = await browser.newPage();
const shot = async (file, w, h, html) => {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(
    `<body style="margin:0;background:transparent">${html}</body>`,
  );
  await page.screenshot({ path: out + file, omitBackground: true });
};
await shot(
  "nitro-green.png",
  340,
  896,
  `<svg width="340" height="896"><path d="M60 8H280L285 40Q340 90 340 140V840L290 890Q170 900 50 890L0 840V140Q0 90 55 40Z" fill="#e4e4e4"/><rect x="60" y="0" width="220" height="24" fill="#aaa"/></svg>`,
);
// await shot(
//   "label.png",
//   1469,
//   880,
//   `<svg width="1469" height="880" style="background:#fff">${[0, 1, 2, 3, 4].map((i) => `<g transform="translate(${i * 340},0)"><rect width="340" height="880" fill="#000"/><path d="M230 130L80 470H180L100 730L280 380H180Z" fill="#e0e600"/><text x="170" y="810" text-anchor="middle" font-family="Arial Black" font-style="italic" font-size="80" fill="#fff">NITRO</text></g>`).join("")}</svg>`,
// );
await shot(
  "Hero-image.jpg",
  884,
  920,
  `<div style="width:884px;height:920px;background:linear-gradient(160deg,#555,#181818)"></div>`,
);
await browser.close();
