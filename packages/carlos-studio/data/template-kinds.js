/**
 * The studio's template kinds: the slide kinds a carousel's pages are made
 * of, the single-image cards, and the carousels.
 */
import { SLIDE_KINDS } from "./kinds/slides.js";
import { QUOTE_CARD, STORY_CARD } from "./kinds/cards.js";
import { LISTICLE } from "./kinds/listicle.js";
import { POLAROID } from "./kinds/polaroid.js";
import { TIPS } from "./kinds/tips.js";
import { PLACES_LIST, PLACES_REEL, TRAVEL_VLOG } from "./kinds/videos.js";

/** @import { TemplateKind } from "../types.ts" */

/** @type {TemplateKind[]} */
export default [...SLIDE_KINDS, STORY_CARD, QUOTE_CARD, LISTICLE, POLAROID, TIPS, PLACES_REEL, PLACES_LIST, TRAVEL_VLOG];
