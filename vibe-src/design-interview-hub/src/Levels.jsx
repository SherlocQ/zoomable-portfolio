const { useState } = React;
import { C } from "./hub-ui.js";
import { LEVELS, PROF_DEFS, skills, capabilities, scopeText, profDefinition } from "./data.js";
import { Label, Verdict } from "./Guide.jsx";
import { Tip } from "./Tip.jsx";

// Overview cards: one per level, showing its scope of impact. This is the only place all levels sit side by side. No illustrations: they would carry no meaning here.
export const LEVEL_CARDS = LEVELS.map((l) => ({ id: l.id, track: l.track, title: `${l.id} · ${l.title}`, desc: scopeText(l) }));

// Core scale and AI scale share the same steps.
const RANK = { "not expected": 0, aware: 1, applies: 2, leads: 3, "sets the bar": 4 };
const rank = (p) => RANK[String(p).toLowerCase()] ?? 0;
const TINT = ["00", "14", "26", "3a", "55"];
const GROUPS = ["Craft", "Collaboration", "AI"];
const lvl = (id) => LEVELS.find((l) => l.id === id);

// Text hierarchy for this page. Every block uses the same levels.
const T = {
  blockTitle: { fontSize: 15, fontWeight: 700, color: C.text },
  summary: { fontSize: 13, color: C.sub },
  colHead: { fontSize: 12, fontWeight: 700, color: C.sub },
  group: (col) => ({ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: col }),
  rowName: { fontSize: 13.5, color: C.body },
  prose: { fontSize: 13.5, lineHeight: 1.6, color: C.body },
  strong: { fontSize: 13.5, fontWeight: 700, color: C.text },
};

// One proficiency cell. `arrow` marks a change against the other level.
function Cell({ p, col, arrow, scale }) {
  const def = profDefinition(p, scale);
  return (
    <Tip className="hub-cell" title={def.name} text={def.text}
      style={{ padding: "9px 6px", textAlign: "center", fontSize: 12.5, fontWeight: 600, color: C.text, background: col + TINT[rank(p)], borderRadius: 6 }}>
      {p}{arrow && <span style={{ marginLeft: 6, color: arrow === "↑" ? C.text : C.danger }}>{arrow}</span>}
    </Tip>
  );
}

// Collapsible card with a light one-line header: chevron, title, summary, then controls on the right.
export function Block({ title, summary, open, onToggle, controls, children }) {
  return (
    <div className="hub-card" style={{ border: `1px solid ${C.hairline}`, background: C.card, borderRadius: 16, marginBottom: 16 }}>
      <div className="hub-row" role="button" tabIndex={0} aria-expanded={open} onClick={onToggle} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onToggle(); } }}
        style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 20px", cursor: "pointer", borderBottom: open ? `1px solid ${C.hairline}` : "none", borderRadius: open ? "15px 15px 0 0" : 15 }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.sub} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, transform: open ? "rotate(90deg)" : "none", transition: "transform .15s" }}><path d="m9 6 6 6-6 6" /></svg>
        <span style={{ ...T.blockTitle, whiteSpace: "nowrap" }}>{title}</span>
        <span style={{ ...T.summary, flex: 1, minWidth: 0 }}>{summary}</span>
        {open && controls && <span onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>{controls}</span>}
      </div>
      {open && <div style={{ padding: "6px 20px 18px" }}>{children}</div>}
    </div>
  );
}

export const Check = ({ checked, onChange, children }) => (
  <label style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13, color: C.body, cursor: "pointer", whiteSpace: "nowrap" }}>
    <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} style={{ accentColor: C.green }} /> {children}
  </label>
);

function LevelSelect({ label, value, onChange, children }) {
  return (
    <div><Label>{label}</Label>
      <select className="cdh-chat-input" value={value} onChange={(e) => onChange(e.target.value)} style={{ minWidth: 250 }}>{children}</select>
    </div>
  );
}

// Levels grouped by track so an IC level can be compared with a Manager level (e.g. IC4 with M2).
const TrackOptions = ({ skip }) => ["IC", "Manager"].map((t) => (
  <optgroup key={t} label={t === "IC" ? "Individual contributor" : "Manager"}>
    {LEVELS.filter((l) => l.track === t && l.id !== skip).map((l) => <option key={l.id} value={l.id}>{l.id} · {l.title}</option>)}
  </optgroup>
));

// Scope of impact: one column per level, same column headers as the tables below.
function ScopeBody({ ids }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${ids.length}, minmax(0, 1fr))`, gap: 28, paddingTop: 10 }}>
      {ids.map((id) => {
        const l = lvl(id);
        return (
          <div key={id}>
            <div style={T.colHead}>{id}</div>
            <div style={{ ...T.strong, margin: "4px 0 2px" }}>{l.title}</div>
            <div style={T.prose}>{scopeText(l)}</div>
          </div>
        );
      })}
    </div>
  );
}

// Leadership capabilities: pick one, read it at each level. Twelve capabilities at two levels at once is too much text,
// and an interviewer is normally assigned one or two of them.
function CapabilityBody({ ids, showDnm, col }) {
  const [sel, setSel] = useState(capabilities[0].id);
  const cap = capabilities.find((c) => c.id === sel);
  const values = [...new Set(capabilities.map((c) => c.value))];
  return (
    <div style={{ display: "flex", gap: 28, flexWrap: "wrap", paddingTop: 10 }}>
      <div style={{ flex: "0 0 240px", maxWidth: "100%" }}>
        {values.map((v, i) => (
          <div key={v} style={{ marginTop: i ? 14 : 0 }}>
            <div style={{ ...T.group(col), marginBottom: 4 }}>{v}</div>
            {capabilities.filter((c) => c.value === v).map((c) => (
              <button key={c.id} className="hub-item" data-on={sel === c.id} onClick={() => setSel(c.id)} aria-pressed={sel === c.id}>{c.name}</button>
            ))}
          </div>
        ))}
      </div>
      <div style={{ flex: "1 1 360px", minWidth: 0 }}>
        <div style={{ ...T.group(col), marginBottom: 12 }}>{cap.name}</div>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${ids.length}, minmax(0, 1fr))`, gap: 28 }}>
          {ids.map((id) => (
            <div key={id}>
              <div style={{ ...T.colHead, marginBottom: 6 }}>{id}</div>
              <div style={{ display: "grid", gap: 10 }}>
                <Verdict ok label="MEETS" text={cap.levels[id].meets} />
                {showDnm && <Verdict label="DOES NOT MEET" text={cap.levels[id].doesNotMeet} />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* One view for both questions: "what does this level expect" (compare with None) and "how do two levels differ". */
export function CompareLevels({ level, setLevel, setTrack, col, solo }) {
  const track = lvl(level).track;
  const ladder = LEVELS.filter((l) => l.track === track && !l.note);
  const at = ladder.findIndex((l) => l.id === level);
  // Default B: the next level in the same track, or the previous one at the top. A level with a note is rarely used, so never a default.
  // Opened by picking a single level (search, overview card): show just that level, Compare with None.
  const [b, setB] = useState(solo ? "none" : (ladder[at + 1] || ladder[at - 1] || ladder[0]).id);
  const [onlyDiff, setOnlyDiff] = useState(true);
  const [showDnm, setShowDnm] = useState(false);
  const [open, setOpen] = useState({ scope: true, skills: true, caps: true });
  const flip = (k) => setOpen({ ...open, [k]: !open[k] });
  const a = level, cmp = b !== "none" && b !== a;
  const ids = cmp ? [a, b] : [a];
  const changeA = (id) => { setTrack(lvl(id).track); setLevel(id); if (id === b) setB("none"); };

  const all = skills.map((s) => ({ s, pa: s.levels[a].proficiency, pb: cmp ? s.levels[b].proficiency : null }));
  const relevant = all.filter((r) => rank(r.pa) > 0 || (cmp && rank(r.pb) > 0));   // a skill neither level asks for says nothing
  const changed = relevant.filter((r) => cmp && rank(r.pb) !== rank(r.pa));
  const shown = cmp && onlyDiff ? changed : relevant;
  const cols = cmp ? "minmax(210px, 1.6fr) minmax(110px, 1fr) minmax(110px, 1fr)" : "minmax(210px, 1.6fr) minmax(130px, 1fr)";

  return (
    <div style={{ paddingBottom: "clamp(3rem,6vw,5rem)" }}>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 22 }}>
        <LevelSelect label="Level" value={a} onChange={changeA}>
          <TrackOptions />
        </LevelSelect>
        <LevelSelect label="Compare with" value={cmp ? b : "none"} onChange={setB}>
          <option value="none">None</option>
          <TrackOptions skip={a} />
        </LevelSelect>
      </div>

      <Block title="Scope of impact" open={open.scope} onToggle={() => flip("scope")}>
        <ScopeBody ids={ids} />
      </Block>

      <Block title="Skills" open={open.skills} onToggle={() => flip("skills")}
        summary={cmp ? `${changed.length} of ${relevant.length} skills change` : `${relevant.length} skills expected`}
        controls={cmp && <Check checked={onlyDiff} onChange={setOnlyDiff}>Show only differences</Check>}>
        <div style={{ overflowX: "auto" }}>
          <div style={{ minWidth: cmp ? 480 : 340 }}>
            <div style={{ display: "grid", gridTemplateColumns: cols, gap: 4, padding: "8px 0 4px", textAlign: "center", ...T.colHead }}>
              <div /><div>{a}</div>{cmp && <div>{b}</div>}
            </div>
            {shown.length === 0 && <div style={{ ...T.summary, padding: "14px 4px", borderTop: `1px solid ${C.hairline}` }}>No skill changes between {a} and {b}.</div>}
            {GROUPS.map((g) => {
              const rows = shown.filter((r) => r.s.category === g);
              if (!rows.length) return null;
              return (
                <div key={g}>
                  <div style={{ ...T.group(col), margin: "12px 0 4px" }}>{g}</div>
                  {rows.map(({ s, pa, pb }) => {
                    const d = cmp ? rank(pb) - rank(pa) : 0;
                    return (
                      <div key={s.id} className="hub-row" style={{ display: "grid", gridTemplateColumns: cols, gap: 4, alignItems: "center", borderTop: `1px solid ${C.hairline}`, borderRadius: 6 }}>
                        <Tip focusable={false} title={s.name} text={s.definition} style={{ ...T.rowName, padding: "8px 6px 8px 2px" }}>{s.name}</Tip>
                        <Cell p={rank(pa) ? pa : "Not required"} col={col} scale={s.scale} />
                        {cmp && <Cell p={rank(pb) ? pb : "Not required"} col={col} scale={s.scale} arrow={d > 0 ? "↑" : d < 0 ? "↓" : null} />}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </Block>

      <Block title="Leadership capabilities" open={open.caps} onToggle={() => flip("caps")}
        controls={<Check checked={showDnm} onChange={setShowDnm}>Show does not meet</Check>}>
        <CapabilityBody ids={ids} showDnm={showDnm} col={col} />
      </Block>
    </div>
  );
}
