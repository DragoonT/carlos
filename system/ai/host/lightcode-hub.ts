/**
 * @file The client for lightcode's hub: it reads the hub's state file under the lightcode store,
 * probes the hub on the loopback, starts `lightcode --hub` on demand when it is not running, and
 * forwards the task calls with the hub's bearer token. It also parses the tasks request body the
 * host's routes share and turns the hub's answer into the host's `{ ok, ... }` shape.
 */
import { spawn } from "node:child_process";
import { accessSync, constants, readFileSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { delimiter, join } from "node:path";
import { listOf, num, parseJson, recordOf, str } from "@lightstart/lib/json.ts";

/** The message when no hub answers and there is no `lightcode` to start one. */
export const HUB_NOT_RUNNING = "lightcode's hub is not running and lightcode is not installed";

/** The message when the hub was started or was named by a state file and still did not answer. */
export const HUB_DID_NOT_ANSWER = "lightcode's hub did not answer";

/** What the hub calls need: the task operations the host forwards. */
export interface TaskHub {
  projects(): Promise<unknown>;
  tasks(project?: string): Promise<unknown>;
  add(change: Record<string, unknown>): Promise<unknown>;
  update(change: Record<string, unknown>): Promise<unknown>;
}

/** Starts the hub: the executable and its arguments, detached from the host. */
export type SpawnHub = (command: string, args: string[]) => void;

/** What `LightcodeHub` takes. */
export interface LightcodeHubOptions {
  /** The lightcode store root (default `$LIGHTCODE_HOME`, else `~/.lightcode`). */
  root?: string;
  /** The fetch used for hub calls (default the global one). */
  fetch?: typeof fetch;
  /** How the hub is started when it is not running (default detached `lightcode --hub`). */
  spawnHub?: SpawnHub;
  /** How long to wait for a started hub to answer (default ten seconds). */
  waitMs?: number;
}

interface HubState {
  port: number;
  token: string;
}

const WAIT_MS = 10_000;
const POLL_MS = 50;

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

const spawnDetached: SpawnHub = (command, args) => {
  const child = spawn(command, args, { detached: true, stdio: "ignore" });
  child.unref();
};

const findOnPath = (name: string): string | null => {
  const path = process.env["PATH"] ?? "";
  for (const dir of path.split(delimiter)) {
    if (dir.length === 0) continue;
    const candidate = join(dir, name);
    try {
      if (!statSync(candidate).isFile()) continue;
      accessSync(candidate, constants.X_OK);
      return candidate;
    } catch {
      continue;
    }
  }
  return null;
};

const stateOf = (text: string): HubState | null => {
  const record = recordOf(parseJson(text));
  if (record === null) return null;
  const port = num(record["port"], 0);
  const token = str(record["token"]);
  if (port <= 0 || token.length === 0) return null;
  return { port, token };
};

/** lightcode's hub on the loopback, started on demand, with its task calls. */
export class LightcodeHub implements TaskHub {
  private readonly root: string;
  private readonly fetchImpl: typeof fetch;
  private readonly spawnHub: SpawnHub;
  private readonly waitMs: number;

  constructor(options: LightcodeHubOptions = {}) {
    const fromEnvironment = process.env["LIGHTCODE_HOME"];
    this.root =
      options.root ??
      (fromEnvironment !== undefined && fromEnvironment.length > 0 ? fromEnvironment : join(homedir(), ".lightcode"));
    this.fetchImpl = options.fetch ?? globalThis.fetch;
    this.spawnHub = options.spawnHub ?? spawnDetached;
    this.waitMs = options.waitMs ?? WAIT_MS;
  }

  private statePath(): string {
    return join(this.root, "hub", "hub.json");
  }

  private readState(): HubState | null {
    try {
      return stateOf(readFileSync(this.statePath(), "utf8"));
    } catch {
      return null;
    }
  }

  private async alive(state: HubState): Promise<boolean> {
    try {
      const response = await this.fetchImpl("http://127.0.0.1:" + String(state.port) + "/api/state", {
        headers: { authorization: "Bearer " + state.token },
      });
      await response.text();
      return response.status === 200;
    } catch {
      return false;
    }
  }

  private start(): boolean {
    const lightcode = findOnPath("lightcode");
    if (lightcode === null) return false;
    const setsid = findOnPath("setsid");
    if (setsid !== null) this.spawnHub(setsid, ["-f", lightcode, "--hub"]);
    else this.spawnHub(lightcode, ["--hub"]);
    return true;
  }

  private async ensure(): Promise<HubState | string> {
    const current = this.readState();
    if (current !== null && (await this.alive(current))) return current;
    if (!this.start()) return HUB_NOT_RUNNING;
    const deadline = Date.now() + this.waitMs;
    for (;;) {
      const state = this.readState();
      if (state !== null && (await this.alive(state))) return state;
      const left = deadline - Date.now();
      if (left <= 0) return HUB_DID_NOT_ANSWER;
      await sleep(Math.min(POLL_MS, left));
    }
  }

  private async request(method: string, path: string, body?: unknown): Promise<unknown> {
    const state = await this.ensure();
    if (typeof state === "string") return state;
    const headers: Record<string, string> = { authorization: "Bearer " + state.token };
    const init: RequestInit = { method, headers };
    if (body !== undefined) {
      headers["content-type"] = "application/json";
      init.body = JSON.stringify(body);
    }
    let response: Response;
    let text: string;
    try {
      response = await this.fetchImpl("http://127.0.0.1:" + String(state.port) + path, init);
      text = await response.text();
    } catch {
      return HUB_DID_NOT_ANSWER;
    }
    let parsed: unknown = null;
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = null;
    }
    if (response.status >= 400 && response.status < 500) {
      const record = recordOf(parsed);
      if (record !== null) {
        const message = str(record["error"]) || str(record["message"]);
        if (message.length > 0) return message;
      }
      const plain = text.trim();
      return plain.length > 0 ? plain : "lightcode's hub refused the request";
    }
    if (response.status < 200 || response.status >= 300 || parsed === null) return HUB_DID_NOT_ANSWER;
    return parsed;
  }

  projects(): Promise<unknown> {
    return this.request("GET", "/api/projects");
  }

  tasks(project?: string): Promise<unknown> {
    const query = project !== undefined && project.length > 0 ? "?project=" + encodeURIComponent(project) : "";
    return this.request("GET", "/api/tasks" + query);
  }

  add(change: Record<string, unknown>): Promise<unknown> {
    return this.request("POST", "/api/tasks/add", change);
  }

  update(change: Record<string, unknown>): Promise<unknown> {
    return this.request("POST", "/api/tasks/update", change);
  }
}

/** A `{ op: "projects" }` request. */
export interface ProjectsRequest {
  op: "projects";
}

/** A `{ op: "list", project? }` request. */
export interface ListRequest {
  op: "list";
  project?: string;
}

/** The fields an add request forwards to the hub. */
export interface AddChange {
  project: string;
  title: string;
  due?: number;
  hasTime?: boolean;
  kind?: string;
  link?: string;
  note?: string;
}

/** The fields an update request forwards to the hub. */
export interface UpdateChange {
  project: string;
  id: string;
  state?: string;
  title?: string;
  due?: number;
  hasTime?: boolean;
  note?: string;
}

/** A parsed tasks request. */
export type TaskRequest =
  | ProjectsRequest
  | ListRequest
  | { op: "add"; change: AddChange }
  | { op: "update"; change: UpdateChange };

interface Field<T> {
  value?: T;
  error?: string;
}

const numberField = (record: Record<string, unknown>, key: string): Field<number> => {
  const value = record[key];
  if (value === undefined) return {};
  if (typeof value !== "number" || !Number.isFinite(value)) return { error: key + " must be a number" };
  return { value };
};

const booleanField = (record: Record<string, unknown>, key: string): Field<boolean> => {
  const value = record[key];
  if (value === undefined) return {};
  if (typeof value !== "boolean") return { error: key + " must be a boolean" };
  return { value };
};

const stringField = (record: Record<string, unknown>, key: string): Field<string> => {
  const value = record[key];
  if (value === undefined) return {};
  if (typeof value !== "string") return { error: key + " must be a string" };
  return { value };
};

/** Parse a tasks request body, or say in one line why it is not one. */
export const parseTaskRequest = (record: Record<string, unknown>): TaskRequest | string => {
  const op = str(record["op"]);
  if (op === "projects") return { op: "projects" };
  if (op === "list") {
    const project = stringField(record, "project");
    if (project.error !== undefined) return project.error;
    return project.value === undefined ? { op: "list" } : { op: "list", project: project.value };
  }
  if (op !== "add" && op !== "update") return "op must be projects, list, add or update";
  const project = record["project"];
  if (typeof project !== "string" || project.length === 0) return "project must be a non-empty string";

  if (op === "add") {
    const title = record["title"];
    if (typeof title !== "string") return "title must be a string";
    const due = numberField(record, "due");
    if (due.error !== undefined) return due.error;
    const hasTime = booleanField(record, "hasTime");
    if (hasTime.error !== undefined) return hasTime.error;
    const kind = stringField(record, "kind");
    if (kind.error !== undefined) return kind.error;
    const link = stringField(record, "link");
    if (link.error !== undefined) return link.error;
    const note = stringField(record, "note");
    if (note.error !== undefined) return note.error;
    const change: AddChange = { project, title };
    if (due.value !== undefined) change.due = due.value;
    if (hasTime.value !== undefined) change.hasTime = hasTime.value;
    if (kind.value !== undefined) change.kind = kind.value;
    if (link.value !== undefined) change.link = link.value;
    if (note.value !== undefined) change.note = note.value;
    return { op: "add", change };
  }

  const id = record["id"];
  if (typeof id !== "string" || id.length === 0) return "id must be a non-empty string";
  const state = stringField(record, "state");
  if (state.error !== undefined) return state.error;
  const title = stringField(record, "title");
  if (title.error !== undefined) return title.error;
  const due = numberField(record, "due");
  if (due.error !== undefined) return due.error;
  const hasTime = booleanField(record, "hasTime");
  if (hasTime.error !== undefined) return hasTime.error;
  const note = stringField(record, "note");
  if (note.error !== undefined) return note.error;
  const change: UpdateChange = { project, id };
  if (state.value !== undefined) change.state = state.value;
  if (title.value !== undefined) change.title = title.value;
  if (due.value !== undefined) change.due = due.value;
  if (hasTime.value !== undefined) change.hasTime = hasTime.value;
  if (note.value !== undefined) change.note = note.value;
  return { op: "update", change };
};

/** A route's answer to a tasks request: its HTTP status and JSON body. */
export interface TaskAnswer {
  status: number;
  body: unknown;
}

/** Run a parsed request against the hub and shape the host's answer. */
export const answerTaskRequest = async (hub: TaskHub, record: Record<string, unknown>): Promise<TaskAnswer> => {
  const request = parseTaskRequest(record);
  if (typeof request === "string") return { status: 400, body: { ok: false, message: request } };
  let result: unknown;
  if (request.op === "projects") result = await hub.projects();
  else if (request.op === "list") result = await hub.tasks(request.project);
  else if (request.op === "add") result = await hub.add({ ...request.change, by: "carlos", source: "carlos" });
  else result = await hub.update({ ...request.change, by: "carlos" });
  if (typeof result === "string") {
    const down = result === HUB_NOT_RUNNING || result === HUB_DID_NOT_ANSWER;
    return { status: down ? 503 : 400, body: { ok: false, message: result } };
  }
  const answer = recordOf(result);
  if (request.op === "projects") return { status: 200, body: { ok: true, projects: answer === null ? [] : listOf(answer["projects"]) } };
  if (request.op === "list") return { status: 200, body: { ok: true, tasks: answer === null ? [] : listOf(answer["tasks"]) } };
  return { status: 200, body: { ok: true, task: result } };
};
