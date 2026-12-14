import { useState, useRef, useCallback, useEffect, useLayoutEffect } from 'react';
import { motion, useReducedMotion, cubicBezier } from 'framer-motion';
import { EnvelopeSimple, LinkedinLogo } from '@phosphor-icons/react';
import { flushSync } from 'react-dom';
import lottie from 'lottie-web/build/player/lottie_light.js';
import { T, fadeUp, EASE, EASE_HERO, LIGHTBOX_ZOOM, LIGHTBOX_CLOSE, LIGHTBOX_FADE, LIGHTBOX_CLOSE_MS, ACCORDION_HEIGHT, ACCORDION_FADE, METRIC_EASE, METRIC_REVEAL_MS, METRIC_STAGGER_MS, INDICATOR_SPRING } from '../transitions';
import { asset } from '../utils/asset';
import { mediaSrc } from '../utils/mediaSrc';
import ProcessStory from './ProcessStory';
import ResumeGlobe from './ResumeGlobe';
import PdfLightbox from './PdfLightbox';
import ScrollCue from './ScrollCue';
import ProgressiveBlur from './ProgressiveBlur';
import VimeoEmbed from './VimeoEmbed';
import SurveyRungs from './SurveyRungs';
import { HairlineFigure } from './HairlineFigure';
import plane from '../hairline/plane';

const slugify = (str) =>
  str.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

const HEADING_TERMS = new Map([
  ['account', 'Account'],
  ['academy', 'Academy'],
  ['ai', 'AI'],
  ['api', 'API'],
  ['b2b', 'B2B'],
  ['csat', 'CSAT'],
  ['figjam', 'FigJam'],
  ['figma', 'Figma'],
  ['gai', 'GAI'],
  ['genai', 'GenAI'],
  ['hci', 'HCI'],
  ['hatcher', 'Hatcher'],
  ['hi-fi', 'Hi-Fi'],
  ['i', 'I'],
  ['iq', 'IQ'],
  ['jill', 'Jill'],
  ['lighthouse', 'Lighthouse'],
  ['linkedin', 'LinkedIn'],
  ['liz', 'Liz'],
  ['mmm', 'MMM'],
  ['mta', 'MTA'],
  ['neustar', 'Neustar'],
  ['oscar', 'Oscar'],
  ['pete', 'Pete'],
  ['scenario', 'Scenario'],
  ['listing', 'Listing'],
  ['servicenow', 'ServiceNow'],
  ['ui', 'UI'],
  ['ux', 'UX'],
]);

function sentenceCaseHeading(text) {
  if (!text) return text;
  let isFirstWord = true;
  return text.replace(/[A-Za-z][A-Za-z0-9]*(?:[-'][A-Za-z0-9]+)*/g, (word) => {
    const canonical = HEADING_TERMS.get(word.toLowerCase());
    const isAcronym = /[A-Z]/.test(word) && word === word.toUpperCase();
    const isMixedCaseName = /[a-z][A-Z]/.test(word);
    let result = canonical || (isAcronym || isMixedCaseName ? word : word.toLowerCase());
    if (isFirstWord) {
      result = result.charAt(0).toUpperCase() + result.slice(1);
      isFirstWord = false;
    }
    return result;
  });
}

function ProjectLottie({ src, label }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    let animation = null;
    let cancelled = false;
    let visible = false;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!animation || reduceMotion) return;
      if (visible) animation.play();
      else animation.pause();
    }, { rootMargin: '120px 0px', threshold: 0.05 });
    if (containerRef.current) observer.observe(containerRef.current);

    fetch(asset(src), { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Unable to load animation: ${src}`);
        return response.json();
      })
      .then((animationData) => {
        if (cancelled || !containerRef.current) return;
        animation = lottie.loadAnimation({
          container: containerRef.current,
          renderer: 'svg',
          loop: true,
          autoplay: false,
          animationData,
          rendererSettings: { preserveAspectRatio: 'xMidYMid meet' },
        });
        if (reduceMotion) animation.goToAndStop(0, true);
        else if (visible) animation.play();
      })
      .catch((error) => {
        if (error.name !== 'AbortError') console.error(error);
      });
    return () => {
      cancelled = true;
      controller.abort();
      observer.disconnect();
      animation?.destroy();
    };
  }, [src]);

  return (
    <div ref={containerRef} className="project-lottie" role="img" aria-label={label || 'Animated illustration'} />
  );
}

function ProjectSectionHeading({ section, isH2 }) {
  if (!section.heading) return null;
  const label = sentenceCaseHeading(section.heading);
  return isH2
    ? <h2 id={slugify(section.heading)} className="section-h2">{label}</h2>
    : <h3 className="section-h3">{label}</h3>;
}

function ProjectImageWrap({ id, src, caption, onImageClick, children }) {
  const interactive = Boolean(id && onImageClick);
  return (
    <motion.div
      className={`section-img-wrap${onImageClick ? ' section-img-wrap--clickable' : ''}`}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? (caption || 'View image') : undefined}
      onClick={interactive ? () => onImageClick(id, src, caption) : undefined}
      onKeyDown={interactive ? (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onImageClick(id, src, caption);
        }
      } : undefined}
      whileHover={interactive ? { scale: 1.01, transition: { duration: 0.15 } } : {}}
    >
      {children}
    </motion.div>
  );
}

/* ─── Animated number counter ──────────────────────────────────────────────
   Counts up from 0 once `active` turns true, after `delay` ms, on the metric
   reveal's curve and clock (METRIC_EASE over METRIC_REVEAL_MS), so the number
   lands as its card finishes floating in. Reduced motion shows the value. */
const metricEase = cubicBezier(...METRIC_EASE);
function CountUp({ value, active, delay = 0, duration = METRIC_REVEAL_MS }) {
  const reduceMotion = useReducedMotion();

  // Parse: split into prefix, number, suffix  e.g. "$22.6M" → ['$', 22.6, 'M']
  const { prefix, number, suffix, decimals } = (() => {
    const raw = String(value);
    const m = raw.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
    if (!m) return { prefix: '', number: 0, suffix: raw, decimals: 0 };
    const dec = (m[2].split('.')[1] || '').length;
    return { prefix: m[1], number: parseFloat(m[2]), suffix: m[3], decimals: dec };
  })();
  const format = (n) => (decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString());
  const [display, setDisplay] = useState(() => format(0));

  useEffect(() => {
    if (!active || reduceMotion) return undefined;
    let frame = 0;
    const start = performance.now() + delay;
    const tick = (now) => {
      const p = Math.min(Math.max((now - start) / duration, 0), 1);
      setDisplay(format(number * metricEase(p)));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // format depends only on decimals, already listed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, delay, duration, number, decimals, reduceMotion]);

  return <span>{prefix}{reduceMotion && active ? format(number) : display}{suffix}</span>;
}

/* True once the element has been 30% in view; never resets. Drives the
   shared `.metric-reveal` entrance (metric cards, case-study card). */
function useRevealOnce() {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setActive(true);
      obs.disconnect();
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return [ref, active];
}

/* ─── Metric cards: blur, float and fade in, staggered, once in view ─────── */
function MetricGrid({ items }) {
  const [ref, active] = useRevealOnce();

  return (
    <div ref={ref} className={`section-metrics section-metrics--${items.length}`}>
      {items.map((m, i) => (
        <div
          key={m.label}
          className={`metric-item metric-reveal${active ? ' is-in' : ''}`}
          style={{ transitionDelay: `${i * METRIC_STAGGER_MS}ms` }}
        >
          <span className="metric-value">
            <CountUp value={m.value} active={active} delay={i * METRIC_STAGGER_MS} />
          </span>
          <span className="metric-label">{m.label}</span>
        </div>
      ))}
    </div>
  );
}

/* ─── Before/after comparison slider ─────────────────────────────────────── */
function ComparisonSlider({ before, after }) {
  const [pos, setPos] = useState(50);
  const wrapRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    let activeId = null;

    const update = (clientX) => {
      const { left, width } = el.getBoundingClientRect();
      setPos(Math.max(2, Math.min(98, ((clientX - left) / width) * 100)));
    };

    const onDown = (e) => {
      activeId = e.pointerId;
      el.setPointerCapture(e.pointerId);
      update(e.clientX);
      e.preventDefault();
    };
    const onMove = (e) => { if (e.pointerId === activeId) update(e.clientX); };
    const onUp   = (e) => { if (e.pointerId === activeId) activeId = null; };

    el.addEventListener('pointerdown',  onDown);
    el.addEventListener('pointermove',  onMove);
    el.addEventListener('pointerup',    onUp);
    el.addEventListener('pointercancel', onUp);
    return () => {
      el.removeEventListener('pointerdown',  onDown);
      el.removeEventListener('pointermove',  onMove);
      el.removeEventListener('pointerup',    onUp);
      el.removeEventListener('pointercancel', onUp);
    };
  }, []);

  const onKeyDown = (e) => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === 'ArrowLeft'  || e.key === 'ArrowDown') { setPos((p) => Math.max(2, p - step)); e.preventDefault(); }
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp')   { setPos((p) => Math.min(98, p + step)); e.preventDefault(); }
    else if (e.key === 'Home') { setPos(2);  e.preventDefault(); }
    else if (e.key === 'End')  { setPos(98); e.preventDefault(); }
  };

  return (
    <div
      className="cs-wrap"
      ref={wrapRef}
      role="slider"
      tabIndex={0}
      aria-label={`Before/after comparison: ${before.label} vs ${after.label}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
      aria-valuetext={`${Math.round(pos)}% ${after.label}, use arrow keys to adjust`}
      onKeyDown={onKeyDown}
    >
      <img src={asset(after.src)}  alt={after.label}  className="cs-img" loading="lazy" />
      <img src={asset(before.src)} alt={before.label} className="cs-img cs-img--over" loading="lazy"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
      <div className="cs-handle" style={{ left: `${pos}%` }}>
        <div className="cs-line" />
        <div className="cs-knob">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M6 9H1M12 9h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            <path d="M4 6L1 9l3 3M14 6l3 3-3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
      <span className="cs-label cs-label--l">{before.label}</span>
      <span className="cs-label cs-label--r">{after.label}</span>
    </div>
  );
}

const SWIPE_OFFSET_THRESHOLD   = 50;
const SWIPE_VELOCITY_THRESHOLD = 400;
// Slide changes ride a spring measured from the Framer "CMS Slider Pro"
// component (cmssliderpro.framer.website): it starts from rest, is ~95% there
// by 300ms and settles softly (a sub-pixel overshoot) by ~600ms.
const SLIDE_SPRING = { stiffness: 260, damping: 29, mass: 1 };
// Space between neighbouring slides: off-screen at rest, it separates the
// outgoing and incoming images while they move. The Lightbox's is wider than
// its 44px side padding, which its clip edge sits outside of.
const SLIDE_GAP = 24;
const LIGHTBOX_SLIDE_GAP = 48;

/** The spring from `from` to `to` (starting at velocity v0, px/s) as 60fps
 *  transform keyframes, so WAAPI can play it on the compositor. */
function springKeyframes(from, to, v0 = 0) {
  const { stiffness: k, damping: c, mass: m } = SLIDE_SPRING;
  const dt = 1 / 600, frame = 1 / 60;
  let x = from, v = v0, t = 0, next = frame;
  const xs = [from];
  while (t < 1.5) {
    v += ((-k * (x - to) - c * v) / m) * dt;
    x += v * dt;
    t += dt;
    if (t >= next) {
      xs.push(x);
      next += frame;
      if (Math.abs(x - to) < 0.3 && Math.abs(v) < 10) break;
    }
  }
  xs.push(to);
  return {
    keyframes: xs.map((value) => ({ transform: `translate3d(${value}px, 0, 0)` })),
    duration: (xs.length - 1) * frame * 1000,
  };
}

// Fetch and decode the images up to two steps away, so a slide that becomes a
// neighbour (and then the current one) is already decoded when it arrives.
function useAdjacentImagePreload(images, index) {
  useEffect(() => {
    if (!images || images.length < 2) return;
    const count = images.length;
    [-2, -1, 1, 2].forEach((d) => {
      const preload = new window.Image();
      preload.decoding = 'async';
      preload.src = asset(mediaSrc(images[(((index + d) % count) + count) % count].src));
      preload.decode?.().catch(() => {});
    });
  }, [images, index]);
}

const wrapIndex = (n, count) => ((n % count) + count) % count;

function useSwipeNavigation({ enabled, onPrevious, onNext, onStart, trackRef, gap = SLIDE_GAP }) {
  const startRef = useRef(null);
  const animatingRef = useRef(false);
  const animationRef = useRef(null);
  const currentXRef = useRef(0);
  const suppressClickRef = useRef(false);

  const setTransform = useCallback((value) => {
    currentXRef.current = value;
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${value}px, 0, 0)`;
    }
  }, [trackRef]);

  const pendingRef = useRef(null); // { destination, commit } while a slide change plays

  const animateTo = useCallback((target, velocity = 0) => {
    const element = trackRef.current;
    if (!element) return Promise.resolve();

    animationRef.current?.cancel();
    const { keyframes, duration } = springKeyframes(currentXRef.current, target, velocity);
    const animation = element.animate(keyframes, { duration, easing: 'linear', fill: 'forwards' });
    animationRef.current = animation;

    return animation.finished.then(() => {
      currentXRef.current = target;
      if (trackRef.current === element) {
        element.style.transform = `translate3d(${target}px, 0, 0)`;
      }
      animation.cancel();
      if (animationRef.current === animation) animationRef.current = null;
    }).catch(() => {});
  }, [trackRef]);

  const settleBack = useCallback(() => {
    animateTo(0);
  }, [animateTo]);

  // Commits a change still in flight, leaving the track exactly where it is
  // on screen (offset by the slide that was committed), so whatever moves next
  // carries on from there with no jump.
  const flush = useCallback(() => {
    const pending = pendingRef.current;
    if (!pending || !trackRef.current) return;
    const x = new DOMMatrixReadOnly(getComputedStyle(trackRef.current).transform).m41;
    animationRef.current?.cancel();
    animationRef.current = null;
    setTransform(x); // hold the on-screen position through the commit
    pending.commit(x - pending.destination);
  }, [setTransform, trackRef]);

  const navigate = useCallback((direction, width, velocity = 0) => {
    if (!enabled || !width) return;

    // A new change mid-slide: commit the one in flight, then carry on from
    // exactly where the track is, so nothing jumps and no click is lost.
    flush();
    onStart?.(direction);

    const pitch = width + gap;
    const destination = direction === 'next' ? -pitch : pitch;
    // Commit a change: the owner swaps the slides and writes the track's offset
    // (`after`, 0 once a slide has landed) in the same DOM update, so the image
    // in the centre never moves on screen. Resetting the track first, outside
    // that update, let Framer see the slide one panel away and animate it a
    // second time.
    const commit = (after = 0) => {
      pendingRef.current = null;
      flushSync(() => {
        if (direction === 'next') onNext(after);
        else onPrevious(after);
      });
      setTransform(after); // React already wrote it; this syncs currentXRef
      animatingRef.current = false;
    };

    const shouldReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (shouldReduceMotion) {
      setTransform(destination);
      commit();
      return;
    }

    animatingRef.current = true;
    pendingRef.current = { destination, commit };
    animateTo(destination, velocity).then(() => {
      if (pendingRef.current?.commit === commit) commit();
    });
  }, [animateTo, enabled, flush, gap, onNext, onPrevious, onStart, setTransform]);

  const onPointerDown = useCallback((event) => {
    if (!enabled || event.target.closest('button')) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    // Grabbing the track mid-slide catches it where it is: the change in
    // flight is committed and the drag continues from that offset.
    let base = 0;
    if (animationRef.current && trackRef.current) {
      base = new DOMMatrixReadOnly(getComputedStyle(trackRef.current).transform).m41;
    }
    animationRef.current?.cancel();
    animationRef.current = null;
    const pending = pendingRef.current;
    if (pending) {
      setTransform(base);
      base -= pending.destination;
      pending.commit(base);
    }
    setTransform(base);
    startRef.current = {
      base,
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      time: performance.now(),
      width: trackRef.current?.getBoundingClientRect().width
        || event.currentTarget.getBoundingClientRect().width,
      intent: null,
    };
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId);
    } catch {
      // Synthetic pointers and older touch browsers may not expose capture.
    }
  }, [enabled, setTransform, trackRef]);

  const onPointerMove = useCallback((event) => {
    const start = startRef.current;
    if (!start || start.pointerId !== event.pointerId) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!start.intent && Math.hypot(dx, dy) >= 7) {
      start.intent = Math.abs(dx) > Math.abs(dy) * 1.08 ? 'horizontal' : 'vertical';
    }
    if (start.intent !== 'horizontal') return;

    setTransform(start.base + dx);
  }, [setTransform]);

  const onPointerUp = useCallback((event) => {
    const start = startRef.current;
    if (!start || start.pointerId !== event.pointerId) return;
    startRef.current = null;
    try {
      if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // The pointer may already have been released by the browser.
    }

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const elapsed = Math.max(1, performance.now() - start.time);
    const velocity = Math.abs(dx) / elapsed * 1000;
    const isHorizontal = start.intent === 'horizontal' || Math.abs(dx) > Math.abs(dy) * 1.15;
    const crossedThreshold = Math.abs(dx) >= SWIPE_OFFSET_THRESHOLD
      || (Math.abs(dx) >= 28 && velocity >= SWIPE_VELOCITY_THRESHOLD);

    if (!isHorizontal || !crossedThreshold) {
      settleBack();
      return;
    }
    suppressClickRef.current = true;
    window.setTimeout(() => { suppressClickRef.current = false; }, 0);
    // the finger's speed carries into the spring (signed, px/s)
    navigate(dx < 0 ? 'next' : 'previous', start.width, Math.sign(dx) * Math.min(velocity, 4000));
  }, [navigate, settleBack]);

  const onPointerCancel = useCallback(() => {
    startRef.current = null;
    settleBack();
  }, [settleBack]);

  useEffect(() => () => animationRef.current?.cancel(), []);

  const consumeSuppressedClick = useCallback(() => {
    if (!suppressClickRef.current) return false;
    suppressClickRef.current = false;
    return true;
  }, []);

  return {
    handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel },
    consumeSuppressedClick,
    navigate,
    flush,
  };
}

/* ─── Carousel state (inline carousels and the Lightbox) ─────────────────────
   Slides are keyed by an unbounded position `pos`, so after a change the image
   that slid in is the same, already-decoded element that stays (only its
   transform changes). The image at position p is images[p + shift]; `shift`
   only changes when a jump lands. A jump (dot click) to a non-adjacent image
   puts the target in the neighbouring slot (`override`), waits for it to
   decode, slides one panel the shorter way round, then lands on it.
   `activeIndex` is where a change in flight is heading: the indicator, counter
   and caption switch to it as the slide starts (as the reference slider's
   dots do), not when it settles. */
function useCarousel({ images, initial = 0, trackRef, enabled, onChange, gap = SLIDE_GAP }) {
  const count = images?.length ?? 0;
  // `track` is the track's offset as of the last committed change (0 once a
  // slide has landed); `n` flips each commit so React always writes it.
  const [state, setState] = useState({ pos: initial, shift: 0, override: null, heading: null, track: { x: 0, n: 0 } });
  const stateRef = useRef(state); // the latest state, for jumpTo
  useLayoutEffect(() => { stateRef.current = state; }, [state]);
  const jumpRef = useRef(null); // the index a jump in flight lands on
  const jumpingRef = useRef(false); // a jump sets its own heading

  const index = count ? wrapIndex(state.pos + state.shift, count) : 0;
  const activeIndex = state.heading ?? index;
  const indexAt = (p) => (state.override?.key === p ? state.override.index : wrapIndex(p + state.shift, count));

  // Called once per committed change (functional, so an interrupted change
  // that commits early still builds on the latest state).
  const commit = useCallback((d, after = 0) => {
    const target = jumpRef.current;
    jumpRef.current = null;
    onChange?.();
    setState((s) => {
      const pos = s.pos + d;
      const shift = target == null ? s.shift : target - pos;
      const landed = wrapIndex(pos + shift, count);
      return {
        pos, shift,
        override: target == null ? s.override : null,
        heading: s.heading === landed ? null : s.heading,
        track: { x: after, n: s.track.n + 1 },
      };
    });
  }, [count, onChange]);

  // A change starts: head for the next index from wherever we're heading now.
  const start = useCallback((direction) => {
    if (jumpingRef.current) { jumpingRef.current = false; return; }
    const d = direction === 'next' ? 1 : -1;
    setState((s) => ({ ...s, heading: wrapIndex((s.heading ?? wrapIndex(s.pos + s.shift, count)) + d, count) }));
  }, [count]);

  const swipe = useSwipeNavigation({
    enabled: enabled && count > 1,
    onPrevious: (after) => commit(-1, after),
    onNext: (after) => commit(1, after),
    onStart: start,
    trackRef,
    gap,
  });
  const { flush, navigate } = swipe;

  const jumpTo = useCallback(async (target) => {
    const s = stateRef.current;
    const current = wrapIndex(s.pos + s.shift, count);
    if (!count || target === current) return;
    const ahead = wrapIndex(target - current, count);
    const dir = ahead <= count / 2 ? 1 : -1;
    const width = trackRef.current?.clientWidth;
    if (ahead === 1 || ahead === count - 1) {
      navigate(dir > 0 ? 'next' : 'previous', width);
      return;
    }
    flush();
    jumpRef.current = target;
    flushSync(() => setState((st) => ({ ...st, override: { key: st.pos + dir, index: target }, heading: target })));
    // Decode first, so the image sliding in is ready (capped, never stuck).
    const preload = new window.Image();
    preload.src = asset(mediaSrc(images[target].src));
    await Promise.race([preload.decode?.().catch(() => {}), new Promise((r) => setTimeout(r, 300))]);
    if (jumpRef.current !== target) return; // something else moved first
    jumpingRef.current = true;
    navigate(dir > 0 ? 'next' : 'previous', width);
  }, [count, flush, images, navigate, trackRef]);

  // Rendered on the track: written in the same DOM update as the slides. The
  // sub-pixel nudge on alternate commits makes React write it every time
  // (between commits the track is moved imperatively, behind React's back).
  const trackStyle = { transform: `translate3d(${state.track.x + (state.track.n % 2 ? 0.01 : 0)}px, 0, 0)` };

  return { index, activeIndex, indexAt, pos: state.pos, jumpTo, swipe, trackStyle };
}

/* ─── Image carousel ─────────────────────────────────────────────────────── */
function ImageCarousel({ images, onImageClick, aspectRatio, showCaption = false }) {
  const trackRef = useRef(null);
  const count = images.length;
  const { activeIndex: idx, indexAt, pos, jumpTo, swipe, trackStyle } = useCarousel({ images, trackRef, enabled: true });
  const img   = images[idx];
  const ratio = aspectRatio || '4/3';
  useAdjacentImagePreload(images, idx);

  return (
    <div className="img-carousel">
      {/* Fixed-ratio stage — images positioned absolute to fill it */}
      <motion.div
        className="img-carousel-stage"
        style={{ '--carousel-ratio': ratio }}
        data-swipe-enabled={count > 1 || undefined}
        aria-label={count > 1 ? 'Image carousel. Swipe left or right to browse.' : undefined}
        onClick={onImageClick && img.id
          ? (event) => {
              if (!event.target.closest('button') && !swipe.consumeSuppressedClick()) {
                onImageClick(img.id, img.src, img.caption, images, idx);
              }
            }
          : undefined}
        {...swipe.handlers}
      >
        <div ref={trackRef} className="carousel-swipe-track" style={trackStyle}>
          {(count > 1 ? [-1, 0, 1] : [0]).map((offset) => {
            const at = indexAt(pos + offset);
            const slide = images[at];
            return (
              <div
                className="carousel-swipe-slide"
                // Keyed by position and image: a step keeps the slide (and its
                // decoded image); a slot whose image changes (a jump) remounts, so
                // its layoutId is right from mount. With two images both neighbours
                // show the same one, so key by offset there.
                key={count === 2 ? offset : `${pos + offset}:${at}`}
                style={{ transform: `translate3d(calc(${offset * 100}% + ${offset * SLIDE_GAP}px), 0, 0)` }}
                aria-hidden={offset !== 0 || undefined}
              >
                <motion.img
                  src={asset(mediaSrc(slide.src))}
                  alt={offset === 0 ? slide.caption || '' : ''}
                  className="img-carousel-img"
                  // Every slide carries its image's layoutId from mount: Framer only
                  // tracks shared layout for an element that had its layoutId when
                  // it mounted, and any slide may become the one the Lightbox zooms
                  // from. (Ids never collide: 3+ images make three different slides.)
                  layoutId={onImageClick && slide.id && (count !== 2 || offset === 0) ? `carousel-img-${slide.id}` : undefined}
                  data-lightbox-source={offset === 0 && onImageClick ? slide.id : undefined}
                  layoutCrossfade={false}
                  transition={{ layout: LIGHTBOX_ZOOM }}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  style={{ cursor: onImageClick && slide.id ? 'zoom-in' : 'default' }}
                />
              </div>
            );
          })}
        </div>

        {count > 1 && (
          <>
            <button
              className="img-carousel-arrow img-carousel-arrow--prev"
              onClick={() => swipe.navigate('previous', trackRef.current?.clientWidth)}
              aria-label="Previous image"
              title="Previous image"
            >
              <svg width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden="true">
                <path d="M6 1L1 6l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              className="img-carousel-arrow img-carousel-arrow--next"
              onClick={() => swipe.navigate('next', trackRef.current?.clientWidth)}
              aria-label="Next image"
              title="Next image"
            >
              <svg width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden="true">
                <path d="M1 1l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </>
        )}
      </motion.div>

      {showCaption && img.caption && <p className="section-caption">{img.caption}</p>}
      {count > 1 && (
        <DotIndicator className="img-carousel-dots" count={count} index={idx} onGo={jumpTo} />
      )}
    </div>
  );
}

/* ─── On-this-page section navigator ─────────────────────────────────────── */
function useOtpState(h2s, anchorRef) {
  const [active, setActive] = useState(() => h2s.length ? slugify(h2s[0].heading) : null);
  const isProgrammaticScroll = useRef(false);
  const scrollEndTimer       = useRef(null);
  const headingKey = h2s.map((section) => slugify(section.heading)).join('|');

  useEffect(() => {
    if (!h2s.length) return;
    const container = anchorRef.current?.closest('.page-body');
    if (!container) return;

    const update = () => {
      if (isProgrammaticScroll.current) return;
      const bottomGap = container.scrollHeight - container.scrollTop - container.clientHeight;
      if (bottomGap <= 4) {
        setActive(slugify(h2s[h2s.length - 1].heading));
        return;
      }
      const containerRect = container.getBoundingClientRect();
      const trigger = containerRect.top + containerRect.height * 0.25;
      let found = h2s[0].heading;
      for (const s of h2s) {
        const el = document.getElementById(slugify(s.heading));
        if (el && el.getBoundingClientRect().top <= trigger) found = s.heading;
      }
      setActive(slugify(found));
    };

    container.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      container.removeEventListener('scroll', update);
      clearTimeout(scrollEndTimer.current);
    };
  }, [anchorRef, h2s, headingKey]);

  const scrollTo = (heading) => {
    setActive(slugify(heading));
    const el = document.getElementById(slugify(heading));
    if (!el) return;
    const container = el.closest('.page-body');

    isProgrammaticScroll.current = true;

    const clearFlag = () => {
      clearTimeout(scrollEndTimer.current);
      scrollEndTimer.current = setTimeout(() => {
        isProgrammaticScroll.current = false;
        container?.removeEventListener('scroll', clearFlag);
      }, 150);
    };

    if (container) {
      container.addEventListener('scroll', clearFlag, { passive: true });
      const top = el.getBoundingClientRect().top
        - container.getBoundingClientRect().top
        + container.scrollTop
        - 72;
      container.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Fallback: clear flag after a generous timeout
      scrollEndTimer.current = setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 1000);
    }
  };

  return { active, scrollTo };
}

/* Desktop edge-mounted line menu */
function OnThisPage({ h2s }) {
  const navRef = useRef(null);
  const { active, scrollTo } = useOtpState(h2s, navRef);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    const nav = navRef.current;
    const content = nav?.closest('.project-content');
    const scrollRoot = nav?.closest('.page-body');
    if (!content || !scrollRoot) return undefined;

    let raf = 0;
    const update = () => {
      raf = 0;
      const viewportTop = scrollRoot.getBoundingClientRect().top;
      const nextVisible = content.getBoundingClientRect().top <= viewportTop + 1;
      setIsVisible((current) => current === nextVisible ? current : nextVisible);
    };
    const scheduleUpdate = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };

    update();
    scrollRoot.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      scrollRoot.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  if (h2s.length < 2) return null;
  return (
    <nav
      ref={navRef}
      className={`on-this-page${isVisible ? ' on-this-page--visible' : ''}`}
      aria-label="On this page"
      aria-hidden={!isVisible}
      onMouseLeave={() => setHoveredIndex(null)}
    >
      <ul>
        {h2s.map((s, index) => (
          <motion.li
            key={s.heading}
            initial={false}
            animate={{ height: hoveredIndex === null ? 16 : 22 }}
            transition={INDICATOR_SPRING}
          >
            <button
              className={`otp-link${active === slugify(s.heading) ? ' otp-link--active' : ''}`}
              onClick={() => scrollTo(s.heading)}
              onMouseEnter={() => setHoveredIndex(index)}
              onFocus={() => setHoveredIndex(index)}
              onBlur={() => setHoveredIndex(null)}
              aria-current={active === slugify(s.heading) ? 'location' : undefined}
              aria-label={`Jump to ${sentenceCaseHeading(s.heading)}`}
            >
              <span className="otp-link-label">{sentenceCaseHeading(s.heading)}</span>
              <motion.span
                className="otp-link-tick"
                aria-hidden="true"
                initial={false}
                animate={{
                  width: hoveredIndex === index
                    ? 24
                    : hoveredIndex !== null && Math.abs(hoveredIndex - index) === 1
                      ? 18
                      : 12,
                }}
                transition={INDICATOR_SPRING}
              />
            </button>
          </motion.li>
        ))}
      </ul>
    </nav>
  );
}

/* ─── Dot indicator (inline carousels and the Lightbox) ─────────────────────
   The line menu's hover stretch, laid out in a row. */
// Unselected marks are dots; the current one and the hovered one are the same
// short line, like the line menu's ticks. Only the width springs; the height
// never changes, and the neighbours don't move. The dot size follows the
// Framer "CMS Slider Pro" indicator (10px dots).
const DOT_W = 10, LINE_W = 20, DOT_H = 10;
function DotIndicator({ count, index, onGo, className }) {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(null);
  const transition = reduceMotion ? { duration: 0 } : INDICATOR_SPRING;

  return (
    <div className={`dot-indicator ${className}`} role="group" aria-label="Choose image" onMouseLeave={() => setHovered(null)}>
      {Array.from({ length: count }, (_, i) => {
        const w = i === index || i === hovered ? LINE_W : DOT_W;
        return (
          <button
            key={i}
            className={`dot-indicator-btn${i === index ? ' dot-indicator-btn--active' : ''}`}
            onClick={() => onGo(i)}
            onMouseEnter={() => setHovered(i)}
            onFocus={() => setHovered(i)}
            onBlur={() => setHovered(null)}
            aria-label={`Image ${i + 1} of ${count}`}
            aria-current={i === index ? 'true' : undefined}
            title={`Image ${i + 1} of ${count}`}
          >
            <motion.span
              className="dot-indicator-mark"
              aria-hidden="true"
              initial={false}
              style={{ height: DOT_H }}
              animate={{ width: w }}
              transition={transition}
            />
          </button>
        );
      })}
    </div>
  );
}

/* Mobile top-sticky selector */
function OnThisPageMobile({ h2s }) {
  const sentinelRef = useRef(null);
  const { active, scrollTo } = useOtpState(h2s, sentinelRef);
  const [open, setOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    const scrollRoot = sentinel?.closest('.page-body');
    if (!sentinel || !scrollRoot) return undefined;

    let raf = 0;
    const update = () => {
      raf = 0;
      const viewportTop = scrollRoot.getBoundingClientRect().top;
      const nextVisible = sentinel.getBoundingClientRect().top <= viewportTop + 1;
      setIsVisible((current) => current === nextVisible ? current : nextVisible);
      if (!nextVisible) setOpen(false);
    };
    const scheduleUpdate = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };

    update();
    scrollRoot.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      scrollRoot.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  if (h2s.length < 2) return null;

  const activeLabel = sentenceCaseHeading(
    h2s.find((s) => slugify(s.heading) === active)?.heading ?? h2s[0].heading,
  );

  const handleSelect = (heading) => {
    scrollTo(heading);
    setOpen(false);
  };

  return (
    <>
      <span ref={sentinelRef} className="otp-mobile-sentinel" aria-hidden="true" />
      <div
        className={`otp-mobile${isVisible ? ' otp-mobile--visible' : ''}`}
        aria-hidden={!isVisible}
        inert={!isVisible ? true : undefined}
      >
        <div className={`otp-mobile-inner${open ? ' otp-mobile-inner--open' : ''}`}>
          <button className="otp-mobile-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-haspopup="listbox">
            <span className="otp-mobile-label">{activeLabel}</span>
            <svg
              className={`otp-mobile-chevron${open ? ' otp-mobile-chevron--up' : ''}`}
              width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"
            >
              <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.6"
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          {/* Top-sticky menu opens downward into the reading flow. */}
          <div className={`otp-mobile-list${open ? ' otp-mobile-list--open' : ''}`}>
            {h2s.map((s) => (
              <button
                key={s.heading}
                className={active === slugify(s.heading) ? 'otp-active' : ''}
                onClick={() => handleSelect(s.heading)}
              >
                {sentenceCaseHeading(s.heading)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/* ─── PageView ────────────────────────────────────────────────────────────── */
export default function PageView({ node, onBack, onImageClick, onComparisonClick, onDocumentClick, onNavigate, siblings, isLightbox, isClosing = false, onCloseComplete, zIndex, skipLayoutTransition, isActive = true }) {
  const { content } = node;
  const tone            = node.tone || 'base';
  const isImagePage     = content.type === 'image';
  const isComparisonPage = content.type === 'comparison';
  const isEmbedPage     = content.type === 'embed';
  const isPdfPage       = content.type === 'pdf';
  const isProject       = content.type === 'project';
  const hasHero     = isProject && ('heroImage' in content);
  const pageBodyRef = useRef(null);
  const [showProjectScrollCue, setShowProjectScrollCue] = useState(true);
  const forceImageContain = isImagePage && node.fit === 'contain';
  const imageBackdropStyle = isImagePage && (node.bg || node.bgImage)
    ? {
        // A gradient bg matches artwork photographed on a graded backdrop.
        ...(node.bg ? (node.bg.includes('gradient(') ? { backgroundImage: node.bg } : { backgroundColor: node.bg }) : {}),
        ...(node.bgImage ? {
          backgroundImage: `url(${asset(node.bgImage)})`,
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
        } : {}),
      }
    : undefined;
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isProject || !hasHero) return undefined;
    const scrollRoot = pageBodyRef.current;
    if (!scrollRoot) return undefined;

    const updateCue = () => {
      const nextVisible = scrollRoot.scrollTop <= 2;
      setShowProjectScrollCue((current) => current === nextVisible ? current : nextVisible);
    };

    updateCue();
    scrollRoot.addEventListener('scroll', updateCue, { passive: true });
    return () => scrollRoot.removeEventListener('scroll', updateCue);
  }, [hasHero, isProject, node.id]);

  // Move keyboard focus into this overlay when it becomes the active (topmost) layer
  const shellRef = useRef(null);
  useEffect(() => {
    if (isActive) shellRef.current?.focus();
  }, [isActive]);

  // Lightbox carousel state — only meaningful when node.lbImages is set
  const lbImages = node.lbImages || null;
  const lbCount  = lbImages?.length ?? 0;
  const lightboxTrackRef = useRef(null);
  const lightboxScrollRef = useRef(null);
  const activeLightboxImageRef = useRef(null);
  const [lightboxMediaLayout, setLightboxMediaLayout] = useState({ isLong: false, height: null });
  // Slides keyed by position, jumps that slide: see useCarousel.
  const resetLightboxLayout = useCallback(() => setLightboxMediaLayout({ isLong: false, height: null }), []);
  const {
    index: lbSlideIdx, activeIndex: lbIdx, indexAt: lbIndexAt, pos: lbPos, jumpTo: lbGo, swipe: lightboxSwipe,
    trackStyle: lightboxTrackStyle,
  } = useCarousel({
    images: lbImages, initial: node.lbIdx ?? 0, trackRef: lightboxTrackRef,
    enabled: isImagePage, onChange: resetLightboxLayout, gap: LIGHTBOX_SLIDE_GAP,
  });
  const activeCaption = lbImages ? lbImages[lbIdx].caption : content.caption;
  useAdjacentImagePreload(lbImages, lbIdx);

  useLayoutEffect(() => {
    if (!isClosing) return undefined;
    if (reduceMotion || (!isImagePage && !isComparisonPage)) {
      onCloseComplete?.();
      return undefined;
    }

    const media = isComparisonPage
      ? shellRef.current?.querySelector('.cs-lb-wrap')
      : activeLightboxImageRef.current;
    const sourceId = isLightbox ? node.sourceId : node.id;
    const source = sourceId
      ? document.querySelector(`[data-lightbox-source="${CSS.escape(sourceId)}"]`)
      : null;
    if (!media || !source || typeof media.animate !== 'function') {
      onCloseComplete?.();
      return undefined;
    }

    const from = media.getBoundingClientRect();

    // Framer may leave a projection transform on the persistent thumbnail
    // while the overlay owns the shared layout. Neutralize that projection
    // before measuring the destination, otherwise the last frame hands off to
    // a differently sized source and appears to jump.
    source.classList.add('lightbox-return-source', 'lightbox-return-source--pending');
    const revealSource = () => source.classList.remove('lightbox-return-source--pending');
    const to = source.getBoundingClientRect();
    if (!from.width || !from.height || !to.width || !to.height) {
      revealSource();
      onCloseComplete?.();
      return undefined;
    }

    // Framer hides the persistent source while its shared counterpart is the
    // lead. Reveal it before the manual return so the final handoff has no
    // empty frame after the top-layer image reaches the thumbnail.
    media.style.visibility = 'visible';
    media.style.transformOrigin = 'top left';
    media.style.willChange = 'transform, border-radius';
    const animation = media.animate([
      { transform: 'translate3d(0, 0, 0) scale(1, 1)', borderRadius: getComputedStyle(media).borderRadius },
      {
        transform: `translate3d(${to.left - from.left}px, ${to.top - from.top}px, 0) scale(${to.width / from.width}, ${to.height / from.height})`,
        borderRadius: getComputedStyle(source).borderRadius,
      },
    ], {
      duration: LIGHTBOX_CLOSE_MS,
      easing: 'ease-out',
      fill: 'forwards',
    });
    // The thumbnail only appears once the zoom-out lands on it. The overlay
    // then stays, pixel-identical on top, until the thumbnail is decoded and
    // has painted two frames — only then may App remove the overlay, so the
    // handoff has neither a blank frame nor a re-render inside the motion.
    let cancelled = false;
    animation.finished.then(() => {
      if (cancelled) return;
      revealSource();
      const decoded = typeof source.decode === 'function' ? source.decode().catch(() => {}) : Promise.resolve();
      decoded.then(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        if (!cancelled) onCloseComplete?.();
      })));
    }, () => {});

    return () => {
      cancelled = true;
      revealSource();
      animation.cancel();
      // Keep the guard until the next lightbox opens. Framer can continue a
      // hidden source projection for over a second after the overlay leaves;
      // revealing that tail is the exact late "flash" this handoff prevents.
      // App removes the class before establishing the next shared layout.
    };
  }, [isClosing, isComparisonPage, isImagePage, isLightbox, node.id, node.sourceId, onCloseComplete, reduceMotion]);

  const measureLightboxImage = useCallback(() => {
    const scroller = lightboxScrollRef.current;
    const image = activeLightboxImageRef.current;
    if (!isLightbox || !isImagePage || !scroller || !image?.naturalWidth || !image?.naturalHeight) return;

    const style = window.getComputedStyle(scroller);
    const availableWidth = Math.max(
      1,
      scroller.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight),
    );
    const availableHeight = Math.max(
      1,
      scroller.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom),
    );
    const widthFitHeight = availableWidth * image.naturalHeight / image.naturalWidth;
    const isLong = !forceImageContain && widthFitHeight > availableHeight + 1;
    setLightboxMediaLayout((current) => {
      const height = isLong ? widthFitHeight : null;
      if (current.isLong === isLong && Math.abs((current.height || 0) - (height || 0)) < 0.5) return current;
      return { isLong, height };
    });
  }, [forceImageContain, isImagePage, isLightbox]);

  useLayoutEffect(() => {
    if (!isLightbox || !isImagePage) return undefined;
    const scroller = lightboxScrollRef.current;
    if (!scroller) return undefined;
    const observer = new ResizeObserver(measureLightboxImage);
    observer.observe(scroller);
    measureLightboxImage();
    return () => {
      observer.disconnect();
    };
  }, [isImagePage, isLightbox, lbSlideIdx, measureLightboxImage]);

  useLayoutEffect(() => {
    if (!isLightbox || !isImagePage) return;
    lightboxScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    measureLightboxImage();
  }, [isImagePage, isLightbox, lbSlideIdx, measureLightboxImage]);

  useEffect(() => {
    if (!lightboxMediaLayout.isLong) {
      lightboxScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [lightboxMediaLayout.isLong]);

  const handleLightboxClickCapture = useCallback((event) => {
    if (!isLightbox || isPdfPage || lightboxSwipe.consumeSuppressedClick()) return;
    if (event.target.closest('.lightbox-dismiss, .lb-nav, .lb-dots, .img-page-caption-bar')) return;
    const media = isComparisonPage
      ? shellRef.current?.querySelector('.cs-lb-wrap')
      : activeLightboxImageRef.current;
    if (!media) return;
    const rect = media.getBoundingClientRect();
    const outsideMedia = event.clientX < rect.left || event.clientX > rect.right
      || event.clientY < rect.top || event.clientY > rect.bottom;
    if (outsideMedia) onBack?.();
  }, [isComparisonPage, isLightbox, isPdfPage, lightboxSwipe, onBack]);

  const motionShell = isLightbox
    ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
    : isImagePage
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
    : skipLayoutTransition
      ? { initial: { opacity: 0 }, animate: { opacity: 1 } }
      : { layoutId: `item-${node.id}` };

  const overlayTone = content.type === 'contact' ? 'base' : (isImagePage || isComparisonPage || isEmbedPage) ? 'image' : tone;
  const shellClass = [
    'overlay-shell page-overlay',
    `card-${overlayTone}`,
    hasHero                         ? 'page-overlay--hero'     : '',
    isLightbox                      ? 'page-overlay--lightbox' : '',
    isClosing                       ? 'page-overlay--closing'  : '',
    (isImagePage || isComparisonPage) ? 'page-overlay--img'    : '',
    isEmbedPage                     ? 'page-overlay--embed'    : '',
    isPdfPage                       ? 'page-overlay--pdf'      : '',
  ].filter(Boolean).join(' ');

  return (
    <motion.div
      ref={shellRef}
      className={shellClass}
      style={{ zIndex }}
      tabIndex={-1}
      aria-hidden={!isActive || undefined}
      inert={!isActive || undefined}
      onClickCapture={isLightbox ? handleLightboxClickCapture : undefined}
      {...motionShell}
      exit={isClosing
        ? { opacity: 0, transition: { duration: 0.01 } }
        : isLightbox
        // Linear Docs keeps the media fully opaque and reverses the same
        // geometry animation on close. The shell only unmounts after the
        // shared element has returned to its source card.
        ? { opacity: 1, transition: reduceMotion ? { duration: 0.01 } : LIGHTBOX_CLOSE }
        : isImagePage
          // Keep the route-backed Craft image page mounted for the complete
          // shared-image return animation. Ending the shell before the media
          // transition completes clips the final projected frames and causes a
          // hitch as the thumbnail reclaimed the image.
          ? { opacity: 1, transition: reduceMotion ? { duration: 0.01 } : LIGHTBOX_CLOSE }
          : skipLayoutTransition
            ? { opacity: 0, transition: T }
            : { opacity: 1, transition: reduceMotion ? { duration: 0.01 } : T }}
      transition={isLightbox ? (reduceMotion ? { duration: 0.01 } : LIGHTBOX_FADE) : T}
    >
      {(isLightbox || isImagePage) && (
        <motion.div
          className="lightbox-scrim"
          style={imageBackdropStyle}
          initial={{ opacity: 0 }}
          animate={{ opacity: isClosing ? 0 : 1 }}
          exit={{
            opacity: 0,
            transition: reduceMotion ? { duration: 0.01 } : LIGHTBOX_FADE,
          }}
          transition={reduceMotion
            ? { duration: 0.01 }
            : LIGHTBOX_FADE}
          aria-hidden="true"
        />
      )}
      {/* Dismiss button — on lightbox, image, and embed pages */}
      {(isLightbox || isImagePage || isEmbedPage) && (
        <button className="lightbox-dismiss" onClick={onBack} aria-label="Close" title="Close">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <line x1="1" y1="1" x2="11" y2="11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            <line x1="11" y1="1" x2="1"  y2="11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </button>
      )}

      {isPdfPage ? (
        <PdfLightbox
          documents={content.documents}
          initialIndex={content.index}
          isClosing={isClosing}
          isActive={isActive}
          onDismiss={onBack}
        />
      ) : isEmbedPage ? (
        <div className="embed-page-body">
          <iframe
            key={content.src}
            src={asset(content.src)}
            title={node.label}
            className="embed-page-frame"
            loading="lazy"
            // External sites (client work) get no referrer back to this portfolio.
            referrerPolicy={/^https?:/.test(content.src) ? 'no-referrer' : undefined}
          />
          {(content.title || content.caption || content.description) && (
            <div className="img-page-caption-bar img-page-caption-bar--stacked">
              <span className="img-page-caption-title">{content.title || content.caption || node.label}</span>
              {content.description && (
                <span className="img-page-caption-text">{content.description}</span>
              )}
            </div>
          )}
        </div>
      ) : isComparisonPage ? (
        <div className="img-page-body">
          <div className="img-page-scroll">
            <motion.div
              className="cs-lb-wrap"
              layoutId={!isClosing && node.sourceId ? `comparison-${node.sourceId}` : undefined}
              layoutCrossfade={false}
              transition={{ layout: reduceMotion ? { duration: 0.01 } : LIGHTBOX_ZOOM }}
            >
              <ComparisonSlider before={content.before} after={content.after} />
            </motion.div>
          </div>
        </div>
      ) : isImagePage ? (
        <>
          <div className="img-page-body">
            <div
              ref={lightboxScrollRef}
              className={`img-page-scroll${lightboxMediaLayout.isLong ? ' img-page-scroll--long' : ''}`}
            >
              <div
                ref={lightboxTrackRef}
                className="lightbox-swipe-track"
                style={lightboxMediaLayout.height
                  ? { ...lightboxTrackStyle, '--lightbox-media-height': `${lightboxMediaLayout.height}px` }
                  : lightboxTrackStyle}
                data-swipe-enabled={lbCount > 1 || undefined}
                aria-label={lbCount > 1 ? 'Image lightbox. Swipe left or right to browse.' : undefined}
                {...lightboxSwipe.handlers}
              >
                {(lbCount > 1 ? [-1, 0, 1] : [0]).map((offset) => {
                  const sourceImages = lbImages || [{ id: node.sourceId, src: content.src, caption: content.caption }];
                  const at = lbImages ? lbIndexAt(lbPos + offset) : 0;
                  const slide = sourceImages[at];
                  return (
                    <div
                      className="lightbox-swipe-slide"
                      key={lbCount === 2 ? offset : `${lbPos + offset}:${at}`}
                      style={{ transform: `translate3d(calc(${offset * 100}% + ${offset * LIGHTBOX_SLIDE_GAP}px), 0, 0)` }}
                      aria-hidden={offset !== 0 || undefined}
                    >
                      <motion.div
                        className="lightbox-zoom-frame"
                      >
                        <motion.img
                          ref={offset === 0 ? activeLightboxImageRef : undefined}
                          src={asset(mediaSrc(slide.src))}
                          alt={offset === 0 ? slide.caption || '' : ''}
                          className={`img-page-img${forceImageContain ? ' img-page-img--contain' : ''}`}
                          layoutId={!isClosing && offset === 0
                            ? (isLightbox && slide.id === node.sourceId
                                ? (lbImages ? `carousel-img-${node.sourceId}` : `item-img-${node.sourceId}`)
                                : (!isLightbox ? `item-img-${node.id}` : undefined))
                            : undefined}
                          layoutCrossfade={false}
                          transition={{ layout: reduceMotion ? { duration: 0.01 } : LIGHTBOX_ZOOM }}
                          loading="eager"
                          decoding="async"
                          draggable={false}
                          onLoad={offset === 0 ? measureLightboxImage : undefined}
                        />
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>
            {activeCaption && (
              <motion.div
                className="img-page-caption-bar"
                initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: reduceMotion
                    ? { duration: 0.01 }
                    : { duration: 0.3, delay: 0.14, ease: EASE },
                }}
                exit={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 10,
                  transition: reduceMotion
                    ? { duration: 0.01 }
                    : { duration: 0.22, ease: EASE },
                }}
              >
                {lbCount > 1 && (
                  <span className="img-page-caption-counter">{lbIdx + 1} / {lbCount}</span>
                )}
                <span className="img-page-caption-text">{activeCaption}</span>
              </motion.div>
            )}
          </div>

          {/* Prev/next navigation for lightbox carousels */}
          {lbCount > 1 && (
            <>
              <button className="lb-nav lb-nav--prev" onClick={() => lightboxSwipe.navigate('previous', lightboxTrackRef.current?.clientWidth)} aria-label="Previous image" title="Previous image">
                <svg width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden="true">
                  <path d="M6 1L1 6l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button className="lb-nav lb-nav--next" onClick={() => lightboxSwipe.navigate('next', lightboxTrackRef.current?.clientWidth)} aria-label="Next image" title="Next image">
                <svg width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden="true">
                  <path d="M1 1l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <DotIndicator className="lb-dots" count={lbImages.length} index={lbIdx} onGo={lbGo} />
            </>
          )}
        </>
      ) : (
        <div ref={pageBodyRef} className={`page-body${content.type === 'about' ? ' page-body--about' : ''}${content.type === 'process' ? ' page-body--process' : ''}`}>
          {hasHero && (
            <div className={`project-hero-section${content.heroImage ? '' : ' project-hero-section--empty'}`}>
              {content.heroImage && (
                <motion.div
                  className="project-hero-media"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.1, ease: EASE_HERO }}
                >
                  <motion.img
                    src={asset(content.heroImage)}
                    alt={node.label}
                    className="project-hero-img"
                    initial={{ filter: 'blur(12px)' }}
                    animate={{ filter: 'blur(0px)' }}
                    transition={{ duration: 1.1, ease: EASE_HERO }}
                  />
                  <div className="project-hero-progressive-blur" aria-hidden="true">
                    <ProgressiveBlur src={asset(content.heroImage)} variant="hero" />
                  </div>
                </motion.div>
              )}
              <div className="project-hero-meta">
                <motion.h1
                  className="project-hero-title"
                  initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
                  transition={{ duration: 0.9, delay: 0.18, ease: EASE_HERO }}
                >
                  {sentenceCaseHeading(node.label)}
                </motion.h1>
                <motion.p
                  className="project-hero-tagline"
                  initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
                  transition={{ duration: 0.9, delay: 0.30, ease: EASE_HERO }}
                >
                  {content.tagline}
                </motion.p>
              </div>
              <ScrollCue
                visible={showProjectScrollCue}
                overMedia={Boolean(content.heroImage)}
                className="project-scroll-cue"
              />
            </div>
          )}

          <div className={`page-content${isProject ? ' page-content--project' : ''}${content.type === 'contact' ? ' page-content--contact' : ''}${content.type === 'about' ? ' page-content--about' : ''}${content.type === 'process' ? ' page-content--process' : ''}`}>
            {content.type === 'hero'    && <HeroContent    node={node} content={content} />}
            {isProject                  && <ProjectContent node={node} content={content} hasHero={hasHero} onImageClick={onImageClick} onComparisonClick={onComparisonClick} siblings={siblings} onNavigate={onNavigate} />}
            {content.type === 'about'   && <AboutContent   node={node} content={content} onDocumentClick={onDocumentClick} />}
            {content.type === 'process' && <ProcessStory content={content} />}
            {content.type === 'contact' && <ContactContent node={node} content={content} />}
            {content.type === 'craft'   && <CraftContent   node={node} content={content} />}
          </div>
        </div>
      )}
    </motion.div>
  );
}

/* ─── Project section renderer ───────────────────────────────────────────── */
function BodyText({ text }) {
  if (!text) return null;
  return text.split('\n\n').filter(Boolean).map((p, i) => {
    const lines = p.split('\n');
    const isUnordered = lines.length > 0 && lines.every((line) => /^\s*(?:•|[-*])\s+/.test(line));
    const isOrdered = lines.length > 0 && lines.every((line) => /^\s*\d+[.)]\s+/.test(line));
    if (isUnordered) {
      return (
        <ul key={i} className="section-bullets">
          {lines.map((line, j) => <li key={j}>{line.replace(/^\s*(?:•|[-*])\s+/, '')}</li>)}
        </ul>
      );
    }
    if (isOrdered) {
      return (
        <ol key={i} className="section-numbered">
          {lines.map((line, j) => <li key={j}>{line.replace(/^\s*\d+[.)]\s+/, '')}</li>)}
        </ol>
      );
    }
    return <p key={i} className="section-body">{p}</p>;
  });
}

function FigmaMark() {
  return (
    <svg className="project-case-study-figma" width="14" height="20" viewBox="0 0 14 20" fill="none" aria-hidden="true">
      <path d="M0 3.333A3.333 3.333 0 0 1 3.333 0H7v6.667H3.333A3.333 3.333 0 0 1 0 3.333Z" fill="#F24E1E"/>
      <path d="M7 0h3.667a3.333 3.333 0 1 1 0 6.667H7V0Z" fill="#FF7262"/>
      <path d="M0 10a3.333 3.333 0 0 1 3.333-3.333H7v6.666H3.333A3.333 3.333 0 0 1 0 10Z" fill="#A259FF"/>
      <path d="M7 6.667h3.333a3.333 3.333 0 1 1 0 6.666H7V6.667Z" fill="#1ABCFE"/>
      <path d="M0 16.667a3.333 3.333 0 0 1 3.333-3.334H7v3.334a3.5 3.5 0 0 1-7 0Z" fill="#0ACF83"/>
    </svg>
  );
}

function ProjectFeatureCard({ cls, mp, modifier, children }) {
  const reduceMotion = useReducedMotion();
  const [interaction, setInteraction] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, hovering: false });

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    setInteraction({
      rotateX: (0.5 - y) * 5,
      rotateY: (x - 0.5) * 5,
      glareX: x * 100,
      glareY: y * 100,
      hovering: true,
    });
  };

  const handlePointerLeave = () => {
    setInteraction((current) => ({ ...current, rotateX: 0, rotateY: 0, hovering: false }));
  };

  return (
    <motion.section
      className={`${cls} project-feature-card ${modifier}`}
      {...mp}
      animate={{ rotateX: interaction.rotateX, rotateY: interaction.rotateY }}
      transition={{ type: 'spring', stiffness: 210, damping: 24, mass: 0.55 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transformPerspective: 900,
        '--case-study-glare-x': `${interaction.glareX}%`,
        '--case-study-glare-y': `${interaction.glareY}%`,
        '--case-study-glare-opacity': interaction.hovering && !reduceMotion ? 1 : 0,
      }}
    >
      <span className="project-feature-glare" aria-hidden="true" />
      <div className="project-feature-content">{children}</div>
    </motion.section>
  );
}

function CaseStudyCard({ s, cls, isH2 }) {
  // Same entrance as the metric cards (blur, rise, fade). It runs on a wrapper
  // because the card itself carries the pointer-tilt transform.
  const [revealRef, revealed] = useRevealOnce();
  const title = sentenceCaseHeading(s.heading || 'Full case study');
  const contactLabel = 'contact me';
  const contactIndex = s.body?.toLowerCase().indexOf(contactLabel) ?? -1;
  const contactHref = s.contactEmail
    ? `mailto:${s.contactEmail}?subject=${encodeURIComponent(s.contactSubject || 'Request case study access')}`
    : null;

  return (
    <div ref={revealRef} className={`metric-reveal${revealed ? ' is-in' : ''}`}>
      <ProjectFeatureCard cls={cls} modifier="project-case-study-card">
        {isH2
          ? <h2 id={slugify(s.heading || 'Full case study')} className="project-case-study-title">{title}</h2>
          : <h3 className="project-case-study-title">{title}</h3>}
        {s.body && (
          <div className="project-case-study-copy">
            {contactHref && contactIndex >= 0 ? (
              <p className="section-body">
                {s.body.slice(0, contactIndex)}
                <a className="project-case-study-contact-link" href={contactHref}>{s.body.slice(contactIndex, contactIndex + contactLabel.length)}</a>
                {s.body.slice(contactIndex + contactLabel.length)}
              </p>
            ) : (
              <BodyText text={s.body} />
            )}
          </div>
        )}
        {s.url ? (
          <a className="project-case-study-cta" href={s.url} target="_blank" rel="noopener noreferrer">
            <FigmaMark />
            <span>{s.ctaLabel || 'View Figma case study'}</span>
          </a>
        ) : (
          <button className="project-case-study-cta project-case-study-cta--disabled" type="button" disabled title="Figma link coming soon">
            <FigmaMark />
            <span>{s.ctaLabel || 'View Figma case study'}</span>
          </button>
        )}
      </ProjectFeatureCard>
    </div>
  );
}

function DesignGoalCard({ s, cls, mp, isH2, onImageClick }) {
  const goalLabel = sentenceCaseHeading(s.heading || 'Design goal');
  return (
    <ProjectFeatureCard cls={cls} mp={mp} modifier="project-design-goal-card">
      {isH2
        ? <h2 id={slugify(s.heading || 'Design goal')} className="project-design-goal-eyebrow">{goalLabel}</h2>
        : <h3 className="project-design-goal-eyebrow">{goalLabel}</h3>}
      {s.body && <div className="project-design-goal-copy"><BodyText text={s.body} /></div>}
      {s.src && (
        <ProjectImageWrap id={s.id} src={s.src} caption={s.caption} onImageClick={onImageClick}>
          <motion.img layoutId={`item-img-${s.id}`} data-lightbox-source={s.id} layoutCrossfade={false} transition={{ layout: LIGHTBOX_ZOOM }} src={asset(s.src)} alt={s.caption || goalLabel} className="section-image" loading="lazy" />
        </ProjectImageWrap>
      )}
      {s.showCaption && s.caption && <p className="section-caption">{s.caption}</p>}
    </ProjectFeatureCard>
  );
}

function ProjectAccordion({ s, cls, mp, heading, onImageClick }) {
  const reduceMotion = useReducedMotion();
  const [openItems, setOpenItems] = useState(() => new Set());
  const [targetedItem, setTargetedItem] = useState(null);
  const itemRefs = useRef(new Map());
  const items = s.items.map((item) => ({
    ...item,
    id: item.id || `${slugify(s.heading || 'accordion')}-${slugify(item.heading)}`,
  }));

  const toggleItem = (itemId) => {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(itemId)) next.delete(itemId);
      else next.add(itemId);
      return next;
    });
  };

  // Linear's permalink opens the row, puts it in the URL hash, copies the
  // link, and flashes the row the way :target does on a fresh load.
  const targetItem = useCallback((itemId) => {
    setOpenItems((current) => new Set(current).add(itemId));
    setTargetedItem(null);
    requestAnimationFrame(() => setTargetedItem(itemId));
  }, []);

  const copyPermalink = (event, itemId) => {
    event.preventDefault();
    // replaceState keeps the router's history entry (and its state) intact.
    window.history.replaceState(window.history.state, '', `#${itemId}`);
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    targetItem(itemId);
  };

  useEffect(() => {
    const hashId = decodeURIComponent(window.location.hash.slice(1));
    const element = hashId && itemRefs.current.get(hashId);
    if (!element) return;
    targetItem(hashId);
    element.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [reduceMotion, targetItem]);

  return (
    <motion.section className={`${cls} project-accordion`} {...mp}>
      {heading}
      {s.body && <BodyText text={s.body} />}
      <div className="project-accordion-list">
        {items.map((item) => {
          const panelId = `${item.id}-panel`;
          const triggerId = `${item.id}-trigger`;
          const isOpen = openItems.has(item.id);
          const panelTransition = reduceMotion
            ? { duration: 0 }
            : { height: ACCORDION_HEIGHT, opacity: { ...ACCORDION_FADE, delay: isOpen ? 0.1 : 0 } };

          return (
            <article
              id={item.id}
              ref={(element) => {
                if (element) itemRefs.current.set(item.id, element);
                else itemRefs.current.delete(item.id);
              }}
              className={`project-accordion-item${isOpen ? ' is-open' : ''}${targetedItem === item.id ? ' is-targeted' : ''}`}
              key={item.id}
              onAnimationEnd={(event) => {
                if (event.animationName === 'project-accordion-highlight') setTargetedItem(null);
              }}
            >
              <div className="project-accordion-header">
                <h3 className="project-accordion-heading">
                  <button
                    id={triggerId}
                    className="project-accordion-trigger"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span className="project-accordion-chevron" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M5.47 11.47a.75.75 0 1 0 1.06 1.06l4-4a.75.75 0 0 0 .007-1.054l-3.903-4a.75.75 0 1 0-1.073 1.048l3.385 3.47-3.476 3.476Z" />
                      </svg>
                    </span>
                    {sentenceCaseHeading(item.heading)}
                  </button>
                </h3>
                <a
                  className="project-accordion-permalink"
                  href={`#${item.id}`}
                  aria-label={`Copy link to “${sentenceCaseHeading(item.heading)}”`}
                  title="Copy link"
                  data-open={isOpen}
                  onClick={(event) => copyPermalink(event, item.id)}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path d="M9.306 10.206a.75.75 0 0 1 0 1.053l-2.458 2.459a3.232 3.232 0 0 1-4.565-4.565l2.458-2.459a.75.75 0 0 1 1.053 1.053L3.336 10.206a1.732 1.732 0 0 0 2.458 2.458l2.458-2.458a.75.75 0 0 1 1.054 0Zm.524-4.036a.75.75 0 0 1 0 1.054L7.35 9.704a.75.75 0 0 1-1.054-1.053L8.776 6.17a.75.75 0 0 1 1.054 0Zm3.888-3.888a3.232 3.232 0 0 1 0 4.565l-2.459 2.458a.75.75 0 0 1-1.053-1.053l2.458-2.458a1.732 1.732 0 0 0-2.458-2.458L7.748 5.794a.75.75 0 0 1-1.053-1.053l2.458-2.459a3.232 3.232 0 0 1 4.565 0Z" />
                  </svg>
                </a>
              </div>
              <motion.div
                id={panelId}
                className="project-accordion-panel"
                role="region"
                aria-labelledby={triggerId}
                aria-hidden={!isOpen}
                inert={!isOpen || undefined}
                initial={false}
                animate={{ height: isOpen ? 'auto' : 0 }}
                transition={panelTransition}
              >
                <motion.div
                  className="project-accordion-content"
                  initial={false}
                  animate={{ opacity: isOpen ? 1 : 0 }}
                  transition={panelTransition}
                >
                  {item.value && <strong className="project-accordion-value">{item.value}</strong>}
                  <BodyText text={item.body} />
                  {/* A row can reveal an image (e.g. a survey chart); it zooms
                      into the lightbox like any section image. */}
                  {item.chart && <SurveyRungs chart={item.chart} active={isOpen} />}
                  {item.image && (
                    <ProjectImageWrap id={item.image.id} src={item.image.src} caption={item.image.caption} onImageClick={onImageClick}>
                      <motion.img layoutId={`item-img-${item.image.id}`} data-lightbox-source={item.image.id} layoutCrossfade={false} transition={{ layout: LIGHTBOX_ZOOM }} src={asset(item.image.src)} alt={item.image.caption || item.heading || ''} className="section-image" loading="lazy" />
                    </ProjectImageWrap>
                  )}
                </motion.div>
              </motion.div>
            </article>
          );
        })}
      </div>
    </motion.section>
  );
}

function ProjectSection({ s, onImageClick, onComparisonClick }) {
  const reduceMotion = useReducedMotion();
  // Scroll-triggered reveal (rather than all-at-once on mount) — plays once,
  // slightly before the section is fully in view so it feels responsive to scroll.
  const mp   = {
    custom: 0,
    variants: fadeUp,
    initial: 'hidden',
    whileInView: 'show',
    viewport: { once: true, margin: '0px 0px -10% 0px', amount: 0.15 },
  };
  const isH2 = s.level === 'h2';
  const cls  = `project-section${isH2 ? ' section--h2' : ''}`;
  const heading = <ProjectSectionHeading section={s} isH2={isH2} />;

  if (s.type === 'case-study') {
    return <CaseStudyCard s={s} cls={cls} isH2={isH2} />;
  }

  if (s.type === 'design-goal') {
    return <DesignGoalCard s={s} cls={cls} mp={mp} isH2={isH2} onImageClick={onImageClick} />;
  }

  if (s.type === 'accordion') {
    return <ProjectAccordion s={s} cls={cls} mp={mp} heading={heading} onImageClick={onImageClick} />;
  }

  if (s.type === 'message-bubbles') {
    const bubble = {
      hidden: (side) => reduceMotion
        ? { opacity: 1 }
        : { opacity: 0, x: side === 'left' ? '-110%' : '110%', filter: 'blur(5px)' },
      show: {
        opacity: 1,
        x: 0,
        filter: 'blur(0px)',
        transition: { duration: reduceMotion ? 0 : 0.62, ease: [0.32, 0.72, 0, 1] },
      },
    };
    return (
      <motion.section className={`${cls} project-message-bubbles`} {...mp}>
        {heading}
        {s.body && <BodyText text={s.body} />}
        <motion.div
          className="project-message-thread"
          role="list"
        >
          {s.items.map((quote, index) => {
            const side = index % 2 === 0 ? 'left' : 'right';
            return (
              <motion.div
                className={`project-message-slot project-message-slot--${side}`}
                initial={reduceMotion ? false : 'hidden'}
                whileInView="show"
                viewport={{ once: false, amount: 0.42, margin: '0px 0px -6% 0px' }}
                role="listitem"
                key={quote.id || index}
              >
                <motion.blockquote
                  className={`project-message-bubble project-message-bubble--${side}`}
                  custom={side}
                  variants={bubble}
                >
                  <p>{quote.text}</p>
                </motion.blockquote>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.section>
    );
  }

  // ── narrative split (copy + local image/Lottie) ─────────────────────────
  if (s.type === 'split') {
    const media = s.mediaType === 'lottie'
      ? <ProjectLottie src={s.src} label={s.caption || s.heading} />
      : (
        <ProjectImageWrap id={s.id} src={s.src} caption={s.caption} onImageClick={onImageClick}>
          <motion.img layoutId={`item-img-${s.id}`} data-lightbox-source={s.id} layoutCrossfade={false} transition={{ layout: LIGHTBOX_ZOOM }} src={asset(s.src)} alt={s.caption || s.heading || ''} className="section-image" loading="lazy" />
        </ProjectImageWrap>
      );

    return (
      <motion.div className={`${cls} project-split project-split--media-${s.mediaSide === 'left' ? 'left' : 'right'}${s.mediaType === 'lottie' ? ' project-split--lottie' : ''}${s.mediaGroup ? ` project-split--${s.mediaGroup}` : ''}`} {...mp}>
        <div className="project-split-copy">
          {heading}
          {s.body && <BodyText text={s.body} />}
        </div>
        <div className="project-split-media">
          {media}
          {s.showCaption && s.caption && s.mediaType !== 'lottie' && <p className="section-caption">{s.caption}</p>}
        </div>
      </motion.div>
    );
  }

  // ── research / outcome quotes ───────────────────────────────────────────
  if (s.type === 'quotes') {
    return (
      <motion.div className={`${cls} project-quotes`} {...mp}>
        {heading}
        {s.body && <BodyText text={s.body} />}
        <div className={`project-quote-grid project-quote-grid--${s.items.length}`}>
          {s.items.map((quote, index) => (
            <blockquote className="project-quote" key={quote.id || index}>
              <p>{quote.text}</p>
              {quote.attribution && <footer>{quote.attribution}</footer>}
            </blockquote>
          ))}
        </div>
      </motion.div>
    );
  }

  if (s.type === 'insights') {
    return (
      <motion.div className={`${cls} project-insights`} {...mp}>
        {heading}
        {s.body && <BodyText text={s.body} />}
        <div className="project-insight-grid">
          {s.items.map((item, index) => (
            <article className="project-insight" key={item.id || index}>
              {item.value && <strong className="project-insight-value">{item.value}</strong>}
              <h3>{sentenceCaseHeading(item.heading)}</h3>
              <BodyText text={item.body} />
            </article>
          ))}
        </div>
      </motion.div>
    );
  }

  // ── metrics ───────────────────────────────────────────────────────────────
  if (s.type === 'metrics') {
    return (
      <motion.div className={cls} {...mp}>
        {heading}
        <MetricGrid items={s.items} />
        {s.body && <div className="section-body-after"><BodyText text={s.body} /></div>}
        {s.links?.length > 0 && (
          <div className="project-source-links" aria-label="Media coverage">
            <span className="project-source-links-label">Media coverage</span>
            <div className="project-source-links-list">
              {s.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-source-link"
                >
                  {link.label}<span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    );
  }

  // ── single image ──────────────────────────────────────────────────────────
  if (s.type === 'image') {
    return (
      <motion.div className={cls} {...mp}>
        {heading}
        {s.body && <BodyText text={s.body} />}
        <ProjectImageWrap id={s.id} src={s.src} caption={s.caption} onImageClick={onImageClick}>
          <motion.img layoutId={`item-img-${s.id}`} data-lightbox-source={s.id} layoutCrossfade={false} transition={{ layout: LIGHTBOX_ZOOM }} src={asset(s.src)} alt={s.caption || s.heading || ''} className="section-image" loading="lazy" />
        </ProjectImageWrap>
        {s.showCaption && s.caption && <p className="section-caption">{s.caption}</p>}
      </motion.div>
    );
  }

  // ── gallery (carousel or bento grid) ─────────────────────────────────────
  if (s.type === 'gallery') {
    const count = s.images.length;
    return (
      <motion.div className={cls} {...mp}>
        {heading}
        {s.body && <BodyText text={s.body} />}
        {s.carousel ? (
          <ImageCarousel images={s.images} onImageClick={onImageClick} aspectRatio={s.aspectRatio} showCaption={s.showCaption} />
        ) : (
          <div className={`section-gallery section-gallery--${count <= 2 ? '2up' : count === 3 ? '3up' : '4up'}`}>
            {s.images.map((img) => (
              <ProjectImageWrap key={img.id} id={img.id} src={img.src} caption={img.caption} onImageClick={onImageClick}>
                <motion.img layoutId={`item-img-${img.id}`} data-lightbox-source={img.id} layoutCrossfade={false} transition={{ layout: LIGHTBOX_ZOOM }} src={asset(mediaSrc(img.src))} alt={img.caption || ''} title={img.caption} className="section-gallery-img" loading="lazy" />
              </ProjectImageWrap>
            ))}
          </div>
        )}
      </motion.div>
    );
  }

  // ── multi-column cards (heading + body + image each) ─────────────────────
  if (s.type === 'columns') {
    return (
      <motion.div className={cls} {...mp}>
        {heading}
        {s.body && <BodyText text={s.body} />}
        <div className="section-columns">
          {s.items.map((item, i) => (
            <div key={item.id || i} className="section-column">
              {item.heading && <h3 className="section-h3">{sentenceCaseHeading(item.heading)}</h3>}
              {item.body && <BodyText text={item.body} />}
              {item.image && (
                <ProjectImageWrap id={item.id} src={item.image} caption={item.caption} onImageClick={onImageClick}>
                  <motion.img layoutId={`item-img-${item.id}`} data-lightbox-source={item.id} layoutCrossfade={false} transition={{ layout: LIGHTBOX_ZOOM }} src={asset(item.image)} alt={item.caption || item.heading || ''} className="section-image" loading="lazy" />
                </ProjectImageWrap>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  // ── before/after slider ───────────────────────────────────────────────────
  if (s.type === 'comparison') {
    return (
      <motion.div className={cls} {...mp}>
        {heading}
        {s.body && <BodyText text={s.body} />}
        <motion.div
          className="cs-outer"
          layoutId={`comparison-${s.before.id || s.before.src}`}
          data-lightbox-source={s.before.id || s.before.src}
          layoutCrossfade={false}
          transition={{ layout: LIGHTBOX_ZOOM }}
        >
          <ComparisonSlider before={s.before} after={s.after} />
          {onComparisonClick && (
            <button
              className="cs-expand-btn"
              onClick={() => onComparisonClick(s.before, s.after)}
              aria-label="Expand comparison"
              title="Expand comparison"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M9 1h4v4M5 13H1V9M13 9v4H9M1 5V1h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          )}
        </motion.div>
        {s.showCaption && s.caption && <p className="section-caption">{s.caption}</p>}
      </motion.div>
    );
  }

  // ── video embed ────────────────────────────────────────────────────────────
  if (s.type === 'video') {
    return (
      <motion.div className={cls} {...mp}>
        {heading}
        {s.body && <BodyText text={s.body} />}
        <VimeoEmbed src={s.src} title={s.heading || 'Video'} aspectRatio={s.aspectRatio || '16/9'} />
        {s.showCaption && s.caption && <p className="section-caption">{s.caption}</p>}
      </motion.div>
    );
  }

  // ── default: heading + body text ──────────────────────────────────────────
  return (
    <motion.div className={cls} {...mp}>
      {heading}
      {s.body && <BodyText text={s.body} />}
      {s.link && (
        <a href={s.link.url} target="_blank" rel="noopener noreferrer" className="section-link-btn">
          {s.link.label || 'View Live Site'} <span aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </motion.div>
  );
}

/* ─── Prev/next project navigation ───────────────────────────────────────── */
function ProjectNavCard({ project, direction, onNavigate }) {
  const [hovered, setHovered] = useState(false);
  const previewImg = project.content?.heroImage || project.image;

  return (
    <div
      className={`pnav-card pnav-card--${direction}`}
      onClick={() => onNavigate(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onNavigate(project); } }}
      aria-label={`${direction === 'prev' ? 'Previous' : 'Next'} project: ${project.label}`}
    >
      {previewImg && (
        <div className={`pnav-preview${hovered ? ' pnav-preview--visible' : ''}`} aria-hidden="true">
          <img src={asset(previewImg)} alt="" className="pnav-preview-img" loading="lazy" />
        </div>
      )}
      <span className="pnav-direction">
        {direction === 'prev' && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M7 2L3 6l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
        <span>{direction === 'prev' ? 'Previous' : 'Next'}</span>
        {direction === 'next' && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M5 2l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </span>
      <span className="pnav-label">{project.label}</span>
    </div>
  );
}

function ProjectNav({ node, siblings, onNavigate }) {
  if (!siblings || siblings.length < 2 || !onNavigate) return null;
  const idx  = siblings.findIndex(s => s.id === node.id);
  const prev = siblings[(idx - 1 + siblings.length) % siblings.length];
  const next = siblings[(idx + 1) % siblings.length];

  return (
    <motion.div
      className="project-nav"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.34, ease: [0.32, 0.72, 0, 1] }}
    >
      <ProjectNavCard project={prev} direction="prev" onNavigate={onNavigate} />
      <ProjectNavCard project={next} direction="next" onNavigate={onNavigate} />
    </motion.div>
  );
}

/* ─── Project page ────────────────────────────────────────────────────────── */
function ProjectContent({ node, content, hasHero, onImageClick, onComparisonClick, siblings, onNavigate }) {
  const metaFields = [
    ['Role',     content.role],
    ['Timeline', content.timeline],
    ['Team',     content.team],
    ...(content.tools ? [['Tools', content.tools]] : []),
  ];

  const h2Sections = (content.sections || []).filter(
    (s) => s.level === 'h2' && s.heading,
  );
  return (
    <div className="project-content">
      {!hasHero && (
        <motion.div className="project-header" custom={0} variants={fadeUp} initial="hidden" animate="show">
          <span className="project-year">{content.year}</span>
          <h1>{sentenceCaseHeading(node.label)}</h1>
          <p className="project-tagline">{content.tagline}</p>
        </motion.div>
      )}

      {/* Mobile: enters with project content, then remains full-width at the top. */}
      <OnThisPageMobile h2s={h2Sections} />

      <motion.div className="project-meta" custom={hasHero ? 0 : 1} variants={fadeUp} initial="hidden" animate="show">
        {metaFields.map(([l, v]) => (
          <div key={l} className="meta-item">
            <span className="meta-label">{l}</span>
            <span className="meta-value">{v}</span>
          </div>
        ))}
      </motion.div>

      {content.overview && (
        <motion.p className="project-overview" custom={hasHero ? 1 : 2} variants={fadeUp} initial="hidden" animate="show">
          {content.overview}
        </motion.p>
      )}

      <div className="project-body-layout">
        <div className="project-sections">
          {content.sections.map((s, i) => (
            <ProjectSection key={i} s={s} onImageClick={onImageClick} onComparisonClick={onComparisonClick} />
          ))}
        </div>
        {/* Desktop: fixed right-edge line menu */}
        <OnThisPage h2s={h2Sections} />
      </div>

      <ProjectNav node={node} siblings={siblings} onNavigate={onNavigate} />
    </div>
  );
}

/* ─── Other page types ────────────────────────────────────────────────────── */
function HeroContent({ node, content }) {
  return (
    <div className="hero-content">
      <motion.h1 custom={0} variants={fadeUp} initial="hidden" animate="show">{sentenceCaseHeading(node.label)}</motion.h1>
      <motion.p className="hero-role" custom={1} variants={fadeUp} initial="hidden" animate="show">
        {content.role} — {content.location}
      </motion.p>
      <motion.p className="hero-bio" custom={2} variants={fadeUp} initial="hidden" animate="show">{content.bio}</motion.p>
      <motion.div className="tag-row" custom={3} variants={fadeUp} initial="hidden" animate="show">
        {content.tags.map((t) => <span key={t} className="tag">{t}</span>)}
      </motion.div>
    </div>
  );
}

function AboutContent({ node, content, onDocumentClick }) {
  return <ResumeGlobe node={node} content={content} onDocumentClick={onDocumentClick} />;
}

function ContactContent({ content }) {
  const [form, setForm]   = useState({ name: '', email: '', topic: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sent

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio] ${form.topic || 'Message'} from ${form.name}`);
    const body    = encodeURIComponent(
      `Hi Chengchang,\n\nName: ${form.name}\nEmail: ${form.email}\nRe: ${form.topic}\n\n${form.message}`
    );
    window.open(`mailto:${content.email}?subject=${subject}&body=${body}`, '_blank');
    setStatus('sent');
  };

  return (
    <div className="contact-content">

      {/* ── Left ── */}
      <motion.div className="contact-left" custom={0} variants={fadeUp} initial="hidden" animate="show">
        <HairlineFigure figure={plane} className="contact-illustration contact-illustration--hairline" interactive={false} />
        <div className="contact-copy">
          <h1 className="contact-heading">Let's build<br />something great.</h1>
          <p className="contact-desc">
            Whether you have a role, a project, or just want to connect, I'd love to hear from you.
          </p>

          <ul className="contact-bullets">
            <li>Open to full-time product design roles</li>
            <li>Selected freelance &amp; consulting projects</li>
            <li>Design mentorship and collaboration</li>
          </ul>

          {/* Icon buttons (Phosphor social icons); the label shows on hover/focus. */}
          <div className="contact-direct contact-direct--icons">
            <a
              href={`mailto:${content.email}`}
              className="contact-icon-btn"
              aria-label={`Email ${content.email}`}
              data-tooltip={content.email}
            >
              <EnvelopeSimple size={20} aria-hidden="true" />
            </a>
            <a
              href={content.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-icon-btn"
              aria-label="LinkedIn (opens in a new tab)"
              data-tooltip="LinkedIn"
            >
              <LinkedinLogo size={20} aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>

      {/* ── Right — form ── */}
      <motion.div className="contact-right" custom={1} variants={fadeUp} initial="hidden" animate="show">
        {status === 'sent' ? (
          <div className="contact-sent">
            <span className="contact-sent-icon">✓</span>
            <p className="contact-sent-title">Message sent</p>
            <p className="contact-sent-sub">Your email client should have opened. I'll reply within 24–48h.</p>
            <button className="contact-sent-reset" onClick={() => { setForm({ name:'', email:'', topic:'', message:'' }); setStatus('idle'); }}>
              Send another
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-field">
              <label htmlFor="cf-name">Name</label>
              <input id="cf-name" type="text" required placeholder="Your name" value={form.name} onChange={set('name')} />
            </div>
            <div className="contact-field">
              <label htmlFor="cf-email">Email</label>
              <input id="cf-email" type="email" required placeholder="you@example.com" value={form.email} onChange={set('email')} />
            </div>
            <div className="contact-field">
              <label htmlFor="cf-topic">I'm reaching out about</label>
              <div className="contact-select-wrap">
                <select id="cf-topic" value={form.topic} onChange={set('topic')}>
                  <option value="">Select a topic</option>
                  <option value="Full-time opportunity">Full-time opportunity</option>
                  <option value="Freelance project">Freelance project</option>
                  <option value="Collaboration">Collaboration</option>
                  <option value="Just saying hi">Just saying hi</option>
                </select>
                <svg className="contact-select-caret" width="12" height="7" viewBox="0 0 12 7" fill="none" aria-hidden="true">
                  <path d="m1 1 5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <div className="contact-field">
              <label htmlFor="cf-msg">Message</label>
              <textarea id="cf-msg" required rows={7} placeholder="Tell me about your project or opportunity…" value={form.message} onChange={set('message')} />
            </div>
            <button type="submit" className="contact-submit">
              Send message
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                <path d="M2 6.5h9M7.5 3l3.5 3.5L7.5 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </form>
        )}
      </motion.div>

    </div>
  );
}

function CraftContent({ content }) {
  return (
    <div className="craft-content">
      <motion.div className="craft-image-wrap" custom={0} variants={fadeUp} initial="hidden" animate="show">
        <img src={asset(content.image)} alt={content.title} className="craft-image" />
      </motion.div>
      <motion.div custom={1} variants={fadeUp} initial="hidden" animate="show">
        <span className="craft-subtitle">{content.subtitle}</span>
        <h1>{sentenceCaseHeading(content.title)}</h1>
        <p className="craft-description">{content.description}</p>
      </motion.div>
      {content.works && (
        <motion.div className="craft-works" custom={2} variants={fadeUp} initial="hidden" animate="show">
          {content.works.map((w) => <span key={w} className="craft-work-tag">{w}</span>)}
        </motion.div>
      )}
    </div>
  );
}
