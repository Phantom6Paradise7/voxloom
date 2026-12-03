import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const benchMod = await import(pathToFileURL(join(ROOT, "docs", "acoustic-bench.js")).href);
const browserMod = await import(pathToFileURL("d:/Projects/Hevlund/.agents/skills/jury/scripts/browser.mjs").href);

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500&family=JetBrains+Mono:wght@500;600&family=Space+Grotesk:wght@700&display=swap" rel="stylesheet" />
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0; width: 1200px; height: 630px; overflow: hidden;
    background: #ECEEF0; color: #111316;
    font-family: "DM Sans", system-ui, sans-serif;
    display: grid; grid-template-columns: 1.05fr 0.95fr;
    border: 1px solid #C8CDD4;
  }
  .scale { position: absolute; top: 0; left: 0; right: 0; height: 10px;
    background-image: repeating-linear-gradient(90deg, #9DA4AE 0 1px, transparent 1px 16px);
    border-bottom: 1px solid #C8CDD4; }
  .left { padding: 66px 48px 54px 64px; display: flex; flex-direction: column; justify-content: space-between; }
  .brand { font-family: "Space Grotesk", sans-serif; font-size: 28px; font-weight: 700; letter-spacing: -0.03em; display: flex; align-items: center; gap: 12px; }
  .dot { width: 12px; height: 12px; border-radius: 50%; background: #C93B14; display: inline-block; }
  .ver { font-family: "JetBrains Mono", monospace; font-size: 14px; color: #4B525C; border: 1px solid #C8CDD4; padding: 3px 9px; border-radius: 4px; background: #F7F8F9; }
  h1 { margin: 22px 0 18px; font-family: "Space Grotesk", sans-serif; font-size: 62px; line-height: 0.96; letter-spacing: -0.04em; }
  p { margin: 0; font-size: 21px; line-height: 1.48; color: #4B525C; max-width: 34ch; }
  .specs { display: flex; gap: 22px; padding-top: 22px; border-top: 1px solid #C8CDD4; font-family: "JetBrains Mono", monospace; font-size: 15px; color: #111316; }
  .specs span { color: #C93B14; font-weight: 600; }
  .right { background: #E2E5E9; border-left: 1px solid #C8CDD4; padding: 48px 36px; display: grid; place-items: center; }
  .iso { width: 100%; }
  ${benchMod.ACOUSTIC_BENCH_CSS}
  .iso-legend { display: none !important; }
  .iso[data-theme="light"] {
    --anatomy-card: #F7F8F9; --anatomy-paper: #F7F8F9; --anatomy-hi: #111316;
    --anatomy-lit: #C93B14; --anatomy-red: #C93B14; --anatomy-mid: #6E7681;
  }
  .iso-figure { margin: 0; }
  .iso-plate { padding: 36px 14px; border-radius: 4px; box-shadow: 0 0 0 1px #9DA4AE; }
</style>
</head>
<body>
  <div class="scale"></div>
  <div class="left">
    <div class="brand"><span class="dot"></span>voxloom <span class="ver">MIT · v0.1.0</span></div>
    <div>
      <h1>Speech that stops sounding like a browser.</h1>
      <p>Open-weight multilingual neural TTS, Turkish &amp; English prosody normalization, and -16 LUFS broadcast mastering.</p>
    </div>
    <div class="specs">
      <div><span>-16.0</span> LUFS</div>
      <div><span>65+</span> VOICES</div>
      <div><span>0</span> CLOUD FEES</div>
    </div>
  </div>
  <div class="right">
    <div class="iso" data-theme="light">${benchMod.ACOUSTIC_BENCH_HTML}</div>
  </div>
</body>
</html>`;

const browser = await browserMod.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts?.ready);
  await page.screenshot({ path: join(ROOT, "docs", "og.png") });
  console.log("Generated docs/og.png (1200x630).");
} finally {
  await browser.close();
}
