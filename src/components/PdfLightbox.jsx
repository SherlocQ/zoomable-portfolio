import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowSquareOut, CaretDown, DownloadSimple, FilePdf, Minus, Plus, Printer,
} from '@phosphor-icons/react';
import { EASE } from '../transitions';
import { asset } from '../utils/asset';

// PDF.js draws every page onto a canvas we own, so the stage, paper and
// controls all follow the site's tokens in both themes. A transparent text
// layer keeps the text selectable and a link layer keeps links clickable.
const loadPdfjs = () => import('../utils/pdfjs').then((module) => module.default);

const MIN_SCALE = 0.25;
const MAX_SCALE = 5;
const ZOOM_STEP = 1.25;
// "Fit page" (also the opening size): fit the width, but never wider than a
// comfortable reading width on large screens. "Fit width" drops the cap.
const PAGE_MAX_WIDTH = 960;
const RENDER_DEBOUNCE_MS = 140;
const MAX_CANVAS_PIXELS = 16_777_216;
const SAFE_LINK = /^(https?:|mailto:|tel:)/i;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const fileName = (doc) => doc.downloadName || doc.src.split('/').pop();

function readPadding(element) {
  const style = getComputedStyle(element);
  return {
    x: parseFloat(style.paddingLeft) + parseFloat(style.paddingRight),
    y: parseFloat(style.paddingTop) + parseFloat(style.paddingBottom),
  };
}

/* ── One page: canvas + text layer + link layer ──────────────────────────── */
function PdfPage({ pdf, pdfjs, pageNumber, size, scale, root }) {
  const holderRef = useRef(null);
  const canvasSlotRef = useRef(null);
  const textSlotRef = useRef(null);
  const linkSlotRef = useRef(null);
  const [visible, setVisible] = useState(pageNumber <= 2);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    const holder = holderRef.current;
    if (!holder || !root) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { root, rootMargin: '100% 0px' },
    );
    observer.observe(holder);
    return () => observer.disconnect();
  }, [root]);

  useEffect(() => {
    if (!visible) return undefined;
    let cancelled = false;
    let renderTask = null;
    let textLayer = null;

    const timer = window.setTimeout(async () => {
      try {
        const page = await pdf.getPage(pageNumber);
        if (cancelled) return;
        const viewport = page.getViewport({ scale });
        let ratio = Math.min(window.devicePixelRatio || 1, 3);
        const pixels = viewport.width * viewport.height * ratio * ratio;
        if (pixels > MAX_CANVAS_PIXELS) ratio *= Math.sqrt(MAX_CANVAS_PIXELS / pixels);

        const canvas = document.createElement('canvas');
        canvas.className = 'pdf-lb-canvas';
        canvas.width = Math.floor(viewport.width * ratio);
        canvas.height = Math.floor(viewport.height * ratio);
        renderTask = page.render({
          canvasContext: canvas.getContext('2d', { alpha: false }),
          viewport,
          transform: ratio !== 1 ? [ratio, 0, 0, ratio, 0, 0] : null,
        });
        await renderTask.promise;
        if (cancelled) return;
        canvasSlotRef.current?.replaceChildren(canvas);
        setRendered(true);

        // Selectable text
        const textDiv = document.createElement('div');
        textDiv.className = 'textLayer';
        textLayer = new pdfjs.TextLayer({
          textContentSource: page.streamTextContent(),
          container: textDiv,
          viewport,
        });
        await textLayer.render();
        if (cancelled) return;
        textSlotRef.current?.replaceChildren(textDiv);

        // Clickable links
        const annotations = await page.getAnnotations({ intent: 'display' });
        if (cancelled) return;
        const links = annotations
          .filter((item) => item.subtype === 'Link' && SAFE_LINK.test(item.url || ''))
          .map((item) => {
            const [x1, y1, x2, y2] = pdfjs.Util.normalizeRect(viewport.convertToViewportRectangle(item.rect));
            const link = document.createElement('a');
            link.className = 'pdf-lb-link';
            link.href = item.url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.title = item.url.replace(/^mailto:/, '');
            link.style.cssText = `left:${x1}px;top:${y1}px;width:${x2 - x1}px;height:${y2 - y1}px`;
            return link;
          });
        linkSlotRef.current?.replaceChildren(...links);
      } catch (error) {
        if (!cancelled && error?.name !== 'RenderingCancelledException') console.warn('PDF page render failed', error);
      }
    }, rendered ? RENDER_DEBOUNCE_MS : 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      renderTask?.cancel();
      textLayer?.cancel();
    };
    // `rendered` only picks the debounce for the first paint.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pdf, pdfjs, pageNumber, scale, visible]);

  return (
    <div
      ref={holderRef}
      className={`pdf-lb-page${rendered ? ' is-rendered' : ''}`}
      data-page-number={pageNumber}
      style={{
        width: `${size.width * scale}px`,
        height: `${size.height * scale}px`,
        '--total-scale-factor': scale,
        '--scale-round-x': '1px',
        '--scale-round-y': '1px',
      }}
    >
      <div ref={canvasSlotRef} className="pdf-lb-canvas-slot" />
      <div ref={textSlotRef} className="pdf-lb-text-slot" />
      <div ref={linkSlotRef} className="pdf-lb-link-slot" />
    </div>
  );
}

/* ── Lightbox ────────────────────────────────────────────────────────────── */
/**
 * PDF Lightbox variant. Like the image and embed Lightboxes it fills the
 * overlay; the shared round close control (rendered by PageView) sits
 * top-right. A floating control bar holds the page counter, zoom out,
 * fit width / fit page and zoom in; the caption footer holds the title (a
 * picker when there are several documents) plus print, download and open in
 * a new tab. `documents: [{ src, title, downloadName? }]`.
 */
export default function PdfLightbox({ documents, initialIndex = 0, isClosing = false, isActive = true, onDismiss }) {
  const reduceMotion = useReducedMotion();
  const titleId = useId();
  const [index, setIndex] = useState(() => clamp(initialIndex, 0, documents.length - 1));
  const doc = documents[index];
  const href = asset(doc.src);

  const [state, setState] = useState({ status: 'loading', href: null, pdf: null, pdfjs: null, sizes: [] });
  const [zoom, setZoom] = useState({ mode: 'page', scale: 1 });
  const [viewportBox, setViewportBox] = useState({ width: 0, height: 0 });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageDraft, setPageDraft] = useState(null);
  const [scroller, setScroller] = useState(null);
  const anchorRef = useRef(null);

  const isReady = state.status === 'ready' && state.href === href;
  const isError = state.status === 'error' && state.href === href;
  const pageCount = isReady ? state.sizes.length : 0;

  // Load the document (and PDF.js itself on first use).
  useEffect(() => {
    let cancelled = false;
    let task = null;
    loadPdfjs()
      .then(async (pdfjs) => {
        if (cancelled) return;
        task = pdfjs.getDocument({ url: href, isEvalSupported: false });
        const pdf = await task.promise;
        const sizes = [];
        for (let n = 1; n <= pdf.numPages; n += 1) {
          const page = await pdf.getPage(n);
          const { width, height } = page.getViewport({ scale: 1 });
          sizes.push({ width, height });
        }
        if (!cancelled) setState({ status: 'ready', href, pdf, pdfjs, sizes });
      })
      .catch((error) => {
        if (cancelled) return;
        console.warn('PDF failed to load', error);
        setState({ status: 'error', href, pdf: null, pdfjs: null, sizes: [] });
      });
    return () => {
      cancelled = true;
      task?.destroy();
    };
  }, [href]);

  // Track the space the pages can use.
  useEffect(() => {
    if (!scroller) return undefined;
    const measure = () => {
      const pad = readPadding(scroller);
      setViewportBox({ width: scroller.clientWidth - pad.x, height: scroller.clientHeight - pad.y });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    return () => observer.disconnect();
  }, [scroller]);

  const widest = isReady ? Math.max(...state.sizes.map((size) => size.width)) : 0;
  const fitWidthScale = widest && viewportBox.width > 0 ? viewportBox.width / widest : 1;
  const fitPageScale = Math.min(fitWidthScale, PAGE_MAX_WIDTH / (widest || 1));
  const scale = clamp(
    zoom.mode === 'width' ? fitWidthScale
      : zoom.mode === 'page' ? fitPageScale
        : zoom.scale,
    MIN_SCALE,
    MAX_SCALE,
  );
  const isFitWidth = zoom.mode === 'width'
    || (Math.abs(scale - fitWidthScale) < 0.005 && Math.abs(fitWidthScale - fitPageScale) >= 0.005);

  // Keep the point at the centre of the view in place while zooming.
  const applyZoom = useCallback((next) => {
    if (scroller) {
      const { scrollLeft, scrollTop, clientWidth, clientHeight, scrollWidth, scrollHeight } = scroller;
      anchorRef.current = {
        x: (scrollLeft + clientWidth / 2) / (scrollWidth || 1),
        y: (scrollTop + clientHeight / 2) / (scrollHeight || 1),
      };
    }
    setZoom(next);
  }, [scroller]);

  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    if (!anchor || !scroller) return;
    anchorRef.current = null;
    scroller.scrollTo({
      left: anchor.x * scroller.scrollWidth - scroller.clientWidth / 2,
      top: anchor.y * scroller.scrollHeight - scroller.clientHeight / 2,
      behavior: 'instant',
    });
  }, [scale, scroller]);

  const zoomBy = useCallback((factor) => {
    applyZoom({ mode: 'custom', scale: clamp(scale * factor, MIN_SCALE, MAX_SCALE) });
  }, [applyZoom, scale]);
  const zoomIn = useCallback(() => zoomBy(ZOOM_STEP), [zoomBy]);
  const zoomOut = useCallback(() => zoomBy(1 / ZOOM_STEP), [zoomBy]);
  const toggleFit = useCallback(() => {
    applyZoom({ mode: isFitWidth ? 'page' : 'width', scale });
  }, [applyZoom, isFitWidth, scale]);

  // Current page follows the scroll position.
  useEffect(() => {
    if (!scroller || !isReady) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = scroller.scrollTop + scroller.clientHeight * 0.4;
      let page = 1;
      scroller.querySelectorAll('.pdf-lb-page').forEach((element) => {
        if (element.offsetTop <= line) page = Number(element.dataset.pageNumber);
      });
      setCurrentPage(page);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      scroller.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [isReady, scroller]);

  const goToPage = useCallback((page) => {
    const target = scroller?.querySelector(`[data-page-number="${clamp(page, 1, pageCount || 1)}"]`);
    if (!target) return;
    const top = target.offsetTop - parseFloat(getComputedStyle(scroller).paddingTop);
    scroller.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [pageCount, reduceMotion, scroller]);

  // Pinch (trackpad) and Ctrl/⌘ + wheel zoom the document, not the site.
  useEffect(() => {
    if (!scroller) return undefined;
    const onWheel = (event) => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      const factor = Math.exp(-event.deltaY * 0.01);
      setZoom((current) => ({ mode: 'custom', scale: clamp((current.mode === 'custom' ? current.scale : scale) * factor, MIN_SCALE, MAX_SCALE) }));
    };
    scroller.addEventListener('wheel', onWheel, { passive: false });
    return () => scroller.removeEventListener('wheel', onWheel);
  }, [scale, scroller]);

  // Keyboard: + / − zoom, 0 fits the width.
  useEffect(() => {
    if (!isActive || isClosing) return undefined;
    const onKey = (event) => {
      if (event.target.closest?.('input, select, textarea')) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === '+' || event.key === '=') { event.preventDefault(); zoomIn(); }
      else if (event.key === '-' || event.key === '_') { event.preventDefault(); zoomOut(); }
      else if (event.key === '0') { event.preventDefault(); applyZoom({ mode: 'width', scale }); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [applyZoom, isActive, isClosing, scale, zoomIn, zoomOut]);

  const print = useCallback(() => {
    const frame = document.createElement('iframe');
    frame.title = 'PDF print helper';
    frame.style.cssText = 'position:fixed;width:0;height:0;border:none;visibility:hidden';
    frame.onload = () => {
      try {
        frame.contentWindow.focus();
        frame.contentWindow.print();
      } catch {
        window.open(href, '_blank', 'noopener');
      }
      window.setTimeout(() => frame.remove(), 60_000);
    };
    frame.src = href;
    document.body.appendChild(frame);
  }, [href]);

  const handleStageClick = (event) => {
    // A genuine click on the backdrop (not a page) dismisses, as in the image Lightbox.
    if (event.target === event.currentTarget || event.target.classList.contains('pdf-lb-pages')) onDismiss?.();
  };

  const switchDocument = (nextIndex) => {
    setIndex(nextIndex);
    setZoom({ mode: 'page', scale: 1 });
    setCurrentPage(1);
    scroller?.scrollTo({ top: 0 });
  };

  const commitPageDraft = () => {
    if (pageDraft !== null) {
      const page = parseInt(pageDraft, 10);
      if (Number.isFinite(page)) goToPage(page);
    }
    setPageDraft(null);
  };

  const fadeIn = reduceMotion ? { duration: 0.01 } : { duration: 0.3, ease: EASE };
  const fadeOut = reduceMotion ? { duration: 0.01 } : { duration: 0.2, ease: EASE };
  const chromeIn = reduceMotion ? { duration: 0.01 } : { duration: 0.3, delay: 0.14, ease: EASE };
  const chromeOut = reduceMotion ? { duration: 0.01 } : { duration: 0.22, ease: EASE };
  const rise = reduceMotion ? 0 : 10;

  return (
    <div className="pdf-lb-body">
      <motion.div
        className="pdf-lb-stage"
        initial={{ opacity: 0 }}
        animate={{ opacity: isClosing ? 0 : 1, transition: isClosing ? fadeOut : fadeIn }}
        exit={{ opacity: 0, transition: fadeOut }}
      >
        <div
          ref={setScroller}
          className="pdf-lb-scroll"
          onClick={handleStageClick}
          aria-busy={!isReady || undefined}
          aria-label={doc.title || fileName(doc)}
          role="document"
        >
          {isReady ? (
            <div className="pdf-lb-pages">
              {state.sizes.map((size, i) => (
                <PdfPage
                  key={`${href}:${i + 1}`}
                  pdf={state.pdf}
                  pdfjs={state.pdfjs}
                  pageNumber={i + 1}
                  size={size}
                  scale={scale}
                  root={scroller}
                />
              ))}
            </div>
          ) : isError ? (
            <div className="pdf-lb-fallback">
              <FilePdf size={40} weight="light" aria-hidden="true" />
              <p>The document couldn’t be shown here.</p>
              <div className="pdf-lb-fallback-actions">
                <a className="pdf-lb-fallback-btn pdf-lb-fallback-btn--primary" href={href} target="_blank" rel="noopener noreferrer">Open PDF</a>
                <a className="pdf-lb-fallback-btn" href={href} download={fileName(doc)}>Download</a>
              </div>
            </div>
          ) : (
            <div className="pdf-lb-pages" aria-hidden="true">
              <div className="pdf-lb-skeleton" style={{ width: Math.min(viewportBox.width || 640, PAGE_MAX_WIDTH) }} />
            </div>
          )}
        </div>

        {isReady && (
          <motion.div
            className="pdf-lb-controls"
            role="toolbar"
            aria-label="Document controls"
            initial={{ opacity: 0, y: rise }}
            animate={isClosing ? { opacity: 0, y: rise, transition: chromeOut } : { opacity: 1, y: 0, transition: chromeIn }}
            exit={{ opacity: 0, y: rise, transition: chromeOut }}
          >
            <label className="pdf-lb-page-field">
              <span className="pdf-lb-page-label">Page</span>
              <input
                type="text"
                inputMode="numeric"
                aria-label={`Page ${currentPage} of ${pageCount}`}
                value={pageDraft ?? String(currentPage)}
                size={Math.max(1, String(pageCount).length)}
                onFocus={(event) => event.target.select()}
                onChange={(event) => setPageDraft(event.target.value.replace(/\D/g, ''))}
                onBlur={commitPageDraft}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') { event.preventDefault(); event.currentTarget.blur(); }
                  if (event.key === 'Escape') { event.stopPropagation(); setPageDraft(null); event.currentTarget.blur(); }
                }}
              />
              <span className="pdf-lb-page-total">/ {pageCount}</span>
            </label>
            <span className="pdf-lb-controls-divider" aria-hidden="true" />
            <button type="button" className="pdf-lb-control" onClick={zoomOut} disabled={scale <= MIN_SCALE + 0.001} aria-label="Zoom out" data-tooltip="Zoom out">
              <Minus size={16} weight="bold" aria-hidden="true" />
            </button>
            {/* A word, not an icon: "fit width" vs "fit page" glyphs read as
                generic expand / collapse. The label names what a click does. */}
            <button
              type="button"
              className="pdf-lb-control pdf-lb-control--text"
              onClick={toggleFit}
              aria-label={isFitWidth ? 'Fit page' : 'Fit to width'}
            >
              {isFitWidth ? 'Fit page' : 'Fit width'}
            </button>
            <button type="button" className="pdf-lb-control" onClick={zoomIn} disabled={scale >= MAX_SCALE - 0.001} aria-label="Zoom in" data-tooltip="Zoom in">
              <Plus size={16} weight="bold" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </motion.div>

      {/* Same footer entrance / exit as the image Lightbox caption. */}
      <motion.div
        className="img-page-caption-bar pdf-lb-bar"
        initial={{ opacity: 0, y: rise }}
        animate={{ opacity: 1, y: 0, transition: chromeIn }}
        exit={{ opacity: 0, y: rise, transition: chromeOut }}
      >
        <div className="pdf-lb-title-wrap">
          {documents.length > 1 ? (
            <label className="pdf-lb-select">
              <span className="sr-only" id={titleId}>Document</span>
              <select value={index} onChange={(event) => switchDocument(Number(event.target.value))} aria-labelledby={titleId}>
                {documents.map((item, i) => (
                  <option key={item.src} value={i}>{item.title || fileName(item)}</option>
                ))}
              </select>
              <CaretDown size={12} weight="bold" aria-hidden="true" />
            </label>
          ) : (
            <span className="img-page-caption-title pdf-lb-title">{doc.title || fileName(doc)}</span>
          )}
        </div>

        <div className="pdf-lb-actions">
          <button type="button" className="pdf-lb-btn pdf-lb-btn--print" onClick={print} aria-label="Print" data-tooltip="Print">
            <Printer size={18} aria-hidden="true" />
          </button>
          <a className="pdf-lb-btn" href={href} download={fileName(doc)} aria-label="Download" data-tooltip="Download">
            <DownloadSimple size={18} aria-hidden="true" />
          </a>
          <a className="pdf-lb-btn" href={href} target="_blank" rel="noopener noreferrer" aria-label="Open in new tab" data-tooltip="Open in new tab">
            <ArrowSquareOut size={18} aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </div>
  );
}
