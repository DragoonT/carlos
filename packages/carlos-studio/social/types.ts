/** The social unit's types Studio's shared helpers read: posts, profiles, experiments and their metrics. */

/** A prop descriptor, as light's T returns it. */
export type Prop<V> = import("@lightstart/light/types").TypeDefinition<V>;

/** Where an Instagram post lands. */
export type Placement = "feed" | "reel" | "story";

/** One profile's publication of a post: the published media, the queued job, or the last failure. */
export interface Publication {
  mediaId?: string;
  permalink?: string;
  publishedAt?: string;
  jobId?: string;
  dueAt?: string;
  error?: string;
  kind?: string;
}

/** A post's media as the Instagram account holds it. */
export interface RemoteMedia {
  id: string;
  mediaType: string;
  thumbnailUrl: string;
  permalink: string;
  mediaUrl?: string;
  fetchedAt: string;
}

/** A social post record: caption, schedule, platform targets and logged metrics. */
export interface Post {
  id: string;
  type: string;
  title: string;
  status: string;
  format: string;
  carouselSlug: string | null;
  scheduledAt: string | null;
  postedAt: string | null;
  profileIds: string[];
  assets: string[];
  coverUri: string | null;
  postedUrls: Record<string, string>;
  captions: Record<string, unknown>;
  perSlideCaptions: boolean;
  slideCaptions: string[];
  tags: string[];
  series: unknown;
  hook: unknown;
  templateId: string | null;
  experimentId: string | null;
  variant: unknown;
  objective: string | null;
  metrics: unknown[];
  placement: Placement;
  publications: Record<string, Publication>;
  remoteMedia: RemoteMedia | null;
  about: string[];
  createdAt: string | null;
  updatedAt: string | null;
  slug?: string;
  /** Markdown body: the caption source. */
  body?: string;
}

/** One logged metrics reading for a post. */
export interface PostMetricsSnapshot {
  at: string;
  views?: number;
  likes?: number;
  comments?: number;
  saves?: number;
  shares?: number;
  follows?: number;
  reach?: number;
  interactions?: number;
  source?: "instagram" | "manual";
}

/** One logged follower-count reading. */
export interface FollowerSnapshot {
  at: string;
  count: number;
}

/** A social account/profile record. */
export interface SocialProfile {
  id: string;
  type: string;
  platform: string;
  handle: string;
  displayName: string;
  avatar: string | null;
  defaultHashtags: string[];
  followerSnapshots: FollowerSnapshot[];
  instagramAccountId: string | null;
  connectedAt: string | null;
  insightsPulledAt: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  slug?: string;
  body?: string;
}

/** An A/B trial across post/project variants. */
export interface SocialExperiment {
  id: string;
  type: "social-experiment";
  title: string;
  hypothesis: string;
  variable: string;
  variants: string[];
  durationWeeks: number;
  status: "running" | "concluded";
  conclusion: string;
  decision: { verdict: "keep" | "kill" | "scale"; notes: string; at: string | null } | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  body?: string;
}

/** The publish stages the editor draws. */
export type PublishStage = "hosting" | "container" | "processing" | "publishing" | "done";

/** A change to one publication: a null field is removed. */
export type PublicationPatch = { [K in keyof Publication]?: Publication[K] | null };

/** A post's publish in flight, keyed by post id. */
export interface PublishingState {
  profileId: string;
  stage: PublishStage;
  index?: number;
  total?: number;
}

/** One profile's publication of a post whose comments the editor draws. */
export interface CommentTarget {
  profileId: string;
  mediaId: string;
  profile: SocialProfile;
}

/** One top-level comment on a published post. */
export interface CommentItem {
  postId: string;
  profileId: string;
  post: Post;
  profile: SocialProfile;
  comment: InstagramComment;
  answered: boolean;
  hidden: boolean;
}

/** A published post whose comments the inbox reads. */
export interface CommentInboxTarget {
  post: Post;
  profile: SocialProfile;
}

/** Every comment of the scoped posts, newest first, with its counts. */
export interface CommentsInbox {
  items: CommentItem[];
  unanswered: number;
  hidden: number;
  posts: number;
}

/** The comments of one post. */
export interface CommentGroup {
  postId: string;
  post: Post;
  items: CommentItem[];
}

/** What one reconcile pass changed. */
export interface ReconcileSummary {
  enqueued: number;
  cancelled: number;
  failed: number;
  published: number;
}

/** One day of an account's insights. */
export interface AccountInsightsDay {
  reach: number;
  views: number;
  accountsEngaged: number;
  followers?: number;
}

/** A profile's account insights file. */
export interface AccountInsights {
  profileId: string;
  pulledAt: string | null;
  days: Record<string, AccountInsightsDay>;
}

/** One person in a conversation. */
export interface InstagramParticipant {
  id: string;
  username?: string;
}

/** One message's attachment. */
export interface InstagramAttachment {
  image_data?: { url?: string, preview_url?: string };
  video_data?: { url?: string, preview_url?: string };
  file_url?: string;
}

/** One direct message. */
export interface InstagramMessage {
  id?: string;
  created_time?: string;
  from?: InstagramParticipant;
  to?: { data: InstagramParticipant[] };
  message?: string;
  attachments?: { data: InstagramAttachment[] };
}

/** One direct-message thread. */
export interface InstagramConversation {
  id: string;
  updated_time?: string;
  participants: { data: InstagramParticipant[] };
  messages?: { data: InstagramMessage[] };
}

/** A thread with its latest messages. */
export type InstagramConversationDetail = InstagramConversation;

/** One comment on a published post. */
export interface InstagramComment {
  id: string;
  timestamp?: string;
  from?: InstagramParticipant;
  username?: string;
  text?: string;
  hidden?: boolean;
  replies?: { data: InstagramComment[] };
}

/** What a sent message answers. */
export interface SendMessageResult {
  message_id?: string;
  id?: string;
}

/** An account the network would answer with; kept for the ported shapes. */
export interface InstagramAccount {
  id: string;
  username: string;
  name?: string;
  status: string;
  followersCount?: number;
  profilePictureUrl?: string;
  expiresAt?: string | null;
}

/** A media node from an account's media list. */
export interface InstagramMediaNode {
  id: string;
  caption?: string;
  media_type?: string;
  media_product_type?: string;
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
  timestamp?: string;
  children?: { data: Array<{ media_url?: string, thumbnail_url?: string }> };
}

/** One entry on the Calendar as it draws it. */
export interface CalendarEvent {
  id: string;
  date: string;
  time: string;
  at: string;
  title: string;
  detail: string;
  kind: "post" | "edition" | "entry" | "slot";
  accountId: string | null;
  status: string;
  tone: string;
  note: string;
  thumb: string | null;
  uri: string;
  postId: string | null;
  seriesId: string | null;
  space?: string;
  icon?: string;
  color?: string;
  reason?: string;
}

/** A kind of entry a source puts on the Calendar. */
export interface CalendarKind {
  id: string;
  label: string;
  color: string;
  icon?: string;
}

/** One thing a unit puts on the Calendar at an instant. */
export interface CalendarEntry {
  id: string;
  at: string;
  title: string;
  detail?: string;
  kind: string;
  thumb?: string;
  uri?: string;
}

/** What a unit puts on the Calendar. */
export interface CalendarSource {
  id: string;
  space: string;
  kinds: CalendarKind[];
  entries(from: string, to: string): Promise<CalendarEntry[]>;
}

/** A post plotted on the posts calendar. */
export interface PostCalendarEvent {
  id: string;
  postId: string;
  date: string;
  title: string;
  kind: "scheduled" | "posted";
  post: Post;
}

/** A publishing limit the network would answer; kept for the ported panel. */
export interface PublishingLimit {
  used: number;
  total: number;
}

/** A contact from the CRM unit, which is not ported. */
export interface Contact {
  id: string;
  name?: string;
  handle?: string;
  handles?: Record<string, string>;
  platform?: string;
  igUserId?: string;
  tags?: string[];
  interactions?: { comments: number, messages: number };
}

/** The reactive resource shape light's `resource()` answers. */
export interface Resource<T> {
  name: string;
  value: { value: T | undefined; peek(): T | undefined; subscribe(callback: (value: T | undefined) => void): () => void };
  pending: { readonly value: boolean };
  error: { readonly value: unknown };
  ensure(): Promise<T>;
  refresh(): Promise<T>;
  invalidate(): void;
  mutate(updater: (current: T | undefined) => T): T;
  peek(): T | undefined;
  subscribe(cb: (value: T | undefined) => void): () => void;
  own(teardown: () => void): void;
  dispose(): void;
}

/** The fs-backed social defaults file, always merged over the defaults. */
export interface SocialSettings {
  defaultProfileId: string;
  cta: { enabled: boolean, text: string, handle: string };
  elementDefaults: Record<string, boolean>;
  seoKeywords: string[];
  savedReplies: SavedReply[];
}

/** A canned reply kept in the settings file. */
export interface SavedReply {
  id: string;
  title: string;
  text: string;
}

/** A Studio project as social reads it for experiment linking. */
export interface LinkedProject {
  slug: string;
  name?: string;
  kind?: string;
  variant?: string;
  experimentId?: string | null;
  templateId?: string | null;
  templateKind?: string | null;
  templateInputs?: Record<string, string>;
}

/**
 * Stand-ins for the optional Instagram package's request, queue and page
 * shapes. The host's provider fills them when an app installs the extension;
 * without one they stay unknown, as the shared code only passes them through.
 */
export type PublishProgress = Record<string, unknown>;
export type PageOptions = Record<string, unknown>;
export type AccountInsightsOptions = Record<string, unknown>;
export type MessageRecipient = string | Record<string, unknown>;

/** One request to publish or schedule a post. */
export interface PublishRequest {
  kind?: string;
  accountId?: string;
  [key: string]: unknown;
}

/** One job in the Instagram queue, and what it last reported. */
export interface QueueJob {
  [key: string]: unknown;
  id: string;
  ref?: string;
  accountId: string;
  request: PublishRequest;
  result?: { mediaId: string; permalink: string | null; containerId?: string; hostedUrls?: string[] } | null;
  dueAt?: string;
  status: string;
  lastError?: { kind?: string; message?: string } | null;
  updatedAt: string;
  createdAt?: string;
  attempts?: number;
  hosted?: unknown[];
}

/** One day of account insights from the network. */
export interface InsightDay {
  day: string;
  [metric: string]: string | number | undefined;
}

/** The `instagram` page controller as Studio reaches it, in Studio's own shapes. */
export interface InstagramApi {
  accounts: InstagramAccount[];
  queue: QueueJob[];
  available: boolean;
  $ready: Promise<void>;
  $state: {
    subscribe(key: string, listener: (value: unknown, oldValue?: unknown) => void): () => void;
  };
  account(id: string): InstagramAccount | null;
  connect(options?: { returnTo?: string, context?: string, scopes?: readonly string[] }): Promise<InstagramAccount>;
  connectWithToken(token: string, options?: { accountId?: string }): Promise<InstagramAccount>;
  disconnect(id: string): Promise<void>;
  refreshAccount(id: string): Promise<InstagramAccount | null>;
  enableMessages(id: string): Promise<string>;
  canMessage(id: string): boolean;
  publishNow(request: PublishRequest): Promise<{ mediaId: string, permalink: string | null }>;
  schedule(request: PublishRequest, at: string, options?: { id?: string, ref?: string }): Promise<QueueJob>;
  cancel(id: string): Promise<QueueJob | null>;
  retry(id: string): Promise<QueueJob | null>;
  remove(id: string): Promise<void>;
  job(id: string): QueueJob | null;
  media(accountId: string, options?: PageOptions): Promise<{ data: InstagramMediaNode[], after: string | null }>;
  comments(mediaId: string, options?: PageOptions, accountId?: string): Promise<{ data: InstagramComment[], after: string | null }>;
  insights(accountId: string, options?: AccountInsightsOptions): Promise<InsightDay[]>;
  messages(accountId: string, options?: PageOptions): Promise<{ data: InstagramConversation[], after: string | null }>;
  conversation(accountId: string, id: string, options?: { limit?: number }): Promise<InstagramConversationDetail>;
  sendMessage(accountId: string, recipient: MessageRecipient, text: string): Promise<SendMessageResult>;
}
