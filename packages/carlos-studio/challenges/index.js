/**
 * The challenges registry: curated creative briefs a creator can start from the studio.
 * Pure / Node-safe so it can be listed by tooling later. Each challenge
 * optionally links a template document by `templateId` (with `presetInputs`) so
 * starting it makes a ready-to-edit project from the template registry; `startDate`/`endDate` are optional and
 * drive the time-boxed vs evergreen status.
 *
 * @typedef {{
 *   id: string, title: string, summary: string, brief: string, steps: string[],
 *   category: "reels"|"photo"|"food"|"drone"|"vlog"|"story",
 *   difficulty: "easy"|"medium"|"hard", durationLabel: string, hashtag: string,
 *   icon: string, startDate?: string, endDate?: string,
 *   templateId?: string, presetInputs?: Record<string, unknown>
 * }} Challenge
 */

/** @type {Challenge[]} */
export const CHALLENGES = [
  {
    id: "golden-hour",
    title: "Golden Hour",
    summary: "One cinematic clip at golden hour, cut to a single hook.",
    brief: "Shoot one location in the last hour of light and turn it into a 20 second hook reel. The goal is mood: warm light, slow movement, one strong line. Keep it to a single subject so the light does the work.",
    steps: ["Scout a spot with an open western view", "Shoot 3 to 6 short clips during golden hour", "Pick one hook line", "Cut to about 20 seconds and post"],
    category: "reels",
    difficulty: "easy",
    durationLabel: "20s reel",
    hashtag: "#GoldenHourChallenge",
    icon: "sun",
    startDate: "2026-06-01",
    endDate: "2026-07-31",
    templateId: "places-reel",
    presetInputs: { hookText: "Golden hour somewhere unreal" },
  },
  {
    id: "five-cafes",
    title: "Film 5 Creator-Friendly Cafés",
    summary: "A countdown of five spots where you can actually film.",
    brief: "Find five cafés that are relaxed about filming and turn them into one countdown. This is the on-the-ground version of the Places directory: scout, film a clean clip in each, and rank them.",
    steps: ["Find 5 cafés that are OK with filming", "Grab one steady clip in each", "Rank them 5 to 1", "Post the countdown and tag the spots"],
    category: "food",
    difficulty: "medium",
    durationLabel: "countdown reel",
    hashtag: "#FiveCafesChallenge",
    icon: "coffee",
    templateId: "places-list",
    presetInputs: { hookText: "5 cafés where you can actually film" },
  },
  {
    id: "sixty-sec-city",
    title: "60-Second City",
    summary: "One city, sixty seconds, one feeling.",
    brief: "Capture a city in a single minute. Pick one throughline (mornings, street food, rooftops) and chain your best clips under one hook so it feels like a place, not a list.",
    steps: ["Pick one throughline for the city", "Collect 5 to 8 clips that fit it", "Write a hook that frames the feeling", "Cut to about 60 seconds"],
    category: "reels",
    difficulty: "medium",
    durationLabel: "60s reel",
    hashtag: "#SixtySecondCityChallenge",
    icon: "building-2",
    templateId: "places-reel",
    presetInputs: { hookText: "60 seconds in this city" },
  },
  {
    id: "day-in-the-life",
    title: "Travel Day in the Life",
    summary: "Take people through one real travel day.",
    brief: "Document a single day on the road from wake-up to wind-down. Keep it honest and specific: the small moments read better than the highlights. Narrate or let the clips speak.",
    steps: ["Film from morning to night, little and often", "Keep the best 10 to 15 moments", "Add a simple voiceover or captions", "Close on how the day felt"],
    category: "vlog",
    difficulty: "hard",
    durationLabel: "vlog",
    hashtag: "#DayInTheLifeChallenge",
    icon: "clapperboard",
    templateId: "travel-vlog",
  },
  {
    id: "drone-lines",
    title: "Drone Lines",
    summary: "One clean aerial line where it's legal to fly.",
    brief: "Find a spot where drones are welcome and capture one confident aerial move: a reveal, a top-down, or a follow. Check the local rules first, then make the one shot count.",
    steps: ["Confirm it's legal and chill to fly", "Plan one move: reveal, top-down, or follow", "Fly it a few times for a clean take", "Cut a short hook around the line"],
    category: "drone",
    difficulty: "medium",
    durationLabel: "20s reel",
    hashtag: "#DroneLinesChallenge",
    icon: "send",
    templateId: "places-reel",
    presetInputs: { hookText: "Where you can actually fly a drone" },
  },
];

const DAY = 86400000;
/** @param {string | undefined} s */
const parseDay = (s) => {
  if (!s) return null;
  const t = Date.parse(`${s}T00:00:00Z`);
  return Number.isNaN(t) ? null : t;
};

/**
 * Resolve a challenge's live status. No dates → evergreen.
 * @param {Challenge} c
 * @param {number} now
 * @returns {{ state: "evergreen"|"upcoming"|"active"|"ended", label: string, endsInDays: number|null }}
 */
export const challengeStatus = (c, now) => {
  const start = parseDay(c?.startDate);
  const end = parseDay(c?.endDate);
  if (!start && !end) return { state: "evergreen", label: "Always open", endsInDays: null };
  if (start && now < start) {
    const inDays = Math.ceil((start - now) / DAY);
    return { state: "upcoming", label: inDays <= 1 ? "Starts tomorrow" : `Starts in ${inDays} days`, endsInDays: null };
  }
  if (end && now > end + DAY) return { state: "ended", label: "Ended", endsInDays: 0 };
  if (end) {
    const inDays = Math.max(0, Math.ceil((end - now) / DAY));
    return { state: "active", label: inDays <= 0 ? "Ends today" : inDays === 1 ? "Ends tomorrow" : `Ends in ${inDays} days`, endsInDays: inDays };
  }
  return { state: "active", label: "Open now", endsInDays: null };
};

/**
 * A challenge as a workspace note: frontmatter carrying its id, the brief, and
 * its steps as an unchecked list.
 * @param {Challenge} c
 */
export const briefMarkdown = (c) => {
  const steps = (c.steps || []).map((s) => `- [ ] ${s}`).join("\n");
  return `---\ntitle: "${c.title}"\nmetadata: {"challengeId":"${c.id}"}\n---\n\n# ${c.title}\n\n${c.brief}\n\n## Steps\n\n${steps}\n\nShare it with ${c.hashtag}\n`;
};
