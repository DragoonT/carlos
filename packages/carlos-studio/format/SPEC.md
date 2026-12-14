# Creators scene format: `studio/0.1`

The canonical, versioned document format for the studio. This is the **target** spec
the engine refactor builds toward; it supersedes the informal `studio/0.1` (see
`../docs/ASSESSMENT.md`). Guiding principle: **one consistent shape**: no legacy dual-paths, no
mixed conventions. Back-compat is explicitly out of scope; a one-shot converter brings existing
projects across (best-effort), then the legacy code is deleted.

Status: DRAFT (spec-first; the engine + JSON Schema + validator implement it).

## 1. Versioning & evolution

- **Top-level semver string**: `"version": "studio/0.1"` (MAJOR.MINOR). MAJOR = breaking shape
  change; MINOR = additive/optional fields. The engine refuses to load a MAJOR it doesn't know.
- **No runtime migration framework.** We evolve by re-converting with a throwaway script when
  needed, not by carrying ordered upgraders. (We are free to break and re-convert; see the
  no-back-compat decision.)
- **Extensions (glTF-style)**: a top-level `"extensions": { "<vendor>:<name>": {...} }` object for
  additive, namespaced features that must not change the core shape. Unknown extension keys are
  preserved on read/write and ignored by renderers that don't understand them. Use this for
  experimental clip data, integrations, etc., instead of inventing new top-level fields.

## 2. Project (folder layout)

A project is a folder `media/<slug>/`:

```
media/<slug>/
  project.json     metadata
  scene.json       the document (1+ scenes: single for video/image, many for carousel): see §3
  assets/          project-local media library
  renders/<id>/    output.* + cover.jpg + meta.json
```

> Note: v3 collapses v2's `timeline.json` (video/image) and `pages.json` (carousel) into one
> `scene.json` whose `scenes[]` always holds 1+ scenes. `kind` distinguishes single-output
> (`video`/`image`) from multi-page (`carousel`). This removes the "which file?" branch.

### `project.json`

```jsonc
{
  "version": "studio/0.1",
  "slug": "spring-launch",          // stable id == folder name
  "name": "Spring Launch",
  "kind": "video" | "image" | "carousel" | "audio",
  "caption": "",                    // optional
  "templateId": "carousels/tips",   // optional provenance
  "templateInputs": {},             // optional
  "experimentId": null,             // optional A/B linkage
  "variant": null,
  "coverMs": 0,                     // frame time used for cover.jpg
  "createdAt": "ISO",
  "updatedAt": "ISO",
  "extensions": {}
}
```

### Carousel fields (`kind: "carousel"`)

A carousel keeps its shape and caption on the project, and its slides in
`pages.json` (one page per slide). Its fields are **top-level**, not under
`extensions`:

```jsonc
// project.json
{
  "version": "studio/0.1",
  "slug": "spring-places",
  "name": "Spring places",
  "kind": "carousel",
  "shape": "1:1" | "4:5",           // the slide canvas
  "caption": "",                    // the post caption
  "createdAt": "ISO",
  "updatedAt": "ISO"
}
```

```jsonc
// pages.json: the pages carry their reference and framing on the page
[
  {
    "format": "studio/0.1",
    "meta": { "width": 1080, "height": 1350 },   // the shape's canvas
    "layers": [ /* ... */ ],
    "source": { "library": "<hash>" } | { "project": "<path>" },
    "crop": { "x": 0, "y": 0, "w": 1, "h": 1 },  // normalized to the source
    "alt": "",                                   // accessible text
    "cover": true                                // one slide may be the cover
  }
]
```

`source` names a library asset by its content hash, or an Image or Video
project by its path. Other `source` fields (`url`, `name`, `kind`, `ext`,
`width`, `height`) are hints a reader may keep. Anything else on the project or
a page, including other `extensions`, is preserved on read and write.

The first Carousel (0.1.0) wrote `shape` under `extensions["carlos:carousel"]`
and each page's `source`, `crop`, `alt` and `cover` under the same extension;
readers accept that form, and writers emit the top-level fields.

## 2b. Audio fields (`kind: "audio"`)

An audio project keeps its sound in `timeline.json`, not `scene.json`: a scene whose
`meta` has a `duration` in ms and, when it is known, a `sampleRate`, and whose layers are
all `audio` clips. It has no canvas, so `meta.width`, `meta.height` and `meta.fps` are
absent (and the validator accepts that for an audio timeline).

```jsonc
// project.json
{
  "version": "studio/0.1",
  "slug": "voice-over",
  "name": "Voice over",
  "kind": "audio",
  "createdAt": "ISO",
  "updatedAt": "ISO"
}
```

```jsonc
// timeline.json
{
  "format": "studio/0.1",
  "meta": { "duration": 6000, "sampleRate": 48000 },
  "layers": [
    {
      "id": "clip-1",
      "type": "audio",
      "src": "file:///Music/Projects/voice-over/recording.webm",
      "start": 0,
      "duration": 6000,
      "trimStart": 0,
      "gain": 1,
      "fadeIn": 0,
      "fadeOut": 0
    }
  ],
  "extensions": {
    "carlos:audio": {
      "cuts": [{ "start": 1200, "end": 1600 }],
      "noise": { "on": false, "strength": 0.5 }
    }
  }
}
```

`cuts` are the ranges of the timeline removed, in ms and half-open (`start <= t < end`);
overlapping or touching cuts are merged before use. `noise` is the reduction switch and
its strength, 0 to 1. Both live under `extensions["carlos:audio"]` because they are an
app's additive fields, not a change to the core scene shape (the Carousel's own fields
are top-level only because §2b of its shape says so). A reader preserves anything else
the project or timeline carries.

## 3. Scene document: `scene.json`

```jsonc
{
  "version": "studio/0.1",
  "scenes": [ Scene, Scene, ... ],  // always 1+ ; single-output (video/image) uses scenes[0]
  "extensions": {}
}
```

### Scene

```jsonc
{
  "meta": {
    "width": 1080, "height": 1920,  // canvas px
    "fps": 30,                       // frames/sec (1 for stills)
    "duration": 6000,               // ms
    "background": "#0a0a0a",         // fallback fill
    "mediaSlots": [ { "id": "bg1" } ],          // optional template slots
    "mediaBindings": { "bg1": "assets/x.mp4" }  // optional slot → asset
  },
  "layers": [ Layer, ... ],         // flat, render order = back→front
  "markers": [ { "id": "m-1a2b3c", "ms": 1200, "label": "Beat" } ],  // optional ruler flags
  "extensions": {}
}
```

## 4. Layers (clips)

Every visual/audio element is a **layer** in the flat `layers[]` array; **array order is render
order** (index 0 = back). Shared base:

```jsonc
{
  "id": "l-ab12cd",        // unique within scene
  "type": "...",           // see catalog §5
  "start": 0,              // ms (onset)
  "duration": 6000,        // ms (audio uses in/out instead)
  "opacity": 1,            // 0–1
  "rotation": 0,           // degrees, about the box center
  "parentId": null,        // group membership
  "hidden": false,
  "locked": false,         // no canvas hit, drag or nudge; a locked group locks its children
  "name": null,            // user label
  "role": null,            // semantic slot: "branding" | "title-reminder" | ...
  "box": { "x": 0.5, "y": 0.5, "w": 0.8, "h": 0.4, "anchor": "center" },  // §6
  "fit": "cover",          // "cover" | "contain" | "blur-pad"  (media layers)
  "filters": [ { "id": "blur", "params": { "px": 4 } } ],     // §7
  "animations": [ { "presetId": "fade-in", "range": "in", "params": {} } ], // §8
  "extensions": {}
}
```

> **v3 change: one geometry model.** All position/size is the normalized `box` (§6). v2's mixed
> `x/y` + `boxW/boxH` + per-type px forms are removed; `fit` is a single shared concept across
> `image`/`video`/`gif`/`nested-scene`.

## 5. Clip type catalog

| `type` | Purpose | Key fields (beyond base) |
|---|---|---|
| `color-bg` | solid / gradient fill | `color` \| `gradient {from,to,angle}` |
| `image` | still image (was `image-pan`) | `src`, `pan {from,to}` (optional Ken-Burns: `{scale,x,y}`), `mirror`, `slot`, `cornerRadius` (px; rounds a covering image) |
| `gif` | animated gif | `src`, `mirror`, `slot` |
| `video` | video segment (was `video-clip`) | `src`, `in`, `out`, `loop`("forward"\|"boomerang"), `speed`, `mirror`, `blurPadRadius`, `slot` |
| `text` | styled text (was `text-overlay`) | `text`, `spans[]`, `font`, `fontWeight`, `fontSize`, `color`, `align`, `box.w` (wrap width), styling (`stroke*`, `bg*`, `letterSpacing`), `highlightColor`, `autoFit` (`{ maxLines, minSize, sizes? }`: steps down through `sizes`, else shrinks toward `minSize`, until the text fits `maxLines` at `box.w`, then ends the last line with an ellipsis), `textTransform` (`none` \| `uppercase` \| `lowercase`, applied to `text` and every span before layout), `lineHeight` (the distance between baselines as a multiple of the size, 1.15 when unset) |
| `captions` | word-timed captions | `cues[] {start,end,words[{text,start,end,emph?}]}`, `preset`, `animationStyle`, type styling, `source` |
| `shape` | shape/icon (was `solid`) | `shape`, `icon`, `color`, `shadow*` |
| `group` | organizational container (not rendered) | `collapsed` |
| `scene` | nested sub-composition / PiP (was `nested-scene`) | `scene { meta, layers }` |
| `lottie` | Lottie overlay (motion graphics) | `src` (lottie json), `box`/`fit`/`scale`/`mirror`, `loop`. Rendered via lottie-web's SVG renderer rasterized to per-frame bitmaps (`render/lottie.js`); falls back to a placeholder if rasterization fails. |
| `audio` | audio track (was `audio-track`) | `src`, `in`, `out`, `gain`, `fadeIn`, `fadeOut`, `muted` (no `box`) |

> Renames vs v2 (`image-pan→image`, `video-clip→video`, `text-overlay→text`, `solid→shape`,
> `nested-scene→scene`, `audio-track→audio`) are applied by the one-shot converter. Renderers key
> off `type`; the registry (`clips/registry.js`) owns per-type `defaults`, `validate`, `geometry`,
> and `render`.

## 6. Geometry (`box`): single model

```jsonc
"box": { "x": 0.5, "y": 0.5, "w": 0.8, "h": 0.4, "anchor": "center" }
```

- All values **normalized 0–1** relative to the scene canvas. `x,y` is the anchor point; `w,h` the
  box size. `anchor` ∈ `top-left|top|top-right|left|center|right|bottom-left|bottom|bottom-right`.
- `fit` decides how media fills the box: `cover` (crop), `contain` (letterbox), `blur-pad` (blurred
  fill behind contain). One shared helper implements all three for `image`/`video`/`gif`.
- Text uses `box.x`/`box.y` for placement + `box.w` (fraction of canvas width) for wrap; `box.h` is ignored (content-sized). The anchor's vertical part places the block of lines: a `top` anchor puts its first line's top at `y`, a `bottom` anchor its last line's bottom, so a text anchored at its bottom grows up as it wraps; any other anchor centers the block on `y`.

## 7. Filters

`filters: [ { "id": "<name>", "params": {...} } ]` on a layer (or scene-global). Registry:
`filters/registry.js` (grayscale, sepia, invert, hue-rotate, brightness, contrast, saturate,
blur, sharpen) → CSS filter functions.

## 8. Animations

`animations: [ { "presetId", "range", "params" } ]` per layer. `range` ∈ `in | out | ambient |
{start,duration}`. Presets in `animations/registry.js` (fade/slide/scale/bounce/pulse/float/
rotate/typewriter/wipe/ken-burns); each maps `progress(0–1) → {opacity,scale,dx,dy,rotation,
textReveal,clipInset}` composed by `animations/compose.js`.

> Transitions and legacy `fadeIn/fadeOut` are **not** separate concepts. They are authored directly
> as `animations` entries; the v2 transition-normalization and fade-shim passes are deleted (the
> converter expands old data into `animations` once).

## 8b. Keyframes (1.0)

Per-property animation tracks for fine control (the AE/CapCut model). **Layered with presets**:
keyframes animate the layer's *base* property over time; preset `animations[]` apply relative
deltas on top. All fields additive/optional.

```jsonc
"keyframes": [
  { "prop": "opacity", "channel": [ { "t": 0, "value": 0, "easing": "easeOut" }, { "t": 500, "value": 1 } ] },
  { "prop": "scale",   "channel": [ { "t": 0, "value": 0.8, "bezier": [0.2,0,0.2,1] }, { "t": 600, "value": 1 } ] }
]
```
- `prop` is one of two spaces (`animations/keyframes.js`):
  - **base** (absolute, SET the property): `x | y | w | h` (box) `| opacity | rotation | scale |
    volume | speed`, or a param path `effects[i].<param>` / `filters[i].<param>`. Resolved by
    `sampleKeyframes()` and read by the renderer/audio/video as the layer's base value at `t`.
  - **override** (relative, layered on top via `composeOverrides`): `opacity | scale` (multiply),
    `dx | dy` (px offset), `rotation` (added), `textReveal` (min). These merge into the same
    AnimationOverrides object presets produce, so authored override-channels animate live in
    preview AND export with **no renderer change** (`opacity`/`scale` overlap both spaces; on a
    default base of 1 they read as absolute).
- `channel[]` is keyframes by `t` (**ms relative to clip start**, non-decreasing); each `{t, value,
  easing?, bezier?[x1,y1,x2,y2]}`. Segments interpolate with the keyframe's `easing` name (see
  `animations/easing.js`) or a cubic-`bezier`. Speed-ramping = a `speed` channel on a `video` layer.
- Presets can "bake to keyframes" for editing (`bakePresetToKeyframes` → override-space channels).

## 8c. Blend & masks (1.0)

- `"blend"`: a CSS composite op (`normal | multiply | screen | overlay | darken | lighten |
  color-dodge | color-burn | hard-light | soft-light | difference | exclusion | hue | saturation |
  color | luminosity`): native Canvas2D `globalCompositeOperation`.
- `"mask": { "type": "alpha"|"luma"|"shape", "source"?: <layerId>, "shape"?: {...}, "invert"?: bool }`
  : track-matte (another layer's alpha/luma masks this one) or a vector shape mask. `source` must
  resolve to a layer in the same scene.

## 8d. Effects (GL) (1.0)

`"effects": [ { "id": "<name>", "params": {...} } ]`: GPU effects run by the WebGL2 pass
(`render/gl.js`), on a layer (isolated offscreen) or scene-wide (`scene.effects`). Distinct from the
cheap CSS `filters[]`. Effect params are keyframe-able via `effects[i].<param>`. Unknown ids are
skipped (additive). Implemented (`EFFECT_IDS`):
- `color-grade`: `exposure, brightness, contrast, saturation, temperature, tint, vibrance`
- `chroma-key`: `keyR, keyG, keyB, similarity, smoothness, spill` (green-screen)
- `vignette`: `amount, radius, softness`
- `grain`: `amount, seed` (seed auto-varies by frame time when unset)
- `duotone`: `darkR/G/B, lightR/G/B, amount`
- `sharpen`: `amount`

Effects run as a ping-pong shader chain; the result is drawn back to the Canvas2D target so
**preview == export** holds. WebGL2-unavailable → effects are skipped (no crash).

## 8e. Beat grid (1.0)

Scene-level `"beatGrid": { "bpm": 120, "beats": [ <ms>, ... ] }`: produced by beat detection on
the mixdown (`lib/beat-detect.js`). Authoring aid only (snap cuts/keyframes to beats); the renderer
ignores it.

## 9. Assets

Layers reference media by `src` (a `file://`/`assets/…`/`https://` URI, or for images a path the
app serves such as `/assets/place-images/x.jpg`) or indirectly by `slot` (resolved via
`meta.mediaBindings[slot]` at load). An app-served path renders only where that app serves it: the
editor and a render in the same app, not a paired device or the headless CLI. The project asset library lives under
`assets/`; entries carry `{uri,hash,ext,kind,mime,poster?,duration?,width?,height?}`.

## 10. Renders

`renders/<timestampId>/`: `output.mp4` | `output.{png,jpg,webp}`, `cover.jpg`, and `meta.json`
`{ id, createdAt, duration, frameCount, size, mimeType }`. The renderer (`render/index.js`,
Canvas2D + WebCodecs) is the **same code path** for editor preview and export; do not fork it.

## 11. Validation

`format/validate.js` (schema in `format/schema/`, JSON Schema draft 2020-12) validates a scene on
every `engine.save`. Checks: required base fields, known `type`, normalized `box` ranges, time
sanity (`start≥0`, `duration>0`, audio `out>in`), valid `presetId`/`filter.id`, unique layer
`id`s, `parentId` resolves to a `group`, every marker has a string `id` and a non-negative `ms`, and template markup has the shape §12 gives it. Invalid scenes are rejected before they reach disk.

## 12. Templates

A template is a studio project with markup, filled from data into a plain project. It belongs to a
**kind**: the variables every template of the kind reads, and the outputs each one makes (a feed
carousel and a story, say). Any template of a kind can stand in for another, since all of them read
the same data. Markup is additive: a scene without it is a template with nothing to fill.

### Document

```
media/_templates/<id>/
  template.json        { id, kind, name, description?, tags?, defaults?, updatedAt? }
  <output>/            one studio project per kind output: project.json, timeline.json or pages.json, assets/
```

An id is lowercase words joined by dashes, with at most one `/` (`agenda/classic`). A carousel
output keeps its pages in `pages.json`; an image or a video output keeps its one scene in
`timeline.json`. `defaults` holds the template's own values, such as its accent color: a value
the data leaves blank, and the kind gives no default for, reads the template's default. A kind
output marked `preview`, such as a video's poster, is drawn for the template's previews and never
made into a project.

### Paths and placeholders

- A **path** names a value in the data: `heading`, `items.0.name`, `$page`. `a||b` takes the first
  value that is not blank (blank is undefined, null, whitespace or an empty list; `0` and `false`
  are values).
- An **expression** is a path followed by filters: `{n|pad:2}`, `{handle|bare|upper}`. Filters:
  `upper`, `lower`, `pad:N`, `at` (adds one `@`), `bare` (drops leading `@`), `prefix:'s'` and
  `suffix:'s'` (only when the value is not blank), `default:'s'`, `darken:F` (a hex color mixed
  toward black by F, 0 to 1), `len` (a list's items or a text's characters), `lines` (a text's
  lines), `first` and `last` (of a list), `mod:N` and `plus:N` (numbers only).
- A **placeholder** is an expression in braces inside `text` or `spans[].text`. `{{` writes `{`.
  A placeholder whose path names nothing stays as typed, so a typo shows, except in an empty clone
  (see `min`). A blank value, an object or a list writes nothing. Braces around anything that is not
  an expression stay as typed.
- A **condition** is a term or a list of terms that must all hold. A term is `expression`,
  `!expression`, or `expression OP literal` with OP one of `=`, `!=` (text compared) and `>`, `<`,
  `>=`, `<=` (numbers compared; a blank value holds none of them): `title|len>14`, `$i|mod:2=1`.
  A term without an operator holds when its value is not blank, `false` or `0`.

### Counters

| Counter | In scope | Value |
|---|---|---|
| `$i` | a repeat's clone, a repeated page | position in its repeat, from 0 |
| `$n` | a repeat's clone, a repeated page | position in the whole list, from 1; a repeat over the list its page repeats continues the page's numbering |
| `$total` | everywhere | length of the list the page or its first repeat runs over, else 0 |
| `$rest` | everywhere | items of that list after the last one shown here, else 0 |
| `$empty` | a repeat's clone | the clone is past the list's end, there because of `min` |
| `$page`, `$pages` | layers | this page's number and the output's page count |
| `$first`, `$last` | layers | this is the output's first or last page |
| `$single`, `$multi` | pages and layers | the output has one, or more than one, page without `showIf` |

A page `showIf` cannot read `$page`, `$pages`, `$first` or `$last`: they count the pages it decides.

### Markup

| Field | On | Shape |
|---|---|---|
| `showIf` | layer, group (hides its children), page | a condition |
| `when` | layer, group, `meta` | `[{ "if": <condition>, "set": { "<prop.path>": value } }]`: each rule whose condition holds sets its props, in order, before the binds. A text value is filled as text, so it may hold placeholders. |
| `bind` | layer, group, `meta` | `{ "<prop.path>": "<expression>" \| { path, map, fallback } }`. A blank result keeps the authored value, so an authored `src` is the fallback photo. A value takes the type of the value it replaces. `id`, `type`, `parentId`, `bind`, `showIf`, `when`, `repeat`, `keep` and `highlight` cannot be bound or set. |
| `repeat` | group, or a layer outside a repeated group | `{ over, as = "item", min?, max?, place }`: one clone per item of `over`, a path or a chain (`photos\|\|photoUri`, where a single value is a list of one). An item's fields are in scope bare and under `as`. A repeat's own `showIf` is read once, before it repeats. `max` caps the clones; `min` adds empty clones up to it, whose item is null and `$empty` true, so a photo slot still draws its placeholder. In an empty clone a path through the alias (`print.photoUri`) reads nothing, while a bare field name may read the page's own value of that name, so a repeat with `min` reads its fields through the alias. |
| `repeat.place` | | One of: `{ step: { x, y }, columns? }` moves each clone one step on (in rows of `columns` when set); `{ slots: [{ dx, dy, rotation? }] }` puts clone i at slot i, turned to its rotation, with no more clones than slots; `{ spread: { axis = "y", from, to, at = 0.5 } }` splits the band from `from` to `to` into one part per clone and puts clone i at `at` of part i, so the row is authored at `from`. A layer that flows in a stack needs no `place`. |
| `repeat.time` | | `"sequence"` starts each clone (a group's: its block) where the one before ends, less the crossfade that ends it. `"split"` cuts one layer's span into a part per clone, each but the last lengthened by its crossfade. Only a `transitionOut` of type `crossfade` overlaps. The first clone drops its `transitionIn` and the last its `transitionOut`, and a video that played its whole span plays its whole part. A repeat in time needs no `place`. |
| `cycle` | a layer in a repeat | `{ "<prop.path>": [values] }`: clone `$i` takes value `$i` modulo the list |
| `at` | a layer in a repeat | `{ "<i>": { "<prop.path>": value } }`: set for the clone at index i; a negative index counts from the end |
| `highlight` | text | a list of rules made into the text's spans. `{ match: "<expression>", first?, perLine?, caseSensitive?, style, set?, if? }` styles each occurrence of the value (the first only, or the first of each line; case-insensitive unless `caseSensitive`). `{ lines: "first" \| "last" \| "rest" \| [i], style, set?, if? }` styles whole lines. Style values are filled as text (`{ color: "{accent}" }`), later rules win where they overlap, and a rule that styles something sets its `set` props on the text. A text whose `spans` are bound keeps them. |
| `stack` | group | `{ y, anchor = "top" }`: the group's `flow` children are laid out top to bottom in layer order, from `y` by the anchor: `top`, `center`, `bottom`, or a child's id, whose center then sits at `y`. |
| `flow` | layer | `{ before?, after?, height?, wrap?, charWidth = 0.55, leading? }`: how the layer measures, and in a stack how it flows. A text's height is its estimated lines times its size and leading (its `lineHeight` unless `leading` is set): the text wrapped at word boundaries at `wrap` or its box width (0 for its explicit lines only), each character `charWidth` of its size, stepped down its `autoFit` sizes as the renderer steps and held to its `maxLines`; anything else takes its box height, and `height` sets it outright. In a stack the gap to the next child is this `after` plus its `before`, in pixels, and a child without `flow`, or one dropped as empty, takes no room. Outside a stack, `flow` only tells layers attached to this one how tall it is. |
| `attach` | layer | `{ to: "<id>", edge = "center", offset = 0, from = "center" }`: after stacks, the layer's `from` edge (top, center or bottom) goes to the target's `edge` plus `offset`, a fraction of the canvas height. A layer attached to a repeated layer must be in the same repeat, and follows its own clone. |
| `keep` | layer, group | `true` keeps what the fill would drop: a group that carries markup (it dissolves into its children otherwise), or a text or media layer that fills empty. A kept repeated group's `name` is filled as text (`{$n}. {name}`), or numbered when it has no placeholder. |
| page `repeat` | carousel page | `{ over, per = 1, balance = true }`: one page per `per` items. Balanced pages differ by one item at most, the longer first. An empty list still makes one page. |
| page `template` | a page with no layers | `{ id, inputs?, output? }`: the page stands for the first page of another template's output (its first output by default). `id` may hold placeholders (`{coverStyle}`), so the data picks the design. `inputs` is the path of an object, or `{ "<input>": "<expression>" }`. The referenced template fills from those inputs over its kind's defaults (its kind's `prepare` does not run), and the page takes its meta. The filled page records `template: { id, inputs }`, as a design-made page does. On a page with layers, `template` only records where the page came from. |

Heights are estimates (`templates/measure.js`: characters per line from the font size), so a layout
comes out the same in node and in a browser. A text that fits its lines with `autoFit` may end a
few pixels off its estimate.

**Scene time.** `meta.when` and `meta.bind` may set the scene's `duration` (and `fps`, `mediaSlots`
or anything else in `meta`). When the duration moves, a layer that spans the whole scene stretches
to the new one, a layer that ends at the end keeps its distance from it, and a video or audio clip
that played its whole span plays the new one. Everything else keeps its time, and a layer's own
binds still win.

### Fill

The fill is pure and synchronous. Data is the inputs with the kind's defaults under them (a blank
input counts as missing, and a variable with no default is there, blank: an empty list, false,
null for `json`, else empty text), plus what the kind's `derive` computes (synchronous, so it runs
for a referenced page too) and what its `prepare` computes, with the template's own
`defaults` under what is still blank. Then, per output:

1. Page repeats expand, page conditions run, and `maxPages` caps what is left.
2. Per page: `meta.when` and `meta.bind`, layers pinned to a moved duration, then each layer's
   condition, repeat, `when`, binds, `cycle`/`at`, placeholders and highlights, and a repeat's
   clones placed in time. A page that references a template is filled from it instead, up to 4
   references deep; one that cannot be resolved stays a blank page, with a warning.
3. A text that fills blank is dropped, and so is a media layer with no `src`, no `slot` and no
   `placeholder`, unless the layer is marked `keep`.
4. Stacks lay out their flow, then attached layers move to their targets.
5. A group that carried markup dissolves unless kept; a group left with no children goes.
6. Markup is stripped. What remains is a plain studio/0.1 scene.

A layer keeps its template id and a clone becomes `<id>~<i>`, with its `parentId` and mask source
following, so refilling a project diffs layer by layer. A carousel output that fills to one page
becomes an image.
