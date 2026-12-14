/**
 * The studio's shapes: the shared ones every unit reads, then the editor's own.
 *
 * The shapes the Studio core, its data modules and its editor share.
 */

export type Prop<V> = import("@lightstart/light/types").TypeDefinition<V>;

/** One entry of a directory listing, as `StudioFs.list` returns it. */
export interface FsEntry {
  name: string;
  uri: string;
  type: string;
}

/** A markdown record in the content index: its path and fetched frontmatter. */
export interface ContentEntry {
  path: string;
  frontmatter: Record<string, unknown>;
}

/**
 * The project files a Studio unit reads and writes. The admin's `files` backend
 * implements it; the core never reaches a filesystem itself.
 */
export interface StudioFs {
  exists(uri: string): Promise<boolean>;
  readFile(uri: string): Promise<string | null>;
  readFileAsBlob(uri: string): Promise<Blob | null>;
  list(uri: string): Promise<FsEntry[]>;
  writeFile(uri: string, content: string | Blob): Promise<void>;
  delete(uri: string): Promise<void>;
  deleteFolder(uri: string): Promise<void>;
  rename(oldUri: string, newUri: string): Promise<void>;
  getRootPath(): string;
}

/** One reversible operation pushed onto a resource's undo stack. */
export interface UndoTransaction {
  label?: string;
  undo(): Promise<unknown> | unknown;
  redo(): Promise<unknown> | unknown;
}

/** The open document an undo step hands a snapshot back to. */
export interface StudioDocument {
  activeSlug: string | null;
  restoreSnapshot(snapshot: DocSnapshot): Promise<unknown> | unknown;
}

/**
 * Duck-typed variable spec shared by templates (template-detail.js) and
 * snippets (snippet-fill-modal.js): see lib/variable-form.js header.
 */
/**
 * What a template, a snippet or a proposal says it needs filled in. The shape
 * is @lightstart/form's, which reads it into a field list.
 */
export type VariableSpec = import("@lightstart/form").VariableSpec;

/** Persisted onboarding record (.studio/onboarding.json). */
export interface OnboardingRecord {
  dismissed: boolean;
  skipped: Record<string, boolean>;
  graduated?: boolean;
}

/** One step of the onboarding wizard as lib/onboarding.js `STEPS` declares it: what it asks, and what finishing it reveals. */
export interface OnboardingStepDef {
  id: string;
  icon: string;
  shortLabel: string;
  kind: "intro" | "niche" | "look";
  title: string;
  why: string;
  reveals: { tabs: string[]; roots: string[]; flags: string[] };
}

/** One onboarding step's reveal status (lib/onboarding.js `computeState`). */
export interface OnboardingStep {
  id: string;
  done: boolean;
  skipped: boolean;
}

/** Computed onboarding reveal state (lib/onboarding.js `computeState`). */
export interface OnboardingState {
  steps: OnboardingStep[];
  current: string | null;
  graduated: boolean;
  dismissed: boolean;
  hiddenTabs: string[];
  hiddenRoots: string[];
  flags: Record<string, boolean>;
}

/** A preset look the onboarding wizard offers: colors and fonts applied to the brand kit as one choice. */
export interface LookPreset {
  id: string;
  name: string;
  colors: BrandColor[];
  fonts: BrandFont[];
}

export interface BrandIdentity {
  handle?: string;
  name?: string;
  bio?: string;
  mission?: string;
}

export interface BrandVoice {
  tone: string[];
  do: string[];
  dont: string[];
}

export interface BrandColor {
  name?: string;
  value?: string;
  role?: string;
}

export interface BrandFont {
  role?: string;
  family?: string;
  weights?: number[];
}

export interface BrandLogo {
  name?: string;
  uri?: string;
}

/** The normalized brand kit record (lib/brand.js `normalize`). */
export interface BrandKit {
  identity: BrandIdentity;
  voice: BrandVoice;
  colors: BrandColor[];
  fonts: BrandFont[];
  logos: BrandLogo[];
  body: string;
  [k: string]: unknown;
}

/** A palette the Brand kit offers: four colours as published, the likes that ranked them, and the brand role each takes. */
export interface Palette {
  colors: string[];
  likes: number;
  roles: { primary: string; secondary: string; background: string; text: string };
}

/** A heading and body font pairing the Brand kit offers as one choice. */
export interface TypePairing {
  id: string;
  label: string;
  heading: { family: string; weights: number[] };
  body: { family: string; weights: number[] };
}

/** One row of Today's Setup card: a thing the app runs on, whether its record holds it, and the page where it is edited. */
export interface SetupRow {
  id: "account" | "brand" | "topics" | "schedule" | "ideas" | "series";
  label: string;
  line: string;
  done: boolean;
  uri: string;
  action: string;
}

export interface PositioningMarket {
  currency?: string;
  locale?: string;
  audienceRegion?: string;
  language?: string;
}

export interface PositioningCadence {
  postsPerWeek?: number;
  days?: string[];
  times?: string[];
}

/** One slice of the audience, an age band or a region, and its share in percent. */
export interface AudienceBand {
  label: string;
  pct: number;
}

/** Who the audience is: its bands and a line about them. Positioning and the media kit both show it. */
export interface PositioningAudience {
  who: string;
  bands: AudienceBand[];
  note: string;
}

/** The normalized positioning record (lib/positioning.js `normalize`). */
export interface Positioning {
  market: PositioningMarket;
  timezone: string;
  cadence: PositioningCadence;
  niches: string[];
  guidance: string[];
  audience: PositioningAudience;
  body: string;
  [k: string]: unknown;
}

/**
 * @lightstart/studio: public types
 */

export type ClipType =
  | "image"
  | "text"
  | "color-bg"
  | "video"
  | "audio"
  | "shape"
  | "group"
  | "scene"
  | "editor-ui"
  | "captions"
  | "lottie"
  | "gif";

export type AnchorName =
  | "top-left" | "top" | "top-right"
  | "left" | "center" | "right"
  | "bottom-left" | "bottom" | "bottom-right";

/**
 * The single geometry model (studio/0.1): position + size as fractions (0–1) of the scene canvas.
 * `x,y` is the anchor point; `w,h` the box size. `h` is optional for content-sized layers (text).
 */
export interface BoxGeometry {
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  anchor?: AnchorName;
}

/**
 * Keyframe + spring shapes live in `@lightstart/anim`: imported here so this
 * file can use them locally, and re-exported so `../types.ts` stays the single
 * specifier every studio module imports its types from.
 *
 * `KeyframePoint`: one point of a channel; `t` is ms relative to clip start, and
 * `easing` or `bezier` shapes the segment TOWARD the next point.
 * `SpringConfig`: baked into KeyframePoint channels, never a runtime primitive.
 */
import type { Resource } from "@lightstart/light/controller";
import type { KeyframePoint, SpringConfig } from "@lightstart/anim";

export type { KeyframePoint, SpringConfig };

/** A drag payload from the asset library, as a row the editor adds itself carries it. */
export type AssetDragItem = Record<string, unknown>;

/** Per-property keyframe channel. Override-space props (opacity/scale/dx/dy/rotation/textReveal) merge into AnimationOverrides; base props (x/y/w/h/volume/speed) resolve absolutely. */
export interface KeyframeEntry {
  prop: string;
  channel: KeyframePoint[];
}

/** Preset animation attachment (animations/registry.js). */
export interface AnimationEntry {
  presetId: string;
  range?: "in" | "out" | "ambient" | { start: number; duration?: number };
  params?: Record<string, unknown>;
}

/**
 * How a video fills its box: crop, letterbox, or letterbox over a blurred
 * fill of itself. Validated in `format/validate-core.js`, offered in
 * `clips/registry.js`, drawn in `clips/video.js` and `clips/geometry.js`.
 */
export type LayerFit = "cover" | "contain" | "blur-pad";

export interface ClipBase {
  id: string;
  start: number;
  duration: number;
  opacity?: number;
  rotation?: number;
  /** Normalized box geometry (0–1 of canvas). The one position/size model for every visible layer. */
  box?: BoxGeometry;
  /** Explicit rotation pivot (0–1 normalized or px); defaults to the clip's own center. */
  pivotX?: number;
  pivotY?: number;
  parentId?: string;
  hidden?: boolean;
  /** No canvas hit, drag or nudge; still selectable from the timeline and the layer panel. A locked group locks its children. */
  locked?: boolean;
  name?: string;
  /** Stable semantic slot shared across slides/carousels (e.g. "title-reminder", "branding"). Lets a recurring element be toggled by role. */
  role?: string;
  filters?: FilterEntry[];
  keyframes?: KeyframeEntry[];
  animations?: AnimationEntry[];
  /** Drop-shadow, honoured by text/shape/image renderers. */
  shadowColor?: string;
  shadowBlur?: number;
  shadowOffsetX?: number;
  shadowOffsetY?: number;
  /** Legacy explicit box size in normalized units (pre-`box` geometry); still honoured by some clips. */
  boxW?: number;
  boxH?: number;
  /** Editorial transition into/out of this clip (OTIO round-trip: `lib/otio/export.js` and `import.js`). */
  transitionIn?: { type: string; duration: number };
  transitionOut?: { type: string; duration: number };
  transitionInType?: string;
  transitionInDuration?: number;
  transitionOutType?: string;
  transitionOutDuration?: number;
  /** Canvas globalCompositeOperation to draw this clip with (`filter-strip`/props-editor Blend mode). */
  blend?: string;
  /** Track-matte compositing: another layer's alpha/luma drives this clip's visibility. */
  mask?: { type: "alpha" | "luma"; source: string; invert?: boolean } | null;
  /** GPU effect chain (WebGL2 `render/gl.js`), applied on top of `filters`. */
  effects?: FilterEntry[];
  [k: string]: unknown;
}

export interface ClipPlaceholder {
  label?: string;
  color?: string;
}

export interface ImagePanClip extends ClipBase {
  type: "image";
  src: string;
  /** Ken-Burns endpoints: extra scale + px nudge layered on top of the box fit. */
  panFrom?: { scale: number; x: number; y: number };
  panTo?: { scale: number; x: number; y: number };
  mirror?: boolean;
  slot?: string;
  placeholder?: ClipPlaceholder;
  /** How the image fills its `box`: "cover" (default, crop) or "contain" (letterbox). */
  fit?: "cover" | "contain";
  /** Rounds the corners of a covering image, in canvas pixels. */
  cornerRadius?: number;
}

export interface GifClip extends ClipBase {
  type: "gif";
  src: string;
  fit?: "cover" | "contain";
  scale?: number;
  mirror?: boolean;
  slot?: string;
  placeholder?: ClipPlaceholder;
}

export interface LottieClip extends ClipBase {
  type: "lottie";
  src: string;
  fit?: "cover" | "contain";
  scale?: number;
  slot?: string;
  placeholder?: ClipPlaceholder;
}

export interface TextSpan {
  text: string;
  color?: string;
  fontWeight?: number;
  fontFamily?: string;
  italic?: boolean;
  /** Rounded chip behind this span's words (inline pill). */
  bgColor?: string;
  bgRadius?: number;
}

export interface TextOverlayClip extends ClipBase {
  /** Shrink until the text fits `maxLines` at `box.w`, then end the last line with an ellipsis. */
  autoFit?: { maxLines?: number; minSize?: number; sizes?: number[] };
  textTransform?: "none" | "uppercase" | "lowercase";
  /** The distance between two lines' baselines as a multiple of the size; 1.15 when unset. */
  lineHeight?: number;
  type: "text";
  text: string;
  /** Styled runs; when present the renderer lays them out inline (word-level styling). `text` stays the concatenated plain text. */
  spans?: TextSpan[];
  /** Accent used by the `==word==` markup round-trip in the props editor. */
  highlightColor?: string;
  font?: string;
  color?: string;
  align?: "left" | "center" | "right";
  fadeIn?: number;
  fadeOut?: number;
  maxWidth?: number;
  /** Extra tracking in px (canvas letterSpacing; Chromium). */
  letterSpacing?: number;
  strokeWidth?: number;
  strokeColor?: string;
  /** Rounded pill behind the text block (IG-caption style). */
  bgColor?: string;
  bgPadding?: number;
  bgRadius?: number;
}

export interface ColorBgClip extends ClipBase {
  type: "color-bg";
  color?: string;
  gradient?: { from?: string; to?: string; angle?: number; stops?: Array<{ at?: number; color: string }> };
}

export interface VideoClipClip extends ClipBase {
  type: "video";
  src: string;
  in?: number;
  out?: number;
  fit?: LayerFit;
  blurPadRadius?: number;
  mirror?: boolean;
  slot?: string;
  placeholder?: ClipPlaceholder;
  /** Playback rate; 1 = normal. */
  speed?: number;
  loopMode?: "forward" | "boomerang";
  scale?: number;
}

/** An inline sub-composition rendered into a region (pre-comp / PiP). */
export interface NestedScene {
  meta: { width: number; height: number; duration: number; [k: string]: unknown };
  layers: Clip[];
}

export interface NestedSceneClip extends ClipBase {
  type: "scene";
  scene: NestedScene;
  fit?: "cover" | "contain";
}

export interface EditorUiClip extends ClipBase {
  type: "editor-ui";
  scene: NestedScene;
  accent?: string;
}

export interface SolidClip extends ClipBase {
  type: "shape";
  shape?: string;
  icon?: string;
  color?: string;
  borderColor?: string;
  borderWidth?: number;
  cornerRadius?: number;
  sides?: number;
  d?: string;
  viewWidth?: number;
  viewHeight?: number;
  fill?: string;
  strokeWidth?: number;
  shadowColor?: string;
  shadowBlur?: number;
  shadowOffsetX?: number;
  shadowOffsetY?: number;
}

export interface GroupClip extends ClipBase {
  type: "group";
  childIds?: string[];
  collapsed?: boolean;
}

export interface FilterEntry {
  id: string;
  params?: Record<string, number | string | boolean>;
}

export interface FilterParam {
  key: string;
  label: string;
  type: "range" | "number" | "color";
  min?: number;
  max?: number;
  step?: number;
  default: number | string | boolean;
  suffix?: string;
}

export interface CaptionWord {
  text: string;
  start: number;
  end: number;
  emph?: { color?: string; scale?: number };
}

export interface CaptionPage {
  start: number;
  end: number;
  words: CaptionWord[];
}

export interface CaptionsClip extends ClipBase {
  type: "captions";
  pages?: CaptionPage[];
  preset?: string;
  fontFamily?: string;
  fontWeight?: number;
  fontSize?: number;
  color?: string;
  highlightColor?: string;
  bgColor?: string;
  strokeColor?: string;
  strokeWidth?: number;
  animationStyle?: "karaoke" | "pop-in" | "typewriter" | "highlight-only";
  source?: { hash: string; inMs: number; windowMs: number } | null;
}

export type Clip =
  | ImagePanClip
  | TextOverlayClip
  | ColorBgClip
  | VideoClipClip
  | SolidClip
  | GroupClip
  | NestedSceneClip
  | EditorUiClip
  | CaptionsClip
  | GifClip
  | LottieClip;

export interface AudioSegment extends ClipBase {
  type: "audio";
  src: string;
  in?: number;
  out?: number;
  gain?: number;
  fadeIn?: number;
  fadeOut?: number;
  muted?: boolean;
}

export type Layer = Clip | AudioSegment;

/** The framing a replacement clip inherits from the layer it swaps out (`timeline/animate-slide.js`). */
export interface LayerGeometry {
  x?: number;
  y?: number;
  boxW?: number;
  boxH?: number;
  fit?: LayerFit;
  scale?: number;
  mirror?: boolean;
  rotation?: number;
  pivotX?: number;
  pivotY?: number;
  placeholder?: ClipPlaceholder;
}

/** A decoded `<video>`-element source (`render/video-sources.js#createVideoSource`): the live-playback fallback path. */
export interface VideoSourceEntry {
  type: "video";
  videoEl: HTMLVideoElement;
  blobUrl: string;
  duration: number;
  width: number;
  height: number;
}

/** A frame-exact decoded video source (`render/decoded-video.js#createDecodedVideoSource`): the export/WebCodecs path. */
export interface DecodedVideoSource {
  type: "video-decoded";
  width: number;
  height: number;
  duration: number;
  frames: Map<string, HTMLCanvasElement | OffscreenCanvas>;
  frameAt(cursorKey: string, sourceMs: number): Promise<HTMLCanvasElement | OffscreenCanvas | null>;
  dispose(): void;
}

/** A decoded GIF asset (`lib/gif.js#decodeGif`/`decodeGifAsset`): frames pre-rasterized to ImageBitmaps. */
export interface GifAssetEntry {
  type: "gif";
  frames: Array<{ bitmap: ImageBitmap, startMs: number, durMs: number }>;
  loopMs: number;
  width: number;
  height: number;
  frameCount: number;
}

/** A decoded Lottie asset (`render/lottie.js#decodeLottieAsset`): frames pre-rasterized to ImageBitmaps. */
export interface LottieAssetEntry {
  type: "lottie";
  w: number;
  h: number;
  totalFrames: number;
  frameRate: number;
  frames: ImageBitmap[];
  painted: boolean;
}

/** One entry of the `assets` Map every clip renderer (`clips/registry.js#drawLayers`) reads from, keyed by clip `src`. */
export type ClipAsset = ImageBitmap | VideoSourceEntry | DecodedVideoSource | GifAssetEntry | LottieAssetEntry;

export interface MediaItem {
  source: string;
  uri?: string;
  name?: string;
  kind?: string;
  ext?: string;
  size?: number;
  mimeType?: string;
  poster?: { uri: string; ext: string; mimeType: string } | string | null;
  title?: string | null;
  tags?: string[];
  location?: string;
  searchQuery?: string;
  sourceMeta?: string | Record<string, unknown> | null;
  author?: string | { name?: string } | null;
  license?: string;
  duration?: number | null;
  width?: number | null;
  height?: number | null;
  updatedAt?: string | null;
  createdAt?: string | null;
  sortKey?: string;
  projectSlug?: string;
  projectName?: string;
  renderId?: string;
  disabled?: boolean;
  [k: string]: unknown;
}

export interface TimelineMeta {
  width: number;
  height: number;
  fps: number;
  duration: number;
  background?: string;
  /** Carousel slide-page flag: this page has Ken-Burns motion (timeline/animate-slide.js, templates/slides.js). */
  animated?: boolean;
}

/** A flag on the timeline ruler: a point in time with an optional name. */
export interface TimelineMarker {
  id: string;
  ms: number;
  label?: string;
  color?: string;
}

export interface Timeline {
  format: "studio/0.1";
  meta: TimelineMeta;
  layers: Layer[];
  markers?: TimelineMarker[];
  filters?: FilterEntry[];
  effects?: FilterEntry[];
  /** Provenance: which slide template + inputs produced this scene (set by buildDesign). */
  template?: { id?: string; inputs?: Record<string, unknown> };
}

export type StudioKind = "video" | "image" | "carousel";

export interface StudioProject {
  slug: string;
  name: string;
  kind?: StudioKind;
  caption?: string;
  activePage?: number;
  templateId?: string;
  templateInputs?: Record<string, unknown>;
  /** The kind of the template document this project was filled from. */
  templateKind?: string;
  /** Which of the kind's outputs this project is. */
  templateOutput?: string;
  experimentId?: string | null;
  variant?: string | null;
  /** Content objective this project is optimized for (see lib/objectives.js), null/absent = none. */
  objective?: string | null;
  /** Per-carousel visibility of recurring role-tagged elements, keyed by role (e.g. {"title-reminder": true, "branding": false}). */
  elementToggles?: Record<string, boolean>;
  /** Frame time (ms) used as the reel cover; renders emit it as cover.jpg. */
  coverMs?: number | null;
  /** The records the project is about, each keyed by the unit that made it (`place:pedra-do-sal`); the post shared from it keeps them. */
  about?: string[];
  createdAt?: string;
  updatedAt?: string;
  [k: string]: unknown;
}

/** A template the home screen offers to start from: a document of a kind that makes projects. */
export interface TemplateTile {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface StudioSettings {
  cta: { enabled: boolean; text: string; handle: string };
}

export interface RenderProgress {
  stage: "init" | "decode" | "frame" | "mux" | "transcode" | "done" | "cancelled" | "error";
  index?: number;
  total?: number;
  error?: string;
}

/** The inspector-panel render context `views/right-sidebar.js` builds once per render and hands to every panel: `clip` is the single selection (null for a group or a multi-selection), the rest are the document properties the panels draw. */
/** The contexts the sidebar hands its section render functions (`views/sidebar/*.js`). */
/** What `.studio/challenges.json` holds: which challenges were started, and which finished. */
export interface ChallengeProgress {
  started: Record<string, unknown>;
  completed: Record<string, unknown>;
}

export interface SidebarProjectsCtx {
  tree: Record<string, ProjectTreeNode>;
  expanded: Record<string, boolean>;
  projectCount: number;
  collapsed: boolean;
  projects: Resource<{ tree: Record<string, ProjectTreeNode>; projectCount: number }>;
  on: {
    toggleCollapsed: (collapsed: boolean) => void;
    showNewProjectMenu: (e: MouseEvent) => void;
    toggle: (uri: string) => void;
    showProjectMenu: (e: MouseEvent, uri: string) => void;
  };
}

/** The `ctx` bundle `views/onboarding.js` builds for `views/onboarding/step.js` and `finale.js`: the reveal state and records from `the host.onboarding`, the view's draft, and the writes back into it. */
export interface OnboardingCtx {
  state: OnboardingState;
  brandKit: BrandKit | null;
  busy: boolean;
  focusId: string;
  name: string;
  handle: string;
  platforms: string[];
  niches: string[];
  lookThumbs: Record<string, string>;
  on: {
    set: (patch: Partial<{ focusId: string; formName: string; formHandle: string; selectedPlatforms: string[]; selectedNiches: string[] }>) => void;
    focusStep: (id: string) => void;
    submitIntro: () => void;
    submitNiches: () => void;
    applyLook: (look: LookPreset) => void;
  };
}

/** One entry of the project folder tree the sidebar draws (`timeline/ops.js` `projectTree`), keyed by uri. */
export interface ProjectTreeNode {
  uri: string;
  type: "folder" | "file";
  name?: string;
  children?: string[];
  project?: StudioProject | null;
}

/** The context the props editor hands its section render functions (`views/props-editor/*.js`). */
export interface PropsSectionCtx {
  clip: Layer;
  layers: Layer[];
  addAnimOpen: boolean;
  on: { openGallery: (kind: string) => void; toggleAddAnimation: () => void };
}

/** One entry of the right sidebar's panel registry (`views/right-sidebar/panels.js`). */
export interface PanelDef {
  id: string;
  scope: "element" | "group" | "project";
  icon: string;
  title: string;
  applies?: (ctx: PanelCtx) => unknown;
  badge?: (ctx: PanelCtx) => number;
}

export interface PanelCtx {
  clip: Layer | null;
  selectedClip: Layer | null;
  selectedClips: Layer[];
  timeline: Timeline | null;
  meta: Timeline["meta"] | null;
  project: StudioProject | null;
  slug: string;
  hasSelection: boolean;
  captionsBusy: boolean;
  detachingAudio: boolean;
  caption: string;
  perSlideCaptions: boolean;
  slideCaptions: string[];
  activePage: number;
  pageCount: number;
  /** The template the open project is an output of, in template mode. */
  template: DocTemplateInfo | null;
}

/** The `ctx` bundle the project view builds for `views/project/export-panel.js`. */
export interface ExportPanelCtx {
  project: StudioProject | null;
  meta: Timeline["meta"] | null;
  slug: string;
  pages: Timeline[];
  exportScaleId: string;
  renderProgress: RenderProgress | null;
  renders: RenderEntry[];
  renderThumbs: Record<string, string>;
  renderScaleId: string;
  renderFps: string;
  renderSpeed: string;
  renderNoAudio: boolean;
}

export interface RenderResult {
  blob: Blob;
  mimeType: string;
  duration: number;
  frameCount: number;
  width: number;
  height: number;
  fps: number;
}

/** One entry of `listRenders`: the render folder's meta.json plus output-presence flags. */
export interface RenderEntry {
  id: string;
  kind?: string;
  size?: number;
  duration?: number;
  width?: number;
  height?: number;
  pageCount?: number;
  hasMp4?: boolean;
  hasPng?: boolean;
  hasOutputPng?: boolean;
  hasOutputJpg?: boolean;
  hasOutputWebp?: boolean;
  hasCover?: boolean;
  [k: string]: unknown;
}

/** What `loadProject` answers: project.json, normalized timeline, carousel pages when kind is carousel. */
export interface LoadedProject {
  project: StudioProject | null;
  timeline: Timeline | null;
  pages: Timeline[] | null;
}

export interface RenderRequestOptions {
  slug?: string;
  scale?: number;
  fps?: number | null;
  speed?: string;
  noAudio?: boolean;
}

/**
 * The `studio` controller instance (`the host.studio`): project, render,
 * media and brand-preview access. See controllers/studio.js.
 */
export interface StudioApi {
  listProjects(): Promise<StudioProject[]>;
  loadProject(slug: string): Promise<LoadedProject>;
  projectUri(slug: string, path?: string): string;
  projectFile(slug: string, file: string): string;
  duplicateProject(slug: string): Promise<unknown>;
  deleteProject(slug: string): Promise<unknown>;
  writeProject(args: { slug: string; project: StudioProject }): Promise<unknown>;
  writeTimeline(args: { slug: string; timeline: Timeline }): Promise<unknown>;
  listRenders(slug: string): Promise<RenderEntry[]>;
  projectRenderUri(slug: string, id: string, file: string): string;
  deleteRender(slug: string, id: string): Promise<unknown>;
  requestRender(opts?: RenderRequestOptions): unknown;
  renderProject(opts?: RenderRequestOptions & { id?: string; project?: StudioProject | null; timeline?: Timeline | null; pages?: Timeline[] | null }): Promise<unknown>;
  startProjectRender(opts?: RenderRequestOptions): { id: string; slug?: string; started: boolean };
  cancelRender(slug: string): boolean;
  renderStatus(slug: string): Promise<{ rendering: string | null; renders: RenderEntry[] } | unknown>;
  renderSceneToBlob(scene: Timeline, opts?: Record<string, unknown>): Promise<Blob>;
  brandHash(kit: BrandKit | null): string;
  brandPreviewScenes(kit: BrandKit | null): Array<{ id: string; label: string; ratio: string; scene: Timeline }>;
  applyElementDefaults(args?: { toggles?: Record<string, boolean>; handle?: string }): Promise<number>;
  [k: string]: unknown;
}

/** Edge insets (fractions 0..1 of canvas) clipping a clip's draw; honored centrally in drawLayers. */
export interface ClipInset {
  left?: number;
  top?: number;
  right?: number;
  bottom?: number;
}

/** animations/compose.js `composeOverrides` result: how an animation preset or keyframe nudges a clip's draw at one instant. */
export interface AnimationOverrides {
  opacity: number;
  scale: number;
  dx: number;
  dy: number;
  rotation: number;
  textReveal?: number;
  clipInset?: ClipInset;
}

/** One entry of `animations/registry.js` `ANIMATION_PRESETS`: an in/out/ambient preset keyed by clip type. */
export interface AnimationPreset<P = Record<string, unknown>> {
  id: string;
  label: string;
  icon: string;
  category: "in" | "out" | "ambient";
  appliesTo: "any" | string[];
  defaultParams: P;
  apply(p: number, params: P): Partial<AnimationOverrides>;
}

/** One entry of `snippets/registry.js` (built-in or saved): a droppable layer bundle. */
/** What every snippet carries, whichever kind it is. */
export interface SnippetBase {
  id: string;
  name: string;
  category?: string;
  icon?: string;
  description?: string;
  /** Fixed-frame settings for the snippet browser/fill-modal thumbnail (`lib/snippet-preview.js`, drawn by `the host.studio.snippetPreview`). */
  preview?: { meta?: Record<string, unknown>; frameMs?: number };
  [k: string]: unknown;
}

/** A snippet that places layers at the playhead. */
export interface BuildSnippet extends SnippetBase {
  wrapInGroup?: boolean;
  groupName?: (inputs?: Record<string, unknown>) => string;
  build(args: { inputs?: Record<string, unknown>; playheadMs: number; projectMeta?: unknown; slug?: string; [k: string]: unknown }): Array<Partial<Layer>>;
  action?: undefined;
}

/**
 * A snippet that starts an interactive flow instead of placing clips
 * (`snippets/capture.js`); the flow puts the clip on the timeline itself.
 */
export interface ActionSnippet extends SnippetBase {
  action(args: { slug?: string; playheadMs: number; inputs?: Record<string, unknown> }): unknown;
  build?: undefined;
}

export type Snippet = BuildSnippet | ActionSnippet;

/** A user-defined snippet persisted at `media/_snippets/<id>.md` (`snippets/user-snippets.js`). */
export interface UserSnippetRecord {
  type?: string;
  id: string;
  name: string;
  category: string;
  icon: string;
  description: string;
  source?: { projectSlug?: string | null; groupId?: string; capturedAt?: string } | null;
  partials: Array<Partial<Layer> & Record<string, unknown>>;
  createdAt: string | null;
  updatedAt: string | null;
  body?: string;
}

/** OpenTimelineIO (v0.18) shapes: `lib/otio/schema.js` constructors, consumed by `lib/otio/export.js` and `lib/otio/import.js`. */
export interface OtioRationalTime {
  OTIO_SCHEMA: "RationalTime.1";
  rate: number;
  value: number;
}

export interface OtioTimeRange {
  OTIO_SCHEMA: "TimeRange.1";
  duration: OtioRationalTime;
  start_time: OtioRationalTime;
}

export interface OtioExternalReference {
  OTIO_SCHEMA: "ExternalReference.1";
  metadata: Record<string, unknown>;
  name: string;
  available_range: OtioTimeRange | null;
  available_image_bounds: null;
  target_url: string;
}

export interface OtioMissingReference {
  OTIO_SCHEMA: "MissingReference.1";
  metadata: Record<string, unknown>;
  name: string;
  available_range: null;
  available_image_bounds: null;
}

export interface OtioClip {
  OTIO_SCHEMA: "Clip.2";
  metadata: Record<string, unknown>;
  name: string;
  source_range: OtioTimeRange | null;
  effects: OtioLinearTimeWarp[];
  markers: OtioMarker[];
  enabled: boolean;
  media_references: Record<string, OtioExternalReference | OtioMissingReference>;
  active_media_reference_key: string;
  /** Legacy singular form some foreign OTIO exporters use instead of `media_references`. */
  media_reference?: OtioExternalReference | OtioMissingReference;
}

export interface OtioGap {
  OTIO_SCHEMA: "Gap.1";
  metadata: Record<string, unknown>;
  name: string;
  source_range: OtioTimeRange | null;
  effects: unknown[];
  markers: OtioMarker[];
  enabled: boolean;
}

export interface OtioTransition {
  OTIO_SCHEMA: "Transition.1";
  metadata: Record<string, unknown>;
  name: string;
  transition_type: string;
  in_offset: OtioRationalTime;
  out_offset: OtioRationalTime;
}

export type OtioTrackChild = OtioClip | OtioGap | OtioTransition | OtioStack;

export interface OtioTrack {
  OTIO_SCHEMA: "Track.1";
  metadata: Record<string, unknown>;
  name: string;
  source_range: null;
  effects: unknown[];
  markers: OtioMarker[];
  enabled: boolean;
  children: OtioTrackChild[];
  kind: string;
}

export interface OtioStack {
  OTIO_SCHEMA: "Stack.1";
  metadata: Record<string, unknown>;
  name: string;
  source_range: null;
  effects: unknown[];
  markers: OtioMarker[];
  enabled: boolean;
  children: OtioTrack[];
}

export interface OtioTimelineDoc {
  OTIO_SCHEMA: "Timeline.1";
  metadata: Record<string, unknown>;
  name: string;
  global_start_time: null;
  tracks: OtioStack;
}

export interface OtioMarker {
  OTIO_SCHEMA: "Marker.2";
  metadata: Record<string, unknown>;
  name: string;
  color: string;
  marked_range: OtioTimeRange;
  comment: string;
}

export interface OtioLinearTimeWarp {
  OTIO_SCHEMA: "LinearTimeWarp.1";
  metadata: Record<string, unknown>;
  name: string;
  effect_name: string;
  time_scalar: number;
}

/** The round-trip payload `lib/otio/export.js` stores at `metadata.studio` on the OTIO Timeline, read back by `lib/otio/import.js`. */
export interface OtioStoredMeta {
  format?: string;
  meta: TimelineMeta;
  project: { slug?: string; name?: string; kind?: StudioKind } | null;
  layerOrder: string[];
  passthroughLayers: Layer[];
  filters?: FilterEntry[];
  effects?: FilterEntry[];
  template?: { id?: string; inputs?: Record<string, unknown> };
}

/** One editorial item walked off an OTIO track by `lib/otio/import.js`'s `walkTracks`. */
export interface OtioWalkEntry {
  name: string;
  trackKind: string;
  trackIdx: number;
  startMs: number;
  durMs: number;
  srcStartMs: number;
  targetUrl: string | null;
  timeScalar: number;
  enabled: boolean;
  storedLayer: (Partial<Layer> & { id?: string }) | null;
  transitionInMs: number;
  transitionOutMs: number;
  consumed?: boolean;
}

/** The tiny synthetic scene `lib/thumbnails.js` renders effect/filter/preset thumbnails against. Not a full Timeline (no `format`). */
export interface SampleScene {
  meta: { width: number; height: number; fps: number; duration: number; background: string };
  layers: Array<Record<string, unknown>>;
  effects?: unknown[];
  filters?: unknown[];
}

/** One row of `views/timeline-view.js`'s display list (`_displayRows`), consumed by `views/render/timeline-row.js` and `views/layer-panel.js` / `render/layer-panel-row.js`. */
export interface LayerRow {
  layer: Layer;
  depth: number;
  isGroup: boolean;
  parentGroup?: Layer;
}

/** A video source's timeline thumbnails, from `views/tl-filmstrip/filmstrips.js#filmstripFor`. */
export interface Filmstrip {
  frames: HTMLCanvasElement[];
  durationMs: number;
  width: number;
  height: number;
}

/** The ticks `lib/ruler.js#rulerTicks` answers for one duration at one scale. */
export interface RulerTicks {
  step: number;
  minorStep: number;
  major: Array<{ ms: number; px: number; label: string }>;
  minor: Array<{ ms: number; px: number }>;
}

/** Event callbacks a `views/timeline-view.js` row-context bundles for `render/timeline-row.js`. */
export interface TimelineRowActions {
  gripDown(e: MouseEvent, layer: Layer): void;
  clipDown(e: MouseEvent, layer: Layer): void;
  clipContextMenu(e: MouseEvent, layer: Layer): void;
  toggleVisibility(e: Event, layer: Layer): void;
  toggleLock(e: Event, layer: Layer): void;
  openMenu(e: MouseEvent, layer: Layer): void;
  startRename(layer: Layer): void;
  commitRename(layer: Layer, value: string): void;
  cancelRename(): void;
  toggleGroupCollapse(layer: Layer): void;
}

/** The `ctx` bundle `views/timeline-view.js`'s `_rowCtx` builds for `render/timeline-row.js`'s row renderers. */
export interface TimelineRowCtx {
  msPerPx: number;
  timelineWidth: number;
  selectedClipIds: string[];
  renamingId: string;
  /** Draw a filmstrip behind every video clip, for the project `slug`. */
  filmstrips: boolean;
  slug: string;
  /** The workspace an audio clip's waveform reads its source from. */
  fs: StudioFs;
  isVerticalDrag: boolean;
  dragInfo: { clipId: string } | null;
  /** Always set: row renderers only run once the owning view has confirmed a timeline is loaded. */
  timeline: Timeline;
  on: TimelineRowActions;
}

/** One lane block from `timeline/lanes.js`'s `buildLanes`, rendered by `render/timeline-row.js`'s `renderLaneClip`. */
export interface TimelineLaneItem {
  clip: Layer;
  startMs: number;
  durationMs: number;
  subRow: number;
  isGroup?: boolean;
}

/** One lane of the tracks mode, from `timeline/lanes.js`'s `buildLanes`. */
export interface TimelineLane {
  id: string;
  label: string;
  icon: string;
  items: TimelineLaneItem[];
  subRowCount: number;
}

/** The `ctx` bundle `views/timeline-view.js`'s `_renderTracks` builds for `render/timeline-row.js`'s `renderLane`. */
export interface TimelineLaneCtx {
  msPerPx: number;
  timelineWidth: number;
  selectedClipIds: string[];
  filmstrips: boolean;
  slug: string;
  /** The workspace an audio clip's waveform reads its source from. */
  fs: StudioFs;
  /** Always set: only built once the owning view has confirmed a timeline is loaded. */
  timeline: Timeline;
  on: {
    clipDown(e: MouseEvent, layer: Layer): void;
    clipContextMenu(e: MouseEvent, layer: Layer): void;
    toggleLane(e: MouseEvent, lane: TimelineLane): void;
    toggleLaneLock(e: MouseEvent, lane: TimelineLane): void;
  };
}

/** Event callbacks a `views/layer-panel.js` row-context bundles for `render/layer-panel-row.js`. */
export interface LayerPanelRowActions {
  rowClick(e: MouseEvent, layer: Layer): void;
  toggleVisibility(e: MouseEvent, layer: Layer): void;
  toggleLock(e: MouseEvent, layer: Layer): void;
  openMenu(e: MouseEvent, layer: Layer): void;
  startRename(layer: Layer): void;
  commitRename(layer: Layer, value: string): void;
  cancelRename(): void;
  toggleGroupCollapse(layer: Layer): void;
}

/** The `ctx` bundle `views/layer-panel.js`'s `_rowCtx` builds for `render/layer-panel-row.js`'s row renderers. */
export interface LayerPanelRowCtx {
  selectedClipIds: string[];
  renamingId: string;
  /** Always set: only built once the owning view has confirmed a timeline is loaded. */
  timeline: Timeline;
  dragPrefix: string;
  on: LayerPanelRowActions;
}

/** An asset dropped on the editor: a drag payload from the library, or a row the editor adds itself. */
export interface AssetDragPayloadItem extends AssetDragItem {
  patch?: object;
}

/** One clip-type field descriptor (`clips/registry.js`'s `CLIP_TYPES[type].fields`), read generically by `views/props-editor.js`'s field renderer. */
export interface PropsField {
  key: string;
  label: string;
  type: string;
  accept?: string;
  help?: string;
  options?: Array<{ value: string | number; label: string }>;
  min?: number;
  max?: number;
  step?: number;
}


/** A page-list edit on a carousel document. */
export type CarouselPageOp =
  | { type: "add" }
  | { type: "duplicate" | "remove"; idx: number }
  | { type: "move"; from: number; to: number };

/** The modal the editor is showing, named by the document so a command can open one. */
export type ModalKind = "recorder" | "image-export" | "save-snippet" | "trial" | "snippet-fill" | "design-swap" | "template-swap";

/** Where each output of a template document opens. */
export interface TemplateOutputRef {
  output: string;
  slug: string;
  uri: string;
}

/** What a library edit answers: the template, its kind, and its outputs. */
export interface TemplateDocRef {
  id: string;
  kind: string;
  outputs: TemplateOutputRef[];
  customized?: boolean;
  [k: string]: unknown;
}

/** The state an edit works on: the project record, its scene or pages, and the active page. */
export interface EditState {
  project: StudioProject;
  timeline: Timeline | null;
  pages: Timeline[] | null;
  page: number;
}

/** A document snapshot on either side of an undo step: the same shape an edit works on. */
export type DocSnapshot = EditState;

/** What `applyOps` needs beyond the state: the snippet registry, the playhead and the slug. */
export interface EditCtx {
  getSnippet: (id: string) => Snippet | null;
  /** The templates the ops name, loaded before they run, since ops are synchronous. */
  getTemplate?: TemplateResolver;
  playheadMs: number;
  slug: string;
}

/** One op of the edit vocabulary (`OP_SPECS` in `timeline/edit.js`). */
export type EditOp = { op: string; [k: string]: unknown };

/** Which parts of a project an edit changed. */
export type EditTouched = "project" | "timeline" | "pages";

/** A state `applyOps` has proven is a carousel. */
export type CarouselState = EditState & { pages: Timeline[] };

/** An open undo batch: several mutations folded into one step, closed by `commitUndoBatch`. */
export interface UndoBatch { label: string; before: DocSnapshot | null }


/** A tool in the editor toolbar: the button, and the menu it opens when it has more than one item. */
/** One kind of lazily loaded card for `views/with-lazy-thumbs.js`: which elements, which dataset key names the item, which method loads it. */
export interface LazyThumbSpec {
  selector: string;
  key: string;
  load: string;
  rootMargin?: string;
}

/** One tab of the insert browser. */
export interface InsertTab {
  id: string;
  label: string;
  icon: string;
}

/** One thing the insert browser can add: a clip type, a shape, a snippet, a library asset, or a filter, effect or preset for the selection. */
export interface InsertItem {
  id: string;
  kind: "clip" | "shape" | "snippet" | "asset" | "filter" | "effect" | "preset";
  label: string;
  icon: string;
  category: string;
  description?: string;
  meta?: string;
  clipType?: string;
  shape?: string;
  snippetId?: string;
  refId?: string;
  asset?: AssetDragPayloadItem;
  configurable?: boolean;
  userDefined?: boolean;
}

/** A condition in template markup: one term or a list of terms that must all hold (SPEC §12). */
export type TemplateCondition = string | string[];

/** What a bind sets a prop from: an expression, or a lookup of one in a map. */
export type TemplateBind = string | { path?: string; map?: Record<string, unknown>; fallback?: unknown };

/** A layer or a group repeated once per item of a list, each clone placed by `place`. */
export interface TemplateRepeat {
  over: string;
  as?: string;
  /** At most this many clones; the rest count as `$rest`. */
  max?: number;
  /** At least this many clones, the missing ones filled from empty items. */
  min?: number;
  place?: {
    step?: { x?: number; y?: number };
    columns?: number;
    /** Clone i at slot i's offset (and rotation); no more clones than slots. */
    slots?: Array<{ dx?: number; dy?: number; rotation?: number }>;
    /** Clone i of n at `at` of part i when the band from `from` to `to` is cut in n. */
    spread?: { axis?: "x" | "y"; from?: number; to?: number; at?: number };
  };
  /** Clones in time: one after another, or one layer's span cut in equal parts. */
  time?: "sequence" | "split";
}

/** Props a `when` rule sets when its condition holds. */
export interface TemplateWhen {
  if?: TemplateCondition;
  set: Record<string, unknown>;
}

/** A highlight rule: occurrences of a data value, or whole lines, styled into spans. */
export interface TemplateHighlight {
  if?: TemplateCondition;
  match?: string;
  first?: boolean;
  perLine?: boolean;
  caseSensitive?: boolean;
  lines?: number[] | "first" | "last" | "rest";
  style?: Record<string, unknown>;
  set?: Record<string, unknown>;
}

/** A carousel page repeated over a list, `per` items to a page. */
export interface TemplatePageRepeat {
  over: string;
  per?: number;
  balance?: boolean;
}

/** A template scene: a studio scene whose page and meta may carry markup. */
export interface TemplatePage extends Omit<Timeline, "meta" | "template"> {
  meta: TimelineMeta & { bind?: Record<string, TemplateBind>; when?: TemplateWhen[] };
  repeat?: TemplatePageRepeat;
  showIf?: TemplateCondition;
  /** On a page with no layers, the template page it stands for; on one with layers, the design it came from. */
  template?: Timeline["template"] | TemplatePageRef;
}

/** A page that stands for the first page of another template's output. */
export interface TemplatePageRef {
  /** A template id; placeholders fill in the page's scope (`{coverStyle}`). */
  id: string;
  /** What that template fills from: the object at a path, or one expression per input. */
  inputs?: string | Record<string, unknown>;
  /** Which of its outputs; the first by default. */
  output?: string;
}

/** A referenced template as a fill can use it: the document, its kind, and how inputs become its data. */
export interface TemplateResolved {
  doc: TemplateDoc;
  kind?: TemplateKind | null;
  data?(inputs: Record<string, unknown>): Record<string, unknown>;
}

/** Looks a referenced template up by id; the fill is synchronous, so what it needs is loaded first. */
export type TemplateResolver = (id: string) => TemplateResolved | null;

/** Where a fill stands among page references: how it resolves them, which it could not, how deep it is. */
export interface TemplateRefCtx {
  resolve: TemplateResolver | null;
  missing: Set<string>;
  depth: number;
}

/** `template.json`: what a template document is and which kind it fills. */
export interface TemplateManifest {
  id: string;
  kind: string;
  name: string;
  description?: string;
  tags?: string[];
  updatedAt?: string;
  /** What the markup reads when the data leaves a value blank, such as a design's own accent. */
  defaults?: Record<string, unknown>;
}

/** One output of a template as loaded: its project.json and its scenes, one for an image or a video. */
export interface TemplateOutputDoc {
  project?: Partial<StudioProject>;
  pages: TemplatePage[];
}

/** A template document as loaded: the manifest and each output. */
export interface TemplateDoc {
  manifest: TemplateManifest;
  outputs: Record<string, TemplateOutputDoc>;
}

/** A built-in template document as a module: the manifest, then each output's files keyed `<output>/<file>`. */
export interface TemplateModule {
  manifest: TemplateManifest;
  files: Record<string, unknown>;
}

/** One output every template of a kind makes: a feed carousel, a story. */
export interface TemplateOutputSpec {
  label: string;
  kind: StudioKind;
  meta: Partial<TimelineMeta> & { width: number; height: number };
  maxPages?: number;
  /** Drawn for the template's previews, such as a video's poster, and never made into a project of its own. */
  preview?: boolean;
}

/** What a kind's `prepare` may use besides the inputs. Tests pass fakes. */
export interface TemplatePrepareCtx {
  social?: Record<string, unknown>;
  /** The active social profile: its handle, and the hashtags a caption closes with. */
  profile?: { handle?: string; defaultHashtags?: string[] } | null;
  /** The positioning market a caption quotes prices and places in (`{currency}`, `{locale}`, `{audienceRegion}`). */
  market?: Partial<PositioningMarket> | null;
  /** Bring a remote file into the library and answer its uri; only there when a project is being made. */
  importMedia?(uri: string, name?: string): Promise<string>;
}

/**
 * A template kind: the variables every template of the kind fills from, so
 * any of them can stand in for another, and the outputs each one makes.
 * `creates: null` marks a kind of pages another template places.
 */
export interface TemplateKind {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  creates: StudioKind | null;
  variables: VariableSpec[];
  /** What `derive` and `prepare` add to the data, declared so a template may read it. */
  computed?: VariableSpec[];
  outputs: Record<string, TemplateOutputSpec>;
  sample: Record<string, unknown>;
  /** Data computed from the inputs synchronously and without context, so it runs wherever the kind's data is made, a page reference included. Declare what it adds in `computed`. */
  derive?(data: Record<string, unknown>): Record<string, unknown>;
  prepare?(inputs: Record<string, unknown>, ctx: TemplatePrepareCtx): Record<string, unknown> | Promise<Record<string, unknown>>;
  defaultTemplate?: string;
  /** `false` keeps a new carousel project free of the recurring marks (the title reminder and the handle) every content page carries by default. */
  marks?: boolean;
  /** Hands this kind's projects to the unit that owns them: `use` starts one from a template, `change` swaps a project's template. */
  manage?: {
    use?(templateId: string): unknown;
    change?(project: StudioProject, templateId: string): unknown;
  };
}

/** One template as the library lists it. */
export interface TemplateEntry extends TemplateManifest {
  /** Where the entry is read from: a unit's built-in module, or the workspace. */
  source: "builtin" | "workspace";
  /** A workspace copy shadows a built-in of the same id. */
  edited: boolean;
  /** A built-in has this id, so deleting the workspace copy resets it. */
  builtin: boolean;
  extensionId?: string;
}

/** The open document's template, when the project is an output of a template document. */
export interface DocTemplateInfo {
  id: string;
  output: string;
  name: string;
  kind: string;
  kindName: string;
  outputs: Array<{ name: string; label: string; uri: string }>;
  variables: VariableSpec[];
}

/** A template the New media dialog lists: a code template, or a template document of a kind that makes projects. */
export interface NewMediaTemplate {
  id: string;
  name: string;
  description?: string;
  icon: string;
  variables: VariableSpec[];
}

/** What a view with scene previews draws: a key for the whole set, then each scene and how to render it. */
export interface ScenePreviewJob {
  key: string;
  items: Array<{ id: string; scene: Timeline; options?: Record<string, unknown> }>;
}

/** One page an output shows, the authored page it came from, and the scope it fills in. */
export interface TemplatePageEntry {
  page: TemplatePage;
  index: number;
  scope: Record<string, unknown>;
  pageList: { over: string; offset: number; total: number } | null;
}

/** One output as the fill made it. A carousel that filled to one page is an image. */
export interface TemplateFillOutput {
  kind: StudioKind;
  pages: Timeline[];
}

/** What `fillTemplate` answers: each output filled, what it had to drop or cap, and the referenced templates it could not resolve. */
export interface TemplateFillResult {
  outputs: Record<string, TemplateFillOutput>;
  warnings: string[];
  missing: string[];
}

/** How often a series runs, read as wall-clock time in `tz`. */
export interface SeriesCadence {
  every: "week" | "2-weeks" | "month" | "after-event";
  /** 0 is Sunday; weekly and every-other-week cadences. */
  weekday: number;
  /** The day of the month, or its last day; monthly cadences. */
  day: number | "last";
  /** "HH:MM". */
  time: string;
  tz: string;
  /** "YYYY-MM-DD": an every-other-week cadence runs on the first `weekday` on or after it. */
  anchor: string;
}

/** Where an edition stands (extensions/series/lib/editions.js). */
export type SeriesEditionStatus = "listed" | "filled" | "rendering" | "rendered" | "approved" | "published" | "skipped" | "failed";

/** What moves an edition from one status to the next (extensions/series/lib/editions.js `EDGES`). */
export type SeriesEditionEvent =
  | "complete"
  | "incomplete"
  | "start"
  | "defer"
  | "render"
  | "auto"
  | "approve"
  | "unapprove"
  | "publish"
  | "skip"
  | "fail"
  | "retry"
  | "refill";

/** One run of a series: its inputs, the projects filled from them, their renders and the post that carries them. */
export interface SeriesEdition {
  /** The instant the edition goes out, as an ISO string; it keys the edition within its series. */
  at: string;
  ideaId: string | null;
  inputs: Record<string, unknown>;
  projects: Array<{ output: string; slug: string }>;
  /** Render id per output. */
  renders: Record<string, string>;
  postId: string | null;
  status: SeriesEditionStatus;
  startedAt: string | null;
  notifiedAt: string | null;
  error: string | null;
  updatedAt: string;
}

/** A series record, `series/<slug>.md` of type `series`. */
export interface Series {
  id: string;
  type: "series";
  title: string;
  /** The social profile its posts go out on. */
  accountId: string | null;
  templateId: string | null;
  /** The template's kind. */
  kind: string | null;
  sourceId: string;
  sourceOptions: Record<string, unknown>;
  cadence: SeriesCadence;
  /** `auto` schedules each rendered edition; `review` leaves it a draft to approve. */
  mode: "auto" | "review";
  /** How many hours before an edition goes out it is filled and rendered. */
  leadTimeHours: number;
  enabled: boolean;
  /** The fewest list entries an edition renders with (the list source). */
  minItems: number;
  nextAt: string | null;
  lastAt: string | null;
  editions: SeriesEdition[];
  createdAt: string | null;
  updatedAt: string | null;
  body: string;
  /** The record's content path, `series/<name>`; its editions' projects live under it. */
  slug: string;
}

/**
 * Where a series' editions get their inputs: a list typed in by hand, a
 * project's agenda, the photos of an event. Units fill one at `series.sources`.
 */
export interface SeriesSource {
  id: string;
  label: string;
  description?: string;
  icon?: string;
  /** The template kinds whose templates it can fill, or a function that reads them when asked. */
  kinds: string[] | (() => string[]);
  /** The edition's inputs as `<lc-form>` draws them, for the series at hand. */
  fields?: VariableSpec[] | ((series: Series) => VariableSpec[]);
  /** What a new edition at `at` starts with. */
  defaults?(series: Series, at: string): Partial<SeriesEdition>;
  editionLabel(series: Series, edition: SeriesEdition): string;
  ready(series: Series, edition: SeriesEdition): Promise<{ ok: boolean; missing?: string }>;
  /** The template inputs an edition fills from. */
  inputs(series: Series, edition: SeriesEdition): Promise<Record<string, unknown>>;
  caption?(series: Series, edition: SeriesEdition, inputs: Record<string, unknown>): string | Promise<string>;
  /** For an `after-event` cadence: the instants editions go out in `[from, to)`. */
  occurrences?(series: Series, from: string, to: string): Promise<string[]>;
}

/** What `fillEdition` answers: the edition made, or why it was not. */
export interface SeriesFillResult {
  ok: boolean;
  edition?: SeriesEdition;
  postId?: string | null;
  missing?: string;
  error?: string;
}

/** One edition the calendar shows before its post is scheduled (`the host.series.forecast`). */
export interface SeriesForecastEntry {
  seriesId: string;
  title: string;
  at: string;
  status: SeriesEditionStatus;
  mode: "auto" | "review";
  label: string;
  postId: string | null;
  accountId: string | null;
}

/** One published edition with its reach against the account's average (`the host.series.pastEditions`). */
export interface SeriesPastEdition {
  at: string;
  label: string;
  postId: string | null;
  publishedAt: string | null;
  reach: number | null;
  vsAvg: number | null;
}

/** A count on Today's strip, from a unit (`studio.today`). */
export interface TodayStat {
  id: string;
  label: string;
  value: string | number;
}

/** Something waiting on whoever runs the workbench, from a unit (`studio.today`); a row with a count of 0 is left out. */
export interface TodayNeed {
  id: string;
  icon: string;
  count: number;
  text: string;
  action: string;
  uri: string;
}

/** What a unit puts on Today (`studio.today`): counts on the strip, rows under Needs you, and a card drawn in the side column. */
export interface TodaySource {
  id: string;
  order?: number;
  stats?(): Promise<TodayStat[]>;
  needs?(): Promise<TodayNeed[]>;
  card?: string;
}

/** What Today holds from the units. */
export interface TodayContributed {
  stats: TodayStat[];
  needs: TodayNeed[];
  cards: string[];
}


