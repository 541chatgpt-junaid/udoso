// Generates the social share image (JPG). The page photos now come from
// scripts/fetch-photos.mjs; the illustration templates below are kept as a fallback
// (run with --illustrations to regenerate them instead of the photos).
// Visuals are abstract UI drawings: no statistics, ratings, prices or claims.
// Run: node scripts/generate-images.mjs   (needs Playwright + Chromium available)
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const logoWhite = "data:image/png;base64," + readFileSync("public/images/udoso-logo-white.png").toString("base64");
const fonts = `<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">`;
const base = `*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;overflow:hidden}
.h{font-family:'Plus Jakarta Sans',sans-serif}
.light{width:100vw;height:100vh;background:radial-gradient(circle at 15% 20%,#efe4fb 0,transparent 45%),radial-gradient(circle at 85% 85%,#fbe4fb 0,transparent 45%),#f7f5fb;position:relative}
.card{background:#fff;border-radius:22px;box-shadow:0 30px 60px -20px rgba(59,7,100,.25),0 0 0 1px rgba(105,0,173,.08)}
.grad{background:linear-gradient(135deg,#6900AD,#A855F7,#D946EF)}
.bar{border-radius:8px;background:#ece6f5}
.pill{border-radius:999px}
.dots{display:flex;gap:8px;padding:16px 20px;border-bottom:1px solid #f0ebf7}.dots i{width:12px;height:12px;border-radius:50%;background:#e4dcef;display:block}`;
const page = (body, css = "") => `<!doctype html><html><head>${fonts}<style>${base}${css}</style></head><body>${body}</body></html>`;

const chart = (w, h, stroke = "#A855F7") => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="lg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${stroke}" stop-opacity=".35"/><stop offset="1" stop-color="${stroke}" stop-opacity="0"/></linearGradient><linearGradient id="ls" x1="0" x2="1"><stop offset="0" stop-color="#6900AD"/><stop offset=".5" stop-color="#A855F7"/><stop offset="1" stop-color="#D946EF"/></linearGradient></defs>
<path d="M0 ${h*.85} C ${w*.15} ${h*.8}, ${w*.25} ${h*.7}, ${w*.38} ${h*.66} S ${w*.6} ${h*.5}, ${w*.72} ${h*.38} S ${w*.9} ${h*.15}, ${w} ${h*.08} L ${w} ${h} L 0 ${h} Z" fill="url(#lg)"/>
<path d="M0 ${h*.85} C ${w*.15} ${h*.8}, ${w*.25} ${h*.7}, ${w*.38} ${h*.66} S ${w*.6} ${h*.5}, ${w*.72} ${h*.38} S ${w*.9} ${h*.15}, ${w} ${h*.08}" fill="none" stroke="url(#ls)" stroke-width="6" stroke-linecap="round"/></svg>`;

const images = {
  "udoso-digital-marketing-agency-uk-hero": { w: 1600, h: 1000, html: page(`
<div style="width:1600px;height:1000px;background:linear-gradient(135deg,#160A2E,#3B0764);position:relative;overflow:hidden">
 <div style="position:absolute;width:700px;height:700px;border-radius:50%;background:radial-gradient(#A855F7,transparent 65%);opacity:.35;right:-120px;top:-160px"></div>
 <div style="position:absolute;width:600px;height:600px;border-radius:50%;background:radial-gradient(#D946EF,transparent 65%);opacity:.22;left:-120px;bottom:-200px"></div>
 <div class="card" style="position:absolute;left:120px;top:130px;width:1100px;height:720px;overflow:hidden">
  <div class="dots"><i></i><i></i><i></i><div class="bar" style="margin-left:24px;width:420px;height:14px"></div></div>
  <div style="display:flex;height:100%">
   <div style="width:210px;padding:28px 22px;border-right:1px solid #f0ebf7;display:flex;flex-direction:column;gap:18px">
    <div class="grad pill" style="height:34px;width:150px"></div>${[120,140,100,130,110].map(w=>`<div class="bar" style="height:14px;width:${w}px"></div>`).join("")}
   </div>
   <div style="flex:1;padding:30px;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:min-content;gap:22px">
    ${["Calls","Leads","Sales"].map((t,i)=>`<div style="border:1px solid #f0ebf7;border-radius:16px;padding:20px"><div class="h" style="font-weight:700;color:#3B0764;font-size:22px">${t}</div><div style="display:flex;align-items:flex-end;gap:8px;height:70px;margin-top:14px">${[30,42,38,55,62,74].map((v,j)=>`<div style="flex:1;height:${v-i*4+j}%;border-radius:6px;background:${j===5?"linear-gradient(#A855F7,#6900AD)":"#ece6f5"}"></div>`).join("")}</div></div>`).join("")}
    <div style="grid-column:span 3;border:1px solid #f0ebf7;border-radius:16px;padding:24px 24px 0;height:330px;overflow:hidden"><div style="display:flex;justify-content:space-between;align-items:center"><div class="h" style="font-weight:700;color:#3B0764;font-size:22px">Online growth</div><div style="display:flex;gap:10px"><div class="bar pill" style="width:70px;height:26px"></div><div class="grad pill" style="width:70px;height:26px"></div></div></div><div style="margin-top:20px">${chart(780,250)}</div></div>
   </div>
  </div>
 </div>
 <div class="card" style="position:absolute;right:110px;top:300px;width:300px;height:600px;border-radius:40px;padding:16px;background:#fff">
  <div style="border-radius:28px;height:100%;background:#f7f5fb;overflow:hidden;padding:22px">
   <div class="bar pill" style="width:80px;height:10px;margin:0 auto 22px"></div>
   <div class="grad" style="border-radius:18px;height:150px"></div>
   <div class="bar" style="height:16px;width:80%;margin-top:22px"></div><div class="bar" style="height:12px;width:60%;margin-top:12px"></div>
   <div style="display:grid;gap:12px;margin-top:26px">${["Call us","WhatsApp","Get a quote"].map((t,i)=>`<div class="pill h" style="height:46px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:16px;${i===2?"background:#6900AD;color:#fff":"background:#fff;color:#6900AD;border:2px solid #e4d4f7"}">${t}</div>`).join("")}</div>
  </div>
 </div>
</div>`) },

  "web-development-services-uk": { w: 1200, h: 800, html: page(`<div class="light">
 <div class="card" style="position:absolute;left:90px;top:110px;width:820px;height:520px;overflow:hidden;border:14px solid #1f1235;border-radius:26px">
  <div class="dots"><i></i><i></i><i></i></div>
  <div style="padding:26px 34px"><div style="display:flex;justify-content:space-between;align-items:center"><div class="grad pill" style="width:110px;height:22px"></div><div style="display:flex;gap:18px">${[60,70,55].map(w=>`<div class="bar" style="width:${w}px;height:10px"></div>`).join("")}</div></div>
   <div style="margin-top:44px;display:flex;gap:36px"><div style="flex:1"><div class="h" style="font-size:38px;font-weight:800;color:#160A2E;line-height:1.15">Your business,<br>online and ready</div><div class="bar" style="height:12px;width:90%;margin-top:20px"></div><div class="bar" style="height:12px;width:70%;margin-top:10px"></div>
   <div style="display:flex;gap:12px;margin-top:28px"><div class="pill h" style="background:#6900AD;color:#fff;padding:13px 24px;font-weight:700">Call now</div><div class="pill h" style="border:2px solid #d9c6f2;color:#6900AD;padding:11px 24px;font-weight:700">Contact us</div></div></div>
   <div class="grad" style="width:270px;height:230px;border-radius:20px;opacity:.9"></div></div></div>
 </div>
 <div style="position:absolute;left:60px;top:630px;width:880px;height:26px;border-radius:0 0 30px 30px;background:#2a1a45"></div>
 <div class="card" style="position:absolute;right:110px;top:220px;width:230px;height:460px;border-radius:34px;border:10px solid #1f1235;overflow:hidden;padding:20px">
  <div class="grad pill" style="width:70px;height:14px"></div><div class="h" style="font-size:22px;font-weight:800;color:#160A2E;margin-top:24px;line-height:1.2">Your business, online</div><div class="bar" style="height:10px;margin-top:16px"></div><div class="bar" style="height:10px;width:70%;margin-top:8px"></div>
  <div class="grad" style="height:110px;border-radius:14px;margin-top:20px"></div>
  <div class="pill h" style="background:#6900AD;color:#fff;text-align:center;padding:11px;font-weight:700;margin-top:20px;font-size:14px">Call now</div>
  <div class="pill h" style="background:#e9f9ef;color:#126b34;text-align:center;padding:11px;font-weight:700;margin-top:10px;font-size:14px">WhatsApp</div>
 </div></div>`) },

  "mobile-app-development-uk": { w: 1200, h: 800, html: page(`<div class="light">
 ${[{x:250,t:"Book a time",k:"cal"},{x:650,t:"Your order",k:"list"}].map(p=>`<div class="card" style="position:absolute;left:${p.x}px;top:${p.k==="cal"?90:150}px;width:300px;height:600px;border-radius:44px;border:12px solid #1f1235;overflow:hidden;padding:26px">
  <div class="bar pill" style="width:80px;height:10px;margin:0 auto 26px"></div>
  <div class="h" style="font-size:26px;font-weight:800;color:#160A2E">${p.t}</div>
  ${p.k==="cal"?`<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:8px;margin-top:24px">${Array.from({length:28},(_,i)=>`<div style="height:28px;border-radius:8px;${i===17?"background:#6900AD":"background:#f2edf8"}"></div>`).join("")}</div>
  <div style="display:grid;gap:10px;margin-top:24px">${["09:30","11:00","14:30"].map((t,i)=>`<div class="pill" style="padding:12px 18px;font-weight:600;${i===1?"background:#f3e8ff;color:#6900AD;border:2px solid #A855F7":"background:#f7f5fb;color:#3f3a4f"}">${t}</div>`).join("")}</div>`
  :`<div style="display:grid;gap:14px;margin-top:24px">${[0,1,2].map(i=>`<div style="display:flex;gap:14px;align-items:center;padding:12px;border:1px solid #f0ebf7;border-radius:16px"><div class="grad" style="width:54px;height:54px;border-radius:12px;opacity:${1-i*.2}"></div><div style="flex:1"><div class="bar" style="height:12px;width:80%"></div><div class="bar" style="height:10px;width:50%;margin-top:8px"></div></div></div>`).join("")}</div>`}
  <div class="pill h" style="position:absolute;left:26px;right:26px;bottom:30px;background:#6900AD;color:#fff;text-align:center;padding:15px;font-weight:700">${p.k==="cal"?"Confirm booking":"Place order"}</div>
 </div>`).join("")}
 <div class="pill h" style="position:absolute;left:110px;top:560px;background:#fff;color:#3B0764;padding:14px 26px;font-weight:700;box-shadow:0 10px 30px rgba(59,7,100,.15)">iOS</div>
 <div class="pill h" style="position:absolute;right:100px;top:200px;background:#fff;color:#3B0764;padding:14px 26px;font-weight:700;box-shadow:0 10px 30px rgba(59,7,100,.15)">Android</div>
 </div>`) },

  "seo-services-uk-google-growth": { w: 1200, h: 800, html: page(`<div class="light">
 <div class="card" style="position:absolute;left:90px;top:90px;width:640px;height:620px;padding:34px">
  <div class="pill" style="border:2px solid #e4d4f7;padding:16px 24px;display:flex;align-items:center;gap:14px"><svg width="24" height="24" fill="none" stroke="#6900AD" stroke-width="2.5"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><span style="font-size:20px;color:#3f3a4f">plumber near me</span></div>
  <div style="display:grid;gap:18px;margin-top:30px">${[0,1,2,3].map(i=>`<div style="padding:18px 20px;border-radius:16px;${i===0?"background:#f3e8ff;border:2px solid #A855F7":"border:1px solid #f0ebf7"}"><div style="height:14px;width:${i===0?55:45}%;border-radius:7px;background:${i===0?"#6900AD":"#d9cfe7"}"></div><div class="bar" style="height:10px;width:90%;margin-top:12px"></div><div class="bar" style="height:10px;width:70%;margin-top:8px"></div></div>`).join("")}</div>
 </div>
 <div class="card" style="position:absolute;right:80px;top:250px;width:470px;height:380px;padding:28px;overflow:hidden">
  <div class="h" style="font-weight:700;color:#3B0764;font-size:22px">Search visibility</div><div style="margin-top:24px">${chart(414,270)}</div>
 </div></div>`) },

  "google-ads-management-uk": { w: 1200, h: 800, html: page(`<div class="light">
 <div class="card" style="position:absolute;left:120px;top:100px;width:960px;height:540px;border:14px solid #1f1235;border-radius:26px;overflow:hidden">
  <div class="dots"><i></i><i></i><i></i></div>
  <div style="display:flex;gap:28px;padding:30px">
   <div style="flex:1.1;display:grid;gap:16px;align-content:start">
    <div class="pill" style="border:2px solid #e4d4f7;padding:13px 20px;color:#3f3a4f;font-size:18px">emergency electrician london</div>
    <div style="padding:18px;border-radius:16px;background:#f3e8ff;border:2px solid #A855F7"><span class="pill h" style="background:#6900AD;color:#fff;font-size:12px;padding:4px 10px;font-weight:700">Sponsored</span><div style="height:14px;width:70%;border-radius:7px;background:#6900AD;margin-top:12px"></div><div class="bar" style="height:10px;margin-top:10px"></div><div class="bar" style="height:10px;width:60%;margin-top:8px"></div></div>
    ${[0,1].map(()=>`<div style="padding:18px;border-radius:16px;border:1px solid #f0ebf7"><div style="height:14px;width:55%;border-radius:7px;background:#d9cfe7"></div><div class="bar" style="height:10px;margin-top:10px"></div></div>`).join("")}
   </div>
   <div style="flex:1;border:1px solid #f0ebf7;border-radius:16px;padding:22px;overflow:hidden"><div class="h" style="font-weight:700;color:#3B0764;font-size:20px">Campaign</div><div style="display:flex;gap:8px;margin-top:12px"><div class="grad pill" style="width:80px;height:22px"></div><div class="bar pill" style="width:80px;height:22px"></div></div><div style="margin-top:24px">${chart(370,250)}</div></div>
  </div>
 </div>
 <div style="position:absolute;left:90px;top:640px;width:1020px;height:26px;border-radius:0 0 30px 30px;background:#2a1a45"></div></div>`) },

  "meta-ads-facebook-instagram-uk": { w: 1200, h: 800, html: page(`<div class="light">
 <div class="card" style="position:absolute;left:430px;top:70px;width:340px;height:660px;border-radius:46px;border:12px solid #1f1235;overflow:hidden;padding:22px">
  <div class="bar pill" style="width:80px;height:10px;margin:0 auto 20px"></div>
  <div style="display:flex;align-items:center;gap:12px"><div class="grad" style="width:44px;height:44px;border-radius:50%"></div><div><div style="height:12px;width:110px;border-radius:6px;background:#3B0764"></div><div class="bar" style="height:10px;width:70px;margin-top:6px"></div></div></div>
  <div class="grad" style="height:300px;border-radius:18px;margin-top:18px;display:flex;align-items:center;justify-content:center"><div class="h" style="color:#fff;font-weight:800;font-size:30px;text-align:center;line-height:1.15;padding:20px">New in your area</div></div>
  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;padding:12px 16px;background:#f7f5fb;border-radius:14px"><div class="bar" style="height:12px;width:120px;background:#ddd2ea"></div><div class="pill h" style="background:#6900AD;color:#fff;padding:9px 16px;font-weight:700;font-size:14px">Learn more</div></div>
  <div style="display:flex;gap:18px;margin-top:16px">${[0,1,2].map(()=>`<svg width="28" height="28" fill="none" stroke="#6900AD" stroke-width="2.2"><path d="M14 24s-9-5.5-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-9 12-9 12z"/></svg>`).join("")}</div>
 </div>
 <div class="card" style="position:absolute;left:110px;top:220px;width:250px;padding:22px"><div class="h" style="font-weight:700;color:#3B0764">Audience</div>${[90,70,80].map(w=>`<div class="bar" style="height:12px;width:${w}%;margin-top:14px"></div>`).join("")}<div style="display:flex;gap:8px;margin-top:16px"><div class="grad pill" style="width:70px;height:24px"></div><div class="bar pill" style="width:60px;height:24px"></div></div></div>
 <div class="card" style="position:absolute;right:100px;top:420px;width:270px;padding:22px"><div class="h" style="font-weight:700;color:#3B0764">Ad tests</div>${["A","B"].map((t,i)=>`<div style="display:flex;align-items:center;gap:12px;margin-top:14px"><div class="pill h" style="width:34px;height:34px;display:flex;align-items:center;justify-content:center;font-weight:800;${i?"background:#f3e8ff;color:#6900AD":"background:#6900AD;color:#fff"}">${t}</div><div class="bar" style="height:12px;flex:1"></div></div>`).join("")}</div>
 </div>`) },

  "udoso-digital-marketing-agency-uk-og": { w: 1200, h: 630, jpg: true, html: page(`
<div style="width:1200px;height:630px;background:linear-gradient(135deg,#160A2E,#3B0764);position:relative;overflow:hidden;padding:80px 90px">
 <div style="position:absolute;width:640px;height:640px;border-radius:50%;background:radial-gradient(#A855F7,transparent 65%);opacity:.35;right:-160px;top:-200px"></div>
 <div style="position:absolute;left:0;right:0;bottom:0;height:12px;background:linear-gradient(90deg,#6900AD,#A855F7,#D946EF)"></div>
 <img src="${logoWhite}" style="height:62px;position:relative">
 <div class="h" style="position:relative;margin-top:70px;color:#fff;font-weight:800;font-size:68px;line-height:1.1;max-width:900px">Websites, Apps &amp; Ads That <span style="background:linear-gradient(90deg,#C084FC,#E879F9);-webkit-background-clip:text;color:transparent">Grow UK Businesses</span></div>
 <div style="position:relative;margin-top:34px;color:#E9DDF8;font-size:26px">Web development · Mobile apps · SEO · Google Ads · Meta Ads</div>
</div>`) },
};

const browser = await chromium.launch();
const pg = await browser.newPage();
const withIllustrations = process.argv.includes("--illustrations");
for (const [name, img] of Object.entries(images)) {
  if (!img.jpg && !withIllustrations) continue;
  await pg.setViewportSize({ width: img.w, height: img.h });
  await pg.setContent(img.html, { waitUntil: "networkidle" });
  await pg.evaluate(() => document.fonts.ready);
  const png = await pg.screenshot({ type: "png" });
  const out = `public/images/${name}.${img.jpg ? "jpg" : "webp"}`;
  const s = sharp(png).resize(img.w, img.h);
  writeFileSync(out, img.jpg ? await s.jpeg({ quality: 86, mozjpeg: true }).toBuffer() : await s.webp({ quality: 80 }).toBuffer());
  console.log(out, (await pg.evaluate(() => document.fonts.check("700 20px 'Plus Jakarta Sans'"))) ? "fonts ok" : "FALLBACK FONT");
}
await browser.close();
