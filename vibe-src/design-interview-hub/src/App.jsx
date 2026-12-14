const { useEffect, useMemo, useRef, useState } = React;
import { C, CSS, Reveal, Illo, DuotoneIcon } from "./hub-ui.js";
import { SECTIONS, BUCKET_ORDER, BUCKET_COLOR, ILLO_PAIR, BUCKET_ILLO, BUCKET_DESC } from "./sections.js";
import { DEFAULT_LEVEL, presetFor, searchIndex, norm, focusByKey, LEVELS } from "./data.js";
import Guide, { GUIDE_CARDS } from "./Guide.jsx";
import Whiteboard from "./Whiteboard.jsx";
import { CompareLevels, LEVEL_CARDS } from "./Levels.jsx";
import { InstallSkill, StartReview, REVIEW_CARDS } from "./Review.jsx";
import { ExampleReview } from "./Example.jsx";
import { FocusDetail, QuestionDetail } from "./Detail.jsx";
import { useStored } from "./store.js";
import { HUB_CSS, accentVars } from "./theme.js";
import { scrollMemo, applyScroll } from "./nav.js";

export default function App() {
  const [route, setRoute] = useState({ view: "home" });
  const [stack, setStack] = useState([]);   // pages we came from, for the Back button on detail pages
  const [openCards, setOpenCards] = useState({});
  const [aiOnly, setAiOnly] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useStored("sidebar", false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [track, setTrack] = useStored("track", "IC");
  const [level, setLevel] = useStored("level", "IC3");
  const [round, setRound] = useStored("round", "other");
  const [picked, setPicked] = useStored("picked", []);
  // Review details are candidate data, so they live in memory only and are never written to storage.
  const [reviewForm, setReviewForm] = useState({});

  useEffect(() => {
    const h = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearchOpen(true); } };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  const getScroll = () => (document.querySelector("[data-main]") || {}).scrollTop || 0;
  // go: top level navigation (sidebar, tabs, home cards). It starts a new trail.
  const go = (r) => { setStack([]); setRoute(r); };
  // push: opening a detail page. Remembers where we were, including the scroll position.
  const push = (r) => { setStack((s) => [...s, { route, scroll: getScroll() }]); setRoute(r); };
  const back = () => {
    const e = stack[stack.length - 1];
    if (!e) return go({ view: "home" });
    scrollMemo.restore = e.scroll;
    setStack(stack.slice(0, -1)); setRoute(e.route);
  };
  const guide = { track, setTrack, level, setLevel, round, setRound, picked, setPicked, openCards, setOpenCards, aiOnly, setAiOnly };
  const section = route.view === "section" ? SECTIONS.find((s) => s.id === route.sectionId) : null;
  const review = { reviewForm, setReviewForm };
  const plan = (patch) => { patch(); go({ view: "section", sectionId: "guide", tab: "plan" }); };
  // Detail pages: a skill or capability, and a single question. Searching only navigates, it never changes the interview plan.
  const openFocus = (key) => push({ view: "focus", key });
  const openQuestion = (key, qtrack, idx) => {
    const tr = qtrack === "ic" ? "IC" : "Manager";
    if (tr !== track) { setTrack(tr); setLevel(DEFAULT_LEVEL[tr]); }
    push({ view: "question", key, qtrack, idx });
  };
  // Searching a level opens Compare levels with that level selected, on its track.
  const openLevel = (l) => { setTrack(l.track); setLevel(l.id); go({ view: "section", sectionId: "levels", tab: "compare", solo: Date.now() }); };
  const rubricCol = BUCKET_COLOR.Rubric;

  return (
    <div className="cdh-root" style={{ display: "flex", minHeight: "100vh", width: "100%" }}>
      <style>{CSS}{HUB_CSS}</style>
      <Rail route={route} go={go} open={sidebarOpen} setOpen={setSidebarOpen} onSearch={() => setSearchOpen(true)} />
      <div style={{ flex: 1, minWidth: 0 }}>
        {route.view === "home" && <HomePage go={go} />}
        {section && <SectionPage section={section} route={route} go={go} guide={guide} plan={plan} review={review} openFocus={openFocus} openQuestion={openQuestion} />}
        {route.view === "focus" && <FocusDetail f={focusByKey[route.key]} col={rubricCol} guide={guide} go={go} back={back} openQuestion={openQuestion} />}
        {route.view === "question" && <QuestionDetail f={focusByKey[route.key]} qtrack={route.qtrack} idx={route.idx} col={rubricCol} guide={guide} go={go} back={back} openFocus={openFocus} openQuestion={openQuestion} />}
      </div>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} go={go} openFocus={openFocus} openQuestion={openQuestion} openLevel={openLevel} />
    </div>
  );
}

/* ─── left rail (ported from the reference hub) ───────────────────────── */
function RailRow({ open, label, accent, active, onClick, renderIcon }) {
  const [hover, setHover] = useState(false);
  const on = active || hover;
  return (
    <button className="cdh-railbtn" onClick={onClick} aria-label={label} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ cursor: "pointer", background: on ? (accent || C.green) + "1f" : undefined,
        ...(open ? { width: "100%", height: 44, justifyContent: "flex-start", padding: "0 11px", gap: 13 } : {}) }}>
      {active && !open && <span style={{ position: "absolute", left: -14, top: 11, bottom: 11, width: 3, borderRadius: 3, background: accent || C.green }} />}
      <span style={{ width: 24, height: 24, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>{renderIcon(on)}</span>
      {open && <span style={{ fontSize: 13.5, fontWeight: active ? 700 : 600, color: active ? C.text : C.body, whiteSpace: "nowrap" }}>{label}</span>}
      {!open && <span className="tip">{label}</span>}
    </button>
  );
}

function Rail({ route, go, open, setOpen, onSearch }) {
  const [drawerHover, setDrawerHover] = useState(false);
  const activeId = route.view === "section" ? route.sectionId : null;
  const svg = (children, stroke) => (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke .15s" }}>{children}</svg>
  );
  return (
    <div className="cdh-scroll"
      onClick={(e) => { if (e.target.closest("button, a")) return; setOpen(!open); }}
      style={{ width: open ? 252 : 64, flexShrink: 0, background: C.rail, borderRight: `1px solid ${C.hairline}`, display: "flex", flexDirection: "column", alignItems: open ? "stretch" : "center",
        padding: open ? "14px 10px" : "14px 0", gap: 6, height: "100vh", position: "sticky", top: 0, zIndex: 40, overflow: open ? "hidden auto" : "visible", cursor: "pointer", transition: "width .2s cubic-bezier(.2,.7,.3,1)" }}>
      <div style={{ display: "flex", flexDirection: "column", width: "100%", alignItems: open ? "stretch" : "center", gap: 4, marginBottom: 2 }}>
        <div style={{ display: "flex", justifyContent: open ? "flex-end" : "center", width: "100%" }}>
          <button onClick={(e) => { e.stopPropagation(); setOpen(!open); }} aria-label={open ? "Close sidebar" : "Open sidebar"} className="cdh-railbtn"
            onMouseEnter={() => setDrawerHover(true)} onMouseLeave={() => setDrawerHover(false)}
            style={{ width: 38, height: 38, flexShrink: 0, position: "relative", background: drawerHover ? "rgba(255,255,255,0.06)" : undefined }}>
            <span style={{ width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={drawerHover ? C.text : C.sub} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5" /><line x1="9" y1="4" x2="9" y2="20" /></svg>
            </span>
            {!open && <span className="tip">Open sidebar</span>}
          </button>
        </div>
        <RailRow open={open} label="Home" active={route.view === "home"} onClick={() => go({ view: "home" })}
          renderIcon={(on) => svg(<><path d="M3 10.8 12 3.5l9 7.3" /><path d="M5.5 9v10.5a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9" /><path d="M9.5 20.5v-6h5v6" /></>, on ? C.green : C.sub)} />
        <RailRow open={open} label="Search" onClick={onSearch}
          renderIcon={(on) => svg(<><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></>, on ? C.text : C.sub)} />
      </div>
      <div style={{ width: open ? "auto" : 28, height: 1, background: C.hairline, margin: open ? "4px 8px 6px" : "4px 0 6px" }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1, width: "100%", alignItems: open ? "stretch" : "center" }}>
        {SECTIONS.map((sec) => {
          const col = BUCKET_COLOR[sec.bucket];
          return <RailRow key={sec.id} open={open} label={sec.label} accent={col} active={activeId === sec.id}
            onClick={(e) => { e.stopPropagation(); go({ view: "section", sectionId: sec.id, tab: "overview" }); }}
            renderIcon={(on) => <DuotoneIcon kind={sec.icon} color={on ? col : C.sub} size={22} />} />;
        })}
      </div>
    </div>
  );
}

/* ─── home ────────────────────────────────────────────────────────────── */
function BucketBox({ bucket, items, go }) {
  const col = BUCKET_COLOR[bucket];
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ display: "flex", flexDirection: "column", height: "100%", background: C.card, borderRadius: 20, overflow: "hidden", border: `1px solid ${h ? col + "77" : C.border}`,
        transform: h ? "translateY(-6px)" : "none", boxShadow: h ? "0 24px 55px rgba(0,0,0,0.5)" : "none", transition: "transform .22s cubic-bezier(.2,.7,.3,1), box-shadow .22s, border-color .18s" }}>
      <div style={{ position: "relative", height: "clamp(72px,13vh,140px)", flexShrink: 0, background: `linear-gradient(135deg, ${col}22, ${C.cardDim} 72%)` }}>
        <span style={{ position: "absolute", inset: 0, opacity: h ? 0.55 : 0.4, transition: "opacity .2s" }}><Illo variant={BUCKET_ILLO[bucket]} colors={ILLO_PAIR[bucket]} /></span>
      </div>
      <div style={{ padding: "clamp(12px,2vh,20px) 22px clamp(14px,2.2vh,22px)", display: "flex", flexDirection: "column", flex: 1 }}>
        <h3 className="cdh-disp" style={{ margin: 0, fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em" }}>{items.length === 1 ? items[0].label : bucket}</h3>
        <p style={{ margin: "9px 0 0", fontSize: 13, lineHeight: 1.55, color: C.body }}>{BUCKET_DESC[bucket]}</p>
        <div style={{ flex: 1 }} />
        <button onClick={() => go({ view: "section", sectionId: items[0].id, tab: "overview" })}
          onMouseEnter={(e) => { e.currentTarget.style.textDecoration = "underline"; }} onMouseLeave={(e) => { e.currentTarget.style.textDecoration = "none"; }}
          style={{ marginTop: 14, alignSelf: "flex-start", border: "none", background: "transparent", padding: 0, cursor: "pointer", fontFamily: "inherit", fontSize: 12.5, fontWeight: 700, color: col, textUnderlineOffset: 3 }}>Explore →</button>
      </div>
    </div>
  );
}

function HeroCta({ label, onClick }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ border: "none", fontFamily: "inherit", fontSize: 14, fontWeight: 700, padding: "12px 26px", borderRadius: 12, cursor: "pointer", transition: "background .15s, box-shadow .15s",
        background: h ? "#74e95f" : C.green, color: C.brandInk, boxShadow: h ? "0 12px 30px -10px rgba(99,223,78,0.55)" : "none" }}>{label}</button>
  );
}

function HomePage({ go }) {
  const wrap = useRef(null);
  const homeRef = useRef(null);
  useEffect(() => { if (homeRef.current) applyScroll(homeRef.current); }, []);
  const [cols, setCols] = useState(3);
  useEffect(() => {
    const el = wrap.current; if (!el) return;
    const measure = () => { const w = el.clientWidth; setCols(w >= 760 ? 3 : w >= 480 ? 2 : 1); };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(el);
    window.addEventListener("resize", measure);
    return () => { if (ro) ro.disconnect(); window.removeEventListener("resize", measure); };
  }, []);
  const rings = [
    { rx: 1000, ry: 280, rot: -8, col: C.blue, t: "30s", b: "8.5s", delay: "-12s, -3s" },
    { rx: 780, ry: 370, rot: 14, col: C.indigo, t: "36s", b: "11s", rev: true, delay: "-21s, -7s" },
    { rx: 1080, ry: 200, rot: 4, col: C.teal, t: "26s", b: "9.5s", delay: "-5s, -1.5s" },
    { rx: 630, ry: 425, rot: -21, col: C.purple, t: "33s", b: "7.5s", rev: true, delay: "-16s, -5s" },
  ];
  return (
    <div className="cdh-scroll" data-main ref={homeRef} style={{ flex: 1, overflowY: "auto", scrollbarGutter: "stable", height: "100vh" }}>
      <div style={{ position: "relative", minHeight: "100%", display: "flex", flexDirection: "column" }}>
        <div aria-hidden style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0, overflow: "hidden", pointerEvents: "none" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: -120 }}>
            {rings.map((o, i) => (
              <React.Fragment key={i}>
                <div className="cdh-ring" style={{ width: o.rx * 2, height: o.ry * 2, top: "calc(100vh - 230px)", borderColor: `${o.col}59`, transform: `translate(-50%,-50%) rotate(${o.rot}deg)` }} />
                <div style={{ position: "absolute", left: "50%", top: "calc(100vh - 230px)", transform: `rotate(${o.rot}deg)` }}>
                  <span className="cdh-pulse" style={{ width: 46, height: 3, borderRadius: 3, offsetPath: `ellipse(${o.rx}px ${o.ry}px at 0px 0px)`, animationDuration: `${o.t}, ${o.b}`, animationDirection: o.rev ? "reverse, normal" : "normal, normal", animationDelay: o.delay,
                    background: `linear-gradient(${o.rev ? "270deg" : "90deg"}, transparent, ${C.green} 55%, #d9ffd0 92%, #ffffff)`, filter: `drop-shadow(0 0 6px ${C.green}) drop-shadow(0 0 14px ${C.green}66)` }} />
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
        <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column" }}>
          <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "clamp(1.5rem,7vh,4.5rem) clamp(1.5rem,6vw,5rem) clamp(0.75rem,2vh,1.5rem)" }}>
            <div style={{ width: "100%", maxWidth: 1180, marginRight: "auto", marginLeft: "max(0px, calc(50% - 708px))" }}>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: C.sub }}>Design hiring</div>
              <div style={{ marginTop: "clamp(10px,3.5vh,40px)" }}>
                <h1 className="cdh-disp" style={{ margin: 0, fontWeight: 700, fontSize: "clamp(2.4rem,min(6.4vw,9vh),5.9rem)", lineHeight: 1.04, letterSpacing: "-0.02em", maxWidth: 760 }}>Design interview hub</h1>
                <p style={{ margin: "clamp(8px,2vh,20px) 0 0", fontSize: "clamp(14px,min(1.35vw,2.2vh),18px)", lineHeight: 1.6, color: C.body, maxWidth: 620 }}>Know what to ask, know the bar for the level, and write the review. Built on the design hiring rubric.</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: "clamp(14px,3vh,28px)" }}><HeroCta label="Plan an interview" onClick={() => go({ view: "section", sectionId: "guide", tab: "plan" })} /></div>
              </div>
            </div>
          </div>
          <div style={{ padding: "clamp(0.5rem,2vh,2rem) clamp(1.5rem,6vw,5rem) clamp(1.25rem,4vh,3rem)" }}>
            <div style={{ maxWidth: 1180, margin: "0 auto clamp(0.75rem,2.6vh,2.5rem)" }}>
              <h2 className="cdh-disp" style={{ margin: 0, fontWeight: 700, fontSize: "clamp(1.2rem,min(3vw,4.2vh),2.4rem)", lineHeight: 1.25, letterSpacing: "-0.015em", textAlign: "center" }}>
                <span style={{ display: "block" }}>Your source of truth for</span><span style={{ display: "block" }}>interviewing designers.</span>
              </h2>
            </div>
            <div ref={wrap} style={{ maxWidth: 1180, margin: "0 auto" }}>
              <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gap: 22 }}>
                {BUCKET_ORDER.map((b) => <div key={b} style={{ height: "100%" }}><BucketBox bucket={b} items={SECTIONS.filter((s) => s.bucket === b)} go={go} /></div>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── section page: hero, sticky tab bar, body ────────────────────────── */
function SectionPage({ section, route, go, guide, plan, review, openFocus, openQuestion }) {
  const col = BUCKET_COLOR[section.bucket];
  const TABS = {
    guide: [{ id: "overview", tab: "Overview" }, { id: "plan", tab: "Technical interview" }, { id: "whiteboard", tab: "Whiteboard session" }],
    levels: [{ id: "overview", tab: "Overview" }, { id: "compare", tab: "Compare levels" }],
    review: [{ id: "overview", tab: "Overview" }, { id: "install", tab: "Install the skill" }, { id: "start", tab: "Start a review" }, { id: "example", tab: "Example" }],
  };
  const tabs = TABS[section.id] || [{ id: "overview", tab: "Overview" }];
  const tab = tabs.some((t) => t.id === route.tab) ? route.tab : "overview";
  const scrollRef = useRef(null);
  useEffect(() => { if (scrollRef.current) applyScroll(scrollRef.current); }, [tab, section.id]);
  return (
    <div ref={scrollRef} className="cdh-scroll" data-main style={{ flex: 1, overflowY: "auto", scrollbarGutter: "stable", height: "100vh", display: "flex", flexDirection: "column", ...accentVars(col) }}>
      <div style={{ position: "relative", padding: "clamp(2.5rem,5vw,4rem) clamp(1.5rem,6vw,5rem) 0" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 22, fontSize: 12.5, color: C.sub }}>
            <button className="hub-link" onClick={() => go({ view: "home" })} style={{ color: C.sub, fontFamily: "inherit", fontSize: 12.5 }}>Home</button>
            <span style={{ color: C.muted }}>/</span><span style={{ color: col, fontWeight: 600 }}>{section.label}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,0.78fr)", gap: "clamp(1.5rem,4vw,3rem)", alignItems: "center", paddingBottom: "clamp(2rem,4vw,3rem)" }}>
            <div>
              <h1 className="cdh-disp" style={{ margin: 0, fontWeight: 700, fontSize: "clamp(2rem,4.4vw,3.4rem)", lineHeight: 1.05, letterSpacing: "-0.025em" }}>{section.label}</h1>
              <p style={{ marginTop: 16, marginBottom: 0, fontSize: "clamp(0.95rem,1.4vw,1.08rem)", lineHeight: 1.7, color: C.body, maxWidth: 440, fontWeight: 300 }}>{section.intro}</p>
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ borderRadius: 18, overflow: "hidden", border: `1px solid ${C.hairline}`, aspectRatio: "16/10" }}><Illo variant={section.illo} colors={ILLO_PAIR[section.bucket]} /></div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ position: "sticky", top: 0, zIndex: 15, background: "rgba(11,11,12,0.85)", backdropFilter: "blur(10px)", borderBottom: `1px solid ${C.hairline}` }}>
        <div className="cdh-noscroll" style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(1.5rem,6vw,5rem)", display: "flex", gap: "12px 26px", overflowX: "hidden", flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontWeight: 700, fontSize: 13.5, whiteSpace: "nowrap", letterSpacing: "-0.01em" }}>{section.label}</span>
          <span aria-hidden style={{ width: 1, height: 16, background: C.border, alignSelf: "center" }} />
          {tabs.map((t) => <button key={t.id} className={"cdh-tab" + (tab === t.id ? " active" : "")} style={{ "--accent": col }} onClick={() => go({ ...route, tab: t.id })}>{t.tab}</button>)}
        </div>
      </div>
      <div style={{ flex: "1 0 auto", padding: "clamp(2rem,4vw,3.5rem) clamp(1.5rem,6vw,5rem) 0" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          {!section.built && <SectionPlaceholder col={col} section={section} />}
          {section.built && tab === "overview" && section.id === "guide" && <OverviewGrid col={col} bucket={section.bucket} cards={GUIDE_CARDS} onPick={(c) => c.id === "whiteboard" ? go({ view: "section", sectionId: "guide", tab: "whiteboard" }) : plan(() => { guide.setRound(c.id); const p = presetFor(c.preset, guide.track); if (p) guide.setPicked(p); })} />}
          {section.built && tab === "overview" && section.id === "levels" && <OverviewGrid col={col} bucket={section.bucket} cards={LEVEL_CARDS} onPick={(c) => { guide.setTrack(c.track); guide.setLevel(c.id); go({ view: "section", sectionId: "levels", tab: "compare", solo: Date.now() }); }} />}
          {section.built && tab === "overview" && section.id === "review" && <OverviewGrid col={col} bucket={section.bucket} cards={REVIEW_CARDS} onPick={(c) => go({ view: "section", sectionId: "review", tab: c.id })} />}
          {section.built && section.id === "review" && tab === "install" && <InstallSkill col={col} />}
          {section.built && section.id === "review" && tab === "start" && <StartReview level={guide.level} round={guide.round} picked={guide.picked} setPicked={guide.setPicked} form={review.reviewForm} setForm={review.setReviewForm} col={col} />}
          {section.built && section.id === "review" && tab === "example" && <ExampleReview />}
          {section.built && section.id === "guide" && tab === "plan" && <Guide {...guide} col={col} openFocus={openFocus} openQuestion={openQuestion} />}
          {section.built && section.id === "guide" && tab === "whiteboard" && <Whiteboard col={col} openFocus={openFocus} />}
          {section.built && section.id === "levels" && tab === "compare" && <CompareLevels key={route.solo || "x"} solo={!!route.solo} level={guide.level} setLevel={guide.setLevel} setTrack={guide.setTrack} col={col} />}
        </div>
      </div>
    </div>
  );
}

function OverviewGrid({ cards, col, bucket, onPick }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))", gridAutoRows: "1fr", gap: 20, paddingBottom: "clamp(3rem,6vw,5rem)" }}>
      {cards.map((c, i) => (
        <Reveal key={c.id} delay={i * 60} style={{ height: "100%" }}>
          <div className="cdh-card" style={{ "--accent": col, "--glow": col + "44", height: "100%" }} onClick={() => onPick(c)}>
            {c.illo && <div style={{ height: 150, position: "relative" }}><Illo variant={c.illo} colors={ILLO_PAIR[bucket]} /></div>}
            <div style={{ padding: "18px 20px 20px" }}>
              <div style={{ fontSize: 16.5, fontWeight: 700, marginBottom: 7, letterSpacing: "-0.01em" }}>{c.title}</div>
              <div style={{ fontSize: 13.5, color: C.sub, lineHeight: 1.55 }}>{c.desc}</div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

function SectionPlaceholder({ col, section }) {
  return (
    <Reveal>
      <div style={{ paddingBottom: "clamp(3rem,6vw,5rem)" }}>
        <div style={{ border: `1px solid ${C.hairline}`, background: C.card, borderRadius: 16, padding: "26px 28px", maxWidth: 680 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <span style={{ width: 8, height: 8, borderRadius: 8, background: col, boxShadow: `0 0 12px ${col}`, flexShrink: 0 }} />
            <div style={{ fontSize: 15, fontWeight: 700 }}>Coming soon</div>
          </div>
          <p style={{ fontSize: 14, color: C.sub, lineHeight: 1.7, margin: 0 }}><strong style={{ color: col }}>{section.label}</strong> is not built yet. {section.desc}</p>
        </div>
      </div>
    </Reveal>
  );
}

/* ─── search (same shell as the reference hub) ────────────────────────── */
const TYPE_COLOR = { Section: C.green, Skill: C.blue, Capability: C.indigo, Question: C.purple, Level: C.teal };

function SearchModal({ open, onClose, go, openFocus, openQuestion, openLevel }) {
  const [q, setQ] = useState("");
  const inputRef = useRef(null);
  const index = useMemo(() => [
    ...SECTIONS.map((s) => ({ type: "Section", label: s.label, sub: "Section", sectionId: s.id })),
    ...LEVELS.map((l) => ({ type: "Level", label: `${l.id} ${l.title}`, sub: "Compare levels", level: l })),
    ...searchIndex,
  ], []);
  useEffect(() => { if (open) { setQ(""); const t = setTimeout(() => inputRef.current && inputRef.current.focus(), 40); return () => clearTimeout(t); } }, [open]);
  if (!open) return null;
  const words = norm(q).split(" ").filter(Boolean);
  const results = (words.length ? index.filter((e) => { const h = norm(e.label + " " + e.sub); return words.every((w) => h.includes(w)); }) : index.filter((e) => e.type === "Section"))
    .sort((a, b) => (a.type === "Question") - (b.type === "Question")).slice(0, 14);
  const pick = (e) => { onClose(); if (e.type === "Section") go({ view: "section", sectionId: e.sectionId, tab: "overview" }); else if (e.type === "Question") openQuestion(e.key, e.qtrack, e.idx); else if (e.type === "Level") openLevel(e.level); else openFocus(e.key); };
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.62)", backdropFilter: "blur(4px)", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "12vh 20px 20px" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: 560, background: C.panel, border: `1px solid ${C.border}`, borderRadius: 16, boxShadow: "0 24px 64px rgba(0,0,0,0.55)", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 16px", borderBottom: `1px solid ${C.hairline}` }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.sub} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
          <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search skills, capabilities, levels and questions"
            onKeyDown={(e) => { if (e.key === "Enter" && results[0]) pick(results[0]); if (e.key === "Escape") onClose(); }}
            style={{ flex: 1, background: "none", border: "none", outline: "none", color: C.text, fontFamily: "inherit", fontSize: 15 }} />
          <span className="cdh-kbd">esc</span>
        </div>
        <div style={{ maxHeight: "46vh", overflowY: "auto", padding: 6 }}>
          {results.length === 0 && <div style={{ padding: "18px 14px", color: C.sub, fontSize: 13.5 }}>No matches.</div>}
          {results.map((e, i) => (
            <button key={i} className="hub-row" onClick={() => pick(e)}
              style={{ display: "flex", alignItems: "center", gap: 11, width: "100%", textAlign: "left", padding: "10px 12px", border: "none", background: "none", borderRadius: 10, cursor: "pointer", fontFamily: "inherit" }}>
              <span style={{ width: 7, height: 7, borderRadius: 5, background: TYPE_COLOR[e.type], flexShrink: 0 }} />
              <span style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: C.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{e.label}</span>
                <span style={{ fontSize: 12, color: C.sub, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{e.type === "Section" ? "Section" : `${e.type} · ${e.sub}`}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
