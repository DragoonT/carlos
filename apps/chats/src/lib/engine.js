/**
 * @file The one door between the app and what speaks to WhatsApp. The app knows this shape only, so
 * the wa-js engine, the demo's and a test's are interchangeable. Everything crosses as plain JSON.
 */

/** @typedef {{ id: string, name: string, picture?: string, group: boolean, last?: string | undefined, at: number, unread: number, pinned: boolean, muted: boolean, archived: boolean }} ToldChat */
/** @typedef {{ id: string, chat: string, at: number, mine: boolean, author: string, kind: string, text: string, state: string, edited?: boolean, revoked?: boolean, quote?: string, preview?: string, reactions?: Record<string, string> }} ToldMessage */
/** @typedef {{ id: string, name: string, picture?: string }} ToldContact */
/**
 * What happened, as it happens. `id` and `ids` are messages'.
 * @typedef {{ kind: "message", message: ToldMessage }
 *   | { kind: "edit", id: string, text: string }
 *   | { kind: "revoke", id: string }
 *   | { kind: "ack", ids: string[], ack: number }
 *   | { kind: "reaction", id: string, author: string, emoji: string }
 *   | { kind: "chat", chat: ToldChat }
 *   | { kind: "unread", chat: string, unread: number }
 *   | { kind: "logout" }} EngineEvent
 */
/**
 * @typedef {object} Engine
 * @property {Promise<void>} ready resolves once the account is linked and its chats are loaded
 * @property {(tell: (event: EngineEvent) => void) => (() => void)} listen
 * @property {() => Promise<ToldChat[]>} chats
 * @property {(ids: string[]) => Promise<ToldContact[]>} contacts the names of these people, those it knows
 * @property {(chat: string, options: { count: number, before?: string, quiet?: boolean }) => Promise<{ messages: ToldMessage[], more: boolean }>} messages oldest first; `more` when older ones remain; `quiet` for work nobody is waiting for
 * @property {(id: string) => Promise<string>} preview a photo made small, as a data URL
 * @property {(chat: string) => Promise<string>} newId the id a message about to be sent will have
 * @property {(chat: string, id: string, text: string) => Promise<{ ack: number }>} send
 */

export {};
