const { useState } = React;
import { C } from "./hub-ui.js";
import { LEVELS, scopeText, DEFAULT_LEVEL, ROUNDS, presetFor, focusAreas, focusByKey, probing, questionsFor, norm } from "./data.js";
import { Tip } from "./Tip.jsx";

// Overview cards: one per round. Picking one opens the plan with that round's preset applied.
const ROUND_CARD = {
  presentation: { illo: "spark", title: "Presentation", desc: "Interaction design, systems thinking, design strategy, storytelling and making clear calls, from the portfolio presentation." },
  whiteboard: { illo: "scatter", title: "Whiteboard", desc: "How the candidate thinks out loud: seeing the whole system, moving fast with care, strategy and user focus." },
  technical: { illo: "index", title: "Technical interview", desc: "User centered design, systems thinking and AI assisted workflow, with the questions and the bar for each." },
  other: { illo: "sliders", title: "Custom", desc: "Start empty and pick the focus areas you were assigned." },
};
export const GUIDE_CARDS = ROUNDS.map((r) => ({ id: r.id, preset: r.preset, ...ROUND_CARD[r.id] }));

export const Label = ({ children, style }) => (
  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: C.sub, marginBottom: 9, ...style }}>{children}</div>
);
export const Panel = ({ children, style }) => (
  <section style={{ border: `1px solid ${C.hairline}`, background: C.card, borderRadius: 16, padding: "20px 22px", marginBottom: 16, ...style }}>{children}</section>
);
// Selectable option (focus areas, level choices). Hover and selected colors come from the page's accent variables (theme.js).
const Pill = ({ on, onClick, children }) => <button className="hub-opt" data-on={!!on} onClick={onClick}>{children}</button>;

// Joined segmented control for exclusive choices. Pills stay for selectable options only.
export const Segmented = ({ options, value, onChange, full }) => (
  <div role="tablist" style={{ display: full ? "flex" : "inline-flex", flexWrap: "wrap", border: `1px solid ${C.border}`, borderRadius: 10, overflow: "hidden", background: C.panel }}>
    {options.map((o, i) => (
      <button key={o.id} role="tab" aria-selected={value === o.id} data-on={value === o.id} className="hub-seg" onClick={() => onChange(o.id)}
        style={{ ...(i ? { borderLeft: `1px solid ${C.border}` } : null), ...(full ? { flex: 1 } : null) }}>{o.label}</button>
    ))}
  </div>
);

export default function Guide({ track, setTrack, level, setLevel, round, setRound, picked, setPicked, col, openFocus, openQuestion, openCards, setOpenCards, aiOnly, setAiOnly }) {
  const [copied, setCopied] = useState(false);
  const levels = LEVELS.filter((l) => l.track === track);
  const lv = LEVELS.find((l) => l.id === level) || levels[0];
  const rd = ROUNDS.find((r) => r.id === round) || ROUNDS[ROUNDS.length - 1];

  const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
  const defaults = presetFor(rd.preset, track);
  // Switching track swaps a still-untouched preset for the new track's version; edited selections are left alone.
  const chooseTrack = (t) => {
    const before = presetFor(rd.preset, track), after = presetFor(rd.preset, t);
    if (before && after && sameSet(picked, before)) setPicked(after);
    setTrack(t); setLevel(DEFAULT_LEVEL[t]);
  };
  const chooseRound = (r) => { setRound(r.id); const p = presetFor(r.preset, track); if (p) setPicked(p); };
  const toggle = (k) => setPicked(picked.includes(k) ? picked.filter((x) => x !== k) : [...picked, k]);
  const ordered = ["skill", "capability"].flatMap((kind) => picked.filter((k) => focusByKey[k].kind === kind));
  const isOpen = (k) => openCards[k] ?? k === ordered[0];
  const probes = questionsFor({ questions: probing }, track);

  const exportMd = () => {
    const lines = [`# Interview guide: ${lv.id} ${lv.title}`, ""];
    picked.forEach((k) => {
      const f = focusByKey[k];
      lines.push(`## ${f.name}`, barText(f, lv.id), "");
      questionsFor(f, track).filter((q) => !aiOnly || q.ai).forEach((q, i) => lines.push(`${i + 1}. ${q.tag ? `[${q.tag}] ` : ""}${q.text}`));
      lines.push("");
    });
    navigator.clipboard?.writeText(lines.join("\n")).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); });
  };

  return (
    <div style={{ paddingBottom: "clamp(3rem,6vw,5rem)" }}>
      <Panel>
        <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
          <div><Label>Track</Label><Segmented value={track} onChange={chooseTrack} options={["IC", "Manager"].map((x) => ({ id: x, label: x }))} /></div>
          <div><Label>Level</Label><Segmented value={lv.id} onChange={setLevel} options={levels.map((l) => ({ id: l.id, label: l.id }))} /></div>
          <div><Label>Round</Label><Segmented value={round} onChange={(id) => chooseRound(ROUNDS.find((r) => r.id === id))} options={ROUNDS.filter((r) => r.id !== "whiteboard").map((r) => ({ id: r.id, label: r.label }))} /></div>
        </div>
        <div style={{ marginTop: 20, borderLeft: `2px solid ${col}`, paddingLeft: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: col, marginBottom: 4 }}>Scope of impact · {lv.id}</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>{lv.title}</div>
          <p style={{ margin: "4px 0 0", fontSize: 13.5, color: C.body, lineHeight: 1.65 }}>{scopeText(lv)}</p>
        </div>
        <p style={{ margin: "14px 0 0", fontSize: 12.5, color: C.sub, lineHeight: 1.6 }}>{rd.hint} Questions depend on the track. The level changes the bar, not the questions.</p>
      </Panel>

      <FocusPicker picked={picked} toggle={toggle} clear={() => setPicked([])} col={col} onReset={defaults && !sameSet(picked, defaults) ? () => setPicked(defaults) : null} />

      <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "26px 0 14px", flexWrap: "wrap" }}>
        <span style={{ fontSize: 13, color: C.sub }}>{picked.length} focus area{picked.length === 1 ? "" : "s"} selected</span>
        <label style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13, color: C.body, cursor: "pointer" }}><input type="checkbox" checked={aiOnly} onChange={(e) => setAiOnly(e.target.checked)} style={{ accentColor: C.green }} /> AI questions only</label>
        {picked.length > 0 && <>
          <button className="cdh-ghostbtn" onClick={exportMd}>{copied ? "Copied" : "Copy as markdown"}</button>
        </>}
      </div>

      {picked.length === 0 && <div style={{ border: `1px dashed ${C.border}`, borderRadius: 16, padding: "36px 24px", textAlign: "center", color: C.sub, fontSize: 14 }}>Select focus areas above to see the questions and the bar for {lv.id}.</div>}
      {["skill", "capability"].map((kind) => {
        const keys = picked.filter((k) => focusByKey[k].kind === kind);
        if (!keys.length) return null;
        return (
          <div key={kind}>
            <div style={{ fontSize: 13, fontWeight: 700, color: col, margin: "22px 0 12px", letterSpacing: "0.02em" }}>{KIND[kind].plural} · {keys.length}</div>
            {keys.map((k) => <FocusCard key={k} f={focusByKey[k]} lv={lv} track={track} aiOnly={aiOnly} col={col} open={isOpen(k)} onToggle={() => setOpenCards({ ...openCards, [k]: !isOpen(k) })} onRemove={() => toggle(k)} onOpen={() => openFocus(k)} onOpenQuestion={(idx) => openQuestion(k, track === "IC" ? "ic" : "leader", idx)} />)}
          </div>
        );
      })}

      {picked.length > 0 && (
        <Panel style={{ marginTop: 18 }}>
          <Label>Follow-up and probing questions</Label>
          <Questions list={probes} col={col} />
        </Panel>
      )}
    </div>
  );
}

// Skills and leadership capabilities are different things in the rubric. They are told apart by tabs, headings and labels, not color: one color per section, like the reference hub.
const KIND = { skill: { label: "Skill", plural: "Skills" }, capability: { label: "Leadership capability", plural: "Leadership capabilities" } };

// Selected first, then search to add, then browse by type. Replaces a wall of 45 chips.
export function FocusPicker({ picked, toggle, clear, col, bare, onReset, emptyText }) {
  const [view, setView] = useState("skill");
  const [q, setQ] = useState("");
  const [openGroups, setOpenGroups] = useState({});
  const words = norm(q).split(" ").filter(Boolean);
  const matches = words.length ? focusAreas.filter((f) => !picked.includes(f.key) && words.every((w) => norm(f.name).includes(w))).slice(0, 8) : [];
  const count = (kind) => picked.filter((k) => focusByKey[k].kind === kind).length;
  const add = (f) => { toggle(f.key); setQ(""); };
  const groups = view === "skill" ? ["Craft", "Collaboration", "AI"] : ["Leadership"];
  const accent = col;
  const Wrap = bare ? "div" : Panel;
  return (
    <Wrap>
      <Label>Focus areas</Label>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 7, minHeight: 34, alignItems: "center", marginBottom: 14 }}>
        {picked.length === 0 && <span style={{ fontSize: 13, color: C.muted }}>{emptyText || "None selected. Search below, or pick a round above for a preset."}</span>}
        {picked.map((k) => {
          const f = focusByKey[k], c = col;
          return (
            <button key={k} className="hub-opt" data-on="true" onClick={() => toggle(k)} title="Remove">
              {f.name}<span style={{ color: C.sub, fontSize: 14, lineHeight: 1 }}>×</span>
            </button>
          );
        })}
        <span style={{ marginLeft: "auto", display: "inline-flex", gap: 8 }}>
          {onReset && <button className="cdh-ghostbtn" onClick={onReset}>Reset to default</button>}
          {picked.length > 0 && <button className="cdh-ghostbtn" onClick={clear}>Clear all</button>}
        </span>
      </div>
      <div style={{ position: "relative", marginBottom: 16 }}>
        <input className="cdh-chat-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Add a focus area, e.g. systems or agility" style={{ width: "100%" }}
          onKeyDown={(e) => { if (e.key === "Enter" && matches[0]) add(matches[0]); if (e.key === "Escape") setQ(""); }} />
        {matches.length > 0 && (
          <div style={{ position: "absolute", left: 0, right: 0, top: "calc(100% + 6px)", zIndex: 5, background: C.panel, border: `1px solid ${C.border}`, borderRadius: 12, padding: 6, boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }}>
            {matches.map((f) => (
              <button key={f.key} className="hub-row" onClick={() => add(f)}
                style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", textAlign: "left", padding: "8px 10px", border: "none", background: "none", borderRadius: 8, cursor: "pointer", color: C.text, fontSize: 13.5 }}>
                <span style={{ width: 7, height: 7, borderRadius: 4, background: col }} />{f.name}
                <span style={{ marginLeft: "auto", fontSize: 12, color: C.sub }}>{KIND[f.kind].label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <div style={{ display: "flex", gap: 26, borderBottom: `1px solid ${C.hairline}`, marginBottom: 6 }}>
        {["skill", "capability"].map((k) => (
          <button key={k} className={"cdh-tab" + (view === k ? " active" : "")} style={{ "--accent": col }} onClick={() => setView(k)}>
            {KIND[k].plural}<span style={{ marginLeft: 7, fontSize: 12, color: view === k ? col : C.muted }}>{count(k) ? `${count(k)} selected` : focusAreas.filter((f) => f.kind === k).length}</span>
          </button>
        ))}
      </div>
      {groups.map((g, gi) => {
        const items = focusAreas.filter((f) => f.group === g);
        const nSel = items.filter((f) => picked.includes(f.key)).length;
        const accordion = view === "skill";
        const open = !accordion || (openGroups[g] ?? (gi === 0 || nSel > 0));
        return (
          <div key={g} style={{ borderBottom: accordion ? `1px solid ${C.hairline}` : "none" }}>
            {accordion && (
              <button className="hub-row" onClick={() => setOpenGroups({ ...openGroups, [g]: !open })} aria-expanded={open}
                style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "13px 6px", borderRadius: 8, border: "none", background: "none", cursor: "pointer", color: C.text, fontSize: 13.5, fontWeight: 600, textAlign: "left" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.sub} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: open ? "rotate(90deg)" : "none", transition: "transform .15s" }}><path d="m9 6 6 6-6 6" /></svg>
                {g}
                <span style={{ marginLeft: "auto", fontSize: 12, fontWeight: 500, color: nSel ? accent : C.muted }}>{nSel ? `${nSel} of ${items.length} selected` : items.length}</span>
              </button>
            )}
            {open && <div style={{ display: "flex", flexWrap: "wrap", gap: 7, padding: accordion ? "2px 0 16px 24px" : "14px 0 4px" }}>{items.map((f) => <Pill key={f.key} col={accent} on={picked.includes(f.key)} onClick={() => toggle(f.key)}>{f.name}</Pill>)}</div>}
          </div>
        );
      })}
    </Wrap>
  );
}

function barText(f, lvId) {
  if (f.kind === "skill") return `Expected: ${f.levels[lvId].proficiency}. Evidence: ${f.artifacts}`;
  return `Meets: ${f.levels[lvId].meets}\nDoes not meet: ${f.levels[lvId].doesNotMeet}`;
}

// Split "A, B, and C (e.g. D, E)." into items without breaking inside parentheses.
export function splitList(s) {
  const out = []; let depth = 0, cur = "";
  for (const ch of s) {
    if (ch === "(") depth++; if (ch === ")") depth--;
    if (ch === "," && depth === 0) { out.push(cur); cur = ""; } else cur += ch;
  }
  out.push(cur);
  return out.map((x) => x.trim().replace(/^and\s+/i, "").replace(/\.$/, "")).filter(Boolean);
}

// Expected proficiency at every level of the track, current level highlighted. Useful for calibrating "is this IC3 or IC4".
export function Ladder({ f, track, current, col, onSelect }) {
  const levels = LEVELS.filter((l) => l.track === track && !l.note);
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${levels.length}, minmax(0, 1fr))`, gap: 4 }}>
      {levels.map((l) => {
        const p = f.levels[l.id].proficiency, on = l.id === current, none = /not expected/i.test(p);
        const body = (
          <>
            <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.05em", color: on ? col : C.muted }}>{l.id}</div>
            <div style={{ fontSize: 11.5, fontWeight: on ? 700 : 500, color: on ? C.text : C.sub, marginTop: 2 }}>{none ? "None" : p}</div>
          </>
        );
        const box = { borderRadius: 8, padding: "7px 4px", textAlign: "center", border: `1px solid ${on ? col : C.hairline}`, background: on ? `${col}1f` : C.cardDim };
        // With onSelect each level is a button. On the detail pages the level is shared with the rest of the app.
        return onSelect
          ? <Tip key={l.id} focusable={false} title={`${l.id} · ${l.title}`}><button className="hub-cell" aria-pressed={on} onClick={() => onSelect(l.id)} style={{ ...box, width: "100%", font: "inherit", color: "inherit", cursor: "pointer" }}>{body}</button></Tip>
          : <div key={l.id} style={box}>{body}</div>;
      })}
    </div>
  );
}

export function Questions({ list, col, mark, onOpen }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {list.map((q, i) => {
        const open = onOpen ? () => onOpen(q._i ?? i) : undefined;
        // A question row that opens its own page hovers and takes focus. A row with no page (the follow-ups) is plain text.
        return (
          <div key={i} data-mark={mark === i ? "true" : undefined} className={open ? "hub-row" : undefined}
            role={open ? "link" : undefined} tabIndex={open ? 0 : undefined} onClick={open}
            onKeyDown={open ? (e) => { if (e.key === "Enter") open(); } : undefined}
            style={{ display: "flex", gap: 13, alignItems: "flex-start", ...(open ? { cursor: "pointer", borderRadius: 10, padding: "8px 10px", margin: "-8px -10px" } : {}),
              ...(mark === i ? { background: `${col}1a`, border: `1px solid ${col}40`, borderRadius: 12, padding: "10px 12px", margin: "-11px -13px" } : {}) }}>
            <span className="cdh-disp" style={{ flexShrink: 0, width: 26, height: 26, borderRadius: 8, background: `${col}16`, border: `1px solid ${col}33`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 12.5, color: col }}>{(q._i ?? i) + 1}</span>
            <div style={{ flex: 1, fontSize: 14, color: C.text, lineHeight: 1.6, paddingTop: 2 }}>
              {q.tag && <span data-tag style={{ display: "inline-flex", alignItems: "center", height: 20, verticalAlign: "middle", marginRight: 8, marginTop: -2, fontSize: 10, fontWeight: 700, lineHeight: 1, letterSpacing: "0.05em", textTransform: "uppercase", padding: "0 7px", borderRadius: 6,
                color: col, background: `${col}1f`, border: `1px solid ${col}40` }}>{q.tag}</span>}
              {q.text}
            </div>
          </div>
        );
      })}
    </div>
  );
}

const iconProps = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
const arrowIcon = <svg {...iconProps}><path d="M7 17 17 7M8 7h9v9" /></svg>;
const closeIcon = <svg {...iconProps}><path d="M6 6l12 12M18 6 6 18" /></svg>;

function FocusCard({ f, lv, track, aiOnly, col, open, onToggle, onRemove, onOpen, onOpenQuestion }) {
  const qs = questionsFor(f, track).map((q, i) => ({ ...q, _i: i })).filter((q) => !aiOnly || q.ai);
  const lvl = f.levels[lv.id];
  const notRequired = f.kind === "skill" && /not expected/i.test(lvl.proficiency);
  return (
    <div className="hub-card" style={{ border: `1px solid ${C.hairline}`, background: C.card, borderRadius: 16, padding: "22px 24px 24px", marginBottom: 16 }}>
      <div className="hub-head" role="button" tabIndex={0} aria-expanded={open} onClick={onToggle} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onToggle(); } }}
        style={{ display: "flex", alignItems: "center", gap: 14, cursor: "pointer" }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.sub} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, transform: open ? "rotate(90deg)" : "none", transition: "transform .15s" }}><path d="m9 6 6 6-6 6" /></svg>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: col }}>{f.kind === "skill" ? f.category : f.value}</div>
          <h2 className="cdh-disp" style={{ margin: "4px 0 0", fontSize: 22, fontWeight: 700, letterSpacing: "-0.015em" }}>{f.name}</h2>
        </div>
        {!open && <span style={{ fontSize: 12.5, color: C.sub, whiteSpace: "nowrap" }}>{f.kind === "skill" ? (notRequired ? "Not required" : lvl.proficiency) + " · " : ""}{qs.length} questions</span>}
        {open && (
          <span className="hub-actions" style={{ display: "inline-flex", gap: 2 }} onClick={(e) => e.stopPropagation()}>
            <Tip focusable={false} title="Open details"><button className="hub-icon" aria-label="Open details" onClick={onOpen}>{arrowIcon}</button></Tip>
            <Tip focusable={false} title="Remove from interview"><button className="hub-icon" aria-label="Remove from interview" onClick={onRemove}>{closeIcon}</button></Tip>
          </span>
        )}
      </div>
      {open && (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 32, marginTop: 20 }}>
        <div>
          {f.kind === "skill" ? (
            <>
              <p style={{ margin: "0 0 18px", fontSize: 14, color: C.body, lineHeight: 1.65 }}>{f.definition}</p>
              <Label>The bar at {lv.id}</Label>
              <span style={{ display: "inline-block", fontSize: 13, fontWeight: 700, padding: "4px 12px", borderRadius: 9, marginBottom: 12,
                color: notRequired ? C.sub : col, background: notRequired ? C.cardHi : `${col}16`, border: `1px solid ${notRequired ? C.border : col + "33"}` }}>{notRequired ? "Not required at this level" : lvl.proficiency}</span>
              <Ladder f={f} track={track} current={lv.id} col={col} />
              <Label style={{ marginTop: 18 }}>Evidence to look for</Label>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 6 }}>
                {splitList(f.artifacts).map((a, i) => (
                  <li key={i} style={{ position: "relative", paddingLeft: 18, fontSize: 13.5, color: C.body, lineHeight: 1.55 }}>
                    <span style={{ position: "absolute", left: 2, top: 8, width: 5, height: 5, borderRadius: 2, background: col }} />{a}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              <Label style={{ marginBottom: 0 }}>The bar at {lv.id}</Label>
              <Verdict ok label="MEETS" text={lvl.meets} />
              <Verdict label="DOES NOT MEET" text={lvl.doesNotMeet} />
            </div>
          )}
        </div>
        <div>
          <Label>Questions ({track})</Label>
          {qs.length === 0 ? <p style={{ fontSize: 13.5, color: C.sub }}>No questions match the filter.</p> : <Questions list={qs} col={col} onOpen={onOpenQuestion} />}
        </div>
      </div>
      )}
    </div>
  );
}

// Same treatment as the reference hub's do / don't blocks.
export function Verdict({ ok, label, text }) {
  const c = ok ? C.green : C.danger;
  return (
    <div style={{ border: `1px solid ${c}33`, background: `${c}0e`, borderRadius: 12, padding: "13px 16px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 8 }}>
        <span style={{ width: 16, height: 16, borderRadius: 8, background: c, color: ok ? C.brandInk : C.text, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, flexShrink: 0 }}>{ok ? "✓" : "✕"}</span>
        <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: "0.05em", color: c }}>{label}</span>
      </div>
      <p style={{ margin: 0, fontSize: 13.5, color: C.body, lineHeight: 1.6 }}>{text || "Not defined for this level."}</p>
    </div>
  );
}
