import levelsData from "../data/levels.json";
import skills from "../data/skills.json";
import capabilities from "../data/capabilities.json";
import probing from "../data/probing.json";

export const LEVELS = levelsData.levels;
export const SCOPE = levelsData.scopeOfImpact;
export const PROF_DEFS = levelsData.proficiencyDefinitions;
// Scope of impact text for a level, with the "not commonly used" note added once (M2's scope is that same note).
export const scopeText = (l) => {
  const seen = new Set();
  return [l.note, SCOPE[l.id]].filter((t) => { const k = String(t || "").toLowerCase().replace(/[.\s]+$/, ""); if (!k || seen.has(k)) return false; seen.add(k); return true; }).join(". ");
};

// The rubric's definition of a proficiency (Definitions tab). AI skills use the AI scale's wording.
export const profDefinition = (p, scale) => {
  const d = PROF_DEFS.find((x) => x.name === p || x.aiName === p) || PROF_DEFS[0];
  return { name: p, text: scale === "ai" ? d.aiDefinition : d.definition };
};

// Level to land on when switching track.
export const DEFAULT_LEVEL = { IC: "IC3", Manager: "M1" };
export { skills, capabilities, probing };

// A focus area is either a skill or a leadership capability.
export const focusAreas = [
  ...skills.map((s) => ({ ...s, kind: "skill", key: "s:" + s.id, group: s.category })),
  ...capabilities.map((c) => ({ ...c, kind: "capability", key: "c:" + c.id, group: "Leadership" })),
];
export const focusByKey = Object.fromEntries(focusAreas.map((f) => [f.key, f]));
export const GROUPS = ["Craft", "Collaboration", "AI", "Leadership"];

export const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

// Questions for the chosen track. Managers get the leadership version.
export const questionsFor = (f, track) => (track === "IC" ? f.questions.ic : f.questions.leader);

// Interview rounds. Presentation comes from the rubric's Interview Process tab (Design column).
// Presentation, Whiteboard and Technical interview defaults match the interview-review-writer skill's current focus areas.
// "Custom" starts empty for 1:1 rounds the recruiter assigns by name.
export const ROUNDS = [
  { id: "presentation", label: "Presentation",
    preset: ["s:interactiondesign", "s:systemsthinking", "s:designstrategy", "s:storytelling", "c:clearcalls"],
    hint: "The portfolio presentation: how they tell the story of their work, the craft behind it, and the calls they made along the way." },
  { id: "whiteboard", label: "Whiteboard", preset: ["c:wholesystem", "c:fastwithcare", "s:designstrategy", "s:systemsthinking", "s:usercentereddesign"],
    hint: "The session judges how the candidate thinks out loud, so use the bar and questions as prompts to probe, not a script." },
  { id: "technical", label: "Technical interview",
    preset: { IC: ["s:usercentereddesign", "s:systemsthinking", "s:aiworkflow"],
      Manager: ["s:aiworkflow", "s:systemsthinking", "c:customeroutcomes", "c:growspeople"] },
    hint: "Defaults for the deep dive on past work. IC: user centered design, systems thinking and AI assisted workflow. Manager: adds customer outcomes and growing people. Edit to match your assignment." },
  { id: "other", label: "Custom", preset: [], hint: "Start empty and pick the focus areas you were assigned." },
];

// A preset is a list, or a list per track.
export const presetFor = (preset, track) => (Array.isArray(preset) ? preset : preset ? preset[track] || [] : null);

// Search index over focus areas, definitions and individual questions.
export const searchIndex = (() => {
  const out = [];
  focusAreas.forEach((f) => {
    out.push({ type: f.kind === "skill" ? "Skill" : "Capability", label: f.name, sub: f.group, key: f.key });
    ["ic", "leader"].forEach((tr) =>
      f.questions[tr].forEach((q, idx) =>
        out.push({ type: "Question", label: q.text, sub: `${f.name} · ${tr === "ic" ? "IC" : "Manager"}`, key: f.key, qtrack: tr, idx })
      )
    );
  });
  return out;
})();
