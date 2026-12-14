const { useState, useEffect, useRef } = React;
import { C } from "./hub-ui.js";
import { Panel, Label, Segmented, FocusPicker } from "./Guide.jsx";
import { Button, CopyIcon, CheckIcon } from "./Review.jsx";
import { Tip } from "./Tip.jsx";
import { useStored } from "./store.js";
import { ROUNDS, focusByKey } from "./data.js";
import wb from "../data/whiteboard.json";
const IMAGES = {};
const SESSION = wb.session.minutes * 60;
const mmss = (s) => { s = Math.max(0, Math.round(s)); return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); };

const copy = (text, done) => navigator.clipboard?.writeText(text).then(() => { done(true); setTimeout(() => done(false), 1400); });
function CopyBtn({ text, label = "Copy" }) {
  const [ok, setOk] = useState(false);
  return <Button icon={ok ? CheckIcon : CopyIcon} onClick={() => copy(text, setOk)}>{ok ? "Copied" : label}</Button>;
}

// Square bullets in the page accent, same as "Evidence to look for" in the Plan tab.
const List = ({ items, style, plain }) => (
  <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 6, ...style }}>
    {items.map((t, i) => (
      <li key={i} style={{ position: "relative", paddingLeft: plain ? 0 : 18, fontSize: 13.5, color: C.body, lineHeight: 1.55 }}>
        {!plain && <span style={{ position: "absolute", left: 2, top: 8, width: 5, height: 5, borderRadius: 2, background: "var(--accent)" }} />}{t}
      </li>
    ))}
  </ul>
);
const Quotes = ({ items }) => <List items={items.map((q) => <span key={q}>“{q}”</span>)} />;
const Para = ({ text }) => text.split("\n").map((ln, i) => ln.startsWith("- ")
  ? <div key={i} style={{ paddingLeft: 16, textIndent: -12, fontSize: 13.5, color: C.body, lineHeight: 1.7 }}>• {ln.slice(2)}</div>
  : <div key={i} style={{ fontSize: 13.5, color: C.body, lineHeight: 1.7, minHeight: ln ? undefined : 10 }}>{ln}</div>);
const Head = ({ children, color, right, style }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, margin: "22px 0 9px", ...style }}>
    <Label style={{ marginBottom: 0, ...(color ? { color } : null) }}>{children}</Label>{right}
  </div>
);
// Accordion row. Same header pattern as the Plan tab's focus cards: chevron, hub-head, keyboard toggle.
const chevron = (open) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.sub} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, transform: open ? "rotate(90deg)" : "none", transition: "transform .15s" }}><path d="m9 6 6 6-6 6" /></svg>;
function Acc({ title, hint, tag, defaultOpen = false, right, children, col, tone }) {
  const [open, setOpen] = useState(defaultOpen);
  const toggle = () => setOpen(!open);
  return (
    <div style={{ borderTop: `1px solid ${C.hairline}` }}>
      <div className="hub-head hub-row" role="button" tabIndex={0} aria-expanded={open} onClick={toggle} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } }}
        style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 8px", borderRadius: 8, cursor: "pointer" }}>
        {chevron(open)}
        <span style={{ fontSize: 14, fontWeight: 700, color: tone || C.text }}>{title}</span>
        {tag && <span style={{ fontSize: 11, fontWeight: 700, color: col, background: `${col}16`, border: `1px solid ${col}33`, borderRadius: 999, padding: "1px 8px" }}>{tag}</span>}
        {hint && <span style={{ fontSize: 12.5, color: C.sub }}>{hint}</span>}
        <span style={{ marginLeft: "auto", display: "inline-flex", gap: 8 }} onClick={(e) => e.stopPropagation()}>{right}</span>
      </div>
      {open && <div style={{ padding: "2px 8px 16px 34px" }}>{children}</div>}
    </div>
  );
}
const Empty = ({ children }) => <div style={{ border: `1px dashed ${C.border}`, borderRadius: 12, padding: "18px 16px", color: C.sub, fontSize: 13.5, lineHeight: 1.6, margin: "8px 0 12px" }}>{children}</div>;
const iconProps = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
const soundOn = <svg {...iconProps}><path d="M11 5 6 9H3v6h3l5 4V5z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></svg>;
const soundOff = <svg {...iconProps}><path d="M11 5 6 9H3v6h3l5 4V5z" /><path d="m22 9-6 6M16 9l6 6" /></svg>;

/* ─── timer: survives navigation and reload (stored as timestamps) ─────── */
function useSessionTimer() {
  const [t, setT] = useStored("wbTimer", { running: false, base: 0, startedAt: null });
  const [, tick] = useState(0);
  useEffect(() => { if (!t.running) return; const id = setInterval(() => tick((n) => n + 1), 500); return () => clearInterval(id); }, [t.running]);
  const elapsed = t.base + (t.running ? (Date.now() - t.startedAt) / 1000 : 0);
  return {
    elapsed, running: t.running,
    start: () => setT({ running: true, base: t.base, startedAt: Date.now() }),
    pause: () => setT({ running: false, base: elapsed, startedAt: null }),
    reset: () => setT({ running: false, base: 0, startedAt: null }),
  };
}
function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)(), o = ctx.createOscillator(), g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination); o.frequency.value = 880; g.gain.value = 0.08; o.start(); o.stop(ctx.currentTime + 0.25);
  } catch {}
}
const STAGES = wb.script.stages;
const stageAt = (elapsed) => STAGES.find((s) => elapsed / 60 >= s.start && elapsed / 60 < s.end) || STAGES[STAGES.length - 1];

/* One slim bar: time, progress with reminder marks, controls, reminder text. */
function ClockBar({ col, tm, stage }) {
  const [sound, setSound] = useStored("wbSound", true);
  const [dismissed, setDismissed] = useState(null);
  const remaining = SESSION - tm.elapsed;
  const crossed = wb.session.remindAtRemaining.filter((r) => remaining <= r.left * 60);
  const current = crossed.length ? crossed[crossed.length - 1] : null;
  const lastRef = useRef(current && current.left);
  useEffect(() => {
    const left = current ? current.left : null;
    if (left !== lastRef.current && tm.running && left != null) { if (sound) beep(); setDismissed(null); }
    lastRef.current = left;
  }, [current && current.left]);
  const over = remaining < 0, pct = Math.min(100, (tm.elapsed / SESSION) * 100);
  const started = tm.elapsed > 0;
  return (
    <div style={{ position: "sticky", top: 52, zIndex: 10, marginBottom: 16 }}>
      <Panel style={{ marginBottom: 0, padding: "12px 18px", background: C.panel, boxShadow: "0 10px 30px rgba(0,0,0,.45)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
          <div className="cdh-disp" style={{ fontSize: 30, fontWeight: 700, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", color: over ? C.danger : C.text, lineHeight: 1 }}>{over ? "+" + mmss(-remaining) : mmss(remaining)}</div>
          <div style={{ flex: "1 1 220px", minWidth: 180 }}>
            <div style={{ fontSize: 12.5, color: C.sub, marginBottom: 6 }}><b style={{ color: col }}>{started ? "Now" : "Plan"}</b> · {stage.title} · {stage.start}-{stage.end} min</div>
            <div style={{ position: "relative", height: 6, background: C.hairline, borderRadius: 3 }}>
              <div style={{ position: "absolute", inset: "0 auto 0 0", width: pct + "%", background: over ? C.danger : col, borderRadius: 3, transition: "width .5s linear" }} />
              {wb.session.remindAtRemaining.map((r) => <Tip key={r.left} focusable={false} title={r.title} text={r.text} style={{ position: "absolute", left: (1 - (r.left * 60) / SESSION) * 100 + "%", top: -4, width: 12, height: 14, transform: "translateX(-50%)", cursor: "default" }}><span style={{ display: "block", width: 2, height: 14, margin: "0 auto", background: C.muted }} /></Tip>)}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {tm.running ? <Button onClick={tm.pause}>Pause</Button> : <Button primary onClick={tm.start}>{started ? "Resume" : "Start session"}</Button>}
            <Button onClick={tm.reset}>Reset</Button>
            <Tip focusable={false} title={sound ? "Reminder sound on" : "Reminder sound off"}><button className="hub-icon" aria-label="Toggle reminder sound" aria-pressed={sound} onClick={() => setSound(!sound)}>{sound ? soundOn : soundOff}</button></Tip>
          </div>
        </div>
        {current && dismissed !== current.left && (
          <div role="status" style={{ marginTop: 10, display: "flex", gap: 12, alignItems: "flex-start", border: `1px solid ${col}`, background: col + "1f", borderRadius: 10, padding: "8px 12px" }}>
            <div style={{ flex: 1, fontSize: 13, color: C.body, lineHeight: 1.5 }}><b style={{ color: C.text }}>{current.title}.</b> {current.text}</div>
            <Button onClick={() => setDismissed(current.left)}>Got it</Button>
          </div>
        )}
      </Panel>
    </div>
  );
}

/* ─── page: question on the left, what to do on the right ─────────────── */
const SEGS = [{ id: "run", label: "Run of show" }, { id: "nudge", label: "If stuck" }, { id: "score", label: "Debrief & score" }];
const SEG_FOR = { stage: "run", design: "nudge", debrief: "score" };

export default function Whiteboard({ col, openFocus }) {
  const [pid, setPid] = useStored("wbPrompt", wb.defaultPrompt);
  const [checks, setChecks] = useStored("wbChecks", {});
  const [mine, setMine] = useStored("wbFocus", null);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState([]);
  const [sel, setSel] = useState(null);
  const tm = useSessionTimer();
  const p = wb.prompts.find((x) => x.id === pid) || wb.prompts.find((x) => x.id === wb.defaultPrompt);
  const preset = ROUNDS.find((r) => r.id === "whiteboard").preset;
  const picked = mine || preset;
  const focus = picked.map((k) => focusByKey[k]).filter(Boolean);
  const sameAsPreset = (l) => l.length === preset.length && l.every((k) => preset.includes(k));
  const stage = stageAt(tm.elapsed);
  const autoSeg = tm.elapsed > 0 ? SEG_FOR[stage.id] : "run";
  useEffect(() => setSel(null), [autoSeg]);
  const seg = sel || autoSeg;
  const stall = p.stallProbes || [];
  const st = (id) => STAGES.find((s) => s.id === id);
  const now = (id) => tm.elapsed > 0 && stage.id === id;
  const started = tm.elapsed > 0;
  const open = (id) => now(id);

  return (
    <div style={{ paddingBottom: "clamp(3rem,6vw,5rem)" }}>
      <Panel style={{ padding: "14px 18px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
          <Label style={{ marginBottom: 0, marginRight: 4 }}>Prompt</Label>
          <select className="cdh-chat-input" aria-label="Prompt" value={p.id} onChange={(e) => setPid(e.target.value)} style={{ minWidth: 260, padding: "8px 12px", fontSize: 13.5 }}>
            {wb.prompts.map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}
          </select>
        </div>
        {!editing ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginTop: 10 }}>
            <Label style={{ marginBottom: 0, marginRight: 4 }}>Focus</Label>
            {focus.map((f) => <button key={f.key} className="hub-opt" onClick={() => openFocus(f.key)}>{f.name}</button>)}
            {focus.length === 0 && <span style={{ fontSize: 13, color: C.muted }}>None selected</span>}
            <button className="cdh-ghostbtn" onClick={() => { setDraft(picked); setEditing(true); }}>Edit focus areas</button>
            {!sameAsPreset(picked) && <button className="cdh-ghostbtn" onClick={() => setMine(null)}>Reset to default</button>}
          </div>
        ) : (
          <div style={{ marginTop: 12, paddingTop: 14, borderTop: `1px solid ${C.hairline}` }}>
            <FocusPicker bare col={col} picked={draft} toggle={(k) => setDraft(draft.includes(k) ? draft.filter((x) => x !== k) : [...draft, k])} clear={() => setDraft([])} emptyText="None selected. Search below." onReset={!sameAsPreset(draft) ? () => setDraft(preset) : null} />
            <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 14 }}>
              <Button primary onClick={() => { setMine(sameAsPreset(draft) ? null : draft); setEditing(false); }}>Save</Button>
              <Button onClick={() => setEditing(false)}>Cancel</Button>
            </div>
          </div>
        )}
      </Panel>

      <ClockBar col={col} tm={tm} stage={stage} />

      <div className="wb-grid">
        {/* LEFT: the question, and what to say if they ask */}
        <div className="wb-rail">
          <Panel style={{ marginBottom: 0 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
              <div>
                <h2 className="cdh-disp" style={{ margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: "-0.015em" }}>{p.title}</h2>
                {p.targetLevel && <div style={{ fontSize: 12.5, color: C.sub }}>Written for {p.targetLevel}</div>}
              </div>
              <CopyBtn text={p.description} label="Copy prompt" />
            </div>
            <Head color={col}>What the candidate sees</Head>
            <Para text={p.description} />
            {p.image && IMAGES[p.image] && <img src={IMAGES[p.image]} alt={p.title + " device"} style={{ marginTop: 12, maxWidth: 380, width: "100%", borderRadius: 10, border: `1px solid ${C.hairline}` }} />}
            {p.descriptionNote && <Empty>{p.descriptionNote}</Empty>}
            {p.hidden && <>
              <Head color={col}>Only if they ask</Head>
              <List items={p.hidden} />
            </>}
          </Panel>
        </div>

        {/* RIGHT: what to do, one view at a time */}
        <div>
          <div style={{ marginBottom: 14 }}><Segmented full value={seg} onChange={setSel} options={SEGS} /></div>
          <Panel style={{ marginBottom: 0 }}>
            {seg === "run" && <div key={"run" + autoSeg + stage.id} className="wb-accs" style={{ margin: "-4px 0" }}>
              <Acc col={col} title="Before the session" hint={`${Object.values(checks).filter(Boolean).length}/${wb.setup.before.length} done`} defaultOpen={!started} right={<button className="hub-link" onClick={() => setChecks({})} style={{ fontSize: 12, color: C.sub, textDecoration: "underline" }}>Clear</button>}>
                <List plain items={wb.setup.before.map((x) => (
                  <label key={x.id} style={{ display: "flex", gap: 10, cursor: "pointer", alignItems: "flex-start" }}>
                    <input type="checkbox" checked={!!checks[x.id]} onChange={() => setChecks({ ...checks, [x.id]: !checks[x.id] })} style={{ marginTop: 5, accentColor: C.green }} />
                    <span style={{ textDecoration: checks[x.id] ? "line-through" : "none", opacity: checks[x.id] ? 0.55 : 1 }}>
                      {x.dynamic === "prompt" ? <>{x.text.replace(/\.$/, "")}: <b style={{ color: C.text }}>{p.title}</b>.</> : x.text}
                    </span>
                  </label>
                ))} />
              </Acc>
              <Acc col={col} title={st("stage").title} hint={`${st("stage").start}-${st("stage").end} min`} tag={now("stage") ? "now" : null} defaultOpen={open("stage") || !started && false} right={<CopyBtn text={st("stage").say.join(" ")} label="Copy script" />}>
                <Quotes items={st("stage").say} />
                <List items={st("stage").notes} style={{ marginTop: 10 }} />
                {p.setup && <><Head style={{ margin: "14px 0 6px" }}>For this prompt: set them up</Head><List items={p.setup} /></>}
              </Acc>
              <Acc col={col} title={st("design").title} hint={`${st("design").start}-${st("design").end} min`} tag={now("design") ? "now" : null} defaultOpen={open("design")}>
                <List items={st("design").notes} />
                {p.timing && <><Head style={{ margin: "14px 0 6px" }}>For this prompt: timing</Head><List items={p.timing.map((t) => `${t.minutes} min: ${t.text}`)} />{p.timingNote && <p style={{ fontSize: 13, color: C.body, margin: "6px 0 0" }}>{p.timingNote}</p>}</>}
              </Acc>
              <Acc col={col} title={st("debrief").title} hint={`${st("debrief").start}-${st("debrief").end} min`} tag={now("debrief") ? "now" : null} defaultOpen={open("debrief")} right={<CopyBtn text={st("debrief").say.join(" ")} label="Copy script" />}>
                <Quotes items={st("debrief").say} />
                <List items={st("debrief").notes} style={{ marginTop: 10 }} />
              </Acc>
              <Acc col={col} title="After the session" defaultOpen={tm.elapsed > SESSION}><List items={wb.setup.submit.map((x) => x.text)} /></Acc>
            </div>}

            {seg === "nudge" && <div key={"nudge" + pid} className="wb-accs" style={{ margin: "-4px 0" }}>
                            {stall.map((x, i) => <Acc key={i} col={col} title={x.when} defaultOpen={stall.length <= 2 && i === 0}><Quotes items={x.ask} /></Acc>)}
              {p.usesCommonProbes && <Acc col={col} title="Probing questions" defaultOpen={stall.length === 0}><Quotes items={wb.commonProbes} /></Acc>}
              {p.optionalExtension && (
                <Acc col={col} title={`If there is time: ${p.optionalExtension.title}`} hint={`${p.optionalExtension.minutes} min`}>
                  <Para text={p.optionalExtension.text} /><List items={p.optionalExtension.constraints} />
                  <p style={{ fontSize: 13.5, color: C.body, lineHeight: 1.7 }}>{p.optionalExtension.followUp}</p>
                  {p.optionalExtension.stallProbes.map((x, i) => <div key={i}><div style={{ fontSize: 13.5, fontWeight: 700, color: C.text }}>{x.when}</div><Quotes items={x.ask} /></div>)}
                </Acc>
              )}
            </div>}

            {seg === "score" && <div key={"score" + pid} className="wb-accs" style={{ margin: "-4px 0" }}>
              {p.debrief && <Acc col={col} title="Debrief questions" hint={p.debriefNote} defaultOpen><Quotes items={p.debrief} /></Acc>}
              <Acc col={col} title={p.lookFor ? "What to look for" : "What you are assessing"} defaultOpen>
                <List items={p.lookFor || wb.tips.lookingFor} />
                {p.whyItMatters && <p style={{ margin: "8px 0 0", fontSize: 13, color: C.sub, lineHeight: 1.6 }}>{p.whyItMatters}</p>}
              </Acc>
              {p.topTier && <Acc col={C.success} tone={C.success} title="Top tier answer" defaultOpen><List items={p.topTier} /></Acc>}
              {p.redFlags && <Acc col={C.danger} tone={C.danger} title="Red flags" defaultOpen><List items={p.redFlags} /></Acc>}
              {p.calibration && (
                <Acc col={col} title="Calibration note" hint="scoring with other interviewers">
                  <p style={{ margin: "0 0 8px", fontSize: 13.5, color: C.body, lineHeight: 1.7 }}>{p.calibration.intro}</p>
                  <div style={{ fontSize: 13, fontWeight: 700, color: C.success }}>Score well even if not the reference layout</div><List items={p.calibration.scoreWell} />
                  <div style={{ fontSize: 13, fontWeight: 700, color: C.danger, marginTop: 8 }}>Score poorly however polished</div><List items={p.calibration.scorePoorly} />
                  <p style={{ margin: "8px 0 0", fontSize: 13.5, color: C.body, lineHeight: 1.7 }}>{p.calibration.tiebreak}</p>
                </Acc>
              )}
            </div>}
          </Panel>
        </div>
      </div>
    </div>
  );
}
