import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const KIT_PATH = "d:/Projects/Hevlund/.agents/skills/anatomy/kit/iso-kit.mjs";
const k = await import(pathToFileURL(KIT_PATH).href);

const WIDTH = 640;
const HEIGHT = 400;

const PLATE = { x: -136, y: -66, w: 278, d: 132, r: 8 };
const PLATE_H = 12;
const FOOT_H = 5;

const MAG = { x: -118, y: -21, w: 46, d: 42, r: 3 };
const MAG_H = 24;
const POST = [-102, 0];
const POST_TOP = 124;
const CLAMP_Z = 102;

const DIAL = [60, 0];
const DIAL_R = 21;
const DIAL_Z = 82;
const DIAL_H = 10;
const DIAL_TOP = DIAL_Z + DIAL_H;
const PER_TURN = 28;

const RAIL_FROM = -12;
const RAIL_TO = 134;
const CARRIAGE = { x: -36, y: -25, w: 72, d: 50, r: 3 };
const CARRIAGE_Z = 3;
const CARRIAGE_TOP = 8;

// 4 stepped acoustic pipeline gauge blocks
const STAGES = [
  { id: "normalize", label: "01 Normalize", height: 10, lufs: -24.2, detail: "text -> spoken · 0.4 ms" },
  { id: "weave", label: "02 Neural Weave", height: 15, lufs: -19.8, detail: "24 kHz ONNX · Kokoro/Piper" },
  { id: "stitch", label: "03 Breath Stitch", height: 19, lufs: -17.4, detail: "Hann fade · -62 dBFS room" },
  { id: "master", label: "04 -16 LUFS Master", height: 23, lufs: -16.0, detail: "RBJ EQ · -1.0 dBTP limit" },
];
const BLOCKS = STAGES.map((s) => s.height);
const BLOCK_W = 14.2;
const STEP = 16.2;
const START_LOCAL = -31.5;
const TIP_R = 2.6;
const CENTRE = START_LOCAL + BLOCK_W / 2;
const STOPS = BLOCKS.map((_, index) => DIAL[0] - CENTRE - STEP * index);
const REACH = [STOPS[STOPS.length - 1] - 5, STOPS[0] + 5];

const P = k.fitProjection(
  [
    ...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0),
    [POST[0], POST[1], POST_TOP + 2],
    [DIAL[0] + DIAL_R + 6, 0, DIAL_TOP],
  ],
  WIDTH,
  HEIGHT,
  { pad: 28, azimuth: 42 },
);

const at = (point) => k.iso(point, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (points, style) => k.dotsSvg(points, style);
const byDepth = (points) =>
  [...points].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));

function plate() {
  const out = [`<path class="iso-halo" d="${k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P)}"/>`];
  for (const [x, y] of byDepth(k.corners(PLATE, 22))) {
    out.push(S(k.cylinder(x, y, 7.2, -PLATE_H - FOOT_H, 1.8, P, 28), { tone: "lo" }));
    out.push(S(k.cylinder(x, y, 5.4, -PLATE_H - FOOT_H + 1.8, FOOT_H - 1.8, P, 28), { tone: "mid" }));
  }
  out.push(S(k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.6), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(PLATE, 5), 0, P), { tone: "lo" }));

  const screws = k.corners(PLATE, 10.5);
  out.push(L(screws.map(([x, y]) => k.ring(x, y, 2.3, 0, P, 16)).join(""), { tone: "lo" }));
  out.push(D(screws.map(([x, y]) => at([x, y, 0])), { size: 0.5 }));

  // Front calibrated acoustic scale strip
  const strip = { x: -116, y: PLATE.y + PLATE.d - 15.5, w: 242, d: 7, r: 1 };
  out.push(S(k.slabOf(strip, 0, 0.7, P, 3), { tone: "lo", crease: "none" }));
  const ticks = k.topTicks(strip.x + 4, strip.x + strip.w - 4, 4, 5, strip.y + 0.6, 0.7, [2.1, 3.8], P);
  out.push(L(ticks.minor, { tone: "lo" }), L(ticks.major, { tone: "mid" }));
  out.push(
    D([at([strip.x + 2, strip.y + 3.5, 0.7]), at([strip.x + strip.w - 2, strip.y + 3.5, 0.7])], {
      size: 0.45,
    }),
  );
  return out.join("");
}

function rails() {
  const out = [];
  for (const y of [-21, 16]) {
    out.push(
      S(k.slabOf({ x: RAIL_FROM, y, w: RAIL_TO - RAIL_FROM, d: 5, r: 1 }, 0, 3, P, 3, 0.4), {
        tone: "mid",
      }),
    );
    out.push(D([RAIL_FROM + 6, RAIL_TO - 6].map((x) => at([x, y + 2.5, 3])), { size: 0.4 }));
  }
  for (const x of [RAIL_FROM - 5, RAIL_TO]) {
    out.push(S(k.slabOf({ x, y: -24, w: 5, d: 48, r: 1.2 }, 0, 7, P, 3, 0.5), { tone: "mid" }));
    out.push(D([at([x + 2.5, -19, 7]), at([x + 2.5, 19, 7])], { size: 0.45 }));
  }
  return out.join("");
}

function fixture() {
  const out = [];
  // Two-tier magnetic bridge block
  out.push(S(k.slabOf(MAG, 0, 11, P, 6, 0.8), { tone: "mid" }));
  out.push(S(k.slabOf(k.insetPlan(MAG, 0.9), 11, MAG_H - 11, P, 6, 0.8), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(MAG, 3.2), MAG_H, P), { tone: "faint" }));
  out.push(
    D(
      [
        at([MAG.x + 5, MAG.y + 5, MAG_H]),
        at([MAG.x + 5, MAG.y + MAG.d - 5, MAG_H]),
        at([MAG.x + MAG.w - 5, MAG.y + 5, MAG_H]),
      ],
      { size: 0.45 },
    ),
  );

  // Knurled rotary trim knob on bridge base
  const knob = [MAG.x + 33, MAG.y + 29];
  out.push(S(k.cylinder(knob[0], knob[1], 6.2, MAG_H, 4.2, P, 32), { tone: "mid" }));
  out.push(L(k.knurl(knob[0], knob[1], 6.2, MAG_H, MAG_H + 4.2, 36, P), { tone: "lo" }));
  out.push(L(k.lineOnTop([knob[0], knob[1]], [knob[0] + 6.2, knob[1]], MAG_H + 4.2, P), { tone: "hi" }));
  out.push(D([at([knob[0], knob[1], MAG_H + 4.2])], { size: 0.55, tone: "hi" }));

  // Turned column & split clamp
  out.push(S(k.cylinder(POST[0], POST[1], 5.2, MAG_H, 4, P, 28), { tone: "mid" }));
  const clamp = { x: POST[0] - 7, y: POST[1] - 7, w: 14, d: 14, r: 2.5 };
  out.push(
    S(k.cylinder(POST[0], POST[1], 3.3, MAG_H + 4, CLAMP_Z - 4 - MAG_H - 4, P, 28), {
      tone: "mid",
      crease: "none",
    }),
  );
  out.push(L([58, 78].map((z) => k.sideArc(POST[0], POST[1], 3.3, z, P, 16)).join(""), { tone: "faint" }));
  out.push(S(k.slabOf(clamp, CLAMP_Z - 4, 12, P, 4, 0.6), { tone: "mid" }));
  out.push(
    S(k.cylinder(POST[0], POST[1], 3.3, CLAMP_Z + 8, POST_TOP - CLAMP_Z - 8, P, 28), {
      tone: "mid",
      crease: "none",
    }),
  );
  out.push(S(k.cylinder(POST[0], POST[1], 4.0, POST_TOP, 2.2, P, 28), { tone: "mid" }));

  // Cantilevered machined transducer arm
  const arm = { x: POST[0] + 7, y: -3, w: DIAL[0] - DIAL_R - POST[0] - 7 + 2, d: 6, r: 2 };
  out.push(S(k.slabOf(arm, CLAMP_Z, 4.2, P, 4, 0.5), { tone: "mid" }));
  out.push(D([at([arm.x + 5, 0, CLAMP_Z + 4.2]), at([arm.x + arm.w - 6, 0, CLAMP_Z + 4.2])], { size: 0.45 }));

  // Side lock thumb-screw on clamp
  const thumb = [clamp.x + 7, clamp.y + clamp.d + 3];
  out.push(
    S(k.slabOf({ x: thumb[0] - 1.4, y: clamp.y + clamp.d, w: 2.8, d: 3, r: 0.8 }, CLAMP_Z + 1, 4, P, 2), {
      tone: "mid",
      crease: "none",
    }),
  );
  out.push(S(k.cylinder(thumb[0], thumb[1] + 1.4, 2.6, CLAMP_Z, 6, P, 20), { tone: "mid" }));
  out.push(L(k.knurl(thumb[0], thumb[1] + 1.4, 2.6, CLAMP_Z, CLAMP_Z + 6, 18, P), { tone: "lo" }));
  return out.join("");
}

function carriage() {
  const out = [
    `<path class="iso-halo" d="${k.haloOf(k.insetPlan(CARRIAGE, 3), CARRIAGE_Z, 0.1, P)}" style="filter:blur(4px)"/>`,
  ];
  out.push(S(k.slabOf(CARRIAGE, CARRIAGE_Z, CARRIAGE_TOP - CARRIAGE_Z, P, 5, 0.6), { tone: "mid" }));
  out.push(
    D([-28, -10, 10, 28].map((x) => at([x, CARRIAGE.y + CARRIAGE.d - 2.6, CARRIAGE_TOP])), {
      size: 0.4,
      tone: "lo",
    }),
  );
  out.push(L(k.lineOnTop([CARRIAGE.x, -16], [CARRIAGE.x + CARRIAGE.w, -16], CARRIAGE_TOP, P), { tone: "faint" }));
  out.push(L(k.lineOnTop([CARRIAGE.x, 16], [CARRIAGE.x + CARRIAGE.w, 16], CARRIAGE_TOP, P), { tone: "faint" }));

  // 4 stepped DSP / synthesis gauge blocks
  STAGES.forEach((stage, index) => {
    const plan = { x: START_LOCAL + STEP * index, y: -12, w: BLOCK_W, d: 24, r: 1 };
    out.push(S(k.slabOf(plan, CARRIAGE_TOP, stage.height, P, 3, 0.5), { tone: "hi", crease: "lo" }));
    out.push(L(k.planOutline(k.insetPlan(plan, 2), CARRIAGE_TOP + stage.height, P, 3), { tone: "faint" }));
  });

  // Carriage slide handle
  const handle = [CARRIAGE.x + CARRIAGE.w - 9, CARRIAGE.y + CARRIAGE.d + 3];
  out.push(
    S(k.slabOf({ x: handle[0] - 2, y: CARRIAGE.y + CARRIAGE.d - 1, w: 4, d: 4, r: 1 }, CARRIAGE_Z + 1, 3, P, 2), {
      tone: "mid",
      crease: "none",
    }),
  );
  out.push(S(k.cylinder(handle[0], handle[1] + 1, 3.1, CARRIAGE_Z, 5, P, 20), { tone: "mid" }));
  out.push(L(k.knurl(handle[0], handle[1] + 1, 3.1, CARRIAGE_Z, CARRIAGE_Z + 5, 18, P), { tone: "lo" }));
  return out.join("");
}

function plunger() {
  const out = [];
  out.push(S(k.cylinder(DIAL[0], DIAL[1], TIP_R, 0, 2.5, P, 20), { tone: "hi", lit: true }));
  out.push(S(k.cylinder(DIAL[0], DIAL[1], 1.4, 2.5, 50, P, 16), { tone: "hi", crease: "none", lit: true }));
  return out.join("");
}

function dial() {
  const out = [];
  const [x, y] = DIAL;
  // Probe guide bushing sleeve
  out.push(S(k.cylinder(x, y, 3.0, 54, DIAL_Z - 54, P, 20), { tone: "mid" }));
  out.push(L(k.sideArc(x, y, 3.0, 61, P, 12), { tone: "lo" }));
  // Arm mounting lug
  out.push(
    S(k.slabOf({ x: x - DIAL_R - 6, y: -4, w: 8, d: 8, r: 1.5 }, DIAL_Z + 2, CLAMP_Z - DIAL_Z - 2, P, 3, 0.4), {
      tone: "mid",
    }),
  );
  // Beveled circular VU bezel
  out.push(S(k.cylinder(x, y, DIAL_R, DIAL_Z, DIAL_H, P, 64, 0.85), { tone: "hi", crease: "lo" }));
  out.push(L(k.knurl(x, y, DIAL_R, DIAL_TOP - 3.4, DIAL_TOP, 84, P, 0.3), { tone: "lo" }));
  out.push(L(k.sideArc(x, y, DIAL_R, DIAL_TOP - 3.4, P, 40), { tone: "faint" }));
  out.push(L(k.ring(x, y, DIAL_R - 2.3, DIAL_TOP, P, 64), { tone: "lo" }));
  // Radial VU ticks
  const ticks = k.radialTicks(x, y, DIAL_R - 3.1, 48, 4, DIAL_TOP, [1.4, 2.9], P);
  out.push(L(ticks.minor, { tone: "lo" }), L(ticks.major, { tone: "mid" }));
  // Right calibration crown
  out.push(S(k.slabOf({ x: x + DIAL_R - 1, y: -2.4, w: 5, d: 4.8, r: 1.2 }, DIAL_Z + 2, 5, P, 3), { tone: "mid" }));
  out.push(
    S(k.slabOf({ x: x + DIAL_R + 3.6, y: -3.2, w: 2.6, d: 6.4, r: 1.2 }, DIAL_Z + 1.2, 6.6, P, 3), {
      tone: "mid",
    }),
  );
  // Center jewel pivot ring and face mark
  out.push(L(k.ring(x, y, 1.7, DIAL_TOP, P, 16), { tone: "mid" }));
  out.push(k.faceTextSvg(k.topMatrix([x, y + 9.5], DIAL_TOP, P, "x"), "LUFS", { size: 2.3, tone: "lo", anchor: "middle" }));
  return out.join("");
}

const needleAt = (turn) => {
  const angle = -0.35 * Math.PI + turn * Math.PI * 1.45;
  const [x, y] = DIAL;
  return k.lineOnTop(
    [x - Math.sin(angle) * 3.6, y + Math.cos(angle) * 3.6],
    [x + Math.sin(angle) * (DIAL_R - 4.2), y - Math.cos(angle) * (DIAL_R - 4.2)],
    DIAL_TOP + 0.25,
    P,
  );
};

// Default landing pose: Stage 4 (-16 LUFS Master)
const INITIAL_STAGE = 3;
const startX = STOPS[INITIAL_STAGE];

const svg = k.figureSvg({
  width: WIDTH,
  height: HEIGHT,
  label:
    "Isometric acoustic mastering bench showing four stepped VoxLoom pipeline stages (Normalize, Neural Weave, Breath Stitch, and -16 LUFS Master) sliding along dual steel rails beneath a spring-loaded probe and calibrated circular LUFS gauge.",
  body: [
    plate(),
    rails(),
    fixture(),
    `<g data-part="carriage" transform="${k.translateAlong(P, [startX, 0, 0])}">${carriage()}</g>`,
    `<g data-part="plunger" transform="${k.translateAlong(P, [0, 0, CARRIAGE_TOP + BLOCKS[INITIAL_STAGE]])}">${plunger()}</g>`,
    dial(),
    `<path data-part="needle" class="iso-line" data-tone="red" data-free="start" d="${needleAt(BLOCKS[INITIAL_STAGE] / PER_TURN)}" style="stroke-width:1.25"/>`,
  ],
});

const plateMarkup = k.plateHtml({
  fig: "Fig 1",
  title: "Acoustic Mastering Bench",
  hint: "Hover, click, or use arrow keys",
  readout: `${STAGES[INITIAL_STAGE].label} · ${STAGES[INITIAL_STAGE].lufs.toFixed(1)} LUFS`,
  keys: [
    { mark: "lit", label: "Active probe and VU needle (tracks calibrated gain & loudness)" },
    { mark: "raised", label: "Four stepped stages: Normalize, Neural Weave, Breath Stitch, -16 LUFS Master" },
  ],
  caption:
    "Each stage block lifts the carbide probe to its signal level along dual steel rails. The circular VU gauge tracks integrated loudness from raw text normalization through -16.0 LUFS broadcast mastering.",
  body: `<div class="iso-stage" tabindex="0" role="slider" aria-label="VoxLoom acoustic mastering bench: use left and right arrow keys to inspect each pipeline stage" aria-valuemin="1" aria-valuemax="4" aria-valuenow="4">${svg}</div>`,
});

const clientScript = `
const P = ${JSON.stringify(P)};
const STAGES = ${JSON.stringify(STAGES)};
const BLOCKS = ${JSON.stringify(BLOCKS)};
const DIAL = ${JSON.stringify(DIAL)};
const DIAL_R = ${DIAL_R}, DIAL_TOP = ${DIAL_TOP}, PER_TURN = ${PER_TURN}, STEP = ${STEP}, BLOCK_W = ${BLOCK_W}, START_LOCAL = ${START_LOCAL}, TIP_R = ${TIP_R}, BASE = ${CARRIAGE_TOP};
const STOPS = ${JSON.stringify(STOPS)};
const REACH = ${JSON.stringify(REACH)};

const RADIANS = Math.PI / 180;
const UNIT = Math.sqrt(1.6);
function cameraOf(p) {
  const a = (p.azimuth ?? 45) * RADIANS, e = (p.elevation ?? 30) * RADIANS;
  return { sinA: Math.sin(a), cosA: Math.cos(a), sinE: Math.sin(e), cosE: Math.cos(e), k: p.scale * UNIT };
}
function iso([x, y, z], p) {
  const { sinA, cosA, sinE, cosE, k } = cameraOf(p);
  return [p.origin[0] + (x * sinA - y * cosA) * k, p.origin[1] + ((x * cosA + y * sinA) * sinE - z * cosE) * k];
}
function translateAlong(p, [dx, dy, dz]) {
  const o = iso([0, 0, 0], p), m = iso([dx, dy, dz], p);
  return "translate(" + (Math.round((m[0] - o[0]) * 100) / 100) + " " + (Math.round((m[1] - o[1]) * 100) / 100) + ")";
}
function tenth(v) {
  const t = (Math.round(v * 10) / 10).toFixed(1).replace(/\\.0$/, "");
  return t === "-0" ? "0" : t;
}
function needleAt(turn) {
  const angle = -0.35 * Math.PI + turn * Math.PI * 1.45;
  const [x, y] = DIAL;
  const a = iso([x - Math.sin(angle) * 3.6, y + Math.cos(angle) * 3.6, DIAL_TOP + 0.25], P);
  const b = iso([x + Math.sin(angle) * (DIAL_R - 4.2), y - Math.cos(angle) * (DIAL_R - 4.2), DIAL_TOP + 0.25], P);
  return "M" + tenth(a[0]) + " " + tenth(a[1]) + "L" + tenth(b[0]) + " " + tenth(b[1]);
}

export function mountAcousticBench(root, onStageChange) {
  const stage = root.querySelector(".iso-stage");
  if (!stage) return { selectStage: () => {} };
  const svg = stage.querySelector("svg");
  const carriage = svg.querySelector('[data-part="carriage"]');
  const plunger = svg.querySelector('[data-part="plunger"]');
  const needle = svg.querySelector('[data-part="needle"]');
  const readout = root.querySelector("[data-readout]");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  const heightUnder = (cx) => {
    let top = BASE;
    BLOCKS.forEach((h, idx) => {
      const from = cx + START_LOCAL + STEP * idx, to = from + BLOCK_W;
      if (to > DIAL[0] - TIP_R && from < DIAL[0] + TIP_R) top = Math.max(top, BASE + h);
    });
    return top;
  };
  const stageUnder = (cx) =>
    BLOCKS.findIndex((_, idx) => {
      const from = cx + START_LOCAL + STEP * idx;
      return DIAL[0] >= from - 1 && DIAL[0] <= from + BLOCK_W + 1;
    });

  let x = ${startX}, target = x, tip = { at: BASE + BLOCKS[${INITIAL_STAGE}], rate: 0 };
  let frame = 0, last = 0, clock = 0, touring = !still.matches, visible = false, idleTimer = 0;
  let lastStageIdx = ${INITIAL_STAGE};

  function draw() {
    carriage.setAttribute("transform", translateAlong(P, [x, 0, 0]));
    plunger.setAttribute("transform", translateAlong(P, [0, 0, tip.at]));
    needle.setAttribute("d", needleAt((tip.at - BASE) / PER_TURN));
    const idx = stageUnder(x);
    const active = idx >= 0 ? STAGES[idx] : null;
    const text = active ? active.label + " · " + active.lufs.toFixed(1) + " LUFS" : "transition · " + (tip.at - BASE).toFixed(1) + " dB";
    if (readout && readout.textContent !== text) readout.textContent = text;
    if (idx >= 0 && idx !== lastStageIdx) {
      lastStageIdx = idx;
      stage.setAttribute("aria-valuenow", String(idx + 1));
      stage.setAttribute("aria-valuetext", active.label + " (" + active.detail + ")");
      if (typeof onStageChange === "function") onStageChange(idx, active);
    }
  }

  function tick(now) {
    const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
    last = now;
    const calm = still.matches;
    if (touring && !calm) {
      clock += dt;
      target = STOPS[Math.floor(clock / 2.8) % STOPS.length];
    }
    x = calm ? target : x + (target - x) * (1 - Math.exp(-dt / 0.26));
    if (Math.abs(target - x) < 0.01) x = target;
    const want = heightUnder(x);
    const stiff = 420, drag = calm ? 2 * Math.sqrt(420) : 26;
    for (let i = 0; i < 4; i++) {
      tip.rate += ((want - tip.at) * stiff - tip.rate * drag) * dt / 4;
      tip.at += tip.rate * dt / 4;
    }
    if (Math.abs(want - tip.at) < 0.005 && Math.abs(tip.rate) < 0.005) { tip.at = want; tip.rate = 0; }
    draw();
    const settled = (!touring || calm) && x === target && tip.rate === 0 && tip.at === want;
    frame = visible && !settled ? requestAnimationFrame(tick) : 0;
  }

  const run = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
  const steer = (next, resumeAuto = true) => {
    touring = false;
    target = clamp(next, REACH[0], REACH[1]);
    clearTimeout(idleTimer);
    if (resumeAuto && !still.matches) {
      idleTimer = setTimeout(() => { touring = true; clock = 0; run(); }, 4800);
    }
    run();
  };

  new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    if (visible) run();
  }, { rootMargin: "120px 0px" }).observe(stage);

  stage.addEventListener("pointermove", (e) => {
    const box = svg.getBoundingClientRect();
    const share = clamp(((e.clientX - box.left) / box.width - 0.22) / 0.56, 0, 1);
    steer(REACH[1] - share * (REACH[1] - REACH[0]));
  });
  stage.addEventListener("keydown", (e) => {
    const here = STOPS.reduce((best, s, i) => (Math.abs(s - target) < Math.abs(STOPS[best] - target) ? i : best), 0);
    let to = null;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") to = Math.min(STOPS.length - 1, here + 1);
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") to = Math.max(0, here - 1);
    if (e.key === "Home") to = 0;
    if (e.key === "End") to = STOPS.length - 1;
    if (to === null) return;
    e.preventDefault();
    steer(STOPS[to]);
  });

  draw();
  return {
    selectStage(idx) {
      const safe = clamp(idx, 0, STOPS.length - 1);
      steer(STOPS[safe], false);
      if (!visible) { x = STOPS[safe]; tip.at = BASE + BLOCKS[safe]; tip.rate = 0; draw(); }
    },
  };
}
`;

mkdirSync(join(ROOT, "docs"), { recursive: true });
mkdirSync(join(ROOT, ".shots"), { recursive: true });

// 1. Standalone verification page in .shots/ so anatomy/scripts/lines.mjs can check every single stroke!
const standaloneHtml = k.pageHtml({
  title: "VoxLoom Acoustic Mastering Bench",
  theme: "light",
  width: 720,
  body: plateMarkup,
  script: `${clientScript.replace(/^export /m, "")}\nmountAcousticBench(document);\n`,
});
writeFileSync(join(ROOT, ".shots", "figure-check.html"), standaloneHtml, "utf8");

// 2. Self-contained ES module for docs/index.html
const docsModule = `// Generated by scripts/build-figure.mjs using the Anatomy iso-kit.
export const ACOUSTIC_BENCH_CSS = ${JSON.stringify(k.ISO_CSS)};
export const ACOUSTIC_BENCH_HTML = ${JSON.stringify(plateMarkup)};
export const ACOUSTIC_STAGES = ${JSON.stringify(STAGES)};
${clientScript}
`;
writeFileSync(join(ROOT, "docs", "acoustic-bench.js"), docsModule, "utf8");
console.log("Built docs/acoustic-bench.js and .shots/figure-check.html cleanly.");
