/**
 * @file A simulated phone implementing Carlos's `Environment` over in-memory state. Every reading,
 * task, conversation, sent message and opened app is a field a test can inspect; `act` implements
 * exactly the actions Carlos's tools call, and anything else throws.
 */
import { frameTools, mergeTools, TOOLS } from "../../../packages/carlos-ai/index.ts";
import type { Environment, Tool, WebMcpTool } from "../../../packages/carlos-ai/index.ts";
import { createVideoHarness } from "./video.ts";
import type { VideoCallResult, VideoChange, VideoTimeline } from "./video.ts";

/** A person in the phone's contacts. */
export interface Contact {
  name: string;
  number: string;
}

/** One message in a conversation. */
export interface Message {
  /** True when the person holding the phone wrote it. */
  mine: boolean;
  text: string;
}

/** A task on the phone. */
export interface PhoneTask {
  /** The task as the person said it. */
  title: string;
  /** The parsed time (`HH:00`) when the phrase named one, else null. */
  at: string | null;
  /** The project named with it, or null. */
  project: string | null;
}

/** An installed app. */
export interface App {
  id: string;
  name: string;
  actions?: { name: string; description: string }[];
}

/** A message the phone sent. */
export interface SentMessage {
  number: string;
  text: string;
}

const recordOf = (value: unknown): Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : {};

const stringIn = (input: unknown, key: string): string => {
  const value = recordOf(input)[key];
  return typeof value === "string" ? value : "";
};

const numberIn = (input: unknown, key: string): number => {
  const value = recordOf(input)[key];
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
};

const booleanIn = (input: unknown, key: string): boolean => recordOf(input)[key] === true;

const clamp = (value: number, low: number, high: number): number => Math.min(high, Math.max(low, value));

/** A word with its accents and case stripped, so "três" and "tres" parse alike. */
const flat = (word: string): string => word.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

const HOURS: Record<string, number> = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17,
  eighteen: 18, nineteen: 19, twenty: 20, um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4,
  cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12, treze: 13,
  quatorze: 14, catorze: 14, quinze: 15, dezesseis: 16, dezessete: 17, dezoito: 18, dezenove: 19,
  vinte: 20,
};

/** The hour a phrase names, when it obviously names one, else null. */
export const parseTime = (text: string): string | null => {
  const words = text.split(/[^\p{L}\p{N}]+/u).filter((word) => word.length > 0);
  for (const word of words) {
    const clean = flat(word);
    const hour = /^\d{1,2}$/.test(clean) ? Number(clean) : HOURS[clean];
    if (hour !== undefined && hour >= 0 && hour <= 23) {
      return String(hour).padStart(2, "0") + ":00";
    }
  }
  return null;
};

/** The simulated phone: in-memory state, Carlos's environment, and a few conveniences for checks. */
/** How the phone offers contacts and messages to Carlos. */
export interface PhoneOptions {
  /**
   * Without Carlos's built-in find_contact, read_messages and send_message: People's and Messages'
   * own WebMCP tools instead, present once the app is opened and behaving as the apps' code does.
   */
  appTools?: boolean;
}

/** The built-in tools the apps' own tools would replace. */
export const REPLACED_BY_APPS = ["find_contact", "read_messages", "send_message"];

export class SimulatedPhone implements Environment {
  readonly contactList: Contact[] = [
    { name: "Ana", number: "+5521999990001" },
    { name: "Bruno", number: "+5521999990002" },
    { name: "João", number: "+5521999990003" },
    { name: "Mãe", number: "+5521999990004" },
    { name: "Carla", number: "+5521999990005" },
  ];

  readonly conversations = new Map<string, Message[]>();

  tasks: PhoneTask[] = [
    { title: "water the plants", at: null, project: null },
    { title: "read the manual", at: null, project: null },
  ];

  readonly appList: App[] = [
    { id: "music", name: "Music" },
    { id: "browser", name: "Browser" },
    { id: "gallery", name: "Gallery" },
    { id: "files", name: "Files" },
    { id: "settings", name: "Settings" },
    { id: "solitaire", name: "Solitaire" },
    { id: "notes", name: "Notes" },
    { id: "clock", name: "Clock", actions: [{ name: "start_timer", description: "Start a countdown timer" }] },
    {
      id: "video",
      name: "Video",
      actions: [
        { name: "read_transcript", description: "Read a project's words with their times" },
        { name: "find_moments", description: "Find where something is said" },
        { name: "list_changes", description: "What changed in a project, and who did it" },
        { name: "remove_fillers", description: "Remove filler words like um and so" },
        { name: "tighten_pauses", description: "Shorten long pauses" },
        { name: "cut_words", description: "Cut words and their video" },
        { name: "cut_range", description: "Cut a span of time" },
        { name: "duck_music", description: "Lower the music while someone speaks" },
        { name: "split_at", description: "Split the clip at a time" },
        { name: "trim_clip", description: "Move a clip's start or end" },
        { name: "move_clip", description: "Move a clip in time" },
        { name: "set_volume", description: "Set a clip's volume" },
        { name: "add_text", description: "Add a title or a caption" },
        { name: "reframe", description: "Reframe for 9:16, 1:1 or 16:9" },
        { name: "undo", description: "Undo the last change" },
        { name: "undo_changes", description: "Undo every change since a point or of a task" },
        { name: "list_projects", description: "List the video projects" },
        { name: "make_project", description: "Make a video project" },
        { name: "render", description: "Export a project to Videos" },
        { name: "delete_project", description: "Delete a project" },
      ],
    },
  ];

  /** The timers the Clock app's WebMCP tool started, in seconds. */
  readonly timers: number[] = [];

  readonly sentMessages: SentMessage[] = [];

  /** The id of the app the shell opened last, or null. */
  openedApp: string | null = null;

  /** Every app opened during the turn; their pages stay loaded, so their tools stay. */
  readonly openedApps = new Set<string>();

  readonly withAppTools: boolean;

  private readonly videoHarness = createVideoHarness();

  brightness = 70;
  volume = 30;
  muted = false;
  wifi = true;
  mobileData = true;
  airplane = false;
  blocking = true;
  battery = 82;
  charging = "no";

  constructor(options: PhoneOptions = {}) {
    this.withAppTools = options.appTools === true;
    if (this.withAppTools) {
      this.appList.push(
        { id: "people", name: "People", actions: [{ name: "find_person", description: "Find a person by name, number or email" }] },
        {
          id: "messages",
          name: "Messages",
          actions: [
            { name: "read_conversation", description: "Read the latest messages of a conversation" },
            { name: "send_message", description: "Send a text message" },
          ],
        },
      );
    }
    this.conversations.set("+5521999990001", [
      { mine: false, text: "hey, are you around?" },
      { mine: true, text: "kind of, what's up?" },
      { mine: false, text: "are we still on for coffee?" },
    ]);
    this.conversations.set("+5521999990002", [
      { mine: true, text: "see you tomorrow" },
      { mine: false, text: "sounds good" },
    ]);
    this.conversations.set("+5521999990003", [
      { mine: false, text: "the game starts at eight" },
    ]);
    this.conversations.set("+5521999990004", [
      { mine: false, text: "call me when you can" },
      { mine: true, text: "will do" },
    ]);
    this.conversations.set("+5521999990005", [
      { mine: false, text: "did you get the photos?" },
    ]);
  }

  /** The messages with a number, oldest first. */
  messagesWith(number: string): Message[] {
    return this.conversations.get(number) ?? [];
  }

  /** The simulated Video project's length in milliseconds. */
  videoLengthMs(): number {
    return this.videoHarness.lengthMs();
  }

  /** The Video project's recorded changes, oldest first. */
  videoChanges(): VideoChange[] {
    return this.videoHarness.changes();
  }

  /** The Video project's current timeline, for checks on captions and music. */
  videoTimeline(): VideoTimeline {
    return this.videoHarness.timeline();
  }

  async act(action: string, payload: unknown): Promise<unknown> {
    switch (action) {
      case "device.setBrightness":
        this.brightness = clamp(numberIn(payload, "level"), 0, 100);
        return { ok: true };
      case "device.setVolume":
        this.volume = clamp(numberIn(payload, "level"), 0, 100);
        return { ok: true };
      case "device.setMuted":
        this.muted = booleanIn(payload, "muted");
        return { ok: true };
      case "device.setWifi":
        this.wifi = booleanIn(payload, "on");
        return { ok: true };
      case "device.setMobileData":
        this.mobileData = booleanIn(payload, "on");
        return { ok: true };
      case "device.setAirplane":
        this.airplane = booleanIn(payload, "on");
        return { ok: true };
      case "device.setBlocking":
        this.blocking = booleanIn(payload, "on");
        return { ok: true };
      case "tasks.fromText": {
        const text = stringIn(payload, "text");
        const project = typeof recordOf(payload)["project"] === "string" ? stringIn(payload, "project") : null;
        this.tasks.push({ title: text, at: parseTime(text), project });
        return { ok: true };
      }
      case "messages.read": {
        const number = stringIn(payload, "number");
        return this.messagesWith(number).map((message) => ({ mine: message.mine, text: message.text }));
      }
      case "messages.send": {
        const number = stringIn(payload, "number");
        const text = stringIn(payload, "text");
        this.sentMessages.push({ number, text });
        const messages = this.messagesWith(number);
        messages.push({ mine: true, text });
        this.conversations.set(number, messages);
        return { ok: true };
      }
      default:
        throw new Error(`The simulated phone has no action "${action}".`);
    }
  }

  /** The contacts matching a name or number, case- and accent-insensitively. */
  contactsMatching(query: string): Contact[] {
    const wanted = flat(query.trim());
    if (wanted.length === 0) return this.contactList;
    return this.contactList.filter(
      (contact) => flat(contact.name).includes(wanted) || contact.number.includes(query.trim()),
    );
  }

  /** Carlos's `Environment.contacts`. */
  async contacts(query: string): Promise<Contact[]> {
    return this.contactsMatching(query);
  }

  /** Carlos's `Environment.apps`. */
  async apps(): Promise<App[]> {
    return this.appList;
  }

  /** Carlos's `Environment.openApp`. */
  async openApp(id: string): Promise<void> {
    if (!this.appList.some((app) => app.id === id)) throw new Error(`No app "${id}" is installed.`);
    this.openedApp = id;
    this.openedApps.add(id);
  }

  /** Carlos's `Environment.appTools`. */
  async appTools(id: string): Promise<string[]> {
    if (!this.openedApps.has(id)) return [];
    return this.frameList().filter((tool) => tool.owner.id === id).map((tool) => tool.name);
  }

  /**
   * Carlos's tools as the shell offers them: the built-ins (without those the apps replace, in the
   * app-tools mode), plus each opened app's WebMCP tools, the way its page registers them on load.
   */
  tools(): Tool[] {
    const builtIn = this.withAppTools ? TOOLS.filter((tool) => !REPLACED_BY_APPS.includes(tool.name)) : TOOLS;
    const listed = this.frameList();
    if (listed.length === 0) return builtIn;
    return mergeTools(builtIn, frameTools(listed, { call: (frame, name, inputJson) => this.callFrame(frame, name, inputJson), trusted: () => true }).tools);
  }

  /** The WebMCP tools of the apps opened so far. */
  private frameList(): WebMcpTool[] {
    const tool = (app: string, name: string, title: string, description: string, inputSchema: unknown, annotations: Partial<WebMcpTool["annotations"]>): WebMcpTool => ({
      frame: `${app}-frame`,
      owner: { kind: "app", id: app, origin: `http://${app}.apps.localhost:8471` },
      name,
      title,
      description,
      inputSchema,
      outputSchema: null,
      annotations: { readOnly: false, consequential: false, untrustedContent: false, ...annotations },
    });
    const list: WebMcpTool[] = [];
    if (this.openedApps.has("clock")) {
      list.push(tool("clock", "start_timer", "Start a timer", "Start a countdown timer",
        { type: "object", properties: { minutes: { type: "number", minimum: 0 } }, required: ["minutes"] }, {}));
    }
    if (this.openedApps.has("video")) {
      list.push(...this.videoHarness.tools);
    }
    if (!this.withAppTools) return list;
    if (this.openedApps.has("people")) {
      list.push(tool("people", "find_person", "Find a person", "Search the person's contacts by name, phone number or email address.",
        { type: "object", properties: { query: { type: "string" } }, required: ["query"] }, { readOnly: true }));
    }
    if (this.openedApps.has("messages")) {
      list.push(tool("messages", "read_conversation", "Read a conversation", "Read the latest messages of a conversation with a person or phone number.",
        { type: "object", properties: { with: { type: "string" }, limit: { type: "number" } }, required: ["with"] }, { readOnly: true, untrustedContent: true }));
      list.push(tool("messages", "send_message", "Send a message", "Send a text to a phone number or to a person the phone has a conversation with.",
        { type: "object", properties: { to: { type: "string" }, text: { type: "string" } }, required: ["to", "text"] }, { consequential: true }));
    }
    return list;
  }

  /** The conversation Messages finds for a name or number: a conversation's person by name, else by number. */
  private conversationFor(to: string): { number: string; name: string } | null {
    const wanted = flat(to.trim());
    if (wanted.length === 0) return null;
    for (const number of this.conversations.keys()) {
      const name = this.contactList.find((contact) => contact.number === number)?.name ?? number;
      if (flat(name) === wanted) return { number, name };
    }
    const digits = to.replace(/\D/g, "");
    if (digits.length === 0) return null;
    for (const number of this.conversations.keys()) {
      const own = number.replace(/\D/g, "");
      if (own === digits || (own.length >= 8 && digits.length >= 8 && own.slice(-8) === digits.slice(-8))) {
        return { number, name: this.contactList.find((contact) => contact.number === number)?.name ?? number };
      }
    }
    return null;
  }

  /** A call to an opened app's tool, answered as its page would. */
  private async callFrame(frame: string, name: string, inputJson: string): Promise<VideoCallResult> {
    if (frame === "video-frame") return this.videoHarness.call(name, inputJson);
    const input = recordOf(JSON.parse(inputJson));
    const done = (value: unknown): { status: "completed"; output: string; error: string } => ({ status: "completed", output: JSON.stringify(value), error: "" });
    const text = (key: string): string => (typeof input[key] === "string" ? (input[key] as string) : "");
    if (frame === "clock-frame" && name === "start_timer") {
      const seconds = Math.round(Number(input["minutes"]) * 60);
      this.timers.push(seconds);
      return done({ started: true, seconds });
    }
    if (frame === "people-frame" && name === "find_person") {
      const found = this.contactsMatching(text("query")).slice(0, 20);
      return done({ people: found.map((contact) => ({ name: contact.name, numbers: [contact.number], emails: [] })) });
    }
    if (frame === "messages-frame" && name === "read_conversation") {
      const found = this.conversationFor(text("with"));
      if (found === null) return done({ conversation: null, messages: [] });
      const lines = this.messagesWith(found.number).slice(-20).map((message) => ({ from: message.mine ? "me" : found.name, mine: message.mine, text: message.text }));
      return done({ conversation: { name: found.name, number: found.number }, messages: lines });
    }
    if (frame === "messages-frame" && name === "send_message") {
      const to = text("to");
      const found = this.conversationFor(to);
      if (found === null && to.replace(/\D/g, "").length === 0) return { status: "error", output: "", error: `Messages has no conversation with "${to}".` };
      await this.act("messages.send", { number: found?.number ?? to.replace(/[^\d+]/g, ""), text: text("text") });
      return done({ sent: true, error: "" });
    }
    return { status: "error", output: "", error: `No tool "${name}".` };
  }

  /** Carlos's `Environment.readings`. */
  async readings(): Promise<Record<string, unknown>> {
    return {
      battery: { level: this.battery, charging: this.charging },
      wifi: { on: this.wifi, connected: this.wifi },
      volume: { level: this.volume, muted: this.muted },
      mobileData: { on: this.mobileData },
      airplane: { on: this.airplane },
      privacy: { blocking: this.blocking },
      brightness: { level: this.brightness },
    };
  }
}
