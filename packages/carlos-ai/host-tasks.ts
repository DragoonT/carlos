/**
 * @file The phone's tasks client over the paired AI host: projects, listing tasks, adding a task and
 * updating one, each sealed inside the same Noise KK session. Answers are checked and every row is
 * parsed defensively; a malformed row is dropped and an `{ ok: false }` answer throws its message.
 */
import { PairedSession } from "./session.ts";
import type { PairedSessionOptions } from "./session.ts";

/** A task's state in lightcode's hub. */
export type HostTaskState = "todo" | "doing" | "blocked" | "review" | "done" | "dropped";

/** One project, with how many of its tasks are open and done. */
export interface HostProject {
  id: string;
  name: string;
  open: number;
  done: number;
}

/** One task, as the host's hub keeps it. */
export interface HostTask {
  id: string;
  project: string;
  title: string;
  state: HostTaskState;
  due: number;
  hasTime: boolean;
  kind: string;
  link: string;
  note: string;
  source: string;
  createdMs: number;
  updatedMs: number;
}

/** The fields needed to add a task. */
export interface HostTaskAdd {
  project: string;
  title: string;
  due?: number;
  hasTime?: boolean;
  kind?: string;
  link?: string;
  note?: string;
}

/** The fields that may be changed on a task. */
export interface HostTaskUpdate {
  project: string;
  id: string;
  state?: HostTaskState;
  title?: string;
  due?: number;
  hasTime?: boolean;
  note?: string;
}

/** The tasks client: every call runs over one paired session. */
export interface HostTasks {
  projects(): Promise<HostProject[]>;
  tasks(project?: string): Promise<HostTask[]>;
  add(change: HostTaskAdd): Promise<HostTask>;
  update(change: HostTaskUpdate): Promise<HostTask>;
  close(): Promise<void>;
}

const STATES: readonly HostTaskState[] = ["todo", "doing", "blocked", "review", "done", "dropped"];

const recordOf = (value: unknown): Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : {};

const stringOf = (value: unknown): string => (typeof value === "string" ? value : "");

const numberOf = (value: unknown): number =>
  typeof value === "number" && Number.isFinite(value) ? value : 0;

const stateOf = (value: unknown): HostTaskState =>
  typeof value === "string" && (STATES as readonly string[]).includes(value) ? (value as HostTaskState) : "todo";

const parseProject = (value: unknown): HostProject | null => {
  const record = recordOf(value);
  const id = stringOf(record["id"]);
  if (id.length === 0) return null;
  return {
    id,
    name: stringOf(record["name"]),
    open: numberOf(record["open"]),
    done: numberOf(record["done"]),
  };
};

const parseTask = (value: unknown): HostTask | null => {
  const record = recordOf(value);
  const id = stringOf(record["id"]);
  if (id.length === 0) return null;
  return {
    id,
    project: stringOf(record["project"]),
    title: stringOf(record["title"]),
    state: stateOf(record["state"]),
    due: numberOf(record["due"]),
    hasTime: record["hasTime"] === true,
    kind: stringOf(record["kind"]),
    link: stringOf(record["link"]),
    note: stringOf(record["note"]),
    source: stringOf(record["source"]),
    createdMs: numberOf(record["createdMs"]),
    updatedMs: numberOf(record["updatedMs"]),
  };
};

const rowsOf = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

const checkAnswer = (value: unknown): Record<string, unknown> => {
  const answer = recordOf(value);
  if (answer["ok"] === false) {
    const message = stringOf(answer["message"]);
    throw new Error(message.length > 0 ? message : "The AI host refused the tasks request.");
  }
  return answer;
};

/** The phone's tasks client over a paired AI host, sharing one session for all its calls. */
export const hostTasks = (options: PairedSessionOptions): HostTasks => {
  const session = new PairedSession(options);

  const request = async (value: unknown): Promise<Record<string, unknown>> =>
    checkAnswer(await session.request("/v2/tasks", value));

  return {
    async projects() {
      const answer = await request({ op: "projects" });
      const projects: HostProject[] = [];
      for (const row of rowsOf(answer["projects"])) {
        const project = parseProject(row);
        if (project !== null) projects.push(project);
      }
      return projects;
    },
    async tasks(project) {
      const answer = await request(project === undefined ? { op: "list" } : { op: "list", project });
      const tasks: HostTask[] = [];
      for (const row of rowsOf(answer["tasks"])) {
        const task = parseTask(row);
        if (task !== null) tasks.push(task);
      }
      return tasks;
    },
    async add(change) {
      const body: Record<string, unknown> = { op: "add", project: change.project, title: change.title };
      if (change.due !== undefined) body["due"] = change.due;
      if (change.hasTime !== undefined) body["hasTime"] = change.hasTime;
      if (change.kind !== undefined) body["kind"] = change.kind;
      if (change.link !== undefined) body["link"] = change.link;
      if (change.note !== undefined) body["note"] = change.note;
      const answer = await request(body);
      const task = parseTask(answer["task"]);
      if (task === null) throw new Error("The AI host sent no task.");
      return task;
    },
    async update(change) {
      const body: Record<string, unknown> = { op: "update", project: change.project, id: change.id };
      if (change.state !== undefined) body["state"] = change.state;
      if (change.title !== undefined) body["title"] = change.title;
      if (change.due !== undefined) body["due"] = change.due;
      if (change.hasTime !== undefined) body["hasTime"] = change.hasTime;
      if (change.note !== undefined) body["note"] = change.note;
      const answer = await request(body);
      const task = parseTask(answer["task"]);
      if (task === null) throw new Error("The AI host sent no task.");
      return task;
    },
    close() {
      return session.close();
    },
  };
};
