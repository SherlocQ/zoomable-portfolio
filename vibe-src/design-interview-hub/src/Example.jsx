const { useState } = React;
import { C } from "./hub-ui.js";
import { Block } from "./Levels.jsx";
import { buildPrompt } from "./Review.jsx";

// A worked example of the review writer: the starter prompt, the interviewer's raw notes, and the review the skill writes from them.
const FORM = {
  type: "technical", candidate: "Jordan Lee", role: "Staff Product Designer (IC3)", reviewer: "Sam Rivera", level: "IC3",
  areas: ["User-centered Design", "Systems Thinking", "AI-assisted Workflow"], score: "4/5", impression: "",
};

const NOTES = `Technical interview, 60 min. Jordan, Staff PD loop.

Project: rebuilt onboarding for a team scheduling app (B2B, ~2k admins)
- started from support tickets, 40% of tickets were "how do I invite my team"
- ran 6 calls w/ admins who churned in month 1. found they set up the account but never invited anyone
- reframed goal from "finish setup" to "first shift scheduled with a real teammate"
- tested 3 flows as clickable protos, picked the one that skipped profile setup
- activation went from 31% to 44% in 8 weeks (J said eng shipped in 2 sprints)
- when I asked what they'd do differently: "talk to admins who stayed, not just churned ones"

Systems:
- noticed invite flow was built 3 different ways across web, mobile, settings
- proposed 1 invite component, worked w/ DS team to add it. now used in 5 places
- I asked about edge cases: SSO orgs, invites to existing users. covered SSO, had not thought about existing users. thought it through live, decent answer
- didn't talk much about how the change affected billing / seat counts (I asked, answer was vague)

AI:
- uses Claude to cluster support tickets before research, then reads a sample to check
- built a quick coded prototype with an AI coding tool for the invite flow test
- when I asked where they don't trust it: "summaries that sound confident, I always check the source tickets"
- nothing on designing AI features themselves, only using AI tools

Overall: strong story, clear outcomes, good collaborator. Some gaps on wider system effects.`;

const REVIEW = `**Interview Review, Jordan Lee**
**Role:** Staff Product Designer (IC3)
**Reviewer:** Sam Rivera
**Overall score:** 4/5, Yes

**1. User-centered Design**

**Strengths**
- Reframes the problem around what users actually need, which is the core of the role at this level. Jordan moved the onboarding goal from "finish setup" to "first shift scheduled with a real teammate" after calls with admins who churned in their first month.
- Tests options with users before committing, and ties the result to a measurable outcome. Jordan tested three clickable flows, chose the one that skipped profile setup, and reported activation rising from 31% to 44% in eight weeks.

**Gaps**
- Research leaned on one side of the user base. When I asked what they would do differently, Jordan said they would also talk to admins who stayed, not only those who churned.

**2. Systems Thinking**

**Strengths**
- Spots inconsistency across surfaces and fixes it at the system level. Jordan found the invite flow built three different ways and worked with the design system team on one shared component, now used in five places.

**Gaps**
- Knock on effects outside the product surface were not evidenced. When I asked how the change affected billing and seat counts, the answer stayed general.
- Some edge cases surfaced only when prompted. Jordan had covered SSO organizations but had not considered invites to existing users, and worked through it live when I asked.

**3. AI-assisted Workflow**

**Strengths**
- Uses AI to go faster while keeping judgment with the designer. Jordan clusters support tickets with Claude before research, then reads a sample to check the result.
- Prototypes in code when a static design cannot answer the question. Jordan built a coded prototype with an AI coding tool for the invite flow test.

**Gaps**
- Designing AI features, as opposed to using AI tools, was not evidenced in this interview.

**Summary**
Jordan Lee is a clear, outcome driven product designer, and my recommendation is 4/5, Yes. The story was well structured, with the strongest signals in reframing the problem around real users, testing before committing, and fixing a pattern at the system level. The work fits a Staff role on a product area with a shared design system.

To probe in later rounds: how Jordan reasons about effects beyond the screen, such as billing and seat counts, and whether they have designed AI powered features, not only used AI tools.`;

// Bold spans and bullets are all the review format uses.
const inline = (t) => t.split(/(\*\*[^*]+\*\*)/g).map((s, i) => s.startsWith("**") ? <strong key={i} style={{ color: C.text, fontWeight: 700 }}>{s.slice(2, -2)}</strong> : s);
function Rendered({ text }) {
  const out = [];
  text.split("\n").forEach((line, i) => {
    if (!line.trim()) return out.push(<div key={i} style={{ height: 10 }} />);
    if (line.startsWith("- ")) return out.push(
      <div key={i} style={{ position: "relative", paddingLeft: 18, margin: "4px 0" }}>
        <span style={{ position: "absolute", left: 2, top: 8, width: 5, height: 5, borderRadius: 2, background: "var(--accent)" }} />{inline(line.slice(2))}
      </div>);
    out.push(<div key={i}>{inline(line)}</div>);
  });
  return <div style={{ fontSize: 13.5, color: C.body, lineHeight: 1.65 }}>{out}</div>;
}

const mono = { margin: "12px 0 0", padding: "14px 16px", background: C.bg, border: `1px solid ${C.hairline}`, borderRadius: 12, color: C.text, fontSize: 13, lineHeight: 1.65, whiteSpace: "pre-wrap", wordBreak: "break-word", fontFamily: "ui-monospace, Menlo, monospace" };

export function ExampleReview() {
  const [open, setOpen] = useState({ prompt: true, notes: true, review: true });
  const flip = (k) => setOpen({ ...open, [k]: !open[k] });
  return (
    <div style={{ paddingBottom: "clamp(3rem,6vw,5rem)" }}>
      <Block title="1. Starter prompt" open={open.prompt} onToggle={() => flip("prompt")} summary="Built on the Start a review tab.">
        <pre style={mono}>{buildPrompt(FORM)}</pre>
      </Block>
      <div className="wb-grid">
        <Block title="2. Interviewer notes" open={open.notes} onToggle={() => flip("notes")} summary="Pasted as they were typed.">
          <pre style={mono}>{NOTES}</pre>
        </Block>
        <Block title="3. Review from the skill" open={open.review} onToggle={() => flip("review")} summary="Fixed format, every line traced to the notes.">
          <div style={{ paddingTop: 12 }}><Rendered text={REVIEW} /></div>
        </Block>
      </div>
    </div>
  );
}
