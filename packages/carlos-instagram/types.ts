/**
 * @file The Instagram tool's shapes: the Graph client, the publish pipeline and
 * queue, the server's stored accounts and wire requests, the worker bindings,
 * and the page controller's API.
 */

/** Which login flavour a setup describes. */
export type InstagramSetupId = "instagram" | "facebook";

/** One row of `SETUPS`: the OAuth endpoints, the Graph host, the token paths and the scopes of a login flavour. */
export interface InstagramSetup {
  id: InstagramSetupId;
  authorizeUrl: string;
  tokenUrl: string;
  graphHost: string;
  exchangePath: string;
  exchangeGrant: string;
  refreshPath: string | null;
  refreshGrant: string | null;
  mePath: string;
  meFields: string;
  scopes: readonly string[];
  optionalScopes: readonly string[];
  scopeSeparator: string;
  extraAuthorizeParams: Readonly<Record<string, string>>;
}

/** The tool's settings, read from `defineAdmin({ tools: { instagram } })`. */
export interface InstagramToolConfig {
  /** The Instagram App ID (under the app's Instagram product, not the Meta App ID). */
  clientId?: string;
  /** The deployed worker: token exchange and media hosting. Empty means the local mode on `light serve`. */
  serverUrl?: string;
  /** The public origin Instagram fetches hosted media from in the local mode, when no dev tunnel is named. */
  publicUrl?: string;
  /** The Graph setup; `"instagram"` when absent. */
  setup?: InstagramSetupId;
  /** The Graph version; `"v23.0"` when absent. */
  apiVersion?: string;
  /** The scopes a login asks for; the setup's when absent. */
  scopes?: string[];
  /** How long the worker keeps hosted media: 48 hours by default. */
  mediaTtlSeconds?: number;
  /** The worker's name on Cloudflare; `<project>-instagram` when absent. */
  workerName?: string;
  /** The R2 bucket bound as MEDIA; `<workerName>-media` when absent. */
  bucket?: string;
  /** The browser origins the worker allows; none means no browser can call it. */
  allowedOrigins?: string[];
}

/** The `instagramWorker` settings `light instagram:deploy` reads. */
export interface InstagramWorkerSettings {
  workerName?: string;
  bucket?: string;
  allowedOrigins?: string[];
  mediaTtlSeconds?: number;
}

export type InstagramAccountStatus = "active" | "expired" | "revoked";

/** A connected account as the page sees it: never the token. */
export interface InstagramAccount {
  id: string;
  username: string;
  name?: string;
  accountType?: string;
  profilePictureUrl?: string;
  followersCount?: number;
  mediaCount?: number;
  scopes: string[];
  setup: InstagramSetupId;
  connectedAt: string;
  expiresAt: string | null;
  refreshedAt: string | null;
  status: InstagramAccountStatus;
  pasted?: boolean;
}

/** The stored account, which holds the token the page never receives. */
export interface StoredInstagramAccount extends InstagramAccount {
  token: string;
}

export type InstagramErrorKind =
  | "quota"
  | "spam"
  | "restricted"
  | "auth"
  | "rate-limit"
  | "media-fetch"
  | "media-format"
  | "media-size"
  | "aspect-ratio"
  | "caption"
  | "carousel"
  | "container"
  | "transient"
  | "params"
  | "expired-media"
  | "unknown";

export type ErrorClassification = { kind: InstagramErrorKind; retryable: boolean };

export interface GraphErrorBody {
  message?: string;
  type?: string;
  code?: number;
  error_subcode?: number;
  fbtrace_id?: string;
  error_user_title?: string;
  error_user_msg?: string;
  is_transient?: boolean;
}

export type FetchLike = (url: string, init?: RequestInit) => Promise<Response>;

export type GraphValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ReadonlyArray<string | number | boolean>
  | Record<string, unknown>
  | ReadonlyArray<Record<string, unknown>>;

export type GraphParams = Record<string, GraphValue>;

export interface GraphRequestOptions {
  method?: "GET" | "POST" | "DELETE";
  params?: GraphParams;
  body?: GraphParams;
  signal?: AbortSignal;
  versioned?: boolean;
}

export interface InstagramClientOptions {
  setup?: InstagramSetup;
  token: string;
  fetch?: FetchLike;
  version?: string;
  userId?: string;
}

export interface GraphPaging {
  cursors?: { before?: string; after?: string };
  next?: string;
  previous?: string;
}

export type GraphPageBody<T> = { data?: T[]; paging?: GraphPaging };

export type GraphPage<T> = { data: T[]; after: string | null };

export type PageOptions = { limit?: number; fields?: string; after?: string; signal?: AbortSignal };

export type MediaPagesOptions = PageOptions & { igUserId?: string; max?: number };

export interface InstagramMe {
  id: string;
  user_id?: string;
  username: string;
  name?: string;
  account_type?: string;
  profile_picture_url?: string;
  followers_count?: number;
  follows_count?: number;
  media_count?: number;
}

export type InstagramMediaType = "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";

export type MediaProductType = "FEED" | "REELS" | "STORY" | "AD";

export interface InstagramMedia {
  id: string;
  caption?: string;
  media_type?: InstagramMediaType;
  media_product_type?: MediaProductType;
  media_url?: string;
  permalink?: string;
  thumbnail_url?: string;
  timestamp?: string;
  like_count?: number;
  comments_count?: number;
  children?: {
    data: Array<{ id: string; media_type?: InstagramMediaType; media_url?: string; thumbnail_url?: string }>;
  };
}

export interface InstagramComment {
  id: string;
  text?: string;
  timestamp?: string;
  username?: string;
  like_count?: number;
  hidden?: boolean;
  parent_id?: string;
  from?: { id: string; username?: string };
  replies?: { data: InstagramComment[] };
}

export type InstagramParticipant = { id: string; username?: string };

export interface InstagramMessageAttachment {
  id?: string;
  mime_type?: string;
  name?: string;
  file_url?: string;
  image_data?: { url?: string; preview_url?: string; width?: number; height?: number };
  video_data?: { url?: string; preview_url?: string; width?: number; height?: number };
}

export interface InstagramMessage {
  id: string;
  created_time?: string;
  from?: InstagramParticipant;
  to?: { data: InstagramParticipant[] };
  message?: string;
  attachments?: { data: InstagramMessageAttachment[] };
}

export interface InstagramConversation {
  id: string;
  updated_time?: string;
  participants?: { data: InstagramParticipant[] };
  messages?: { data: InstagramMessage[]; paging?: GraphPaging };
}

export type InstagramConversationDetail = InstagramConversation & {
  messages: { data: InstagramMessage[]; paging?: GraphPaging };
};

export type InstagramUserTag = { username: string; x?: number; y?: number };

export interface ContainerParams {
  image_url?: string;
  video_url?: string;
  media_type?: "VIDEO" | "REELS" | "STORIES" | "CAROUSEL";
  is_carousel_item?: boolean;
  children?: string[];
  caption?: string;
  alt_text?: string;
  cover_url?: string;
  thumb_offset?: number;
  share_to_feed?: boolean;
  location_id?: string;
  user_tags?: InstagramUserTag[];
  collaborators?: string[];
  is_ai_generated?: boolean;
  is_paid_partnership?: boolean;
}

export type ContainerStatusCode = "IN_PROGRESS" | "FINISHED" | "ERROR" | "EXPIRED" | "PUBLISHED";

export type ContainerStatus = { id: string; statusCode: ContainerStatusCode; status?: string };

export interface WaitForContainerOptions {
  intervalMs?: number;
  timeoutMs?: number;
  signal?: AbortSignal;
  sleep?: (ms: number, signal?: AbortSignal) => Promise<unknown>;
  onStatus?: (status: ContainerStatus) => void;
}

export interface PublishingLimit {
  used: number;
  total: number;
  config: { quota_total?: number; quota_duration?: number };
}

export interface GraphInsight {
  name: string;
  period?: string;
  id?: string;
  title?: string;
  total_value?: { value: unknown };
  values?: Array<{ value: unknown; end_time?: string }>;
}

export type InsightDay = { day: string; [metric: string]: string | number };

export type DateInput = number | string | Date;

export interface AccountInsightsOptions {
  metrics?: readonly string[];
  period?: string;
  since?: DateInput;
  until?: DateInput;
  metricType?: "total_value" | "time_series";
  signal?: AbortSignal;
}

export interface MediaInsightsOptions {
  productType?: MediaProductType;
  metrics?: readonly string[];
  signal?: AbortSignal;
}

export type MessageRecipient = string | { id: string } | { comment_id: string };

export type SendMessageResult = { recipient_id?: string; message_id?: string };

export interface TokenResponse {
  access_token: string;
  token_type?: string;
  expires_in?: number;
  user_id?: string | number;
  permissions?: string | string[];
}

export type PublishKind = "image" | "carousel" | "reel" | "story";

export interface PublishItem {
  blob?: Blob;
  url?: string;
  mime?: string;
  alt?: string;
  coverUrl?: string;
  thumbOffset?: number;
}

export interface PublishOptions {
  shareToFeed?: boolean;
  isAiGenerated?: boolean;
  isPaidPartnership?: boolean;
  locationId?: string;
  userTags?: InstagramUserTag[];
  jpegQuality?: number;
  cover?: { blob: Blob; mime: string };
}

export interface PublishRequest {
  accountId: string;
  kind: PublishKind;
  items: PublishItem[];
  caption?: string;
  options?: PublishOptions;
  ref?: string;
}

export type PublishStep =
  | "converting"
  | "hosting"
  | "creating-children"
  | "waiting-children"
  | "creating-container"
  | "waiting-container"
  | "publishing"
  | "fetching-permalink"
  | "releasing"
  | "done";

export interface PublishProgress {
  step: PublishStep;
  index?: number;
  total?: number;
  containerId?: string;
  status?: ContainerStatusCode;
}

export interface PublishResult {
  mediaId: string;
  permalink: string | null;
  containerId: string;
  hostedUrls: string[];
}

export interface PublishFailure {
  code?: number;
  subcode?: number;
  message: string;
  kind: InstagramErrorKind;
  retryable: boolean;
}

export interface HostedMedia {
  url: string;
  key: string;
  expiresAt: string;
  release(): Promise<void>;
}

export interface MediaHost {
  host(blob: Blob, meta: { accountId: string; mime: string; name?: string }): Promise<HostedMedia>;
  release?(keys: string[], meta: { accountId: string }): Promise<void>;
}

export type QueueJobStatus = "queued" | "publishing" | "published" | "failed" | "cancelled";

export interface QueueJob {
  id: string;
  ref?: string;
  accountId: string;
  request: PublishRequest;
  hosted: Array<{ key: string }>;
  released?: boolean;
  dueAt: string;
  attempts: number;
  lastError: PublishFailure | null;
  status: QueueJobStatus;
  result?: PublishResult;
  createdAt: string;
  updatedAt: string;
}

export interface R2ListedObject {
  key: string;
  uploaded: Date;
  customMetadata?: Record<string, string>;
}

export interface R2ObjectBody {
  body: ReadableStream<Uint8Array> | null;
  httpMetadata?: { contentType?: string };
  httpEtag: string;
  size: number;
  customMetadata?: Record<string, string>;
}

export interface R2Bucket {
  put(
    key: string,
    value: ReadableStream<Uint8Array> | ArrayBuffer | Uint8Array,
    options?: { httpMetadata?: { contentType?: string }; customMetadata?: Record<string, string> },
  ): Promise<unknown>;
  get(key: string, options?: { range?: { offset: number; length?: number } }): Promise<R2ObjectBody | null>;
  head(key: string): Promise<R2ObjectBody | null>;
  delete(keys: string | string[]): Promise<unknown>;
  list(options?: {
    prefix?: string;
    cursor?: string;
    limit?: number;
    include?: string[];
  }): Promise<{ objects: R2ListedObject[]; truncated: boolean; cursor?: string }>;
}

/** A KV namespace: the worker keeps the connected accounts and their tokens here. */
export interface KVNamespace {
  get(key: string, options?: { type?: "text" | "json" }): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  delete(key: string): Promise<unknown>;
}

export interface WorkerEnv {
  INSTAGRAM_APP_ID: string;
  INSTAGRAM_APP_SECRET: string;
  /** The per-device key Posts sends; the worker refuses every account, graph and upload call without it. */
  INSTAGRAM_DEVICE_KEY: string;
  ALLOWED_ORIGINS?: string;
  MEDIA_TTL_SECONDS?: string;
  PUBLIC_URL?: string;
  MEDIA?: R2Bucket;
  ACCOUNTS?: KVNamespace;
}

export type PublishClient = Pick<
  ReturnType<typeof import("./client.js").createInstagramClient>,
  "createContainer" | "waitForContainer" | "publishContainer" | "permalink"
>;

export interface PublishMediaOptions {
  onProgress?: (progress: PublishProgress) => void;
  signal?: AbortSignal;
  pollIntervalMs?: number;
  pollTimeoutMs?: number;
  toJpeg?: (blob: Blob, options?: { quality?: number }) => Promise<Blob>;
  sleep?: (ms: number, signal?: AbortSignal) => Promise<unknown>;
}

export type HostItemsOptions = Pick<PublishMediaOptions, "onProgress" | "signal" | "toJpeg">;

export interface HostedRequest {
  request: PublishRequest;
  hosted: HostedMedia[];
}

export interface ContainerParamsOptions {
  caption?: string;
  options?: PublishOptions;
  isChild?: boolean;
  childrenIds?: string[];
}

export interface MediaHostOptions {
  serverUrl: string;
  key: string;
  fetch?: FetchLike;
}

export interface PublisherProgress extends PublishProgress {
  jobId: string | null;
  ref: string | null;
}

export type QueueOutcome =
  | { type: "started" }
  | { type: "published"; result: PublishResult }
  | { type: "failed"; error: PublishFailure }
  | { type: "cancelled" }
  | { type: "retried" };

export interface PublishLock {
  acquire(fn: () => Promise<void>): Promise<boolean>;
  close(): void;
}

export interface PublishLockOptions {
  locks?: LockManager | null;
  Channel?: typeof BroadcastChannel | null;
  waitMs?: number;
  heartbeatMs?: number;
}

/** One item of a publish as the page posts it to the server: bytes in base64, or a public URL. */
export interface WirePublishItem {
  data?: string;
  url?: string;
  mime?: string;
  name?: string;
  alt?: string;
  coverUrl?: string;
  thumbOffset?: number;
}

export interface WirePublishCover {
  data: string;
  mime: string;
  name?: string;
}

export interface WirePublishOptions {
  shareToFeed?: boolean;
  isAiGenerated?: boolean;
  isPaidPartnership?: boolean;
  locationId?: string;
  userTags?: InstagramUserTag[];
  jpegQuality?: number;
  cover?: WirePublishCover;
}

export interface WirePublishRequest {
  accountId: string;
  kind: PublishKind;
  items: WirePublishItem[];
  caption?: string;
  options?: WirePublishOptions;
  ref?: string;
}

export type QueueJobWire = QueueJob;

export type AccountStatus = {
  configured: boolean;
  clientId: string;
  serverUrl: string;
  redirectPath: string;
  mediaTtlSeconds: number;
};

/** The provider Posts gives the host: what Studio's InstagramApi reads, over the worker. */
export interface InstagramProviderApi {
  accounts: InstagramAccount[];
  activeId: string;
  connecting: boolean;
  error: string;
  queue: QueueJob[];
  progress: PublisherProgress | null;
  running: string;
  available: boolean;
  $ready: Promise<void>;
  $state: { subscribe(key: string, listener: (value: unknown, oldValue?: unknown) => void): () => void };
  configure(): void;
  connect(options?: { returnTo?: string; context?: string; scopes?: readonly string[] }): Promise<InstagramAccount>;
  connectWithToken(token: string, options?: { accountId?: string }): Promise<InstagramAccount>;
  disconnect(id: string): Promise<void>;
  refreshAccount(id: string): Promise<InstagramAccount | null>;
  enableMessages(id: string): Promise<string>;
  canMessage(id: string): boolean;
  publishNow(request: PublishRequest): Promise<PublishResult>;
  schedule(request: PublishRequest, at: string, options?: { id?: string; ref?: string }): Promise<QueueJob>;
  cancel(id: string): Promise<QueueJob | null>;
  retry(id: string): Promise<QueueJob | null>;
  remove(id: string): Promise<void>;
  account(id: string): InstagramAccount | null;
  job(id: string): QueueJob | null;
  media(accountId: string, options?: PageOptions): Promise<GraphPage<InstagramMedia>>;
  comments(mediaId: string, options?: PageOptions, accountId?: string): Promise<GraphPage<InstagramComment>>;
  insights(accountId: string, options?: AccountInsightsOptions): Promise<InsightDay[]>;
  messages(accountId: string, options?: PageOptions): Promise<GraphPage<InstagramConversation>>;
  conversation(accountId: string, id: string, options?: { limit?: number }): Promise<InstagramConversationDetail>;
  sendMessage(accountId: string, recipient: MessageRecipient, text: string): Promise<SendMessageResult>;
  refresh(): Promise<void>;
}

/** The page's controller, as Studio reaches it. */
export interface InstagramPageApi {
  accounts: InstagramAccount[];
  activeId: string;
  connecting: boolean;
  error: string;
  queue: QueueJob[];
  progress: PublisherProgress | null;
  running: string;
  connect(options?: { returnTo?: string; context?: string; scopes?: readonly string[] }): Promise<InstagramAccount | null>;
  completeLogin(options: { code: string; redirectUri: string }): Promise<InstagramAccount>;
  disconnect(id: string): Promise<void>;
  publishNow(request: PublishRequest): Promise<PublishResult>;
  schedule(request: PublishRequest, at: string, options?: { id?: string; ref?: string }): Promise<QueueJob>;
  cancel(id: string): Promise<QueueJob | null>;
  retry(id: string): Promise<QueueJob | null>;
  remove(id: string): Promise<void>;
  media(accountId: string, options?: PageOptions): Promise<GraphPage<InstagramMedia>>;
  comments(mediaId: string, options?: PageOptions): Promise<GraphPage<InstagramComment>>;
  insights(accountId: string, options?: AccountInsightsOptions): Promise<InsightDay[]>;
  messages(accountId: string, options?: PageOptions): Promise<GraphPage<InstagramConversation>>;
  conversation(accountId: string, id: string, options?: { limit?: number }): Promise<InstagramConversationDetail>;
  sendMessage(accountId: string, recipient: MessageRecipient, text: string): Promise<SendMessageResult>;
  refresh(): Promise<void>;
}
