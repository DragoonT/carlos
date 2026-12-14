// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import {
  MAX_TOPICS,
  TOPIC_SUGGESTIONS,
  cadenceDays,
  describeAudience,
  describeMarket,
  describeSchedule,
  describeTopics,
  largestBand,
  normalizeAudience,
  postTags,
  postedWithin,
  postingPace,
  suggestedTopics,
  toggleDay,
  toggleTopic,
  weekdayIndex,
} from "../lib/positioning.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const DAY = 86_400_000;
const NOW = Date.parse("2026-09-26T12:00:00Z");
const ago = (/** @type {number} */ days) => new Date(NOW - days * DAY).toISOString();

{
  const __t = "toggleTopic adds while there is room, removes in any case, and ignores a blank";

  eq(__t + " #1", String(MAX_TOPICS), String(3));
  eq(__t + " #2", __json(toggleTopic([], "Beaches")), __json(["Beaches"]));
  eq(__t + " #3", __json(toggleTopic(["Beaches", "Nightlife"], "beaches")), __json(["Nightlife"]));
  eq(__t + " #4" + ": " + String("a full set stays as it is"), __json(toggleTopic(["A", "B", "C"], "D")), __json(["A", "B", "C"]));
  eq(__t + " #5" + ": " + String("a full set still lets a topic go"), __json(toggleTopic(["A", "B", "C"], "b")), __json(["A", "C"]));
  eq(__t + " #6", __json(toggleTopic(["A"], "  ")), __json(["A"]));
  eq(__t + " #7", __json(toggleTopic(["A"], " Surf ")), __json(["A", "Surf"]));
  eq(__t + " #8", __json(toggleTopic(["A"], "B", 1)), __json(["A"]));

}

{
  const __t = "postTags counts each post once per tag, drops the #, and sorts by use then name";

  const posts = [
    { tags: ["#beaches", "nightlife", "beaches"] },
    { tags: ["Beaches", "expats"] },
    { tags: ["nightlife"] },
    { tags: "not a list" },
    {},
  ];
  eq(__t + " #1", __json(postTags(posts)), __json([
    { name: "beaches", count: 2 },
    { name: "nightlife", count: 2 },
    { name: "expats", count: 1 },
  ]));

}

{
  const __t = "suggestedTopics puts the posts' tags first, completes with the defaults, and leaves out the chosen";

  const posts = [{ tags: ["Surf", "Hikes"] }, { tags: ["Hikes", "Food"] }];
  const out = suggestedTopics(posts, ["surf"]);
  eq(__t + " #1", __json(out.slice(0, 2)), __json(["Hikes", "Food"]));
  eq(__t + " #2", String(out.length), String(12));
  ok(__t + " #3", !out.some((name) => name.toLowerCase() === "surf"));
  eq(__t + " #4" + ": " + String("a tag and a default with one name show once"), String(out.filter((name) => name.toLowerCase() === "food").length), String(1));
  eq(__t + " #5", __json(suggestedTopics([], [])), __json(TOPIC_SUGGESTIONS));
  eq(__t + " #6", __json(suggestedTopics([], ["Travel", "Art"], 3)), __json(["Food", "Nightlife", "Fitness"]));

}

{
  const __t = "weekdayIndex reads full names, abbreviations and Sunday-first numbers, Monday first";

  eq(__t + " #1", String(weekdayIndex("Monday")), String(0));
  eq(__t + " #2", String(weekdayIndex("tue")), String(1));
  eq(__t + " #3", String(weekdayIndex("Sun")), String(6));
  eq(__t + " #4", String(weekdayIndex("0")), String(6));
  eq(__t + " #5", String(weekdayIndex("1")), String(0));
  eq(__t + " #6", String(weekdayIndex("x")), String(-1));
  eq(__t + " #7", String(weekdayIndex("Someday")), String(-1));

}

{
  const __t = "cadenceDays and toggleDay keep the days in week order, written in full";

  eq(__t + " #1", __json(cadenceDays({ days: ["Sunday", "tue", "Thursday", "Tuesday", "nope"] })), __json(["Tuesday", "Thursday", "Sunday"]));
  eq(__t + " #2", __json(cadenceDays(null)), __json([]));
  eq(__t + " #3", __json(toggleDay({ days: ["Sunday", "Tuesday"] }, "Monday")), __json(["Monday", "Tuesday", "Sunday"]));
  eq(__t + " #4", __json(toggleDay({ days: ["Sunday", "Tuesday"] }, "Tue")), __json(["Sunday"]));
  eq(__t + " #5", __json(toggleDay({ days: ["Sunday"] }, "Someday")), __json(["Sunday"]));

}

{
  const __t = "postedWithin and postingPace read the posted posts of the window";

  const posts = [
    ...Array.from({ length: 26 }, (_, i) => ({ status: "posted", postedAt: ago(i * 3) })),
    { status: "posted", postedAt: ago(120) },
    { status: "scheduled", postedAt: ago(2) },
    { status: "posted", postedAt: null },
  ];
  eq(__t + " #1", String(postedWithin(posts, { now: NOW }).length), String(26));
  eq(__t + " #2", String(postingPace(posts, { now: NOW })), String(2));
  eq(__t + " #3" + ": " + String("one post still reads as a post a week"), String(postingPace(posts.slice(0, 1), { now: NOW })), String(1));
  eq(__t + " #4", String(postingPace([{ status: "posted", postedAt: ago(120) }], { now: NOW })), String(0));
  eq(__t + " #5", String(postingPace([], { now: NOW })), String(0));

}

{
  const __t = "normalizeAudience keeps who as a string, empty when it is missing or not text";

  eq(__t + " #1", __json(normalizeAudience({ who: "Travelers in Rio", bands: [{ label: " 25 to 34 ", pct: 46 }, { label: "" }], note: "Online at night" })), __json({
    who: "Travelers in Rio",
    bands: [{ label: "25 to 34", pct: 46 }],
    note: "Online at night",
  }));
  eq(__t + " #2", __json(normalizeAudience({ who: 3 })), __json({ who: "", bands: [], note: "" }));
  eq(__t + " #3", __json(normalizeAudience(null)), __json({ who: "", bands: [], note: "" }));

}

{
  const __t = "largestBand picks the largest share, the first of a tie, and none without a share";

  eq(__t + " #1", __json(largestBand([{ label: "18 to 24", pct: 28 }, { label: "25 to 34", pct: 46 }, { label: "35 to 44", pct: 18 }])), __json({ label: "25 to 34", pct: 46 }));
  eq(__t + " #2", __json(largestBand([{ label: "A", pct: 30 }, { label: "B", pct: 30 }])), __json({ label: "A", pct: 30 }));
  eq(__t + " #3", String(largestBand([{ label: "A", pct: 0 }])), String(null));
  eq(__t + " #4", String(largestBand([])), String(null));
  eq(__t + " #5", String(largestBand(null)), String(null));

}

{
  const __t = "describeAudience names who, then the largest band, and reads Not set. without who";

  const bands = [{ label: "18 to 24", pct: 28 }, { label: "25 to 34", pct: 46 }];
  eq(__t + " #1", String(describeAudience({ audience: { who: "Travelers and expats in Rio", bands, note: "" } })), String("Travelers and expats in Rio, mostly 25 to 34."));
  eq(__t + " #2", String(describeAudience({ audience: { who: "Travelers and expats in Rio.", bands: [], note: "" } })), String("Travelers and expats in Rio."));
  eq(__t + " #3", String(describeAudience({ audience: { who: "  ", bands, note: "Rio" } })), String("Not set."));
  eq(__t + " #4", String(describeAudience(null)), String("Not set."));

}

{
  const __t = "describeTopics joins the niches as one phrase";

  eq(__t + " #1", String(describeTopics(["Beaches", "Nightlife", "Expats"])), String("Beaches, Nightlife and Expats."));
  eq(__t + " #2", String(describeTopics(["Beaches", "Nightlife"])), String("Beaches and Nightlife."));
  eq(__t + " #3", String(describeTopics(["Beaches"])), String("Beaches."));
  eq(__t + " #4", String(describeTopics([])), String("Not set."));
  eq(__t + " #5", String(describeTopics(null)), String("Not set."));

}

{
  const __t = "describeSchedule states posts a week, the days in week order and the hour when set";

  eq(__t + " #1", String(describeSchedule({ postsPerWeek: 4, days: ["Sunday", "Tuesday", "Friday", "Thursday"], times: ["18:00"] })), String("4 a week, on Tue, Thu, Fri and Sun at 18:00."));
  eq(__t + " #2", String(describeSchedule({ postsPerWeek: 3, days: ["Monday"], times: [] })), String("3 a week, on Mon."));
  eq(__t + " #3", String(describeSchedule({ postsPerWeek: 2, days: [], times: ["09:00", "21:00"] })), String("2 a week at 09:00 and 21:00."));
  eq(__t + " #4", String(describeSchedule({ postsPerWeek: 5 })), String("5 a week."));
  eq(__t + " #5", String(describeSchedule({ postsPerWeek: 0, days: ["Monday"], times: ["18:00"] })), String("Not set."));
  eq(__t + " #6", String(describeSchedule(null)), String("Not set."));

}

{
  const __t = "describeMarket states the currency, then the language and the region";

  eq(__t + " #1", String(describeMarket({ currency: "BRL", language: "English", audienceRegion: "Brazil", locale: "en-US" })), String("Prices in BRL. English, for Brazil."));
  eq(__t + " #2", String(describeMarket({ currency: "USD", language: "English" })), String("Prices in USD. English."));
  eq(__t + " #3", String(describeMarket({ audienceRegion: "Portugal" })), String("For Portugal."));
  eq(__t + " #4", String(describeMarket({})), String("Not set."));
  eq(__t + " #5", String(describeMarket(null)), String("Not set."));

}

}
await main();
done();
