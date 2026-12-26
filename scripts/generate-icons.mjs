// Generates every app icon from the vector logo, each rendered straight at its
// final pixel size so nothing is ever scaled up or resampled.
// Run with: npm run icons
import { writeFileSync } from "node:fs";
import sharp from "sharp";

// The R is built from three rounded "cards", echoing the hero's dark, terracotta and stone cards.
const MARK = `
    <rect x="136" y="112" width="84" height="288" rx="22" fill="#ffffff"/>
    <path d="M256 112 H300 A76 76 0 0 1 300 264 H256 A20 20 0 0 1 236 244 V132 A20 20 0 0 1 256 112 Z" fill="#C4714A"/>
    <path d="M251 280 H306 A20 20 0 0 1 322 288 L389 382 A12 12 0 0 1 379 400 H323 A20 20 0 0 1 307 392 L241 298 A12 12 0 0 1 251 280 Z" fill="#E2DED7"/>`;

// The mark's bounding box centre is (262.5, 256); this recentres it and scales it on the 512 grid.
const logo = ({ size = 512, scale = 1, radius = 0 } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="${radius}" fill="#1e1e1c"/>
  <g transform="translate(256 256) scale(${scale}) translate(-262.5 -256)">${MARK}
  </g>
</svg>
`;

const icons = [
  // Home screen icons are full-bleed squares; Android and iOS apply their own masks.
  { file: "public/icons/icon-192.png", size: 192 },
  { file: "public/icons/icon-512.png", size: 512 },
  // Maskable icons can be cropped to a circle, so the mark shrinks into the safe zone.
  { file: "public/icons/icon-maskable-512.png", size: 512, scale: 0.82 },
  { file: "src/app/apple-icon.png", size: 180, scale: 1.08 },
  // The browser tab icon isn't masked, so it gets its own rounded corners and a bigger mark.
  { file: "src/app/icon.png", size: 96, scale: 1.15, radius: 112 },
  // Large exports for sharing the logo elsewhere (profiles, decks, print).
  { file: "public/icons/logo-1024.png", size: 1024, radius: 112 },
  { file: "public/icons/logo-2048.png", size: 2048, radius: 112 },
];

// Master artwork: a vector, so it stays sharp at any size.
writeFileSync("public/icons/logo.svg", logo({ radius: 112 }));

for (const { file, size, ...options } of icons) {
  // The SVG declares the target width and height, so it is rasterised at exactly that size.
  await sharp(Buffer.from(logo({ size, ...options })))
    .png({ compressionLevel: 9 })
    .toFile(file);
  const { width, height } = await sharp(file).metadata();
  console.log(`${file} ${width}x${height}`);
}
