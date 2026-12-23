/**
 * @file The computer's `phone.ts` command: `status`, `run`, `push` and `pull` over the AI host's
 * `/v1/control` routes, or directly over ssh to the first alias that answers on a development
 * phone. It reads the host token the way `main.ts` does but never creates or prints it. All the
 * work is in exported functions; the file acts only when it is the entry point.
 */
import { spawn, type ChildProcess } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import { closeSync, fstatSync, openSync, readFileSync, readSync, renameSync, rmSync, writeSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

/** The default host port. */
export const DEFAULT_PORT = 8765;
/** The size of one piece of a pushed or pulled file. */
export const PIECE_BYTES = 524_288;

const SSH_OPTIONS = ["-o", "BatchMode=yes", "-o", "ConnectTimeout=2"];
const MAX_OUTPUT_BYTES = 4 * 1024 * 1024;
const USAGE =
  "usage: node phone.ts [--port N] [--ssh HOST[,HOST]] status\n" +
  "       node phone.ts [--port N] [--ssh HOST[,HOST]] run [--timeout S] [--reason TEXT] -- CMD...\n" +
  "       node phone.ts [--port N] [--ssh HOST[,HOST]] push LOCAL REMOTE\n" +
  "       node phone.ts [--port N] [--ssh HOST[,HOST]] pull REMOTE LOCAL\n";

/** A job request to one transport. */
export interface RunRequest {
  phone?: string;
  command: string;
  stdin?: string;
  timeoutMs?: number;
  reason?: string;
}

/** Where a run's output goes. */
export interface RunHandlers {
  out(chunk: Uint8Array): void;
  err(chunk: Uint8Array): void;
}

/** A run's final exit. */
export interface RunExit {
  code: number;
  reason: string;
}

/** A way to reach the phone: through the host or over ssh. */
export interface Transport {
  label: string;
  status(): Promise<string>;
  run(request: RunRequest, handlers: RunHandlers): Promise<RunExit>;
}

/** What `runPhone` takes, mostly for tests. */
export interface PhoneOptions {
  env?: Record<string, string | undefined>;
  stdout?: (chunk: Uint8Array) => void;
  stderr?: (chunk: Uint8Array) => void;
  spawn?: typeof spawn;
  fetch?: typeof fetch;
}

interface Io {
  stdout(chunk: Uint8Array): void;
  stderr(chunk: Uint8Array): void;
}

/** A parsed command line. */
export type PhoneCommand =
  | { kind: "status"; port: number; ssh: string | undefined }
  | { kind: "run"; port: number; ssh: string | undefined; command: string; timeoutMs: number | undefined; reason: string | undefined }
  | { kind: "push"; port: number; ssh: string | undefined; local: string; remote: string }
  | { kind: "pull"; port: number; ssh: string | undefined; remote: string; local: string };

class CliError extends Error {
  readonly code: number;

  constructor(message: string, code: number) {
    super(message);
    this.code = code;
  }
}

/** Quote one word for sh with single quotes. */
export const shellQuote = (value: string): string => "'" + value.split("'").join("'\\''") + "'";

/** One command argument is used as it is; several are each single-quoted for sh. */
export const commandLine = (args: string[]): string => {
  if (args.length === 0) throw new Error("a command is needed");
  if (args.length === 1) return args[0] as string;
  return args.map(shellQuote).join(" ");
};

/** Split an ssh alias list and reject an alias that starts with `-`. */
export const parseSshAliases = (value: string | undefined): string[] => {
  if (value === undefined) return [];
  const aliases = value
    .split(",")
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
  for (const alias of aliases) {
    if (alias.startsWith("-")) throw new Error("an ssh host must not start with -");
  }
  return aliases;
};

/** Read the host token from `CARLOS_AI_HOST_TOKEN` or the token file, never creating it. */
export const readPhoneToken = (
  env: Record<string, string | undefined> = process.env,
): string => {
  const fromEnvironment = env["CARLOS_AI_HOST_TOKEN"];
  if (fromEnvironment !== undefined && fromEnvironment.length > 0) return fromEnvironment;
  const configDir = env["CARLOS_AI_HOST_CONFIG"] ?? join(homedir(), ".config", "carlos-ai-host");
  const file = join(configDir, "token");
  let token = "";
  try {
    token = readFileSync(file, "utf8").trim();
  } catch {
    throw new Error("no token: set CARLOS_AI_HOST_TOKEN or start the host to make " + file);
  }
  if (token.length === 0) throw new Error("the token file is empty: " + file);
  return token;
};

const parsePort = (value: string | undefined): number => {
  if (value === undefined) throw new Error("--port needs a number");
  const port = Number(value);
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new Error("the port must be between 0 and 65535");
  }
  return port;
};

const parseTimeout = (value: string | undefined): number => {
  if (value === undefined) throw new Error("--timeout needs a number of seconds");
  const seconds = Number(value);
  if (!Number.isFinite(seconds) || seconds <= 0) throw new Error("--timeout needs a positive number of seconds");
  return Math.round(seconds * 1000);
};

/** Parse the command line into a command, throwing a plain message on a mistake. */
export const parsePhoneArgs = (args: string[]): PhoneCommand => {
  let port = DEFAULT_PORT;
  let ssh: string | undefined;
  let command: string | undefined;
  let rest: string[] = [];
  let index = 0;
  while (index < args.length) {
    const arg = args[index] as string;
    if (arg === "--port") {
      port = parsePort(args[index + 1]);
      index += 2;
      continue;
    }
    if (arg.startsWith("--port=")) {
      port = parsePort(arg.slice("--port=".length));
      index += 1;
      continue;
    }
    if (arg === "--ssh") {
      ssh = args[index + 1];
      if (ssh === undefined) throw new Error("--ssh needs an ssh host or list");
      index += 2;
      continue;
    }
    if (arg.startsWith("--ssh=")) {
      ssh = arg.slice("--ssh=".length);
      index += 1;
      continue;
    }
    if (command === undefined) {
      command = arg;
      index += 1;
      continue;
    }
    if (arg === "--") {
      rest.push("--", ...args.slice(index + 1));
      index = args.length;
      break;
    }
    rest.push(arg);
    index += 1;
  }
  if (command === undefined) throw new Error("a command is needed");
  if (command === "status") {
    if (rest.length > 0) throw new Error("status takes no arguments");
    return { kind: "status", port, ssh };
  }
  if (command === "run") {
    let timeoutMs: number | undefined;
    let reason: string | undefined;
    let commandArgs: string[] | null = null;
    for (let i = 0; i < rest.length; i += 1) {
      const arg = rest[i] as string;
      if (arg === "--") {
        commandArgs = rest.slice(i + 1);
        break;
      }
      if (arg === "--timeout") {
        timeoutMs = parseTimeout(rest[i + 1]);
        i += 1;
      } else if (arg.startsWith("--timeout=")) {
        timeoutMs = parseTimeout(arg.slice("--timeout=".length));
      } else if (arg === "--reason") {
        const value = rest[i + 1];
        if (value === undefined) throw new Error("--reason needs text");
        reason = value;
        i += 1;
      } else if (arg.startsWith("--reason=")) {
        reason = arg.slice("--reason=".length);
      } else {
        throw new Error("run takes options then -- before the command");
      }
    }
    if (commandArgs === null) throw new Error("run needs -- before the command");
    if (commandArgs.length === 0) throw new Error("run needs a command after --");
    return { kind: "run", port, ssh, command: commandLine(commandArgs), timeoutMs, reason };
  }
  if (command === "push") {
    if (rest.includes("--")) throw new Error("push takes LOCAL REMOTE");
    if (rest.length !== 2) throw new Error("push takes LOCAL REMOTE");
    return { kind: "push", port, ssh, local: rest[0] as string, remote: rest[1] as string };
  }
  if (command === "pull") {
    if (rest.includes("--")) throw new Error("pull takes REMOTE LOCAL");
    if (rest.length !== 2) throw new Error("pull takes REMOTE LOCAL");
    return { kind: "pull", port, ssh, remote: rest[0] as string, local: rest[1] as string };
  }
  throw new Error("unknown command");
};

const asRecord = (value: unknown): Record<string, unknown> | null =>
  typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;

const writeText = (write: (chunk: Uint8Array) => void, text: string): void => {
  write(new TextEncoder().encode(text));
};

const messageOf = (error: unknown): string => (error instanceof Error ? error.message : String(error));

const responseFailure = async (response: Response): Promise<Error> => {
  let text = "";
  try {
    text = await response.text();
  } catch {
    text = "";
  }
  let message = text.trim();
  try {
    const parsed: unknown = JSON.parse(text);
    const record = asRecord(parsed);
    if (record !== null && typeof record["message"] === "string") message = record["message"];
  } catch {
    // the answer was not JSON; keep its text
  }
  if (message.length === 0) message = "the host answered " + String(response.status);
  return new Error(message);
};

const processRunLine = (
  line: string,
  handlers: RunHandlers,
  finish: (exit: RunExit) => void,
): void => {
  if (line.trim().length === 0) return;
  let parsed: unknown;
  try {
    parsed = JSON.parse(line);
  } catch {
    throw new Error("the host sent a line that is not JSON");
  }
  const record = asRecord(parsed);
  if (record === null) throw new Error("the host sent a line that is not an object");
  const type = record["type"];
  if (type === "out" || type === "err") {
    const data = record["data"];
    if (typeof data !== "string") throw new Error("the host sent output that is not base64");
    const bytes = new Uint8Array(Buffer.from(data, "base64"));
    if (type === "out") handlers.out(bytes);
    else handlers.err(bytes);
    return;
  }
  if (type === "exit") {
    const code = record["code"];
    const reason = record["reason"];
    if (typeof code !== "number" || !Number.isInteger(code)) {
      throw new Error("the host sent an exit without a code");
    }
    if (reason !== undefined && reason !== "") {
      finish({ code, reason: typeof reason === "string" ? reason : "" });
    } else {
      finish({ code, reason: "" });
    }
    return;
  }
  if (type === "error") {
    const message = record["message"];
    throw new Error(typeof message === "string" && message.length > 0 ? message : "the job failed");
  }
};

const readRunStream = async (response: Response, handlers: RunHandlers): Promise<RunExit> => {
  if (response.body === null) throw new Error("the host answered with no body");
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let result: RunExit | null = null;
  const consume = (line: string): void => {
    processRunLine(line, handlers, (exit) => {
      if (result === null) result = exit;
    });
  };
  while (true) {
    const chunk = await reader.read();
    if (chunk.done) break;
    buffer += decoder.decode(chunk.value, { stream: true });
    let newline = buffer.indexOf("\n");
    while (newline >= 0) {
      consume(buffer.slice(0, newline));
      buffer = buffer.slice(newline + 1);
      newline = buffer.indexOf("\n");
    }
  }
  buffer += decoder.decode();
  if (buffer.trim().length > 0) consume(buffer);
  if (result !== null) return result;
  throw new Error("the answer was lost");
};

/** A transport through the AI host's `/v1/control` routes on loopback. */
export const hostTransport = (options: {
  port: number;
  token: string;
  fetchImpl?: typeof fetch;
}): Transport => {
  const base = "http://127.0.0.1:" + String(options.port);
  const request = options.fetchImpl ?? fetch;
  const headers = (): Record<string, string> => ({
    authorization: "Bearer " + options.token,
    "content-type": "application/json",
  });
  return {
    label: "host " + base,
    async status(): Promise<string> {
      let response: Response;
      try {
        response = await request(base + "/v1/control", { method: "GET", headers: headers() });
      } catch (error: unknown) {
        throw new Error("could not reach the host: " + messageOf(error));
      }
      if (!response.ok) throw await responseFailure(response);
      const parsed: unknown = JSON.parse(await response.text());
      const record = asRecord(parsed);
      const phones = record !== null && Array.isArray(record["phones"]) ? (record["phones"] as unknown[]) : [];
      if (phones.length === 0) return "no phone is listening\n";
      let text = "";
      for (const entry of phones) {
        const phone = asRecord(entry);
        if (phone === null) continue;
        const id = typeof phone["id"] === "string" ? phone["id"] : "";
        const name = typeof phone["name"] === "string" ? phone["name"] : "";
        const mode = typeof phone["mode"] === "string" ? phone["mode"] : "";
        const allowed = phone["allowed"] === true ? "allowed" : "not allowed";
        const until = typeof phone["until"] === "number" && phone["until"] > 0 ? " until " + String(phone["until"]) : "";
        text += id + "\t" + name + "\t" + mode + "\t" + allowed + until + "\n";
      }
      return text;
    },
    async run(job: RunRequest, handlers: RunHandlers): Promise<RunExit> {
      const body: Record<string, unknown> = { command: job.command };
      if (job.phone !== undefined) body["phone"] = job.phone;
      if (job.stdin !== undefined) body["stdin"] = job.stdin;
      if (job.timeoutMs !== undefined) body["timeoutMs"] = job.timeoutMs;
      if (job.reason !== undefined) body["reason"] = job.reason;
      let response: Response;
      try {
        response = await request(base + "/v1/control/run", {
          method: "POST",
          headers: headers(),
          body: JSON.stringify(body),
        });
      } catch (error: unknown) {
        throw new Error("could not reach the host: " + messageOf(error));
      }
      if (!response.ok) throw await responseFailure(response);
      return readRunStream(response, handlers);
    },
  };
};

const sshArgs = (host: string, command: string): string[] => [...SSH_OPTIONS, host, command];

const probeOne = (host: string, options: PhoneOptions): Promise<boolean> =>
  new Promise<boolean>((resolve) => {
    const spawnImpl = options.spawn ?? spawn;
    let child: ChildProcess;
    try {
      child = spawnImpl("ssh", sshArgs(host, "true"), { stdio: ["ignore", "ignore", "ignore"] });
    } catch {
      resolve(false);
      return;
    }
    let settled = false;
    const done = (ok: boolean): void => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(ok);
    };
    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      done(false);
    }, 2000);
    child.on("error", () => done(false));
    child.on("close", (code) => done(code === 0));
  });

/** Try each ssh alias in order and return the first that answers in two seconds. */
export const firstAnsweringSsh = async (
  aliases: string[],
  options: PhoneOptions = {},
): Promise<string | null> => {
  for (const alias of aliases) {
    if (await probeOne(alias, options)) return alias;
  }
  return null;
};

/** A transport that runs each command directly over ssh on a development phone. */
export const sshTransport = (host: string, options: PhoneOptions = {}): Transport => {
  const runSsh = (request: RunRequest, handlers: RunHandlers): Promise<RunExit> =>
    new Promise<RunExit>((resolve, reject) => {
      const spawnImpl = options.spawn ?? spawn;
      const stdin = request.stdin === undefined ? Buffer.alloc(0) : Buffer.from(request.stdin, "base64");
      let child: ChildProcess;
      try {
        child = spawnImpl("ssh", sshArgs(host, request.command), { stdio: ["pipe", "pipe", "pipe"] });
      } catch (error: unknown) {
        reject(error instanceof Error ? error : new Error(String(error)));
        return;
      }
      let settled = false;
      let timedOut = false;
      let tooMuch = false;
      let bytes = 0;
      let timer: ReturnType<typeof setTimeout> | null = null;
      const finish = (result: RunExit): void => {
        if (settled) return;
        settled = true;
        if (timer !== null) clearTimeout(timer);
        resolve(result);
      };
      const fail = (error: Error): void => {
        if (settled) return;
        settled = true;
        if (timer !== null) clearTimeout(timer);
        reject(error);
      };
      if (request.timeoutMs !== undefined) {
        timer = setTimeout(() => {
          timedOut = true;
          child.kill("SIGKILL");
        }, request.timeoutMs);
      }
      child.on("error", (error: Error) => fail(error));
      child.stdout?.on("data", (chunk: Buffer) => {
        bytes += chunk.length;
        if (bytes > MAX_OUTPUT_BYTES) {
          tooMuch = true;
          child.kill("SIGKILL");
          return;
        }
        handlers.out(new Uint8Array(chunk));
      });
      child.stderr?.on("data", (chunk: Buffer) => {
        bytes += chunk.length;
        if (bytes > MAX_OUTPUT_BYTES) {
          tooMuch = true;
          child.kill("SIGKILL");
          return;
        }
        handlers.err(new Uint8Array(chunk));
      });
      child.stdin?.on("error", () => undefined);
      if (stdin.length > 0) child.stdin?.write(stdin);
      child.stdin?.end();
      child.on("close", (code, signal) => {
        if (timedOut) {
          finish({ code: 124, reason: "timeout" });
          return;
        }
        if (tooMuch) {
          finish({ code: 1, reason: "too-much" });
          return;
        }
        if (signal !== null) {
          fail(new Error("ssh ended without an exit code"));
          return;
        }
        if (code === null) {
          finish({ code: 255, reason: "" });
          return;
        }
        finish({ code, reason: code === 255 ? "failed" : "" });
      });
    });
  return {
    label: "ssh " + host,
    async status(): Promise<string> {
      return host + " answers over ssh\n";
    },
    run(request: RunRequest, handlers: RunHandlers): Promise<RunExit> {
      return runSsh(request, handlers);
    },
  };
};

interface Capture {
  exit: RunExit;
  out: Buffer;
  err: Buffer;
}

const runCapture = async (
  transport: Transport,
  request: RunRequest,
): Promise<Capture> => {
  const out: Buffer[] = [];
  const err: Buffer[] = [];
  const exit = await transport.run(request, {
    out: (chunk) => out.push(Buffer.from(chunk)),
    err: (chunk) => err.push(Buffer.from(chunk)),
  });
  return { exit, out: Buffer.concat(out), err: Buffer.concat(err) };
};

const requireOk = async (transport: Transport, request: RunRequest): Promise<Capture> => {
  const result = await runCapture(transport, request);
  if (result.exit.code !== 0) throw new Error("the phone command failed");
  return result;
};

const parseHash = (text: string): string | null => {
  const match = /[0-9a-fA-F]{64}/.exec(text);
  return match === null ? null : match[0].toLowerCase();
};

/** Push one local file to a remote path in 512 KB pieces, checking SHA-256, then rename it. */
export const pushFile = async (
  transport: Transport,
  local: string,
  remote: string,
  phone?: string,
): Promise<void> => {
  const fd = openSync(local, "r");
  try {
    const size = fstatSync(fd).size;
    const hash = createHash("sha256");
    const temporary = remote + ".carlos-" + randomBytes(6).toString("hex") + ".tmp";
    const quotedTemporary = shellQuote(temporary);
    let offset = 0;
    let first = true;
    try {
      do {
        const length = Math.min(PIECE_BYTES, Math.max(0, size - offset));
        const buffer = Buffer.alloc(length);
        let read = 0;
        while (read < length) {
          const count = readSync(fd, buffer, read, length - read, offset + read);
          if (count === 0) break;
          read += count;
        }
        offset += read;
        const piece = read === length ? buffer : buffer.subarray(0, read);
        hash.update(piece);
        await requireOk(transport, {
          phone,
          command: (first ? "cat > " : "cat >> ") + quotedTemporary,
          stdin: piece.toString("base64"),
        });
        first = false;
      } while (offset < size);
      const localHash = hash.digest("hex");
      const sized = await requireOk(transport, { phone, command: "wc -c < " + quotedTemporary });
      const remoteSize = sized.out.toString("utf8").trim().split(/\s+/)[0] ?? "";
      if (remoteSize !== String(size)) throw new Error("the file's size did not match");
      const checked = await requireOk(transport, { phone, command: "sha256sum " + quotedTemporary });
      const remoteHash = parseHash(checked.out.toString("utf8"));
      if (remoteHash === null || remoteHash !== localHash) {
        await runCapture(transport, { phone, command: "rm -f " + quotedTemporary });
        throw new Error("the file's checksum did not match");
      }
      await requireOk(transport, {
        phone,
        command: "mv " + quotedTemporary + " " + shellQuote(remote),
      });
    } catch (error: unknown) {
      await runCapture(transport, { phone, command: "rm -f " + quotedTemporary }).catch(() => undefined);
      throw error;
    }
  } finally {
    closeSync(fd);
  }
};

/** Pull a remote file in 512 KB pieces, checking its size and SHA-256, then rename it locally. */
export const pullFile = async (
  transport: Transport,
  remote: string,
  local: string,
  phone?: string,
): Promise<void> => {
  const quotedRemote = shellQuote(remote);
  const sized = await requireOk(transport, { phone, command: "wc -c < " + quotedRemote });
  const sizeText = sized.out.toString("utf8").trim().split(/\s+/)[0] ?? "";
  if (!/^\d+$/.test(sizeText)) throw new Error("the phone did not report the file's size");
  const size = Number(sizeText);
  const hashed = await requireOk(transport, { phone, command: "sha256sum " + quotedRemote });
  const remoteHash = parseHash(hashed.out.toString("utf8"));
  if (remoteHash === null) throw new Error("the phone did not report the file's checksum");
  const pieces = size === 0 ? 0 : Math.ceil(size / PIECE_BYTES);
  const temporary = local + ".carlos-" + randomBytes(6).toString("hex") + ".tmp";
  const fd = openSync(temporary, "w");
  const hash = createHash("sha256");
  let total = 0;
  try {
    try {
      for (let index = 0; index < pieces; index += 1) {
        const command =
          "dd bs=" +
          String(PIECE_BYTES) +
          " skip=" +
          String(index) +
          " count=1 if=" +
          quotedRemote;
        const piece = await requireOk(transport, { phone, command });
        if (total + piece.out.length > size) throw new Error("the file changed on the phone");
        writeSync(fd, piece.out);
        hash.update(piece.out);
        total += piece.out.length;
      }
      if (total !== size) throw new Error("the file's size did not match");
      if (hash.digest("hex") !== remoteHash) throw new Error("the file's checksum did not match");
    } finally {
      closeSync(fd);
    }
    renameSync(temporary, local);
  } catch (error: unknown) {
    rmSync(temporary, { force: true });
    throw error;
  }
};

const chooseTransport = async (
  command: PhoneCommand,
  env: Record<string, string | undefined>,
  options: PhoneOptions,
): Promise<Transport> => {
  const fromEnv = env["CARLOS_PHONE_HOSTS"];
  const sshValue =
    command.ssh !== undefined ? command.ssh : fromEnv !== undefined && fromEnv.length > 0 ? fromEnv : undefined;
  let aliases: string[];
  try {
    aliases = parseSshAliases(sshValue);
  } catch (error: unknown) {
    throw new CliError(messageOf(error), 2);
  }
  if (aliases.length > 0) {
    const host = await firstAnsweringSsh(aliases, options);
    if (host !== null) return sshTransport(host, options);
  }
  let token: string;
  try {
    token = readPhoneToken(env);
  } catch (error: unknown) {
    throw new CliError(messageOf(error), 255);
  }
  return hostTransport({ port: command.port, token, fetchImpl: options.fetch });
};

const commandRun = async (
  transport: Transport,
  command: Extract<PhoneCommand, { kind: "run" }>,
  io: Io,
): Promise<number> => {
  const request: RunRequest = { command: command.command };
  if (command.timeoutMs !== undefined) request.timeoutMs = command.timeoutMs;
  if (command.reason !== undefined) request.reason = command.reason;
  try {
    const exit = await transport.run(request, {
      out: (chunk) => io.stdout(chunk),
      err: (chunk) => io.stderr(chunk),
    });
    if (exit.reason === "timeout") writeText(io.stderr, "the command timed out\n");
    else if (exit.reason === "stopped") writeText(io.stderr, "the command was stopped\n");
    else if (exit.reason === "too-much") writeText(io.stderr, "the command wrote too much output\n");
    else if (exit.reason === "failed") writeText(io.stderr, "the command failed on the phone\n");
    if (exit.code >= 0) return exit.code;
    if (exit.reason === "timeout") return 124;
    if (exit.reason === "stopped") return 130;
    return exit.reason === "too-much" ? 1 : 255;
  } catch (error: unknown) {
    writeText(io.stderr, messageOf(error) + "\n");
    return 255;
  }
};

/** Run the command line, writing bytes to the given streams, and return the exit code. */
export const runPhone = async (args: string[], options: PhoneOptions = {}): Promise<number> => {
  const env = options.env ?? process.env;
  const io: Io = {
    stdout:
      options.stdout ??
      ((chunk: Uint8Array): void => {
        process.stdout.write(chunk);
      }),
    stderr:
      options.stderr ??
      ((chunk: Uint8Array): void => {
        process.stderr.write(chunk);
      }),
  };
  let command: PhoneCommand;
  try {
    command = parsePhoneArgs(args);
  } catch (error: unknown) {
    writeText(io.stderr, messageOf(error) + "\n" + USAGE);
    return 2;
  }
  let transport: Transport;
  try {
    transport = await chooseTransport(command, env, options);
  } catch (error: unknown) {
    writeText(io.stderr, messageOf(error) + "\n");
    return error instanceof CliError ? error.code : 255;
  }
  if (command.kind === "status") {
    try {
      writeText(io.stdout, await transport.status());
      return 0;
    } catch (error: unknown) {
      writeText(io.stderr, messageOf(error) + "\n");
      return 255;
    }
  }
  if (command.kind === "run") return commandRun(transport, command, io);
  if (command.kind === "push") {
    try {
      await pushFile(transport, command.local, command.remote);
      return 0;
    } catch (error: unknown) {
      writeText(io.stderr, messageOf(error) + "\n");
      return 1;
    }
  }
  try {
    await pullFile(transport, command.remote, command.local);
    return 0;
  } catch (error: unknown) {
    writeText(io.stderr, messageOf(error) + "\n");
    return 1;
  }
};

const isEntryPoint = (): boolean => {
  const entry = process.argv[1];
  if (entry === undefined) return false;
  try {
    return import.meta.url === pathToFileURL(entry).href;
  } catch {
    return false;
  }
};

if (isEntryPoint()) {
  void runPhone(process.argv.slice(2)).then((code) => {
    process.exitCode = code;
  });
}
