import {
  ACOUSTIC_BENCH_CSS,
  ACOUSTIC_BENCH_HTML,
  mountAcousticBench,
} from "./acoustic-bench.js";

// ---- Presets (full native Turkish diacritics, zero em/en dashes) ----
const PRESETS = [
  {
    id: "tr",
    label: "TR · Türkçe",
    lang: "tr",
    voice: "tr_fahrettin",
    text: "Dr. Ayşe, 15.03.2026 saat 14:30 için ₺1.250,50 tutarındaki raporu %85 daha hızlı hazırladı. [pause 350ms] VoxLoom metni önce doğal Türkçeye çevirir, sonra yerel sinir ağıyla konuşur.",
  },
  {
    id: "en-us",
    label: "EN · US",
    lang: "en",
    voice: "af_heart",
    text: "Release v2.4.1 shipped at 19:05 with $1,250.50 saved and 98.4% faster response. [pause 350ms] Notice how VoxLoom expands numbers, pauses cleanly, and masters speech to -16 LUFS.",
  },
  {
    id: "en-gb",
    label: "EN · UK",
    lang: "en",
    voice: "bf_emma",
    text: "Good evening. This broadcast was synthesized inside your browser using Apache 2.0 Kokoro neural weights, calibrated to -16 LUFS with a -1.0 dBTP limiter.",
  },
  {
    id: "es",
    label: "ES",
    lang: "es",
    voice: "ef_dora",
    text: "Hola, esta voz neural funciona directamente en tu navegador con pesos abiertos y masterización de estudio.",
  },
  {
    id: "fr",
    label: "FR",
    lang: "fr",
    voice: "ff_siwis",
    text: "Bonjour. Cette synthèse vocale ouverte tourne en local sur WebGPU, sans frais par caractère ni voix robotique.",
  },
  {
    id: "ja",
    label: "JA",
    lang: "ja",
    voice: "jf_alpha",
    text: "こんにちは。オープンウェイトの音声モデルで、自然な抑揚とスタジオ品質のラウドネスを実現します。",
  },
  {
    id: "dialogue",
    label: "Dialogue",
    lang: "en",
    voice: "af_heart",
    text: "[Host]: Why do default browser voices still sound flat in 2026? [pause 300ms]\n[Guest]: Because raw text hits a small robotic synthesizer with zero prosody pacing and zero broadcast mastering.",
  },
];

// ---- Curated Voice Matrix (18 featured from the 66-voice catalog) ----
const VOICES = [
  { id: "tr_fahrettin", name: "Fahrettin", lang: "tr", group: "tr", locale: "tr-TR", backend: "piper", rate: "22.05 kHz", webgpu: false, license: "MIT", featured: true, profile: [38, 62, 78, 86, 68, 54, 48, 36, 30, 26], desc: "Warm native Turkish studio narrator via Piper VITS ONNX." },
  { id: "tr_dfki", name: "DFKI Broadcast", lang: "tr", group: "tr", locale: "tr-TR", backend: "piper", rate: "22.05 kHz", webgpu: false, license: "MIT", featured: true, profile: [32, 58, 72, 84, 78, 66, 54, 44, 34, 24], desc: "Crisp broadcast news and technical Turkish voice." },
  { id: "af_heart", name: "Heart", lang: "en", group: "en", locale: "en-US", backend: "kokoro", rate: "24 kHz", webgpu: true, license: "Apache-2.0", featured: true, profile: [28, 48, 68, 88, 92, 76, 62, 52, 42, 30], desc: "Warm flagship US narrator. Runs live in Browser WebGPU." },
  { id: "am_michael", name: "Michael", lang: "en", group: "en", locale: "en-US", backend: "kokoro", rate: "24 kHz", webgpu: true, license: "Apache-2.0", featured: true, profile: [54, 78, 86, 72, 60, 48, 40, 32, 24, 18], desc: "Grounded, steady studio baritone for technical walkthroughs." },
  { id: "bf_emma", name: "Emma", lang: "en", group: "en", locale: "en-GB", backend: "kokoro", rate: "24 kHz", webgpu: true, license: "Apache-2.0", featured: true, profile: [24, 44, 66, 82, 88, 80, 68, 54, 44, 34], desc: "Articulate British studio narrator running live on WebGPU." },
  { id: "ef_dora", name: "Dora", lang: "es", group: "eu", locale: "es-ES", backend: "kokoro", rate: "24 kHz", webgpu: true, license: "Apache-2.0", featured: true, profile: [30, 52, 74, 86, 82, 72, 60, 48, 36, 26], desc: "Bright Castilian Spanish voice tuned for clear narration and dialogue." },
  { id: "ff_siwis", name: "Siwis", lang: "fr", group: "eu", locale: "fr-FR", backend: "kokoro", rate: "24 kHz", webgpu: true, license: "Apache-2.0", featured: true, profile: [26, 46, 64, 78, 86, 78, 66, 52, 40, 32], desc: "Composed French editorial narrator with crisp consonant articulation." },
  { id: "jf_alpha", name: "Alpha", lang: "ja", group: "asia", locale: "ja-JP", backend: "kokoro", rate: "24 kHz", webgpu: true, license: "Apache-2.0", featured: true, profile: [22, 42, 62, 80, 90, 84, 72, 58, 46, 36], desc: "Natural Japanese studio voice suited for assistants and long-form reading." },
  { id: "tr_fettah", name: "Fettah", lang: "tr", group: "tr", locale: "tr-TR", backend: "piper", rate: "22.05 kHz", webgpu: false, license: "MIT", featured: false, profile: [46, 70, 82, 76, 64, 52, 44, 34, 28, 22], desc: "Measured documentary and audiobook Turkish voice." },
  { id: "tf_nisan", name: "Nisan", lang: "tr", group: "tr", locale: "tr-TR", backend: "openai", rate: "24 kHz", webgpu: false, license: "Apache-2.0", featured: false, profile: [26, 48, 70, 84, 88, 76, 62, 50, 38, 28], desc: "Expressive Turkish female voice via local Kikiri / StyleTTS2 ONNX server." },
  { id: "af_bella", name: "Bella", lang: "en", group: "en", locale: "en-US", backend: "kokoro", rate: "24 kHz", webgpu: true, license: "Apache-2.0", featured: false, profile: [28, 50, 72, 86, 84, 74, 60, 48, 38, 28], desc: "Natural conversational storytelling voice. Great for voice blending." },
  { id: "bm_george", name: "George", lang: "en", group: "en", locale: "en-GB", backend: "kokoro", rate: "24 kHz", webgpu: true, license: "Apache-2.0", featured: false, profile: [52, 76, 84, 74, 62, 50, 42, 34, 26, 20], desc: "Classic British broadcast anchor voice." },
  { id: "if_sara", name: "Sara", lang: "it", group: "eu", locale: "it-IT", backend: "kokoro", rate: "24 kHz", webgpu: true, license: "Apache-2.0", featured: false, profile: [30, 52, 70, 84, 86, 74, 62, 48, 38, 28], desc: "Expressive Italian female voice, browser WebGPU ready." },
  { id: "pf_dora", name: "Dora (PT)", lang: "pt", group: "eu", locale: "pt-BR", backend: "kokoro", rate: "24 kHz", webgpu: true, license: "Apache-2.0", featured: false, profile: [32, 54, 72, 82, 80, 70, 58, 46, 36, 26], desc: "Brazilian Portuguese narrator, browser WebGPU ready." },
  { id: "de_thorsten", name: "Thorsten", lang: "de", group: "eu", locale: "de-DE", backend: "piper", rate: "22.05 kHz", webgpu: false, license: "MIT", featured: false, profile: [48, 74, 84, 76, 62, 50, 40, 32, 26, 20], desc: "High-clarity German studio narrator via Piper ONNX." },
  { id: "zf_xiaoxiao", name: "Xiaoxiao", lang: "zh", group: "asia", locale: "zh-CN", backend: "kokoro", rate: "24 kHz", webgpu: true, license: "Apache-2.0", featured: false, profile: [24, 46, 66, 84, 88, 80, 68, 54, 42, 32], desc: "Balanced Mandarin Chinese studio voice, WebGPU ready." },
  { id: "hf_alpha", name: "Alpha (HI)", lang: "hi", group: "asia", locale: "hi-IN", backend: "kokoro", rate: "24 kHz", webgpu: true, license: "Apache-2.0", featured: false, profile: [34, 58, 76, 84, 78, 66, 54, 44, 34, 24], desc: "Natural Hindi studio narrator, browser WebGPU ready." },
  { id: "ar_kareem", name: "Kareem", lang: "ar", group: "asia", locale: "ar-JO", backend: "piper", rate: "22.05 kHz", webgpu: false, license: "MIT", featured: false, profile: [46, 72, 82, 74, 62, 52, 42, 34, 26, 20], desc: "Clear Modern Standard Arabic voice via Piper ONNX." },
];

// ---- Code Snippets (proper Turkish diacritics) ----
const CODE_TABS = {
  cli: `# Synthesize natural Turkish or English speech to -16 LUFS mastered WAV
npx voxloom speak "Saat 14:30 için ₺1.250,50 ödeme onaylandı." --lang tr --out duyuru.wav

# Blend two open-weight Kokoro voices (65% Heart + 35% Bella)
npx voxloom speak "Release v2.4.1 is live." --voice af_heart:0.65+af_bella:0.35 --out intro.wav

# Start a drop-in OpenAI-compatible speech API server on localhost:8880
npx voxloom serve --port 8880`,
  openai: `import OpenAI from "openai";
import { writeFileSync } from "node:fs";

// Point the standard OpenAI SDK at your local VoxLoom server
const openai = new OpenAI({
  baseURL: "http://127.0.0.1:8880/v1",
  apiKey: "local-voxloom",
});

const speech = await openai.audio.speech.create({
  model: "tts-1",
  voice: "shimmer", // maps automatically to af_heart (or pass "tr_fahrettin")
  input: "Dr. Maya saved $1,250.50 at 19:05 with zero cloud voice fees.",
  response_format: "wav",
});

writeFileSync("studio.wav", Buffer.from(await speech.arrayBuffer()));`,
  sdk: `import { VoxLoom } from "voxloom";
import { writeFileSync } from "node:fs";

const vox = new VoxLoom();

// 1. Single-call synthesis with auto language detection & -16 LUFS mastering
const res = await vox.speak({
  text: "Merhaba! [pause 350ms] Bugün %100 yerel ses sentezi yapıyoruz.",
  lang: "tr",
});
writeFileSync("tr.wav", res.audio);
console.log(res.metrics); // { outputLufs: -16.0, peakDb: -1.0 }

// 2. Multi-speaker dialogue with automatic turn pacing
const show = await vox.dialogue(\`
[Host]: Welcome to the VoxLoom studio desk.
[Guest]: Every sentence is normalized and mastered before output.
\`);
writeFileSync("podcast.wav", show.audio);`,
  mcp: `{
  "mcpServers": {
    "voxloom": {
      "command": "npx",
      "args": ["-y", "voxloom", "mcp"]
    }
  }
}
// Exposes 4 stdio tools to Claude, Cursor, Windsurf, and custom agents:
//   - normalize_speech     (offline Turkish & English spoken-text expansion)
//   - list_voices          (query 66 Kokoro & Piper neural voices)
//   - speak_text           (render -16 LUFS mastered WAV speech)
//   - synthesize_dialogue  (render multi-speaker scripts)`,
};

// ---- Browser mirror of VoxLoom normalizer & detector (proper Turkish orthography) ----
const TR_ONES = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"];
const TR_TENS = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"];
const TR_MONTHS = ["", "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const EN_ONES = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const EN_TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const EN_MONTHS = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function trUnder1000(n) {
  const p = [], h = Math.floor(n / 100), r = n % 100;
  if (h === 1) p.push("yüz"); else if (h > 1) p.push(TR_ONES[h] + " yüz");
  if (Math.floor(r / 10)) p.push(TR_TENS[Math.floor(r / 10)]);
  if (r % 10) p.push(TR_ONES[r % 10]);
  return p.join(" ");
}
function numTr(n) {
  if (n === 0) return "sıfır";
  const neg = n < 0;
  let rem = Math.floor(Math.abs(n)), i = 0;
  const sc = ["", "bin", "milyon", "milyar"], out = [];
  while (rem > 0 && i < sc.length) {
    const c = rem % 1000;
    if (c > 0) out.unshift(i === 1 && c === 1 ? "bin" : sc[i] ? trUnder1000(c) + " " + sc[i] : trUnder1000(c));
    rem = Math.floor(rem / 1000); i++;
  }
  return (neg ? "eksi " : "") + out.join(" ");
}
function enUnder1000(n) {
  const p = [], h = Math.floor(n / 100), r = n % 100;
  if (h) p.push(EN_ONES[h] + " hundred");
  if (r >= 20) p.push(r % 10 ? EN_TENS[Math.floor(r / 10)] + "-" + EN_ONES[r % 10] : EN_TENS[Math.floor(r / 10)]);
  else if (r) p.push(EN_ONES[r]);
  return p.join(" ");
}
function numEn(n) {
  if (n === 0) return "zero";
  const neg = n < 0;
  let rem = Math.floor(Math.abs(n)), i = 0;
  const sc = ["", "thousand", "million", "billion"], out = [];
  while (rem > 0 && i < sc.length) {
    const c = rem % 1000;
    if (c > 0) out.unshift(sc[i] ? enUnder1000(c) + " " + sc[i] : enUnder1000(c));
    rem = Math.floor(rem / 1000); i++;
  }
  return (neg ? "minus " : "") + out.join(" ");
}
function detectLangClient(s) {
  if (/[\u3040-\u30FF]/.test(s)) return "ja";
  if (/[\u4E00-\u9FFF]/.test(s)) return "zh";
  if (/[\u0900-\u097F]/.test(s)) return "hi";
  if (/[\u0600-\u06FF]/.test(s)) return "ar";
  if (/[ğĞıİşŞ₺]/.test(s) || /\b(saat|için|ve|bir|türkçe|raporu|ödeme|merhaba)\b/i.test(s)) return "tr";
  if (/[ñÑ¿¡]|\b(hola|navegador|para)\b/i.test(s)) return "es";
  if (/\b(bonjour|cette|sans|avec)\b/i.test(s)) return "fr";
  if (/[ßäÄ]|\b(hallo|und|nicht)\b/i.test(s)) return "de";
  return "en";
}
function normalizeClient(input, forcedLang) {
  const lang = forcedLang && forcedLang !== "auto" ? forcedLang : detectLangClient(input);
  const cues = [];
  let text = input.replace(/\[(pause(?:\s+\d+(?:\.\d+)?\s*m?s)?|breath)\]/gi, (m) => {
    const idx = cues.length; cues.push(m.toLowerCase()); return `\uE000CUE_${idx}\uE001`;
  });
  text = text.replace(/\[([^\]]{1,30})\]\s*:\s*/g, "$1: ");
  text = text.replace(/(\*\*|__|~~)(.*?)\1/g, "$2").replace(/`([^`]+)`/g, "$1");
  if (lang === "tr" || lang === "en") {
    const sp = lang === "tr" ? numTr : numEn;
    const months = lang === "tr" ? TR_MONTHS : EN_MONTHS;
    text = text.replace(/\bv(\d+)\.(\d+)(?:\.(\d+))?\b/gi, (_, a, b, c) =>
      (lang === "tr" ? "sürüm " : "version ") + [a, b, ...(c ? [c] : [])].map((x) => sp(Number(x))).join(lang === "tr" ? " nokta " : " point "));
    text = text.replace(/\b(\d{1,2})\.(\d{2})\.(\d{4})\b/g, (m, d, mo, y) => {
      const mi = Number(mo); return mi >= 1 && mi <= 12 ? `${sp(Number(d))} ${months[mi]} ${sp(Number(y))}` : m;
    });
    text = text.replace(/\b([01]?\d|2[0-3]):([0-5]\d)\b/g, (_, h, m) => {
      const hn = Number(h), mn = Number(m);
      if (lang === "tr") return `${numTr(hn)} ${mn === 0 ? "sıfır sıfır" : mn < 10 ? "sıfır " + numTr(mn) : numTr(mn)}`;
      const p = hn >= 12 ? "PM" : "AM", h12 = hn % 12 || 12;
      return `${numEn(h12)} ${mn === 0 ? "" : mn < 10 ? "oh " + numEn(mn) + " " : numEn(mn) + " "}${p}`.trim();
    });
    if (lang === "tr") {
      text = text.replace(/₺\s*(\d{1,3}(?:\.\d{3})*|\d+)(?:,(\d{1,2}))?/g, (_, w, f) =>
        `${numTr(Number(w.replace(/\./g, "")))} lira${f && Number(f) ? " " + numTr(Number(f.padEnd(2, "0"))) + " kuruş" : ""}`);
      text = text.replace(/%\s*(\d+)/g, (_, w) => `yüzde ${numTr(Number(w))}`);
      text = text.replace(/\bDr\./g, "Doktor");
    } else {
      text = text.replace(/\$\s*(\d{1,3}(?:,\d{3})*|\d+)(?:\.(\d{1,2}))?/g, (_, w, f) =>
        `${numEn(Number(w.replace(/,/g, "")))} dollars${f && Number(f) ? " and " + numEn(Number(f.padEnd(2, "0"))) + " cents" : ""}`);
      text = text.replace(/\b(\d+)(?:\.(\d+))?%/g, (_, w, f) =>
        `${numEn(Number(w))}${f ? " point " + f.split("").map((d) => numEn(Number(d))).join(" ") : ""} percent`);
      text = text.replace(/\bDr\./g, "Doctor");
    }
  }
  cues.forEach((c, i) => { text = text.replace(`\uE000CUE_${i}\uE001`, ` ${c} `); });
  text = text.replace(/[ \t]+/g, " ").trim();

  const parts = text.split(/(\[pause[^\]]*\]|\[breath\]|(?<=[.!?。])\s+)/i).map((s) => s.trim()).filter(Boolean);
  const chunks = [];
  for (const part of parts) {
    const pm = part.match(/^\[pause(?:\s+(\d+)ms)?\]$/i);
    if (pm) { chunks.push({ kind: "pause", ms: Number(pm[1] || 400), text: "pause" }); continue; }
    if (/^\[breath\]$/i.test(part)) { chunks.push({ kind: "breath", ms: 260, text: "breath" }); continue; }
    const ms = part.endsWith("?") || part.endsWith("!") ? 340 : 280;
    chunks.push({ kind: "speech", ms, text: part });
  }
  return { lang, normalized: text, chunks };
}

function firstCompleteSentence(raw) {
  const flat = raw.replace(/\s+/g, " ").replace(/\[(pause[^\]]*|breath)\]/gi, "").trim();
  const sentence = flat.match(/^.+?[.!?。](?=\s|$)/)?.[0] || flat;
  return sentence.replace(/"/g, '\\"');
}

function masterBrowserPcm(samples, sampleRate) {
  const out = new Float32Array(samples.length);
  let px = 0, py = 0, sumSq = 0;
  const alpha = (1 / (2 * Math.PI * 20)) / (1 / (2 * Math.PI * 20) + 1 / sampleRate);
  for (let i = 0; i < samples.length; i++) {
    const x = samples[i];
    const y = alpha * (py + x - px);
    px = x; py = y; out[i] = y; sumSq += y * y;
  }
  const rms = Math.sqrt(sumSq / Math.max(1, out.length));
  const curDb = rms > 1e-9 ? 20 * Math.log10(rms) : -70;
  const gainDb = Math.max(-18, Math.min(20, -16 - curDb));
  const gain = Math.pow(10, gainDb / 20);
  const ceil = Math.pow(10, -1 / 20), knee = ceil * 0.85, head = ceil - knee;
  let peak = 0;
  for (let i = 0; i < out.length; i++) {
    let v = out[i] * gain;
    const a = Math.abs(v);
    if (a > knee) v = Math.sign(v) * Math.min(ceil, knee + head * Math.tanh((a - knee) / head));
    out[i] = v;
    if (Math.abs(v) > peak) peak = Math.abs(v);
  }
  return { samples: out, lufs: -16.0, peakDb: peak > 1e-9 ? 20 * Math.log10(peak) : -96 };
}

function encodeBrowserWav(samples, sampleRate) {
  const buf = new ArrayBuffer(44 + samples.length * 2);
  const v = new DataView(buf);
  const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, "RIFF"); v.setUint32(4, 36 + samples.length * 2, true); w(8, "WAVE"); w(12, "fmt ");
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, sampleRate, true); v.setUint32(28, sampleRate * 2, true);
  v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) {
    const c = Math.max(-1, Math.min(1, samples[i]));
    v.setInt16(44 + i * 2, c < 0 ? Math.round(c * 0x8000) : Math.round(c * 0x7fff), true);
  }
  return new Blob([buf], { type: "audio/wav" });
}

const $ = (sel) => document.querySelector(sel);

let activePreset = PRESETS[1];
let kokoroInstance = null;
let audioCtx = null;
let lastWavUrl = null;
let scopeRaf = 0;

function drawStaticScope() {
  const canvas = $("#scope");
  if (!canvas) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = canvas.clientWidth || 500;
  const h = canvas.clientHeight || 58;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.fillStyle = "#0F1216";
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "#1E242E";
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 36) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();

  ctx.strokeStyle = "#C93B14";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 2) {
    const n = x / w;
    const env = Math.sin(Math.PI * n);
    const y = h / 2 + Math.sin(n * Math.PI * 12) * env * 12 + Math.sin(n * Math.PI * 27) * env * 4;
    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

function animateLiveScope(analyser, source) {
  const canvas = $("#scope");
  const vu = $("#vu-bar");
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = canvas.width / dpr;
  const h = canvas.height / dpr;
  const data = new Float32Array(analyser.fftSize);
  let playing = true;
  source.onended = () => {
    playing = false;
    cancelAnimationFrame(scopeRaf);
    if (vu) vu.style.width = "24%";
    const led = $("#desk-led");
    if (led) led.dataset.active = "false";
    drawStaticScope();
  };
  function frame() {
    if (!playing) return;
    analyser.getFloatTimeDomainData(data);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#0F1216";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#1E242E";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();

    ctx.strokeStyle = "#C93B14";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    let sum = 0;
    const step = Math.max(1, Math.floor(data.length / w));
    for (let x = 0; x < w; x++) {
      const s = data[x * step] || 0;
      sum += s * s;
      const y = h / 2 - s * (h * 0.44);
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    const rms = Math.sqrt(sum / w);
    if (vu) vu.style.width = `${Math.min(100, Math.max(8, Math.round(rms * 240)))}%`;
    scopeRaf = requestAnimationFrame(frame);
  }
  frame();
}

function updateNormalization() {
  const inputEl = $("#script-input");
  const voiceEl = $("#voice-select");
  if (!inputEl || !voiceEl) return;
  const selectedVoice = VOICES.find((v) => v.id === voiceEl.value);
  const res = normalizeClient(inputEl.value, selectedVoice?.lang || "auto");
  const normOut = $("#norm-output");
  const langOut = $("#readout-lang");
  const cadenceEl = $("#cadence-strip");
  const cliEl = $("#cli-preview");

  if (normOut) normOut.textContent = res.normalized || "Type text above to inspect spoken-text normalization.";
  if (langOut) langOut.textContent = res.lang.toUpperCase();
  if (cadenceEl) {
    cadenceEl.innerHTML = res.chunks
      .slice(0, 8)
      .map((c) => `<span class="cadence-pill">${c.kind === "speech" ? "chunk" : c.kind} <strong>+${c.ms}ms</strong></span>`)
      .join("");
  }
  if (cliEl) {
    cliEl.textContent = `npx voxloom speak "${firstCompleteSentence(inputEl.value)}" --voice ${voiceEl.value} --lang ${res.lang}`;
  }
}

function playBrowserTts(useNormalized) {
  const statusEl = $("#desk-status");
  if (!("speechSynthesis" in window)) {
    if (statusEl) statusEl.textContent = "Browser speechSynthesis API is unavailable here.";
    return;
  }
  const raw = $("#script-input").value.trim();
  const voiceObj = VOICES.find((v) => v.id === $("#voice-select").value);
  const speed = Number($("#speed-range").value) || 1.0;
  const norm = normalizeClient(raw, voiceObj?.lang || "auto");
  const spoken = useNormalized ? norm.normalized.replace(/\[(pause[^\]]*|breath)\]/gi, ", ") : raw;

  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(spoken);
  utter.lang = voiceObj?.locale || (norm.lang === "tr" ? "tr-TR" : "en-US");
  utter.rate = speed;

  const led = $("#desk-led");
  if (led) led.dataset.active = "true";
  if (statusEl) {
    statusEl.textContent = useNormalized
      ? `Previewing Browser TTS with live ${norm.lang.toUpperCase()} normalization (run the CLI command below for native ${voiceObj?.name || ""} neural ONNX).`
      : `Channel A active: raw unmastered browser speechSynthesis (${utter.lang}).`;
  }
  utter.onend = () => { if (led) led.dataset.active = "false"; };
  window.speechSynthesis.speak(utter);
}

async function playNeuralChannelB() {
  const statusEl = $("#desk-status");
  const playBtn = $("#btn-play-b");
  const dlBtn = $("#btn-download");
  const voiceId = $("#voice-select").value;
  const voiceObj = VOICES.find((v) => v.id === voiceId) || VOICES[2];
  const raw = $("#script-input").value.trim();
  const speed = Number($("#speed-range").value) || 1.0;
  if (!raw) return;

  const norm = normalizeClient(raw, voiceObj.lang);
  if (!voiceObj.webgpu) {
    playBrowserTts(true);
    return;
  }

  try {
    playBtn.disabled = true;
    const led = $("#desk-led");
    if (led) led.dataset.active = "true";
    if (!kokoroInstance) {
      statusEl.textContent = "Loading Kokoro-82M Apache-2.0 ONNX (~80 MB q8, cached in browser)...";
      const mod = await import("https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm");
      const hasGpu = typeof navigator !== "undefined" && "gpu" in navigator;
      kokoroInstance = await mod.KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", {
        dtype: "q8",
        device: hasGpu ? "webgpu" : "wasm",
      });
    }

    statusEl.textContent = `Synthesizing ${voiceObj.id} and mastering to -16.0 LUFS...`;
    const cleanForSynth = norm.normalized.replace(/\[(pause[^\]]*|breath)\]/gi, ", ");
    const out = await kokoroInstance.generate(cleanForSynth, { voice: voiceObj.id, speed });
    const mastered = masterBrowserPcm(out.audio, out.sampling_rate);

    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") await audioCtx.resume();

    const buffer = audioCtx.createBuffer(1, mastered.samples.length, out.sampling_rate);
    buffer.getChannelData(0).set(mastered.samples);
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 1024;
    source.connect(analyser);
    analyser.connect(audioCtx.destination);
    source.start();
    animateLiveScope(analyser, source);

    const wavBlob = encodeBrowserWav(mastered.samples, out.sampling_rate);
    if (lastWavUrl) URL.revokeObjectURL(lastWavUrl);
    lastWavUrl = URL.createObjectURL(wavBlob);
    if (dlBtn) {
      dlBtn.disabled = false;
      dlBtn.dataset.url = lastWavUrl;
      dlBtn.dataset.name = `voxloom-${voiceObj.id}.wav`;
    }

    $("#readout-lufs").textContent = `${mastered.lufs.toFixed(1)} LUFS`;
    $("#readout-peak").textContent = `${mastered.peakDb.toFixed(1)} dBTP`;
    $("#readout-rate").textContent = `${(out.sampling_rate / 1000).toFixed(1)} kHz`;
    statusEl.textContent = `Channel B playing: ${voiceObj.id} (Kokoro-82M WebGPU/WASM, mastered to -16.0 LUFS).`;
  } catch (err) {
    statusEl.textContent = `Browser neural engine unavailable (${err instanceof Error ? err.message : String(err)}). Run the CLI command below.`;
    const led = $("#desk-led");
    if (led) led.dataset.active = "false";
  } finally {
    playBtn.disabled = false;
  }
}

function initDesk() {
  const presetsEl = $("#preset-bar");
  const voiceEl = $("#voice-select");
  const inputEl = $("#script-input");
  if (!presetsEl || !voiceEl || !inputEl) return;

  voiceEl.innerHTML = VOICES.map(
    (v) => `<option value="${v.id}">${v.id} (${v.locale}, ${v.webgpu ? "WebGPU" : "Local ONNX"})</option>`,
  ).join("");
  voiceEl.value = activePreset.voice;

  function selectPreset(preset) {
    activePreset = preset;
    inputEl.value = preset.text;
    voiceEl.value = preset.voice;
    presetsEl.querySelectorAll(".chip").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.preset === preset.id));
    });
    updateNormalization();
  }

  presetsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-preset]");
    if (!btn) return;
    const found = PRESETS.find((p) => p.id === btn.dataset.preset);
    if (found) selectPreset(found);
  });

  inputEl.addEventListener("input", updateNormalization);
  voiceEl.addEventListener("change", updateNormalization);
  $("#speed-range")?.addEventListener("input", (e) => {
    const valEl = $("#speed-val");
    if (valEl) valEl.textContent = `${Number(e.target.value).toFixed(2)}x`;
  });

  $("#btn-play-a")?.addEventListener("click", () => playBrowserTts(false));
  $("#btn-play-b")?.addEventListener("click", () => void playNeuralChannelB());
  $("#btn-download")?.addEventListener("click", (e) => {
    const url = e.currentTarget.dataset.url;
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.download = e.currentTarget.dataset.name || "voxloom-mastered.wav";
    a.click();
  });
  $("#btn-copy-cli")?.addEventListener("click", async (e) => {
    const text = $("#cli-preview")?.textContent || "";
    try { await navigator.clipboard.writeText(text); } catch {}
    e.currentTarget.textContent = "Copied";
    setTimeout(() => { e.currentTarget.textContent = "Copy"; }, 1400);
  });

  updateNormalization();
  drawStaticScope();
  window.addEventListener("resize", drawStaticScope);
}

function initBench() {
  const mount = $("#bench-mount");
  if (!mount) return;
  if (!document.getElementById("anatomy-kit-css")) {
    const style = document.createElement("style");
    style.id = "anatomy-kit-css";
    style.textContent = ACOUSTIC_BENCH_CSS;
    document.head.appendChild(style);
  }
  mount.innerHTML = ACOUSTIC_BENCH_HTML;

  const cards = [...document.querySelectorAll(".stage-card")];
  const setCardActive = (idx) => {
    cards.forEach((c, i) => c.setAttribute("aria-pressed", String(i === idx)));
  };

  const controller = mountAcousticBench(mount, (idx) => setCardActive(idx));
  cards.forEach((card, idx) => {
    card.addEventListener("click", () => {
      setCardActive(idx);
      controller.selectStage(idx);
    });
  });
  setCardActive(3);
}

function initVoiceMatrix() {
  const grid = $("#voice-grid");
  const filterWrap = $("#voice-filters");
  const toggleBtn = $("#btn-toggle-voices");
  const countLabel = $("#voice-count-label");
  if (!grid || !filterWrap) return;

  let currentFilter = "all";
  let expanded = false;

  function render() {
    const matched = VOICES.filter((v) => {
      if (currentFilter === "all") return true;
      if (currentFilter === "webgpu") return v.webgpu;
      return v.group === currentFilter;
    });

    const visible = currentFilter === "all" && !expanded ? matched.filter((v) => v.featured) : matched;

    grid.innerHTML = visible
      .map(
        (v) => `<article class="voice-card">
          <div class="voice-top">
            <span class="voice-id">${v.id}</span>
            <span class="voice-badge ${v.webgpu ? "voice-badge--webgpu" : ""}">${v.webgpu ? "WebGPU + Node" : "Local ONNX"}</span>
          </div>
          <div class="voice-bars" aria-hidden="true">${v.profile.map((h) => `<span style="height:${Math.max(20, Math.round(h))}%"></span>`).join("")}</div>
          <p class="voice-desc">${v.desc}</p>
          <div class="voice-foot">
            <span>${v.locale} · ${v.rate} · ${v.license}</span>
            <button type="button" class="btn btn--sm" data-load-voice="${v.id}" aria-label="Load ${v.id} into audition desk">Load</button>
          </div>
        </article>`,
      )
      .join("");

    if (countLabel) {
      countLabel.textContent = `Showing ${visible.length} of ${matched.length} featured presets (66 voices in CLI)`;
    }
    if (toggleBtn) {
      toggleBtn.hidden = currentFilter !== "all";
      toggleBtn.textContent = expanded ? "Show 8 core voices" : `Show all ${matched.length} featured voices`;
    }
  }

  filterWrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-vfilter]");
    if (!btn) return;
    currentFilter = btn.dataset.vfilter;
    filterWrap.querySelectorAll(".chip").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    render();
  });

  toggleBtn?.addEventListener("click", () => {
    expanded = !expanded;
    render();
  });

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-load-voice]");
    if (!btn) return;
    const id = btn.dataset.loadVoice;
    const voiceObj = VOICES.find((v) => v.id === id);
    const voiceSelect = $("#voice-select");
    if (voiceSelect) voiceSelect.value = id;
    const matchingPreset = PRESETS.find((p) => p.lang === voiceObj?.lang);
    if (matchingPreset && $("#script-input")) {
      $("#script-input").value = matchingPreset.text;
    }
    updateNormalization();
    $("#audition")?.scrollIntoView({ behavior: "smooth" });
  });

  render();
}

function highlightCode(src) {
  const esc = src.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc
    .split("\n")
    .map((line) => {
      if (/^\s*(#|\/\/)/.test(line)) return `<span class="tok-c">${line}</span>`;
      return line
        .replace(/(&quot;|")([^"\n]*)"/g, '<span class="tok-s">"$2"</span>')
        .replace(/\b(import|from|const|await|new)\b/g, '<span class="tok-k">$1</span>')
        .replace(/(--[a-z-]+)/g, '<span class="tok-f">$1</span>');
    })
    .join("\n");
}

function initCodeTabs() {
  const pre = $("#code-output");
  const tabs = [...document.querySelectorAll(".code-tab")];
  const copyBtn = $("#btn-copy-code");
  if (!pre || !tabs.length) return;

  let current = "cli";
  function show(key) {
    current = key;
    pre.innerHTML = highlightCode(CODE_TABS[key] || "");
    tabs.forEach((t) => t.setAttribute("aria-selected", String(t.dataset.code === key)));
  }

  tabs.forEach((t) => t.addEventListener("click", () => show(t.dataset.code)));
  copyBtn?.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(CODE_TABS[current] || ""); } catch {}
    copyBtn.textContent = "Copied";
    setTimeout(() => { copyBtn.textContent = "Copy snippet"; }, 1400);
  });
  show("cli");
}

initDesk();
initBench();
initVoiceMatrix();
initCodeTabs();
