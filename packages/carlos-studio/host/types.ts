/**
 * The shapes the host adapter and the controllers it feeds share. They mirror
 * the parts of Light's `@lightstart/admin` (MIT) that Studio's controllers
 * used, and the small library interface carlOS fills.
 */

/** One entry of a listing. */
export interface FileEntry {
  path: string;
  name: string;
  kind: "file" | "dir";
  size: number;
  modified: number;
}

/** The store a tool reads and writes through; carlOS supplies one over its files. */
export interface FilesBackend {
  read(path: string): Promise<string | null>;
  readBlob(path: string): Promise<Blob | null>;
  write(path: string, content: string | Blob): Promise<void>;
  delete(path: string): Promise<void>;
  list(dir: string): Promise<FileEntry[]>;
  exists(path: string): Promise<boolean>;
}

/** What the host answers for the page state the shell draws. */
export interface AdminPageConfig {
  title: string;
  folders: readonly string[];
  tools: Record<string, Record<string, unknown>>;
  serverTools: readonly string[];
}

/** How a notification is marked. */
export type AdminNotificationKind = "info" | "success" | "warning" | "error";

/** One notification a host may list. */
export interface AdminNotification {
  id: string;
  title: string;
  body?: string;
  kind?: AdminNotificationKind;
  at: number;
}

/** The kind of a toast. */
export type DialogKind = "info" | "warning" | "error";

/** A confirmation waiting on the host's shell. */
export interface ConfirmDialog {
  kind: "confirm";
  text: string;
  confirmLabel: string;
  danger: boolean;
  resolve: (confirmed: boolean) => void;
}

/** A prompt waiting on the host's shell. */
export interface PromptDialog {
  kind: "prompt";
  text: string;
  value: string;
  placeholder: string;
  resolve: (answer: string | null) => void;
}

/** The confirmation or prompt the shell draws now, if any. */
export type ActiveDialog = ConfirmDialog | PromptDialog;

/** A library asset as Studio's picker rows read it. */
export interface LibraryItem {
  uri: string;
  hash?: string;
  name?: string;
  title?: string;
  kind?: string;
  ext?: string;
  size?: number;
  mimeType?: string;
  poster?: string | { uri: string } | null;
  transcript?: unknown;
  [key: string]: unknown;
}

/** What a library import answers. */
export interface ImporterResult {
  kind?: string;
  blob?: Blob;
  name?: string;
}

/** One generate action the library advertises on an asset. */
export interface LibraryGenerateAction {
  id: string;
  title: string;
  run: (asset: LibraryAsset) => unknown;
}

/** The library's generate actions as the editor reads them. */
export interface StudioGenerateActions {
  items: { value: LibraryGenerateAction[] };
}

/**
 * The AAC transcoder an app provides through `configureHost({ transcode })`: an MP4 Blob whose
 * sound becomes AAC, reporting its progress from 0 to 1. A tab with no host falls back to ffmpeg.wasm.
 */
export type TranscodeAudio = (input: Blob, onProgress?: (progress: number) => void) => Promise<Blob>;

/** The small library interface carlOS provides through `configureHost({ library })`. */
export interface StudioLibrary {
  generateActions?: StudioGenerateActions;
  importToLibrary(file: Blob & { name?: string }): Promise<string>;
  removeFromLibrary(hashOrUri: string): Promise<number>;
  mediaItems(): Promise<LibraryItem[]>;
  libraryHashFromUri(uri: string): string | null;
  readTranscript(hashOrUri: string): Promise<unknown | null>;
  importerFor?(url: string): string | null;
  runImporter?(id: string | null, options: { url: string; mode?: string }): Promise<ImporterResult | null>;
}

/** A library asset as Studio's generated actions pass it. */
export interface LibraryAsset {
  uri: string;
  hash: string;
  ext: string;
  size: number;
  mimeType: string;
  kind: string;
  companions: Record<string, unknown>;
  tags: string[];
  derivedFrom: string[];
}
