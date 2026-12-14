/**
 * The few Instagram shapes Studio's shared social types name. They stand in
 * for `@lightstart/instagram`'s types while Social lives outside this package;
 * the real module fills them when an app installs it.
 */
declare module "@lightstart/instagram/types.ts" {
  export type QueueJob = Record<string, unknown>;
  export type PublishRequest = Record<string, unknown>;
  export type PageOptions = Record<string, unknown>;
  export type AccountInsightsOptions = Record<string, unknown>;
  export type InsightDay = Record<string, unknown>;
  export type MessageRecipient = Record<string, unknown>;
}
