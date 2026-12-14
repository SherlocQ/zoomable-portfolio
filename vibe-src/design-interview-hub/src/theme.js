import { C } from "./hub-ui.js";

// Hover and selected states, shared by every page. Same rules as the reference hub:
//   navigation cards (cdh-card): lift, accent border, glow                     -> defined in the reference CSS
//   content cards that expand and hold interactive content: accent border      -> .hub-card (no lift, they are tall)
//   selectable options, segments, list items: accent-tinted background + line  -> .hub-opt, .hub-seg, .hub-item
//   rows and headers: accent-tinted background                                 -> .hub-row
//   data cells: accent outline                                                 -> .hub-cell
// The color never appears in these rules. Each page sets its own through accentVars(), so a page in a different
// section color gets the right hover without touching a component.
export const accentVars = (col) => ({
  "--accent": col, "--glow": col + "44", "--accent-line": col + "66", "--accent-tint": col + "14", "--accent-tint-strong": col + "26",
});

export const HUB_CSS = `
.cdh-root{--accent:${C.green};--glow:${C.green}44;--accent-line:${C.green}66;--accent-tint:${C.green}14;--accent-tint-strong:${C.green}26;}
.hub-opt,.hub-seg,.hub-item,.hub-row,.hub-cell,.hub-card,.cdh-chat-input{transition:background .15s,border-color .15s,color .15s,box-shadow .15s;}
.hub-opt{display:inline-flex;align-items:center;gap:8px;background:${C.card};border:1px solid ${C.hairline};color:${C.body};font-family:inherit;font-size:12.5px;font-weight:500;line-height:1.4;padding:7px 12px;border-radius:999px;cursor:pointer;}
.hub-opt:hover,.hub-opt:focus-visible{border-color:var(--accent-line);background:var(--accent-tint);color:${C.text};outline:none;}
.hub-opt[data-on="true"]{border-color:var(--accent);background:var(--accent-tint-strong);color:${C.text};}
.hub-seg{border:none;background:transparent;color:${C.sub};font-family:inherit;font-size:13px;font-weight:500;padding:8px 16px;cursor:pointer;}
.hub-seg:hover,.hub-seg:focus-visible{background:var(--accent-tint);color:${C.text};outline:none;}
.hub-seg[data-on="true"]{background:var(--accent-tint-strong);color:${C.text};font-weight:700;}
.hub-item{display:block;width:100%;text-align:left;border:none;border-left:2px solid transparent;background:transparent;border-radius:4px;padding:7px 10px;cursor:pointer;font-family:inherit;font-size:13.5px;font-weight:500;color:${C.body};}
.hub-item:hover,.hub-item:focus-visible{background:var(--accent-tint);color:${C.text};outline:none;}
.hub-item[data-on="true"]{border-left-color:var(--accent);background:var(--accent-tint-strong);color:${C.text};font-weight:700;}
.hub-row:hover,.hub-row:focus-visible{background:var(--accent-tint);outline:none;}
.hub-cell:hover,.hub-cell:focus-visible{box-shadow:inset 0 0 0 1px var(--accent);outline:none;}
.hub-card:hover{border-color:var(--accent-line);}
.hub-link{border:none;background:none;padding:0;color:inherit;font:inherit;letter-spacing:inherit;text-transform:inherit;cursor:pointer;transition:opacity .15s;}
.hub-link:hover,.hub-link:focus-visible{opacity:.7;outline:none;}
.hub-actions{opacity:0;transition:opacity .15s;}
.hub-head:hover .hub-actions,.hub-head:focus-within .hub-actions{opacity:1;}
.hub-icon{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:8px;border:none;background:transparent;color:${C.sub};cursor:pointer;transition:background .15s,color .15s;}
.hub-icon:hover,.hub-icon:focus-visible{background:var(--accent-tint-strong);color:${C.text};outline:none;}
.cdh-chat-input:hover{border-color:var(--accent-line);}
.wb-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start;}
.wb-rail{position:sticky;top:150px;max-height:calc(100vh - 166px);overflow-y:auto;}
@media (max-width:1000px){.wb-grid{grid-template-columns:minmax(0,1fr);}.wb-rail{position:static;max-height:none;}}
.wb-accs>div:first-child{border-top:none !important;}
.hub-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;}
.hub-full{grid-column:1 / -1;}
@media (max-width:760px){.hub-form{grid-template-columns:minmax(0,1fr);}}
`;
