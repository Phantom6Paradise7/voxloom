# VoxLoom Design & Architecture Specification

## Concept Card

- **Idea:** Replace robotic Google/browser TTS with studio-realistic multilingual open-weight speech, human prosody normalization, and `-16 LUFS` broadcast mastering in one zero-Python package and live browser console.
- **Metaphor:** A Studer/Nagra broadcast mastering bench and acoustic loom: machined anodized aluminum, etched tick rulers, calibrated VU needles, physical `A / B` audition switching.
- **Signature:** The live **A/B Broadcast Audition Desk** (side-by-side comparison of flat browser/Google `speechSynthesis` against live in-browser Kokoro-82M WebGPU/WASM neural speech + real-time WebAudio oscilloscope + live spoken-text normalizer diff), paired with an interactive isometric **Anatomy** acoustic bench (`Fig 1`).
- **Emotion:** Calm, tactile studio authority in the first 3 seconds.
- **Motion verb:** Settle like a damped VU needle — fast attack, calibrated spring settle, zero decorative bounce.
- **Screenshot:** The hero audition desk showing live Turkish/English spoken-text normalization and waveform oscilloscope, followed by the isometric acoustic mastering bench.

## Art Direction System

### Palette (Studer Aluminum Broadcast Bench)
| Role | Hex | Contrast / Use |
|---|---|---|
| `ground` | `#ECEEF0` | Anodized studio aluminum page ground |
| `ground-2` | `#E2E5E9` | Recessed deck plates and figure card surface |
| `ink` | `#111316` | Carbon display & body text (15.8:1 on `ground`) |
| `muted` | `#4B525C` | Secondary captions & notes (6.7:1 on `ground`, AA+) |
| `line` | `#C8CDD4` | Etched hairlines, seams, and calibrated rules |
| `accent` | `#C93B14` | Nagra VU signal vermilion (5.1:1 on `ground`) — active transport, VU needle, single lit acoustic probe |
| `deck` | `#14171C` | Recessed acoustic monitor cavity for live oscilloscope & terminal |

*Genericness check:* Avoided warm cream + serif + terracotta, avoided neon-on-black SaaS dark mode, avoided rounded glassmorphism cards and decorative uppercase eyebrows. Every hairline acts as an instrument scale or seam; one sharp `4px` industrial corner radius rule across controls and console bezels.

### Typography
- **Display:** `Space Grotesk` (600/700, `-0.04em` tracking, `0.94` leading, fluid `clamp(2.4rem, 6vw, 5.2rem)`).
- **Body:** `DM Sans` (400/500, `17px`, `1.55` leading).
- **Readouts & Code:** `JetBrains Mono` (400/500, `tabular-nums`, reserved strictly for live dB/LUFS/ms/kHz readouts, normalized phonetic tokens, and API/CLI commands).

### Isometric Explainer Figure (`Fig 1`, built with `/anatomy`)
- **Size:** Figure (~65 solid parts, 4-tone shading, light theme matched to `#ECEEF0` / `#E2E5E9` with `#C93B14` lit acoustic stylus & VU needle).
- **Object:** A machined aluminum acoustic mastering bench on 4 cylindrical feet, dual steel guide rails with end-blocks, a sliding 4-stage acoustic carriage (4 calibrated stepped stage blocks: `1. Normalize`, `2. Neural Weave`, `3. Breath Stitch`, `4. -16 LUFS Master`), a magnetic post with knurled tension knob and cantilevered transducer arm, a live lit acoustic probe resting on the active block, and a circular VU dial gauge whose needle springs directly to the stage's real LUFS/latency model value.
- **Interaction:** Pointer scrub, stage click, keyboard `← / →` stepping, calm idle tour paused when offscreen or under `prefers-reduced-motion`.
