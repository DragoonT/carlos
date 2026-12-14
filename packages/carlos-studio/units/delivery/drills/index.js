export const CATEGORIES = [
  { id: "hook", label: "Hooks", icon: "flame" },
  { id: "talking-head", label: "Talking head", icon: "mic" },
  { id: "storytelling", label: "Storytelling", icon: "message-circle" },
  { id: "cta", label: "Calls to action", icon: "sparkles" },
  { id: "pacing", label: "Pacing", icon: "gauge" },
  { id: "my-scripts", label: "My scripts", icon: "history" },
];

/** @type {Drill[]} */
export const DRILLS = [
  {
    id: "hook-cold-open",
    title: "Cold open hook",
    category: "hook",
    description: "Land a strong first line. No warm-up, no intro, straight into the claim.",
    script:
      "Nobody talks about this beach because everyone stops at the famous one twenty minutes before it. I almost did too. Stay with me, because the difference is not the sand, it is the timing.",
    scriptType: "read",
    targetDurationSec: 12,
    difficulty: 1,
    tips: [
      "Start speaking within half a second. Any lead-in silence kills the hook.",
      "Hit one word hard in the first sentence, not three.",
      "End the hook lower and slower than you started it.",
    ],
  },
  {
    id: "hook-question",
    title: "Question hook",
    category: "hook",
    description: "Open with a question the viewer answers in their head before you finish.",
    script:
      "What would you do with twenty four hours in Rio and no plan? Because that was me last Tuesday, and the answer changed how I travel.",
    scriptType: "read",
    targetDurationSec: 10,
    difficulty: 1,
    tips: [
      "A question read flat is a statement. Let the pitch rise, then drop into the answer.",
      "Pause for a beat after the question mark. Give them time to answer it.",
    ],
  },
  {
    id: "talking-head-intro",
    title: "Thirty second intro",
    category: "talking-head",
    description: "The bread and butter take: who you are, what this video gives, why stay.",
    script:
      "I have spent the last three years finding the places guidebooks skip, and this week I found one an hour from my own house. In the next minute I will show you where it is, what it costs, and the one mistake that ruins the trip for most people. The short version: go early, skip the restaurant at the entrance, and bring cash.",
    scriptType: "read",
    targetDurationSec: 30,
    difficulty: 2,
    tips: [
      "Talk to one person, not an audience.",
      "If a sentence needs a breath in the middle, it is two sentences.",
      "Keep your energy at the level of the second sentence, not the first.",
    ],
  },
  {
    id: "talking-head-place",
    title: "Place recommendation",
    category: "talking-head",
    description: "Sell a place in 45 seconds with specifics, not adjectives.",
    script:
      "Here is why Paraty beats Buzios for a weekend and it is not close. The old town is car free, so you hear the ocean instead of traffic. Dinner for two ran me ninety reais, not three hundred. And the boat day, the thing everyone actually comes for, costs half of what it does up the coast. The catch is the drive, four hours from the city, and the cobblestones will destroy a rolling suitcase. Take a backpack. Go Thursday to Saturday and you skip both the crowds and the traffic back.",
    scriptType: "read",
    targetDurationSec: 45,
    difficulty: 2,
    tips: [
      "Numbers beat adjectives. Ninety reais says more than affordable.",
      "Name the catch yourself. It buys trust for the recommendation.",
    ],
  },
  {
    id: "story-arc",
    title: "Story arc in sixty seconds",
    category: "storytelling",
    description: "Hook, context, tension, payoff. The full arc, one minute.",
    script:
      "I missed the last boat back from Ilha Grande and it was the best thing that happened all trip. Quick context: there are no cars on the island, and when the six o'clock boat leaves, that is it, you are staying. I had a flight the next afternoon and no room booked. So I did the only thing you can do, I asked at the bakery. The owner's brother rents a room above the shop. Forty reais. I woke up to the smell of fresh bread, caught the seven a.m. fishing boat with three locals and a dog, and made my flight with two hours to spare. The lesson, and I mean this: the mistake is usually the story. Stop planning it out of your trips.",
    scriptType: "read",
    targetDurationSec: 60,
    difficulty: 3,
    tips: [
      "Slow down at the turn. The moment things go wrong is where the listener leans in.",
      "The payoff line wants a pause before it, not after.",
      "Do not rush the ending to fit the time. Cut a detail from the middle instead.",
    ],
  },
  {
    id: "story-improv",
    title: "Improvised story",
    category: "storytelling",
    description: "No script. Tell one true travel story with a beginning, a problem, and a payoff.",
    script:
      "Tell one true story from a trip you took. Structure it: where you were, what went wrong or surprised you, and what it changed. Aim for one minute. Do not introduce yourself, start inside the story.",
    scriptType: "improv",
    targetDurationSec: 60,
    difficulty: 3,
    tips: [
      "Start with the moment, not the itinerary.",
      "One story, one point. If you say 'and another thing', you are telling two.",
    ],
  },
  {
    id: "cta-follow",
    title: "Follow CTA",
    category: "cta",
    description: "The ask at the end. Specific reason, no begging.",
    script:
      "I post one place like this every week, always with the prices and always with the catch. If that is useful, follow along. Next week: the town that replaced Paraty for me.",
    scriptType: "read",
    targetDurationSec: 12,
    difficulty: 1,
    tips: [
      "Give the reason to follow, not the request to follow.",
      "Tease the next one. A concrete preview beats a generic ask.",
      "Keep it under fifteen seconds. The CTA is a handshake, not a speech.",
    ],
  },
  {
    id: "cta-save",
    title: "Save and send CTA",
    category: "cta",
    description: "Drive the save and the share, the two signals that actually matter.",
    script:
      "Save this for when you book the trip, you will not remember the bakery's name otherwise. And if you know exactly who you would take here, send it to them right now, then start planning.",
    scriptType: "read",
    targetDurationSec: 12,
    difficulty: 1,
    tips: [
      "Attach the save to a future moment they can picture.",
      "The share line works when it names a person, not an audience.",
    ],
  },
  {
    id: "pacing-pauses",
    title: "Deliberate pauses",
    category: "pacing",
    description: "Read the script and honor every marked pause. Silence is a tool.",
    script:
      "Most people think a good travel video needs music. It does not. It needs silence, in the right places. Watch what happens when I stop talking. That pause you just felt, that is what makes the next sentence land. Speed reads as nerves. Silence reads as confidence.",
    scriptType: "read",
    targetDurationSec: 30,
    difficulty: 2,
    tips: [
      "Hold each pause a full beat longer than feels comfortable.",
      "Do not fill pauses with um or breath sounds. Full stop, then speak.",
    ],
  },
  {
    id: "pacing-clarity",
    title: "Clarity at speed",
    category: "pacing",
    description: "Keep every word crisp while reading faster than comfortable.",
    script:
      "Third street on the left past the fish market, then the second right before the bridge. The blue building, not the green one, the blue one with the broken bell. Ring twice, wait, ring once more. Tell them Rafa sent you and ask for the table by the back window, the one with the view of the boats.",
    scriptType: "read",
    targetDurationSec: 20,
    difficulty: 3,
    tips: [
      "Consonants at the ends of words are the first thing speed eats. Protect them.",
      "If a word trips you twice, slow only that word, not the sentence.",
    ],
  },
];

/** @import { Script, Drill } from "../types.ts" */

export const byId = Object.fromEntries(DRILLS.map((d) => [d.id, d]));

/**
 * @param {Script} row
 * @returns {Drill}
 */
export const userScriptToDrill = (row) => ({
  id: `script:${row.id}`,
  title: row.title,
  category: "my-scripts",
  description: row.notes || "Your script",
  script: row.script,
  scriptType: "read",
  targetDurationSec: row.targetDurationSec || 30,
  difficulty: 2,
  tips: [],
  scriptId: row.id,
});

/**
 * A drill that reads a post's hook and caption out loud.
 * @param {{ id: string, title?: string, hook?: unknown, body?: string }} post
 * @returns {Drill}
 */
export const postToDrill = (post) => {
  const hook = typeof post.hook === "string" ? post.hook.trim() : "";
  const caption = String(post.body || "").split(/\n\s*\n/).map((part) => part.trim()).find(Boolean) || "";
  const script = [hook, caption].filter(Boolean).join("\n\n") || post.title || "";
  const words = script.split(/\s+/).filter(Boolean).length;
  return {
    id: `post:${post.id}`,
    title: `Read the ${post.title || "next post"} script`,
    category: "my-scripts",
    description: "From your next post.",
    script,
    scriptType: "read",
    targetDurationSec: Math.max(5, Math.round(words / 2.4)),
    difficulty: 2,
    tips: ["Say the hook first and stop. The caption can breathe after it."],
  };
};

/**
 * How a drill's takes went: how many, the duration of the best one that met
 * the target (within a fifth of it, no fillers), and the pill the drills list
 * shows for it.
 * @param {Drill} drill
 * @param {Array<{ drillId: string, durationSec?: number, metrics?: { fillerCount?: number } | null }>} takes
 * @returns {{ count: number, best: number | null, pill: { label: string, variant: "info" | "success" | "danger" } }}
 */
export const drillStatus = (drill, takes) => {
  const own = (takes || []).filter((take) => take.drillId === drill.id);
  if (!own.length) return { count: 0, best: null, pill: { label: "New", variant: "info" } };
  const target = drill.targetDurationSec || 0;
  const met = own
    .filter((take) => take.metrics && !take.metrics.fillerCount && take.durationSec
      && (!target || Math.abs(take.durationSec - target) <= target * 0.2))
    .map((take) => /** @type {number} */ (take.durationSec));
  if (!met.length) return { count: own.length, best: null, pill: { label: "Try again", variant: "danger" } };
  const best = met.reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a));
  return { count: own.length, best, pill: { label: `${best.toFixed(1)}s`, variant: "success" } };
};

/** @param {string} drillId */
export const resolveDrill = (drillId) => byId[drillId] || null;
