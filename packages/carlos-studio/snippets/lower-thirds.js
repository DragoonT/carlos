export const nameRole = {
  id: "lower-name-role",
  name: "Name + role",
  category: "lower-third",
  icon: "user",
  description: "Two-line lower third: name + role.",
  build: (/** @type {{ playheadMs: number }} */ { playheadMs }) => [
    {
      type: "text",
      track: "text",
      start: playheadMs,
      duration: 4000,
      text: "Your Name",
      font: "800 56px Inter, system-ui, sans-serif",
      color: "#ffffff",
      box: { x: 0.5, y: 0.82, anchor: "center" },
      align: "center",
      animations: [
        { presetId: "slide-in-up", range: "in", params: { duration: 500, distance: 80, easing: "easeOutBack" } },
        { presetId: "fade-out", range: "out", params: { duration: 400 } },
      ],
    },
    {
      type: "text",
      track: "text",
      start: playheadMs + 150,
      duration: 3700,
      text: "Your role / company",
      font: "500 32px Inter, system-ui, sans-serif",
      color: "#FABD2F",
      box: { x: 0.5, y: 0.89, anchor: "center" },
      align: "center",
      animations: [
        { presetId: "slide-in-up", range: "in", params: { duration: 500, distance: 60 } },
        { presetId: "fade-out", range: "out", params: { duration: 400 } },
      ],
    },
  ],
};

export const caption = {
  id: "lower-caption",
  name: "Caption band",
  category: "lower-third",
  icon: "captions",
  description: "Single-line caption fading in/out.",
  build: (/** @type {{ playheadMs: number }} */ { playheadMs }) => [{
    type: "text",
    track: "text",
    start: playheadMs,
    duration: 3500,
    text: "Caption goes here",
    font: "500 36px Inter, system-ui, sans-serif",
    color: "#ffffff",
    box: { x: 0.5, y: 0.92, anchor: "center" },
    align: "center",
    animations: [
      { presetId: "fade-in", range: "in", params: { duration: 350 } },
      { presetId: "fade-out", range: "out", params: { duration: 350 } },
    ],
  }],
};

export default [nameRole, caption];
