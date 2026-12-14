// node-only
import { done, eq } from "@lightstart/test/assert.ts";
import { DRILLS, drillStatus, postToDrill } from "../units/delivery/drills/index.js";

const json = (value: unknown): string => JSON.stringify(value);
const drill = { ...DRILLS[0], id: "d", targetDurationSec: 15 };
const take = (init: Record<string, unknown>) => ({ drillId: "d", durationSec: 15, metrics: { fillerCount: 0 }, ...init });

const main = (): void => {
  eq("drillStatus: new", json(drillStatus(drill, [take({ drillId: "other" })])), json({ count: 0, best: null, pill: { label: "New", variant: "info" } }));
  eq(
    "drillStatus: closest that met the target",
    json(drillStatus(drill, [take({ durationSec: 17.5 }), take({ durationSec: 14.2 }), take({ durationSec: 15.1, metrics: { fillerCount: 2 } })])),
    json({ count: 3, best: 14.2, pill: { label: "14.2s", variant: "success" } }),
  );
  eq(
    "drillStatus: try again",
    json(drillStatus(drill, [take({ durationSec: 30 }), take({ metrics: null })])),
    json({ count: 2, best: null, pill: { label: "Try again", variant: "danger" } }),
  );

  const post = postToDrill({ id: "p1", title: "Arpoador", hook: "The sunset nobody claps for", body: "Go at five.\n\nMore below." });
  eq("postToDrill: id", post.id, "post:p1");
  eq("postToDrill: title", post.title, "Read the Arpoador script");
  eq("postToDrill: script", post.script, "The sunset nobody claps for\n\nGo at five.");
  eq("postToDrill: read", post.scriptType, "read");
  eq("postToDrill: duration", post.targetDurationSec, 5);
};

main();
done();
