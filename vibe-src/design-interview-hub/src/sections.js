import { C } from "./hub-ui.js";

// Same shape as the reference hub: sections are grouped into colored buckets.
export const BUCKET_ORDER = ["Prepare", "Rubric", "Evaluate"];
export const BUCKET_COLOR = { Prepare: C.blue, Rubric: C.indigo, Evaluate: C.teal };
// Illustrations use only the section's own color: the color itself plus a lighter shade of the same hue.
const lighten = (hex, amount) => {
  const n = parseInt(hex.slice(1), 16), mix = (c) => Math.round(c + (255 - c) * amount);
  return "#" + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => mix(c).toString(16).padStart(2, "0")).join("");
};
export const ILLO_PAIR = Object.fromEntries(Object.entries(BUCKET_COLOR).map(([b, col]) => [b, [col, lighten(col, 0.4)]]));
export const BUCKET_ILLO = { Prepare: "orbit", Rubric: "blocks", Evaluate: "lens" };
export const BUCKET_DESC = {
  Prepare: "Pick the round and focus areas. Get the questions and the bar for the level.",
  Rubric: "What each level expects, and how two levels differ.",
  Evaluate: "Write the review after the session, with your own Claude.",
};

export const SECTIONS = [
  { id: "guide", label: "Interview guide", bucket: "Prepare", icon: "compass", illo: "checklist", built: true,
    desc: "What to ask, and the bar for the level.",
    intro: "Choose the track, level and round. Then pick the focus areas you were assigned to get the questions and the bar for each." },
  { id: "levels", label: "Level expectations", bucket: "Rubric", icon: "ruler", illo: "bars", built: true,
    desc: "What every level expects, across skills and leadership capabilities.",
    intro: "See what a level expects across skills and leadership capabilities, or compare two levels to decide where a candidate lands." },
  { id: "review", label: "Review writer", bucket: "Evaluate", icon: "badgecheck", illo: "stream", built: true,
    desc: "Install the skill, then start a review with a ready prompt.",
    intro: "Write your interview review with the interview-review-writer skill in your own Claude. Install it once. Then type /interview-review-writer in Claude and answer its questions, or build a starting prompt here to skip them." },
];
