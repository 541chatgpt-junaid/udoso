// Captures real screenshots of the live udoso demo websites (above the fold, desktop 1440 x 900)
// and saves them as 1200 x 750 WebP files in public/images/demos/.
// Run: node scripts/capture-demo-screenshots.mjs   (needs Playwright + network access to the demo hosts)
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import sharp from "sharp";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const demos = [
  { file: "swift-recovery-service", url: "https://swift-recovery-service-phi.vercel.app/" },
  { file: "ym-cars-ltd", url: "https://ym-cars-ltd.vercel.app/" },
  { file: "rs-performance-derby", url: "https://rs-performance-derby.vercel.app/" },
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
for (const d of demos) {
  await page.goto(d.url, { waitUntil: "networkidle", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(4000); // let hero animations and reveal effects settle
  const png = await page.screenshot({ type: "png" });
  const out = `public/images/demos/${d.file}.webp`;
  writeFileSync(out, await sharp(png).resize(1200, 750).webp({ quality: 78, effort: 6 }).toBuffer());
  console.log("saved", out, await page.title());
}
await browser.close();
