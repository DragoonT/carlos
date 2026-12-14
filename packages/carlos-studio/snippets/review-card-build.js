import { pickColorFromName } from "../lib/color-hash.js";

/**
 * Build a Google-screenshot-style review card as a composite of layers.
 * Returns clip partials (no ids): caller assigns ids.
 *
 * Layout (top-down inside the card):
 *   • avatar circle + initial
 *   • name (top row, right of avatar)
 *   • meta line: "Local Guide · X reviews · Y photos" (under name)
 *   • stars row + time-ago + optional NEW badge (under avatar block)
 *   • body text (multi-line, left-aligned)
 *
 * All layers in a card share start/duration so they animate as one unit.
 *
 * @param {{
 *   startMs: number,
 *   durationMs: number,
 *   meta: { width: number, height: number },
 *   review: {
 *     name?: string,
 *     initial?: string,
 *     avatarColor?: string,
 *     isLocalGuide?: boolean,
 *     reviewCount?: number,
 *     photoCount?: number,
 *     rating?: number,
 *     timeAgo?: string,
 *     isNew?: boolean,
 *     text?: string,
 *   },
 *   placement?: "center" | "upper" | "lower" | "top" | "bottom" | "sky",
 *   size?: "solo" | "paired",
 *   animations?: any[],
 * }} args
 * @returns {Array<object>}
 */
export const buildReviewCard = ({
  startMs,
  durationMs,
  meta,
  review = {},
  placement = "center",
  size = "solo",
  animations,
}) => {
  const isPaired = size === "paired";
  const cardW = isPaired ? 660 : 800;
  const padding = isPaired ? 26 : 34;

  const avatarSize = isPaired ? 44 : 56;
  const avatarInitialPt = isPaired ? 22 : 28;
  const namePt = isPaired ? 22 : 28;
  const metaPt = isPaired ? 15 : 19;
  const starSize = isPaired ? 20 : 26;
  const starGap = isPaired ? 4 : 6;
  const timeAgoPt = isPaired ? 15 : 19;
  const bodyPt = isPaired ? 20 : 27;

  const bodyMaxWidth = cardW - padding * 2;
  const bodyLineH = Math.round(bodyPt * 1.4);
  const bodyText = review.text || "";
  const explicitLines = bodyText.split("\n").length;
  const wrapLines = Math.max(1, Math.ceil((bodyText.length * bodyPt * 0.52) / bodyMaxWidth));
  const bodyLines = bodyText ? Math.max(explicitLines, wrapLines) : 0;

  const headerH = avatarSize;
  const starsGap = isPaired ? 14 : 18;
  const bodyGap = isPaired ? 14 : 18;
  const bodyH = bodyLines * bodyLineH;
  const cardH = padding + headerH + starsGap + starSize + (bodyLines ? bodyGap + bodyH : 0) + padding;

  const cy =
    placement === "sky" ? Math.round(meta.height * 0.17) :
    placement === "top" ? Math.round(meta.height * 0.30) :
    placement === "upper" ? Math.round(meta.height * 0.40) :
    placement === "lower" ? Math.round(meta.height * 0.58) :
    placement === "bottom" ? Math.round(meta.height * 0.72) :
    Math.round(meta.height * 0.5);
  const cx = Math.round(meta.width / 2);

  const cardLeft = cx - cardW / 2;
  const cardTop = cy - cardH / 2;

  const avatarCx = cardLeft + padding + avatarSize / 2;
  const avatarCy = cardTop + padding + avatarSize / 2;

  const headerLeft = avatarCx + avatarSize / 2 + 16;
  const nameCy = avatarCy - metaPt * 0.55 - 1;
  const metaCy = avatarCy + namePt * 0.55 - 1;

  const starsRowCy = cardTop + padding + headerH + starsGap + starSize / 2;
  const starsLeft = cardLeft + padding;
  const timeAgoLeft = starsLeft + 5 * (starSize + starGap) + 14;

  const bodyTop = starsRowCy + starSize / 2 + bodyGap;

  const cardAnims = animations ?? [
    { presetId: "slide-in-up", range: "in", params: { duration: 320, distance: 64 } },
    { presetId: "fade-out", range: "out", params: { duration: 220 } },
  ];

  const NAME_COLOR = "#202124";
  const META_COLOR = "#5f6368";
  const BODY_COLOR = "#3c4043";
  const STAR_ON = "#f5a623";
  const STAR_OFF = "#dadce0";

  const layers = [];

  layers.push({
    type: "shape", shape: "rect", start: startMs, duration: durationMs,
    x: cx, y: cy, width: cardW, height: cardH,
    color: "#ffffff", cornerRadius: 18, rotation: 0, opacity: 1,
    shadowColor: "rgba(0,0,0,0.18)", shadowBlur: 28, shadowOffsetX: 0, shadowOffsetY: 10,
    animations: cardAnims,
  });

  layers.push({
    type: "shape", shape: "ellipse", start: startMs, duration: durationMs,
    x: avatarCx, y: avatarCy, width: avatarSize, height: avatarSize,
    color: review.avatarColor || "#6b7280", rotation: 0, opacity: 1,
    animations: cardAnims,
  });

  if (review.initial)
    layers.push({
      type: "text", start: startMs, duration: durationMs, text: review.initial,
      x: avatarCx, y: avatarCy,
      fontFamily: "token:font.body|Roboto", fontWeight: 500, fontSize: avatarInitialPt,
      color: "#ffffff", align: "center", baseline: "middle", rotation: 0, opacity: 1,
      animations: cardAnims,
    });

  if (review.isLocalGuide) {
    const badgeSize = Math.round(avatarSize * 0.42);
    const badgeCx = avatarCx + avatarSize * 0.34;
    const badgeCy = avatarCy + avatarSize * 0.34;
    layers.push({
      type: "shape", shape: "ellipse", start: startMs, duration: durationMs,
      x: badgeCx, y: badgeCy, width: badgeSize + 4, height: badgeSize + 4,
      color: "#ffffff", rotation: 0, opacity: 1, animations: cardAnims,
    });
    layers.push({
      type: "shape", shape: "icon", icon: "star", start: startMs, duration: durationMs,
      x: badgeCx, y: badgeCy, width: badgeSize, height: badgeSize,
      color: STAR_ON, fill: "true", strokeWidth: 2, rotation: 0, opacity: 1,
      animations: cardAnims,
    });
  }

  layers.push({
    type: "shape", shape: "icon", icon: "ellipsis", start: startMs, duration: durationMs,
    x: cardLeft + cardW - padding - 8, y: cardTop + padding + 10,
    width: 26, height: 26, color: META_COLOR, fill: "true", strokeWidth: 2,
    rotation: 0, opacity: 1, animations: cardAnims,
  });

  if (review.name)
    layers.push({
      type: "text", start: startMs, duration: durationMs, text: review.name,
      x: headerLeft, y: nameCy,
      fontFamily: "token:font.body|Roboto", fontWeight: 500, fontSize: namePt,
      color: NAME_COLOR, align: "left", baseline: "middle", rotation: 0, opacity: 1,
      animations: cardAnims,
    });

  const metaParts = [];
  if (review.isLocalGuide) metaParts.push("Local Guide");
  if (review.reviewCount != null)
    metaParts.push(`${review.reviewCount} review${review.reviewCount === 1 ? "" : "s"}`);
  if (review.photoCount)
    metaParts.push(`${review.photoCount} photo${review.photoCount === 1 ? "" : "s"}`);
  const metaText = metaParts.join(" · ");

  if (metaText)
    layers.push({
      type: "text", start: startMs, duration: durationMs, text: metaText,
      x: headerLeft, y: metaCy,
      fontFamily: "token:font.body|Roboto", fontWeight: 400, fontSize: metaPt,
      color: META_COLOR, align: "left", baseline: "middle", rotation: 0, opacity: 1,
      animations: cardAnims,
    });

  const rating = Math.max(0, Math.min(5, Number(review.rating) || 0));
  for (let i = 0; i < 5; i++) {
    const filled = i < rating;
    layers.push({
      type: "shape", shape: "icon", icon: "star", start: startMs, duration: durationMs,
      x: starsLeft + starSize / 2 + i * (starSize + starGap), y: starsRowCy,
      width: starSize, height: starSize,
      color: filled ? STAR_ON : STAR_OFF, fill: "true", strokeWidth: 2,
      rotation: 0, opacity: 1, animations: cardAnims,
    });
  }

  if (review.timeAgo)
    layers.push({
      type: "text", start: startMs, duration: durationMs, text: review.timeAgo,
      x: timeAgoLeft, y: starsRowCy,
      fontFamily: "token:font.body|Roboto", fontWeight: 400, fontSize: timeAgoPt,
      color: META_COLOR, align: "left", baseline: "middle", rotation: 0, opacity: 1,
      animations: cardAnims,
    });

  if (review.text)
    layers.push({
      type: "text", start: startMs, duration: durationMs, text: review.text,
      x: cardLeft + padding, y: bodyTop + bodyH / 2,
      fontFamily: "token:font.body|Roboto", fontWeight: 400, fontSize: bodyPt, maxWidth: bodyMaxWidth,
      color: BODY_COLOR, align: "left", baseline: "middle", rotation: 0, opacity: 1,
      animations: cardAnims,
    });

  const W = meta.width, H = meta.height;
  return layers.map(({ x, y, width, height, maxWidth, ...rest }) => {
    if (x == null && y == null) return { ...rest };
    const box = /** @type {{ x: number, y: number, anchor: string, w?: number, h?: number }} */ ({ x: x / W, y: y / H, anchor: "center" });
    if (width != null) box.w = width / W;
    if (height != null) box.h = height / H;
    if (maxWidth != null) box.w = maxWidth / W;
    return { ...rest, box };
  });
};

/**
 * Deterministically pick an avatar background color for a display name.
 * Re-exported from the shared color-hash helper.
 *
 * @param {string} name
 * @returns {string}
 */
export const pickAvatarColor = (name) => pickColorFromName(name);

/**
 * Pull the first letter of a name as the avatar initial. Falls back to "?"
 * if the name is empty.
 *
 * @param {string} name
 * @returns {string}
 */
export const initialFor = (name) => {
  const trimmed = String(name || "").trim();
  return trimmed ? trimmed[0].toUpperCase() : "?";
};
