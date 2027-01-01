/* The shapes of the app's data, so VS Code can complete names and explain them on hover. The build ignores this file. */

/** A way to tune the four strings. MIDI notes, string 4 first; empty for "any note". */
interface Tuning {
  id: string;
  name: string;
  strings: number[];
}

interface ChordKind {
  /** What follows the root's name: '', 'm', '7', … */
  id: string;
  name: string;
  /** Half steps above the root */
  notes: number[];
  /** The letter each note is spelled with, counted from the root's */
  steps: number[];
  /** Notes that may be left out (half steps above the root) */
  skip?: number[];
}

/** One way to hold a chord. Lists run from string 4 to string 1. */
interface Shape {
  frets: number[];
  /** 0 open, 1 index … 4 little */
  fingers: number[];
  /** The first and last string one finger lies across */
  barre: [number, number] | null;
  low: number;
  high: number;
  effort: number;
}

interface StrumPlan {
  /** Chord names, a bar each: 'C C F G7' */
  bars: string;
  /** Beats in a bar; 4 if left out */
  beats?: 2 | 3 | 4;
  /** An eighth note each: D down, U up, . nothing, 4 3 2 1 one string */
  pattern: string;
  bpm: number;
  loops: number;
}

interface Step {
  t: string;
  p: string[];
  pic?: 'parts' | 'tab' | 'fingers';
  chord?: string;
  check?: { chord: string } | { notes: [string: number, fret: number][] };
  strum?: StrumPlan;
  song?: string;
  tuner?: boolean;
}
interface Lesson {
  /** Progress is saved under this: never change a published one */
  id: string;
  title: string;
  steps: Step[];
}
interface Unit {
  unit: string;
  lessons: Lesson[];
}

interface Song {
  /** Progress is saved under this: never change a published one */
  id: string;
  title: string;
  by: string;
  /** A place in SONG_GROUPS */
  group: number;
  beats: 2 | 3 | 4;
  bpm: number;
  pattern: string;
  /** Words and chords only: the bar timing hasn't been checked */
  free?: boolean;
  lines: string[];
}

/** Saved as uketune_v1 */
interface Settings {
  tuning: string;
  a4: number;
  lefty: boolean;
}

/** Saved as uketune_progress_v1. Dates are 'YYYY-MM-DD'. */
interface Progress {
  lessons: Record<string, string>;
  chords: Record<string, string>;
  songs: Record<string, number>;
  days: string[];
}
