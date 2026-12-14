/**
 * The studio's built-in template documents, each a module shaped like its
 * folder in the workspace, so editing one is a plain copy.
 */

import coverBigTitle from "./templates/cover-big-title.js";
import itemMagazine from "./templates/item-magazine.js";
import itemChecklist from "./templates/item-checklist.js";
import itemPolaroid from "./templates/item-polaroid.js";
import ctaStandard from "./templates/cta-standard.js";
import coverPolaroidFan from "./templates/cover-polaroid-fan.js";
import coverEditorial from "./templates/cover-editorial.js";
import coverEditorialSoft from "./templates/cover-editorial-soft.js";
import itemEditorialSoft from "./templates/item-editorial-soft.js";
import ctaEditorialSoft from "./templates/cta-editorial-soft.js";
import coverStudio from "./templates/cover-studio.js";
import itemStudio from "./templates/item-studio.js";
import itemStudioCombo from "./templates/item-studio-combo.js";
import ctaStudio from "./templates/cta-studio.js";
import coverViralDark from "./templates/cover-viral-dark.js";
import coverBoldHighlight from "./templates/cover-bold-highlight.js";
import itemHook from "./templates/item-hook.js";
import itemFeature from "./templates/item-feature.js";
import itemTip from "./templates/item-tip.js";
import itemTipSolo from "./templates/item-tip-solo.js";
import itemTipCombo from "./templates/item-tip-combo.js";
import coverSplitPanel from "./templates/cover-split-panel.js";
import coverMinimalPills from "./templates/cover-minimal-pills.js";
import coverScrapbook from "./templates/cover-scrapbook.js";
import ctaCollab from "./templates/cta-collab.js";
import ctaFollow from "./templates/cta-follow.js";
import ctaSave from "./templates/cta-save.js";
import instagramStory from "./templates/instagram-story.js";
import quoteCardImage from "./templates/quote-card-image.js";
import listicle from "./templates/listicle.js";
import polaroid from "./templates/polaroid.js";
import tips from "./templates/tips.js";
import placesReel from "./templates/places-reel.js";
import placesList from "./templates/places-list.js";
import travelVlog from "./templates/travel-vlog.js";

/** @import { TemplateModule } from "../types.ts" */

/** @type {TemplateModule[]} */
export default [
  coverBigTitle, coverBoldHighlight, coverPolaroidFan, coverEditorial, coverEditorialSoft, coverStudio, coverViralDark,
  coverSplitPanel, coverMinimalPills, coverScrapbook,
  itemMagazine, itemEditorialSoft, itemStudio, itemStudioCombo, itemTip, itemTipSolo, itemTipCombo, itemFeature, itemHook, itemPolaroid, itemChecklist,
  ctaStandard, ctaEditorialSoft, ctaStudio, ctaCollab, ctaFollow, ctaSave,
  instagramStory, quoteCardImage,
  listicle, polaroid, tips,
  placesReel, placesList, travelVlog,
];
