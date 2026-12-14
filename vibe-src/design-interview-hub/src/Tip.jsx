const { useState } = React;
import { C } from "./hub-ui.js";

// Hover or focus shows a tooltip. One component for every tooltip, so they all look the same.
// `text` is optional: a short label like "Remove" needs only a title.
export function Tip({ title, text, children, className, style, focusable = true, onClick }) {
  const [pos, setPos] = useState(null);
  const show = (e) => { const r = e.currentTarget.getBoundingClientRect(); setPos({ x: Math.min(Math.max(r.left + r.width / 2, text ? 150 : 70), window.innerWidth - (text ? 150 : 70)), top: r.top, bottom: r.bottom }); };
  const above = pos && pos.top > 150;
  return (
    <div className={className} style={style} onClick={onClick} tabIndex={focusable ? 0 : undefined} onMouseEnter={show} onMouseLeave={() => setPos(null)} onFocus={show} onBlur={() => setPos(null)}>
      {children}
      {pos && (
        <div role="tooltip" style={{ position: "fixed", left: pos.x, top: above ? pos.top - 8 : pos.bottom + 8, transform: above ? "translate(-50%, -100%)" : "translate(-50%, 0)", ...(text ? { width: 280 } : { whiteSpace: "nowrap" }), zIndex: 60, textAlign: "left", pointerEvents: "none",
          background: C.cardHi, border: `1px solid ${C.border}`, borderRadius: 10, padding: text ? "10px 12px" : "6px 10px", boxShadow: "0 12px 30px rgba(0,0,0,.55)", fontWeight: 400, cursor: "default" }}>
          <div style={{ fontSize: 12.5, fontWeight: text ? 700 : 500, color: C.text }}>{title}</div>
          {text && <div style={{ fontSize: 12.5, color: C.sub, lineHeight: 1.5, marginTop: 3 }}>{text}</div>}
        </div>
      )}
    </div>
  );
}
