export type AudioCodec = "aac" | "opus";

export class BufferTarget {
  readonly buffer: ArrayBuffer;
}

export class Mp4OutputFormat {
  constructor(options?: { fastStart?: "in-memory" | "fragmented" | boolean });
}

export class Output {
  constructor(options: { target: BufferTarget; format: Mp4OutputFormat });
  readonly target: BufferTarget;
  addVideoTrack(source: EncodedVideoPacketSource, options?: { frameRate?: number }): void;
  addAudioTrack(source: EncodedAudioPacketSource, options?: { decoderConfig?: { codec: string; numberOfChannels: number; sampleRate: number } }): void;
  start(): Promise<void>;
  finalize(): Promise<void>;
}

export class EncodedPacket {
  static fromEncodedChunk(chunk: EncodedVideoChunk | EncodedAudioChunk): EncodedPacket;
}

export class EncodedVideoPacketSource {
  constructor(codec: string);
  add(packet: EncodedPacket, metadata?: unknown): void;
}

export class EncodedAudioPacketSource {
  constructor(codec: AudioCodec);
  add(packet: EncodedPacket, metadata?: unknown): void;
}

export class BlobSource {
  constructor(blob: Blob);
}

export const ALL_FORMATS: readonly string[];

export interface VideoTrack {
  canDecode(): Promise<boolean>;
  computeDuration(): Promise<number>;
  getDisplayWidth?(): Promise<number>;
  getDisplayHeight?(): Promise<number>;
  displayWidth?: number;
  displayHeight?: number;
}

export class Input {
  constructor(options: { formats: readonly string[]; source: BlobSource });
  getPrimaryVideoTrack(): Promise<VideoTrack | null>;
  dispose?(): void;
}

export interface CanvasFrame {
  canvas: HTMLCanvasElement;
  timestamp: number;
  duration: number;
}

export class CanvasSink {
  constructor(track: VideoTrack, options?: { poolSize?: number });
  canvases(start: number): AsyncIterable<CanvasFrame>;
}
