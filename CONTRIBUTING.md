# Contributing to VoxLoom

Thank you for helping improve open-weight, human-sounding multilingual speech synthesis.

## Development Workflow

1. Fork the repository and create a branch from `main`.
2. Ensure you are running Node.js `>= 20.0.0`.
3. Install dev dependencies and run the full verification suite:

```bash
npm install
npm run verify
```

`npm run verify` runs strict TypeScript typechecking (`noUncheckedIndexedAccess: true`), builds `dist/`, and executes all unit and integration tests under `test/`.

## Project Layout

- `src/lang.ts` — 35+ language detector (Unicode scripts + Latin diacritic/stopword scoring)
- `src/normalizer.ts` — Spoken-text normalizer (Turkish, English, Markdown/HTML/URL stripping, currencies, times, dates, versions, abbreviations)
- `src/chunker.ts` — Abbreviation-safe sentence/clause chunker and LLM `createStreamingChunker()`
- `src/dialogue.ts` — Multi-speaker `[Speaker]: ...` dialogue parser
- `src/dsp.ts` — Pure-TypeScript broadcast mastering (DC filter, RBJ vocal EQ, ITU-R BS.1770 LUFS metering, soft limiter, room-tone stitching, resampling)
- `src/wav.ts` — Zero-dependency RIFF/WAVE & PCM16 codec
- `src/voices.ts` — Open-weight voice catalog, OpenAI alias map, and voice blending parser
- `src/engine.ts` — `VoxLoom` orchestrator and backends (`KokoroBackend`, `PiperBackend`, `OpenAICompatibleBackend`, `CustomBackend`)
- `src/server.ts` — OpenAI-compatible `/v1/audio/speech` HTTP server
- `src/mcp.ts` — Model Context Protocol JSON-RPC 2.0 stdio server
- `src/cli.ts` — Zero-dependency CLI entry point
- `docs/` — Live WebGPU A/B Broadcast Audition Studio and API reference

## Pull Request Guidelines

- Keep runtime dependencies at zero (`kokoro-js` remains an optional peer dependency).
- Add regression tests in `test/` for every bug fix or language normalizer expansion.
- Use clear [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `test:`).
- Ensure `npm run verify` passes before opening your PR.
