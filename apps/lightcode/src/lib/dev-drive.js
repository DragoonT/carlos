/**
 * @file The development stand-in's side of driving a session: what a live session offers (its
 * settings, pages and actions), its completions, its commands and its plugins' pages, answered as
 * carlOS answers them at API level 11.
 */

/** @import { SessionSummary, TranscriptRow } from "./sessions.js" */

const MODELS = ["opus[1m]", "fable[1m]", "sonnet", "haiku"];
const MANY_MODELS = Array.from({ length: 24 }, (_, index) => "provider/model-" + String(index + 1));
const EFFORTS = ["low", "medium", "high", "xhigh"];
const MODES = [
  { value: "ask", detail: "every permission asks", confirm: "" },
  { value: "auto", detail: "reads and edits in the folder go through, the rest asks", confirm: "" },
  { value: "plan", detail: "reads only, nothing changes", confirm: "" },
  { value: "full", detail: "nothing asks, subagents included", confirm: "Everything this session does runs without asking you." },
];
const COMMANDS = [
  ["/compact", "/compact [instructions]", "summarize the conversation so far, freeing context"],
  ["/new", "/new", "a fresh session"],
  ["/model", "/model <name>", "the model: type to list the agent's"],
  ["/effort", "/effort <level>", "the agent's effort, kept for the model"],
  ["/mode", "/mode [ask|auto|plan|full]", "what asks for permission"],
  ["/btw", "/btw <question>", "a side question, kept out of the conversation"],
  ["/stop", "/stop", "stop the running turn"],
  ["/quit", "/quit", "close this lightcode"],
];
const PATHS = ["src/app.js", "src/routes.js", "src/views/carlos-settings.js", "README.md"];
const DIFF = [
  " export const pairRow = `<div class=\"arow\">",
  "-  <div class=\"grow\"><div class=\"nm\">${name}</div></div>",
  "+  <div class=\"lcs-grow\"><div class=\"lcs-nm\">${name}</div></div>",
  "+  <span class=\"val\">${icon(\"chevron\", 18)}</span>",
  "@@",
  " </div>`;",
].join("\n");

/** @typedef {{ model: string, effort: string }} Settings */

/** @param {SessionSummary} session */
const modelsOf = (session) => (session.agent === "opencode" ? MANY_MODELS : MODELS);

/** @param {string} id @param {string} label @param {string} detail @param {string} state @param {boolean} [folder] @param {boolean} [enabled] */
const node = (id, label, detail, state, folder = false, enabled = true) => ({ id, label, detail, state, folder, enabled });

/** The subagents' page and what each one opens to. @param {TranscriptRow[]} steps */
const agentsPage = (steps) => ({
  title: "Agents",
  info: "3 subagents · 1 running",
  nodes: [
    node("a1", "deepseek carlOS: API level 11", "Run node scripts/host-api-reference", "Running"),
    node("a2", "Explore Read the shell's Settings views", "The row moved to carlos-settings-ai.js in October", "Done"),
    node("a3", "Explore Find who reads the pairing sheet", "Timed out after 10 min", "Failed"),
  ],
  item: () => ({ title: "deepseek carlOS: API level 11", detail: "Running · 14 tool calls", kind: "agent", text: "", rows: steps }),
});

/** @param {string} parent */
const gitNodes = (parent) => {
  if (parent === "changes") return [node("change:src/views/carlos-settings.js", "src/views/carlos-settings.js", "modified", "+4 −2")];
  if (parent.startsWith("branch:")) return [node("commit:4f1c2ab", "system/shell: the pairing row says where it goes", "4f1c2ab · 12 min ago", "", true)];
  if (parent.startsWith("commit:")) return [node("file:4f1c2ab:src/views/carlos-settings.js", "src/views/carlos-settings.js", "modified", "+4 −2")];
  if (parent.length > 0) return null;
  return [node("changes", "Changes", "", "1", true), node("branch:main", "main", "2 ahead", "", true)];
};

/**
 * One session's answers. @param {SessionSummary} session
 * @param {{ settings: Settings, steps: TranscriptRow[], note: (text: string) => void, say: (text: string) => void, restart: () => void }} does
 */
export const devDrive = (session, does) => {
  const { settings } = does;
  /** @param {string} id @param {string} title @param {string} value @param {string} [detail] @param {string} [confirm] */
  const offer = (id, title, value, detail = "", confirm = "") => ({ id, title, value, detail, confirm });
  const offers = () => ({
    settings: [offer("/model", "Model", settings.model), offer("/effort", "Effort", settings.effort), offer("/mode", "Approval", session.approval)],
    pages: [offer("agents", "Agents", "1 running", "3 subagents · 1 running"), offer("git", "Git", "1", "main, 2 ahead"), offer("skills", "Skills", "", "2 skills")],
    actions: [
      offer("/compact", "Compact", "", "summarize the conversation so far, freeing context"),
      offer("/new", "New session", "", "a fresh session", "Start over with an empty chat? This one can be resumed."),
      offer("/quit", "End session", "", "close this lightcode", "Close this session's lightcode? It can be resumed."),
    ],
  });
  /** @param {string} text */
  const suggest = (text) => {
    if (!text.startsWith("/")) {
      const query = (/@(\S*)$/.exec(text)?.[1] ?? "").toLowerCase();
      return PATHS.filter((path) => path.toLowerCase().includes(query)).map((path) => ({ value: path, label: "@" + path, detail: "", confirm: "" }));
    }
    const space = text.indexOf(" ");
    if (space < 0)
      return COMMANDS.filter(([name]) => name.startsWith(text)).map(([value, label, detail]) => ({ value, label, detail, confirm: "" }));
    const name = text.slice(0, space);
    const typed = text.slice(space + 1).trim();
    if (name === "/mode") return MODES.filter((mode) => mode.value.startsWith(typed)).map((mode) => ({ ...mode, label: mode.value }));
    const now = name === "/model" ? settings.model : settings.effort;
    const values = name === "/model" ? modelsOf(session) : name === "/effort" ? EFFORTS : [];
    return values.filter((value) => value.includes(typed)).map((value) => ({ value, label: value, detail: value === now ? "now" : "", confirm: "" }));
  };
  /** @param {string} text */
  const command = (text) => {
    const [name = "", ...rest] = text.trim().split(/\s+/);
    const value = rest.join(" ");
    const done = (said = "") => ({ ok: true, why: "", said });
    if (name === "/stop") {
      if (session.state !== "working") return done("nothing is running");
      session.state = "idle";
      does.note("Stopped.");
      return done("stopping");
    }
    if (name === "/model" || name === "/effort") {
      const key = name === "/model" ? "model" : "effort";
      if (value.length === 0) return done(key + ": " + settings[key]);
      settings[key] = value;
      return done(key + " " + value);
    }
    if (name === "/mode") {
      session.approval = value;
      return done("approval " + value);
    }
    if (name === "/compact") {
      does.note("The conversation was compacted.");
      return done("compacting the conversation…");
    }
    if (name === "/new") {
      does.restart();
      return done("new session");
    }
    if (name === "/quit") {
      session.ended = true;
      session.state = "ended";
      return done();
    }
    if (name === "/columns") return { ok: false, why: "/columns works in its window only", said: "" };
    does.say(text);
    return done();
  };
  /** @param {string} id @param {string} parent */
  const page = (id, parent) => {
    const failed = (/** @type {string} */ why) => ({ ok: false, why, title: "", info: "", nodes: [] });
    if (id === "agents") {
      const { title, info, nodes } = agentsPage(does.steps);
      return { ok: true, why: "", title, info, nodes };
    }
    if (id === "skills")
      return { ok: true, why: "", title: "Skills", info: "2 skills", nodes: [node("design-canvas", "design-canvas", "Add or change a design canvas", ""), node("off", "blog", "switched off", "Off", false, false)] };
    if (id !== "git") return failed("no page " + id);
    const nodes = gitNodes(parent);
    return nodes === null ? failed("open the branch again") : { ok: true, why: "", title: "Git", info: "main, 2 ahead", nodes };
  };
  /** @param {string} id @param {string} row */
  const item = (id, row) => {
    const shown = (/** @type {Record<string, unknown>} */ fields) => ({ ok: true, why: "", title: "", detail: "", kind: "text", text: "", rows: [], ...fields });
    if (id === "agents") return shown(agentsPage(does.steps).item());
    if (id === "skills") return shown({ title: "design-canvas", detail: "Skill", kind: "markdown", text: "# Work on a design canvas\n\nA canvas is a set of **screens**." });
    if (row.length > 0) return shown({ title: "src/views/carlos-settings.js", detail: "4f1c2ab · 12 min ago", kind: "diff", text: DIFF });
    return shown({ ok: false, why: "nothing to show" });
  };
  return { offers, suggest, command, page, item };
};
