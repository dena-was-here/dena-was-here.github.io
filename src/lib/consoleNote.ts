/**
 * A hello in the browser console for developers who open the inspector (Dena, 2026-11-24):
 * the pixel mark drawn in coloured blocks, a line about the site, and where to look next.
 * Printed once per visit. Purely a treat: nothing on the site depends on it.
 */
export interface ConsoleNote {
  greeting: string;
  body: string;
  kit: string;
  email: string;
}

// The pixel mark's colours (tokens.css: teal-700, teal-500, teal-400, pink-500), as hex:
// the console can't read CSS custom properties.
const T7 = '#097480';
const T5 = '#2aa3b2';
const T4 = '#3fb8c6';
const PINK = '#e64780';

/** The pixel mark, row by row, as in PixelMark (null is a gap). */
const MARK: readonly (readonly (string | null)[])[] = [
  [null, T4, PINK],
  [T7, T5, null],
];

const block = (colour: string | null) =>
  `background:${colour ?? 'transparent'};padding:0 0.5em;line-height:1.5;`;

/** The arguments for one console.log call: a format string, then one style per %c. */
export function consoleNoteArgs(note: ConsoleNote, kitUrl: string, email: string | null): string[] {
  const rows = MARK.map((row) => row.map(() => '%c ').join('')).join('%c\n');
  const styles = MARK.flatMap((row, i) => [
    ...row.map(block),
    ...(i < MARK.length - 1 ? [''] : []),
  ]);
  const lines = [
    `%c\n\n${note.greeting}`,
    `%c${note.body}`,
    `${note.kit} ${kitUrl}`,
    ...(email ? [`${note.email} ${email}`] : []),
  ];
  return [
    `${rows}${lines.join('\n')}`,
    ...styles,
    'font-weight:bold;font-size:1.2em;',
    'font-weight:normal;font-size:1em;',
  ];
}

let printed = false;

/** Print the note once per visit (route changes don't repeat it). */
export function printConsoleNote(note: ConsoleNote, kitUrl: string, email: string | null): void {
  if (printed) return;
  printed = true;
  // The whole point is the console, so this is the one deliberate log on the site.
  console.info(...consoleNoteArgs(note, kitUrl, email));
}
