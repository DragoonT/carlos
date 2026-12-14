/** The delivery unit's shapes: `T` props and the take/script/metrics/alignment records. */
export type Prop<V> = import("@lightstart/light/types").TypeDefinition<V>;

/** A transcript word (see lib/metrics.js, lib/alignment.js). */
export interface Word {
  word: string;
  start: number;
  end: number;
  confidence?: number | null;
}

/** A detected filler phrase (lib/metrics.js `findFillers`). */
export interface Filler {
  word: string;
  start: number;
  end: number;
  index: number;
}

/** A silence gap between words (lib/metrics.js `computeMetrics`). */
export interface Pause {
  start: number;
  end: number;
  dur: number;
}

/** Delivery pace/filler/pause measurements (lib/metrics.js `computeMetrics`). */
export interface Metrics {
  wordCount: number;
  wpm: number;
  articulationWpm: number;
  fillerCount: number;
  fillerRate: number;
  fillers: Filler[];
  pauses: Pause[];
  longestPause: number;
  pauseTimePct: number;
  leadingSilence: number;
  trailingSilence: number;
}

export interface AlignmentSubstitution {
  expected: string;
  heard: string;
  start: number;
  end: number;
  confidence: number | null;
}

export interface AlignmentDeletion {
  expected: string;
  afterIndex: number;
}

export interface AlignmentInsertion {
  heard: string;
  start: number;
  end: number;
}

export interface AlignmentLowConfidence {
  word: string;
  start: number;
  end: number;
  confidence: number;
}

/** Script-vs-transcript comparison (lib/alignment.js `alignScript`). */
export interface Alignment {
  accuracy: number;
  expectedCount: number;
  matches: number;
  substitutions: AlignmentSubstitution[];
  deletions: AlignmentDeletion[];
  insertions: AlignmentInsertion[];
  lowConfidence: AlignmentLowConfidence[];
}

export interface PronunciationNote {
  word: string;
  heard: string;
  at: string;
  why: string;
  fix: string;
}

/** AI or metrics-only critique of a take (lib/critique.js). */
export interface Feedback {
  offline?: boolean;
  tone?: string;
  score: number | null;
  dimensions?: Record<string, number | null>;
  headline: string;
  strengths: string[];
  improvements: string[];
  pronunciationNotes: PronunciationNote[];
  rewrite: string;
  createdAt?: string;
}

/** A practice take row (models.js `takes`). */
export interface Take {
  id: string;
  drillId: string;
  category: string;
  drillTitle: string;
  script: string;
  audioUri: string;
  /** The sound's path under the home, so the library can find and transcribe it. */
  audioPath?: string;
  audioHash: string;
  ext: string;
  durationSec: number;
  language: string;
  transcript: string;
  words: Word[];
  /** The waveform, `WAVE_BUCKETS` peaks from 0 to 1 (lib/waveform.js); empty when the audio could not be decoded. */
  peaks: number[];
  metrics: Metrics | null;
  alignment: Alignment | null;
  feedback: Feedback | null;
  source: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

/** A take that has been transcribed and measured: `metrics` (and usually `alignment`) are present. */
export type AnalyzedTake = Take & { metrics: Metrics };

/** A saved practice script row (models.js `scripts`). */
export interface Script {
  id: string;
  title: string;
  category: string;
  script: string;
  targetDurationSec: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

/** One transcribed word with its timing. */
export interface SttWord {
  word: string;
  start: number;
  end: number;
  confidence?: number | null;
}

/** A transcription the transcriber seam answers. */
export interface SttResult {
  text: string;
  words: SttWord[];
  duration: number;
  language?: string | null;
  backend?: string;
  engine?: string;
  modelId?: string;
}

/** Progress a transcriber reports while it loads or listens. */
export interface SttProgress {
  stage: string;
  pct?: number;
  message?: string;
  file?: string;
  loaded?: number;
  total?: number;
}

/** A practice drill (built-in from drills/index.js `DRILLS`, or user-script-derived). */
export interface Drill {
  id: string;
  title: string;
  category: string;
  description: string;
  script: string;
  scriptType: "read" | "improv";
  targetDurationSec: number;
  difficulty: number;
  tips: string[];
  scriptId?: string;
}
