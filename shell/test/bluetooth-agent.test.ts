import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BluetoothAgent, type AgentProcess } from "../src/bluetooth-agent.ts";
import type { BluetoothAsk } from "../contract.ts";

const ESC = "\u001b";
const col = (code: string, text: string): string => ESC + "[" + code + "m" + text + ESC + "[0m";

class FakeChild {
  writes: string[] = [];
  private data: ((chunk: Buffer) => void) | null = null;
  private exit: (() => void) | null = null;
  stdin = {
    write: (text: string): unknown => {
      this.writes.push(text);
      return true;
    },
  };
  stdout = {
    on: (_event: "data", listener: (chunk: Buffer) => void): unknown => {
      this.data = listener;
      return undefined;
    },
  };
  on = (event: string, listener: () => void): unknown => {
    if (event === "exit" || event === "error") this.exit = listener;
    return undefined;
  };
  kill = (): unknown => {
    if (this.exit !== null) this.exit();
    return undefined;
  };
  send(text: string): void {
    if (this.data !== null) this.data(Buffer.from(text));
  }
}

const opened = (): { child: FakeChild; asks: BluetoothAsk[]; agent: BluetoothAgent } => {
  const child = new FakeChild();
  const asks: BluetoothAsk[] = [];
  const agent = new BluetoothAgent({
    spawn: () => child as unknown as AgentProcess,
    emit: (event, value) => {
      if (event === "bluetoothAsk") asks.push(value as BluetoothAsk);
    },
  });
  agent.start();
  return { child, asks, agent };
};

const confirmTranscript = (): string =>
  col("0;94", "[bluetooth]") + "# Agent registered\n" +
  col("0;93", "[CHG]") + " Device AC:80:0A:12:34:56 Name: Sony WH-1000XM4\n" +
  col("0;93", "[agent]") + " Confirm passkey 123456 (yes/no): ";

const pinTranscript = (): string =>
  col("0;93", "[CHG]") + " Device D4:3A:2C:5B:6E:90 Name: Keychron K2\n" +
  col("0;93", "[agent]") + " Enter PIN code:";

const passkeyTranscript = (): string =>
  col("0;93", "[CHG]") + " Device 9B:8C:7D:6E:5F:40 Name: Galaxy Watch\n" +
  col("0;93", "[agent]") + " Enter passkey (number in 0-999999):";

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

describe("the Bluetooth pairing agent", () => {
  it("registers KeyboardDisplay and default-agent, then reads a colour-coded confirm prompt split mid-ask", () => {
    const { child, asks, agent } = opened();
    assert.deepEqual(child.writes.slice(0, 2), ["agent KeyboardDisplay\n", "default-agent\n"]);
    const transcript = confirmTranscript();
    child.send(transcript.slice(0, transcript.length - 10));
    assert.equal(asks.length, 0, "a half-arrived prompt asks nothing");
    child.send(transcript.slice(transcript.length - 10));
    assert.equal(asks.length, 1);
    assert.deepEqual(asks[0], {
      askId: "bt-1",
      device: "AC:80:0A:12:34:56",
      name: "Sony WH-1000XM4",
      kind: "confirm",
      passkey: 123456,
    });
    assert.equal(agent.answer("bt-1", true), true);
    assert.equal(child.writes.at(-1), "yes\n");
    assert.equal(agent.answer("bt-1", false), false, "an answered ask is gone");
  });

  it("writes no for a declined confirm, and no when nothing answers within the time", async () => {
    const child = new FakeChild();
    const asks: BluetoothAsk[] = [];
    const agent = new BluetoothAgent({
      spawn: () => child as unknown as AgentProcess,
      emit: (_event, value) => asks.push(value as BluetoothAsk),
      answerMs: 15,
    });
    agent.start();
    child.send(confirmTranscript());
    assert.equal(asks.length, 1);
    agent.answer("bt-1", false);
    assert.equal(child.writes.at(-1), "no\n");

    child.send(confirmTranscript().replace("123456", "654321"));
    assert.equal(asks.length, 2);
    await wait(40);
    assert.equal(child.writes.at(-1), "no\n");
    assert.equal(agent.answer(asks[1]?.askId ?? "", true), false, "the timed-out ask is gone");
  });

  it("asks for a PIN and writes the digits", () => {
    const { child, asks, agent } = opened();
    child.send(pinTranscript());
    assert.equal(asks.length, 1);
    assert.equal(asks[0]?.kind, "pin");
    assert.equal(asks[0]?.device, "D4:3A:2C:5B:6E:90");
    assert.equal(asks[0]?.name, "Keychron K2");
    assert.equal(agent.answer(asks[0]?.askId ?? "", true, "1234"), true);
    assert.equal(child.writes.at(-1), "1234\n");
  });

  it("asks for a passkey and writes the number", () => {
    const { child, asks, agent } = opened();
    child.send(passkeyTranscript());
    assert.equal(asks.length, 1);
    assert.equal(asks[0]?.kind, "passkey");
    assert.equal(agent.answer(asks[0]?.askId ?? "", true, "654321"), true);
    assert.equal(child.writes.at(-1), "654321\n");
  });

  it("recognises authorize-service and accept-pairing yes/no prompts", () => {
    const service = opened();
    service.child.send(
      col("0;93", "[CHG]") + " Device AC:80:0A:12:34:56 Name: Sony WH-1000XM4\n" +
      col("0;93", "[agent]") + " Authorize service 0000110b-0000-1000-8000-00805f9b34fb (yes/no):",
    );
    assert.equal(service.asks[0]?.kind, "confirm");
    assert.equal(service.asks[0]?.device, "AC:80:0A:12:34:56");
    assert.equal(service.asks[0]?.name, "Sony WH-1000XM4");

    const pairing = opened();
    pairing.child.send(
      col("0;93", "[CHG]") + " Device AC:80:0A:12:34:56 Name: Sony WH-1000XM4\n" +
      col("0;93", "[agent]") + " Accept pairing (yes/no):",
    );
    assert.equal(pairing.asks[0]?.kind, "confirm");
    assert.equal(pairing.asks[0]?.device, "AC:80:0A:12:34:56");
  });

  it("takes an address named in the prompt itself", () => {
    const { child, asks } = opened();
    child.send(col("0;93", "[agent]") + " Accept pairing AC:80:0A:12:34:56 (yes/no):");
    assert.equal(asks.length, 1);
    assert.equal(asks[0]?.device, "AC:80:0A:12:34:56");
  });

  it("starts once, stops the child, and drops its questions", () => {
    const { child, asks, agent } = opened();
    agent.start();
    assert.equal(child.writes.filter((text) => text === "agent KeyboardDisplay\n").length, 1, "start is idempotent");
    child.send(confirmTranscript());
    assert.equal(asks.length, 1);
    agent.stop();
    assert.equal(child.writes.at(-1), "quit\n");
    assert.equal(agent.answer(asks[0]?.askId ?? "", true), false);
  });
});

describe("the shared bluetoothctl scan", () => {
  it("asks for an all-transport scan for the system", () => {
    const { child, agent } = opened();
    const before = child.writes.length;
    assert.equal(agent.scanStart("auto"), true);
    assert.deepEqual(child.writes.slice(before), [
      "menu scan\n",
      "transport auto\n",
      "clear uuids\n",
      "back\n",
      "scan on\n",
    ]);
    assert.equal(agent.scanStop(), true);
    assert.deepEqual(child.writes.slice(before + 5), [
      "scan off\n",
      "menu scan\n",
      "clear uuids\n",
      "transport auto\n",
      "back\n",
    ]);
  });

  it("asks for an LE-only, Heart Rate filtered scan for a heart sensor", () => {
    const { child, agent } = opened();
    const before = child.writes.length;
    assert.equal(agent.scanStart("le", ["0000180d-0000-1000-8000-00805f9b34fb"]), true);
    assert.deepEqual(child.writes.slice(before), [
      "menu scan\n",
      "transport le\n",
      "uuids 0000180d-0000-1000-8000-00805f9b34fb\n",
      "back\n",
      "scan on\n",
    ]);
  });

  it("clears a filter left by an earlier scan when a later scan names no UUIDs", () => {
    const { child, agent } = opened();
    const before = child.writes.length;
    assert.equal(agent.scanStart("le"), true);
    assert.deepEqual(child.writes.slice(before), [
      "menu scan\n",
      "transport le\n",
      "clear uuids\n",
      "back\n",
      "scan on\n",
    ]);
  });

  it("says a scan cannot start without a running child", () => {
    const { agent } = opened();
    agent.stop();
    assert.equal(agent.scanStart("auto"), false);
    assert.equal(agent.scanStop(), false);
  });
});
