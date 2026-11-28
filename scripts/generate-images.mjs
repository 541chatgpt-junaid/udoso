// Generates the 1200 x 630 social share image using only the approved udoso palette
// (#6900AD, #A855F7, #D946EF, #160A2E, #3B0764, white) and the original solid-purple logo.
// Fonts: Plus Jakarta Sans + Inter, loaded from the self-hosted files in src/app/fonts.
// Run: node scripts/generate-images.mjs   (needs Playwright + Chromium available)
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const b64 = (p) => readFileSync(p).toString("base64");
const logo = `data:image/png;base64,${b64("public/images/udoso-logo.png")}`;
const jakarta = `data:font/woff2;base64,${b64("src/app/fonts/plus-jakarta-sans-latin-variable.woff2")}`;
const inter = `data:font/woff2;base64,${b64("src/app/fonts/inter-latin-variable.woff2")}`;

const html = `<!doctype html><html><head><style>
@font-face{font-family:Jakarta;src:url(${jakarta}) format("woff2");font-weight:600 800}
@font-face{font-family:Inter;src:url(${inter}) format("woff2");font-weight:400 600}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;font-family:Inter;background:#fff}
.bar{height:16px;background:linear-gradient(90deg,#6900AD,#A855F7,#D946EF)}
.wrap{position:relative;height:614px;padding:84px 80px;background:color-mix(in srgb,#6900AD 4%,#fff);overflow:hidden}
.glow{position:absolute;right:-180px;top:-140px;width:620px;height:620px;border-radius:50%;filter:blur(70px);
  background:radial-gradient(circle,#D946EF 0%,#A855F7 40%,transparent 70%);opacity:.35}
.badge{position:relative;display:inline-block;margin-top:54px;padding:10px 22px;border-radius:999px;color:#fff;font:700 22px Jakarta;
  background:linear-gradient(90deg,#6900AD,#A855F7)}
h1{position:relative;margin-top:26px;font:800 66px/1.08 Jakarta;color:#160A2E;letter-spacing:-.02em;max-width:940px}
h1 span{background:linear-gradient(90deg,#6900AD,#A855F7,#D946EF);-webkit-background-clip:text;color:transparent}
p{position:relative;margin-top:30px;font:500 25px Inter;color:#3B0764}
</style></head><body><div class="bar"></div><div class="wrap"><div class="glow"></div>
<img src="${logo}" style="position:relative;display:block;height:64px">
<div class="badge">UK Digital Marketing Experts</div>
<h1>Websites, Apps &amp; Ads That <span>Grow UK Businesses</span></h1>
<p>Web development · Mobile apps · SEO · Google Ads · Meta Ads</p>
</div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
const png = await page.screenshot({ type: "png" });
await browser.close();
const out = "public/images/udoso-digital-marketing-agency-uk-og.jpg";
writeFileSync(out, await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toBuffer());
console.log("wrote", out);
