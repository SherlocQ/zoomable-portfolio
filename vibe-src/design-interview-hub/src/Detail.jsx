const { useState, useEffect, useRef } = React;
import { C } from "./hub-ui.js";
import { LEVELS, DEFAULT_LEVEL, questionsFor, probing, profDefinition } from "./data.js";
import { Label, Segmented, Verdict, Ladder, Questions, splitList } from "./Guide.jsx";
import { Block } from "./Levels.jsx";
import { accentVars } from "./theme.js";
import { applyScroll } from "./nav.js";

// Shared frame for the detail pages: breadcrumb, title, actions, then collapsible blocks.
// Skills, capabilities and questions are rubric content, so they use the Rubric section color.
function Shell({ col, back, eyebrow, title, big, sub, actions, children }) {
  const ref = useRef(null);
  useEffect(() => { if (ref.current) applyScroll(ref.current); }, [title]);
  return (
    <div ref={ref} className="cdh-scroll" data-main style={{ flex: 1, overflowY: "auto", scrollbarGutter: "stable", height: "100vh", ...accentVars(col) }}>
      <div style={{ padding: "clamp(2.5rem,5vw,4rem) clamp(1.5rem,6vw,5rem) clamp(3rem,6vw,5rem)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <button className="hub-row" onClick={back}
            style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "none", background: "none", color: C.sub, cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 600, padding: "6px 10px", margin: "-6px 0 18px -10px", borderRadius: 8 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 6-6 6 6 6" /></svg>
            Back
          </button>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 24, flexWrap: "wrap", marginBottom: 28 }}>
            <div style={{ flex: "1 1 520px", minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: col }}>{eyebrow}</div>
              <h1 className="cdh-disp" style={{ margin: "8px 0 0", fontWeight: 700, fontSize: big ? "clamp(1.2rem,2vw,1.55rem)" : "clamp(2rem,4vw,3rem)", lineHeight: big ? 1.4 : 1.15, letterSpacing: "-0.02em" }}>{title}</h1>
              {sub && <p style={{ margin: "14px 0 0", fontSize: 15, lineHeight: 1.7, color: C.body, maxWidth: 680 }}>{sub}</p>}
            </div>
            {actions}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

const trackSegmented = (track, setTrack, setLevel) => (
  <Segmented value={track} onChange={(t) => { setTrack(t); setLevel(DEFAULT_LEVEL[t]); }} options={["IC", "Manager"].map((x) => ({ id: x, label: x }))} />
);

/* ─── a skill or a leadership capability ──────────────────────────────── */
export function FocusDetail({ f, col, guide, back, openQuestion }) {
  const { track, setTrack, level, setLevel } = guide;
  const [open, setOpen] = useState({ bar: true, q: true });
  const flip = (k) => setOpen({ ...open, [k]: !open[k] });
  const isSkill = f.kind === "skill";
  const levels = LEVELS.filter((l) => l.track === track);
  const lv = LEVELS.find((l) => l.id === level) || levels[0];
  const qs = questionsFor(f, track);
  return (
    <Shell col={col} eyebrow={isSkill ? f.category : f.value} title={f.name} sub={isSkill ? f.definition : undefined}
      back={back}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", marginBottom: 20 }}>
        <Label style={{ margin: 0 }}>Track</Label>{trackSegmented(track, setTrack, setLevel)}
      </div>

      <Block title={isSkill ? "The bar by level" : "What meets looks like"} open={open.bar} onToggle={() => flip("bar")}>
        <div style={{ paddingTop: 12 }}>
          {isSkill ? (
            <>
              <Ladder f={f} track={track} current={lv.id} col={col} onSelect={setLevel} />
              {(() => {
                // The only thing the rubric varies by level for a skill is the proficiency, so that is what changes here.
                const p = f.levels[lv.id].proficiency, none = /not expected/i.test(p), def = profDefinition(p, f.scale);
                return (
                  <div style={{ marginTop: 22 }}>
                    <Label>Expected at {lv.id}</Label>
                    <div style={{ display: "flex", gap: 14, alignItems: "baseline", flexWrap: "wrap" }}>
                      <span style={{ fontSize: 13, fontWeight: 700, padding: "4px 12px", borderRadius: 9, color: none ? C.sub : col, background: none ? C.cardDim : `${col}16`, border: `1px solid ${none ? C.border : col + "33"}` }}>{none ? "Not required" : p}</span>
                      <span style={{ flex: "1 1 320px", fontSize: 13.5, color: C.body, lineHeight: 1.65 }}>{def.text}</span>
                    </div>
                  </div>
                );
              })()}
              <Label style={{ marginTop: 22 }}>Evidence to look for</Label>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 6 }}>
                {splitList(f.artifacts).map((a, i) => (
                  <li key={i} style={{ position: "relative", paddingLeft: 18, fontSize: 13.5, color: C.body, lineHeight: 1.55 }}>
                    <span style={{ position: "absolute", left: 2, top: 8, width: 5, height: 5, borderRadius: 2, background: col }} />{a}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <div style={{ marginBottom: 16 }}><Segmented value={lv.id} onChange={setLevel} options={levels.map((l) => ({ id: l.id, label: l.id }))} /></div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 12 }}>
                <Verdict ok label="MEETS" text={f.levels[lv.id].meets} />
                <Verdict label="DOES NOT MEET" text={f.levels[lv.id].doesNotMeet} />
              </div>
            </>
          )}
        </div>
      </Block>

      <Block title="Questions" summary={`${qs.length} questions`} open={open.q} onToggle={() => flip("q")}>
        <div style={{ paddingTop: 14 }}><Questions list={qs} col={col} onOpen={(idx) => openQuestion(f.key, track === "IC" ? "ic" : "leader", idx)} /></div>
      </Block>
    </Shell>
  );
}

/* ─── a single question ───────────────────────────────────────────────── */
export function QuestionDetail({ f, qtrack, idx, col, guide, back, openFocus, openQuestion }) {
  const { level } = guide;
  const track = qtrack === "ic" ? "IC" : "Manager";
  const list = f.questions[qtrack];
  const q = list[idx];
  const lv = LEVELS.find((l) => l.id === level && l.track === track) || LEVELS.find((l) => l.id === DEFAULT_LEVEL[track]);
  const probes = questionsFor({ questions: probing }, track);
  const others = list.map((x, i) => ({ x, i })).filter(({ i }) => i !== idx);
  const [open, setOpen] = useState({ about: true, probe: true, more: true });
  const flip = (k) => setOpen({ ...open, [k]: !open[k] });
  const lvl = f.levels[lv.id];
  return (
    <Shell col={col} big eyebrow={<><button className="hub-link" onClick={() => openFocus(f.key)}>{f.name}</button>{` · ${track} question ${idx + 1} of ${list.length}`}</>} title={q.text}
      sub={q.tag ? `Tagged: ${q.tag}` : undefined}
      back={back}>

      <Block title="What it looks for" open={open.about} onToggle={() => flip("about")}>
        <div style={{ paddingTop: 14, display: "grid", gap: 14 }}>
          {f.kind === "skill" ? (
            <>
              <p style={{ margin: 0, fontSize: 13.5, color: C.body, lineHeight: 1.65 }}>{f.definition}</p>
              <div><Label>The bar at {lv.id}</Label>
                <span style={{ display: "inline-block", fontSize: 13, fontWeight: 700, padding: "4px 12px", borderRadius: 9, color: col, background: `${col}16`, border: `1px solid ${col}33` }}>{/not expected/i.test(lvl.proficiency) ? "Not required at this level" : lvl.proficiency}</span></div>
            </>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 12 }}>
              <Verdict ok label={`MEETS AT ${lv.id}`} text={lvl.meets} />
              <Verdict label={`DOES NOT MEET AT ${lv.id}`} text={lvl.doesNotMeet} />
            </div>
          )}
        </div>
      </Block>

      <Block title="Follow-up questions" open={open.probe} onToggle={() => flip("probe")}>
        <div style={{ paddingTop: 14 }}><Questions list={probes} col={col} /></div>
      </Block>

      {others.length > 0 && (
        <Block title={`More on ${f.name}`} summary={`${others.length} other ${track} questions`} open={open.more} onToggle={() => flip("more")}>
          <div style={{ paddingTop: 14 }}>
            <Questions list={others.map(({ x, i }) => ({ ...x, _i: i }))} col={col} onOpen={(i) => openQuestion(f.key, qtrack, i)} />
          </div>
        </Block>
      )}
    </Shell>
  );
}
