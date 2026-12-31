/**
 * Tempo des Beispielgesprächs mit dem KI-Leitstand: Erst klingelt es, dann spricht eine Stimme nach der anderen. Die Zeilen des Leitstands
 * folgen der Aufnahme Wort für Wort, auch ohne Ton. Markus' Zeilen sind nicht gesprochen, ihre Wörter verteilen sich nach der Länge.
 * RING, TURN und END stecken genauso in der Tondatei: Wer hier etwas ändert, muss sie neu schneiden.
 */
const RING = 2600;
const TURN = 450;
const END = 900;
// Eine Ziffer spricht sich länger, als sie geschrieben ist.
const lengthOf = (word: string) => 130 + Math.min(word.replace(/\d/g, "ziff").length, 24) * 34 + (/[.?!:]$/.test(word) ? 420 : /,$/.test(word) ? 180 : 0);

/** `words` sind die Zeitpunkte, an denen die Wörter beginnen, in Millisekunden ab dem ersten Klingeln. */
export type Spoken = { from: number; until: number; words: readonly number[] };

export const speechOf = (lines: readonly { text: string; ms: number; at?: readonly number[] }[]): { lines: Spoken[]; talk: number; total: number } => {
  let time = RING;
  const spoken = lines.map(({ text, ms, at }, index) => {
    if (index) time += TURN;
    const from = time;
    const lengths = text.split(" ").map(lengthOf);
    const share = ms / lengths.reduce((sum, length) => sum + length, 0);
    let passed = 0;
    const words = lengths.map((length) => {
      const start = passed * share;
      passed += length;
      return start;
    });
    time += ms;
    return { from, until: time, words: (at ?? words).map((start) => from + start) };
  });
  return { lines: spoken, talk: RING, total: time + END };
};

/** Wer gerade spricht und bis zu welchem Wort. Vor dem Abheben ist `line` -1, nach dem Auflegen die Zahl der Zeilen. */
export const spokenAt = (lines: readonly Spoken[], time: number): { line: number; words: number } => {
  if (time < lines[0].from) return { line: -1, words: 0 };
  if (time >= lines[lines.length - 1].until + END) return { line: lines.length, words: 0 };
  const next = lines.findIndex((line) => line.from > time);
  const line = (next < 0 ? lines.length : next) - 1;
  return { line, words: lines[line].words.filter((start) => start <= time).length };
};
