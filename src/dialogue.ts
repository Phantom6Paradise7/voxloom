import type { DialogueTurn } from "./types.js";

export interface ParseDialogueOptions {
  /** Optional map of speaker label (case-insensitive) to voice ID. */
  readonly voices?: Readonly<Record<string, string>>;
  /** Pause inserted between consecutive speaker turns (ms). Default: 380. */
  readonly turnPauseMs?: number;
  /** Default speaker name for lines that have no explicit speaker prefix. */
  readonly defaultSpeaker?: string;
}

const BRACKET_LINE_RE = /^\s*\[([^\]]{1,40})\]\s*:\s*(.+)$/;
const COLON_LINE_RE = /^\s*([\p{L}][\p{L}\p{N}_ .-]{0,28})\s*:\s*(.+)$/u;

/**
 * Parses a multi-speaker dialogue script such as:
 *   [Host]: Merhaba, bugün ses sentezini konuşuyoruz.
 *   [Guest]: Evet, kulağa tamamen insan gibi geliyor.
 *
 * Also supports `Host: ...` syntax and merges multi-line continuations into
 * the active speaker's turn.
 */
export function parseDialogueScript(
  script: string,
  options: ParseDialogueOptions = {},
): DialogueTurn[] {
  const turnPauseMs = options.turnPauseMs ?? 380;
  const defaultSpeaker = options.defaultSpeaker ?? "Narrator";

  const voiceMap = new Map<string, string>();
  if (options.voices) {
    for (const [k, v] of Object.entries(options.voices)) {
      voiceMap.set(k.trim().toLowerCase(), v);
    }
  }

  const lines = script.replace(/\r\n/g, "\n").split("\n");
  const turns: Array<{ speaker: string; text: string }> = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const bracketMatch = line.match(BRACKET_LINE_RE);
    if (bracketMatch && bracketMatch[1] && bracketMatch[2]) {
      turns.push({ speaker: bracketMatch[1].trim(), text: bracketMatch[2].trim() });
      continue;
    }

    const colonMatch = line.match(COLON_LINE_RE);
    if (colonMatch && colonMatch[1] && colonMatch[2]) {
      const label = colonMatch[1].trim();
      // Avoid mis-parsing URLs like "https://..." or times like "14:30"
      if (!/^https?$/i.test(label) && !/^\d+$/.test(label)) {
        turns.push({ speaker: label, text: colonMatch[2].trim() });
        continue;
      }
    }

    const prev = turns[turns.length - 1];
    if (prev) {
      prev.text = `${prev.text} ${line}`;
    } else {
      turns.push({ speaker: defaultSpeaker, text: line });
    }
  }

  return turns.map((turn, index) => ({
    index,
    speaker: turn.speaker,
    voice: voiceMap.get(turn.speaker.toLowerCase()),
    text: turn.text,
    pauseAfterMs: index === turns.length - 1 ? 140 : turnPauseMs,
  }));
}
