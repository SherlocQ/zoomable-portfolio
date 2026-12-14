const { useState } = React;
import { C } from "./hub-ui.js";
import { LEVELS, ROUNDS, focusByKey, presetFor } from "./data.js";
import { Label, Segmented, FocusPicker } from "./Guide.jsx";
import { Block } from "./Levels.jsx";
import wb from "../data/whiteboard.json";

// Overview cards for the Review writer section.
export const REVIEW_CARDS = [
  { id: "install", title: "Install the skill", desc: "Download the interview-review-writer skill and add it to your Claude. You only do this once." },
  { id: "start", title: "Start a review", desc: "Two ways. Type /interview-review-writer in Claude and answer its questions, or build a starting prompt here and paste it to skip the questions. Either way, attach your transcript and notes." },
  { id: "example", title: "See an example", desc: "A starter prompt, an interviewer's raw notes, and the review the skill writes from them." },
];

const SKILL_FILES = typeof __SKILL_FILES__ !== "undefined" ? __SKILL_FILES__ : [];
const SKILL_DATE = typeof __SKILL_DATE__ !== "undefined" ? __SKILL_DATE__ : "";

function downloadSkill() {
  const bin = atob(__SKILL_ZIP__);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  const url = URL.createObjectURL(new Blob([bytes], { type: "application/zip" }));
  const a = document.createElement("a");
  a.href = url; a.download = "interview-review-writer.zip"; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const Icon = ({ d, extra }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{extra}<path d={d} /></svg>
);
export const CopyIcon = <Icon d="M5 15V6a2 2 0 0 1 2-2h9" extra={<rect x="9" y="8" width="11" height="12" rx="2" />} />;
export const CheckIcon = <Icon d="m5 12.5 4.5 4.5L19 7.5" />;

export const Button = ({ onClick, children, primary, icon }) => (
  <button onClick={onClick} className={primary ? "" : "cdh-ghostbtn"}
    style={{ display: "inline-flex", alignItems: "center", gap: 8, ...(primary ? { border: "none", background: C.green, color: C.brandInk, fontWeight: 700, fontSize: 13.5, padding: "10px 20px", borderRadius: 10, cursor: "pointer" } : { fontSize: 13, padding: "8px 14px" }) }}>{icon}{children}</button>
);

// Numbered steps, same style as the reference hub's "steps" block.
function Steps({ items, col }) {
  return (
    <div>
      {items.map((it, j) => (
        <div key={j} style={{ display: "flex", gap: 16, position: "relative", paddingBottom: j < items.length - 1 ? 18 : 0 }}>
          {j < items.length - 1 && <span style={{ position: "absolute", left: 14, top: 34, bottom: 2, width: 2, background: `linear-gradient(${col}40, ${col}0d)` }} />}
          <div className="cdh-disp" style={{ flexShrink: 0, width: 30, height: 30, borderRadius: 9, background: `${col}16`, border: `1px solid ${col}33`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, color: col }}>{j + 1}</div>
          <div style={{ paddingTop: 3 }}>
            <div style={{ fontSize: 14.5, fontWeight: 700, color: C.text, marginBottom: it.body ? 4 : 0 }}>{it.title}</div>
            {it.body && <div style={{ fontSize: 13.5, color: C.body, lineHeight: 1.65 }}>{it.body}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Install ─────────────────────────────────────────────────────────── */
export function InstallSkill({ col }) {
  const [open, setOpen] = useState({ get: true, how: true, check: true });
  const flip = (k) => setOpen({ ...open, [k]: !open[k] });
  return (
    <div style={{ paddingBottom: "clamp(3rem,6vw,5rem)" }}>
      <Block title="Download the skill" open={open.get} onToggle={() => flip("get")} summary={SKILL_DATE ? `Packaged ${SKILL_DATE}` : ""}>
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "flex-start", paddingTop: 10 }}>
          <div style={{ flex: "1 1 320px" }}>
            <p style={{ margin: "0 0 14px", fontSize: 13.5, color: C.body, lineHeight: 1.65 }}>One zip with the skill and its references. It turns your interview notes and transcript into a review in a fixed format.</p>
            <Button primary onClick={downloadSkill}>Download interview-review-writer.zip</Button>
          </div>
          <div style={{ flex: "1 1 280px" }}>
            <Label>Inside the zip</Label>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 4 }}>
              {SKILL_FILES.map((f) => <li key={f} style={{ fontSize: 13, color: C.sub, fontFamily: "ui-monospace, Menlo, monospace" }}>{f.replace("interview-review-writer/", "")}</li>)}
            </ul>
          </div>
        </div>
      </Block>

      <Block title="Add it to Claude" open={open.how} onToggle={() => flip("how")}>
        <div style={{ paddingTop: 12 }}>
          <Steps col={col} items={[
            { title: "Claude desktop or claude.ai", body: "Open Claude's Skills settings and upload the zip." },
            { title: "Claude Code", body: "Unzip it and put the interview-review-writer folder in ~/.claude/skills/." },
          ]} />
        </div>
      </Block>

      <Block title="Check it works" open={open.check} onToggle={() => flip("check")}>
        <p style={{ margin: "10px 0 0", fontSize: 13.5, color: C.body, lineHeight: 1.65 }}>Start a new chat and type <code style={{ color: C.text }}>/</code>. You should see <code style={{ color: C.text }}>interview-review-writer</code> in the list. Select it, attach your transcript and notes, and answer its questions. Or paste a starting prompt from the Start a review tab to skip the questions.</p>
      </Block>
    </div>
  );
}

/* ─── Start a review ──────────────────────────────────────────────────── */
// 1 to 5 stars and the word each one stands for.
const SCORE_LABELS = ["", "Strong no", "No", "Maybe", "Yes", "Strong yes"];

// Five star rating. Value is the "n/5" string the skill expects. Starts unselected. Clicking the selected star again clears it.
// Hovering previews both the stars and the number; moving away returns to the chosen score. Only a click changes it.
function StarRating({ value, onChange }) {
  const [hover, setHover] = useState(0);
  const n = parseInt(value, 10) || 0;
  const shown = hover || n;
  const previewing = hover > 0 && hover !== n;
  return (
    <div role="radiogroup" aria-label="Overall score" onMouseLeave={() => setHover(0)} style={{ display: "inline-flex", alignItems: "center", gap: 2, height: 45 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <button key={i} role="radio" aria-checked={n === i} aria-label={`${i} out of 5, ${SCORE_LABELS[i]}`} onClick={() => { onChange(n === i ? "" : `${i}/5`); setHover(0); }} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(0)}
          style={{ border: "none", background: "none", padding: 3, cursor: "pointer", lineHeight: 0 }}>
          <svg width="22" height="22" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinejoin="round"
            style={{ display: "block", fill: i <= shown ? (previewing ? "var(--accent-line)" : "var(--accent)") : "none", stroke: i <= shown ? "var(--accent)" : C.muted, transition: "fill .12s, stroke .12s" }}>
            <path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.6l6.1-.8z" />
          </svg>
        </button>
      ))}
      <span style={{ marginLeft: 10, fontSize: 13, color: n ? C.text : C.sub, minWidth: 96, whiteSpace: "nowrap" }}>{shown ? `${shown} · ${SCORE_LABELS[shown]}` : "Not rated"}</span>
    </div>
  );
}

const Field = ({ label, children }) => <div><Label>{label}</Label>{children}</div>;
const input = { width: "100%" };

const REVIEW_TYPES = { presentation: "Presentation", technical: "Technical interview", whiteboard: "Whiteboard" };

// The starting prompt: the skill's command plus everything it needs for the review header and score line.
// The page has no transcript or notes (those are attached in Claude), so it collects what the skill would otherwise ask for.
export function buildPrompt(f) {
  const lines = ["/interview-review-writer", `Review type: ${REVIEW_TYPES[f.type]}`];
  if (f.candidate) lines.push(`Candidate: ${f.candidate}`);
  if (f.type !== "whiteboard" && f.role) lines.push(`Role: ${f.role}`);
  if (f.type === "whiteboard" && f.prompt) lines.push(`Whiteboard prompt: ${f.prompt}`);
  if (f.reviewer) lines.push(`Reviewer: ${f.reviewer}`);
  if (f.level) lines.push(`Level: ${f.level}`);
  if (f.areas.length) lines.push(`Focus areas: ${f.areas.join(", ")}`);
  if (f.score) lines.push(`Overall score: ${f.score}, ${SCORE_LABELS[parseInt(f.score, 10)]}`);
  if (f.impression) lines.push(`Overall impression: ${f.impression}`);
  lines.push("", f.type === "whiteboard" ? "I will attach the transcript and notes next, plus screenshots of the board." : "I will attach the transcript and notes next.");
  return lines.join("\n");
}

export function StartReview({ level, round, picked, setPicked, form, setForm, col }) {
  const [open, setOpen] = useState({ details: true, prompt: true, next: true });
  const [copied, setCopied] = useState(false);
  const [editAreas, setEditAreas] = useState(false);
  const flip = (k) => setOpen({ ...open, [k]: !open[k] });
  const lv = LEVELS.find((l) => l.id === level);
  const f = {
    type: form.type ?? (round === "whiteboard" ? "whiteboard" : "technical"),
    role: form.role ?? `${lv.title} (${lv.id})`,
    level: lv.id,
    areas: picked.map((k) => focusByKey[k].name),
    candidate: "", reviewer: "", prompt: "", score: "", impression: "", ...form,
  };
  f.role = form.role ?? f.role;
  const set = (k) => (v) => setForm({ ...form, [k]: v });
  const text = (k, extra) => <input className="cdh-chat-input" style={input} value={f[k]} onChange={(e) => set(k)(e.target.value)} {...extra} />;
  // Switching type loads that type's default focus areas, the same ones the skill uses.
  const changeType = (t) => {
    setForm({ ...form, type: t });
    setPicked(presetFor(ROUNDS.find((r) => r.id === t).preset, lv.track));
  };
  const toggle = (k) => setPicked(picked.includes(k) ? picked.filter((x) => x !== k) : [...picked, k]);
  const prompt = buildPrompt(f);
  const copy = (text) => () => navigator.clipboard?.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); });

  return (
    <div style={{ paddingBottom: "clamp(3rem,6vw,5rem)" }}>
      <Block title="Review details" open={open.details} onToggle={() => flip("details")} summary="Anything you skip is left out of the review.">
        <div className="hub-form" style={{ paddingTop: 14 }}>
          <div className="hub-full">
            <Field label="Review type">
              <Segmented value={f.type} onChange={changeType} options={[{ id: "presentation", label: "Presentation" }, { id: "technical", label: "Technical interview" }, { id: "whiteboard", label: "Whiteboard" }]} />
            </Field>
          </div>
          <div className="hub-full">
          {editAreas ? (
            // The picker already shows the label and the selected areas, so it replaces the summary row while editing.
            <div style={{ position: "relative" }}>
              <FocusPicker bare col={col} picked={picked} toggle={toggle} clear={() => setPicked([])} />
              <div style={{ position: "absolute", top: 0, right: 0 }}><button className="cdh-ghostbtn" onClick={() => setEditAreas(false)}>Done</button></div>
            </div>
          ) : (
            <div>
              <Label>Focus areas</Label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7, alignItems: "center" }}>
                {picked.length === 0 && <span style={{ fontSize: 13, color: C.sub }}>None chosen. The skill will use the defaults for the review type.</span>}
                {picked.map((k) => <span key={k} className="hub-opt" data-on="true" style={{ pointerEvents: "none" }}>{focusByKey[k].name}</span>)}
                <button className="cdh-ghostbtn" onClick={() => setEditAreas(true)}>Change</button>
              </div>
            </div>
          )}
          </div>
          <Field label="Candidate name">{text("candidate", { placeholder: "Jane Doe" })}</Field>
          {f.type !== "whiteboard" ? <Field label="Role title">{text("role")}</Field> : <Field label="Whiteboard prompt">
            <select className="cdh-chat-input" style={input} value={f.prompt} onChange={(e) => set("prompt")(e.target.value)}>
              <option value="">Choose a prompt</option>
              {wb.prompts.map((x) => <option key={x.id} value={x.title}>{x.title}</option>)}
            </select>
          </Field>}
          <Field label="Your name">{text("reviewer")}</Field>
          <Field label="Overall score"><StarRating value={f.score} onChange={set("score")} /></Field>
          <div className="hub-full"><Field label="Overall impression"><textarea className="cdh-chat-input" style={{ ...input, resize: "vertical" }} rows={2} value={f.impression} onChange={(e) => set("impression")(e.target.value)} /></Field></div>
        </div>
      </Block>

      <Block title="Your prompt" open={open.prompt} onToggle={() => flip("prompt")}
        controls={<Button primary icon={copied ? CheckIcon : CopyIcon} onClick={copy(prompt)}>{copied ? "Copied" : "Copy prompt"}</Button>}>
        <pre style={{ margin: "12px 0 0", padding: "14px 16px", background: C.bg, border: `1px solid ${C.hairline}`, borderRadius: 12, color: C.text, fontSize: 13, lineHeight: 1.65, whiteSpace: "pre-wrap", wordBreak: "break-word", fontFamily: "ui-monospace, Menlo, monospace" }}>{prompt}</pre>
        <p style={{ margin: "12px 0 0", fontSize: 12.5, color: C.sub, lineHeight: 1.6 }}>Nothing on this page is stored or sent anywhere. Your transcript and notes go straight to your own Claude.</p>
      </Block>

      <Block title="What happens next" open={open.next} onToggle={() => flip("next")}>
        <div style={{ paddingTop: 12 }}>
          <Steps col={col} items={[
            { title: "Paste the prompt into a new Claude chat", body: "Use a chat where the skill is installed. You can also skip this page: type /interview-review-writer, attach your material, and the skill asks for the review type, track, level, focus areas and score instead." },
            { title: "Attach your transcript and notes", body: f.type === "whiteboard" ? "Attach the files or paste the text. For a whiteboard review, also attach screenshots of the board." : "Attach the files or paste the text. The skill needs at least one of them." },
            { title: "Get the review", body: "With this prompt the skill does not ask for the review type, level, focus areas or score. It writes the review from the prompt, your transcript and notes. If the transcript is very short, it tells you and asks for more context in the chat first." },
            { title: "Check the draft", body: "If a line is not accurate, tell Claude which one. It re-checks your transcript and notes before changing it." },
            { title: "Submit your feedback", body: "Use the rubric to confirm the rating and whether the candidate meets the level." },
          ]} />
        </div>
      </Block>
    </div>
  );
}
