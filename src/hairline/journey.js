/**
 * Journey: one interview question's path through the hub. Across the desk,
 * left to right: a deck of question cards, each a small web page to design;
 * four steps rising, the levels; and a candidate's scorecard lying flat (a
 * portrait, a name, a rating mark per level, an empty row as a dashed slot). One card, the bright mark, travels: the pointer's x
 * across the stage picks the stop nearest it,
 * and the card hops there on the 700ms tween: back onto the deck, up onto the
 * level under the pointer, or down into the scorecard's
 * empty row, which turns solid, writes its notes and fills the rating marks
 * beside the portrait up to the last level the card stood on. At rest the card sits on
 * the third level. The slider is the height of the hop.
 *
 * The pattern: a continuous input (the pointer's x) read as a discrete one
 * (which stop), with the card's move on the tween, not a spring.
 */
import HL from './kernel';
const {
  Cam, facing, fit, lerp, poly, prism, proj, rings, rrect, seg, tdone, tset, tval, tween,
  disposer, flatDot, mk, place, pointer, put, register, solid,
} = HL;

const CX = 15, CY = 10, CT = 0.9;                                // a card's half-size (x, y) and thickness
const DX = -14, DY = 58, NDECK = 4;                              // the deck, in front of the stairs, and how many cards under the top one
const SW = 19, SD = 22, LH = [9, 18, 27, 36], SY = 22;           // the stairs: half-width, a step's depth, its height; they climb away along -y from SY
const SX0 = 40, SX1 = 102, SY0 = -100, SY1 = -40, ST = 0.8;       // the scorecard: down the card x0..x1, across y0..y1 (its left at y1)
const ROW = 83, RY = SY1 - 4 - CY;                               // the row a card is written into, and where it sits across
const RATE = [-58, -64, -70, -76];                               // the rating marks beside the portrait, one per level
const REST = 3;                                                  // stop 0 is the deck, 1–4 the levels, 5 the scorecard

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let hop = value;

  const stepY = (i) => SY - SD * i - SD / 2;                     // the middle of step i, across
  const C = Cam(45, 0.5, 1.75);
  fit(C, [[DX - CX, DY + CY, 0], [-SW, SY, 0], [-SW, SY - 4 * SD, LH[3] + 20], [SX1, SY0, 0], [SX0, SY1, 0], [SX1, SY1, 0], [SX0, SY0, 0]], 200, 166);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);
  const box = (x0, y0, x1, y1, z0, z1, r, b, parent = g) => { const [o, i] = rings(x0, y0, x1, y1, r, b); const s = solid(parent); put(s, prism(P, front, o, i, z0, z1)); return s; };
  const flat = (x0, y0, x1, y1, r, z) => poly(rrect(x0, y0, x1, y1, r, 3).map((q) => P(q.u, q.v, z)));
  // a card's face: a small web page, the design prompt: a nav bar, an image with a headline and copy beside it, a row of two tiles
  const L = (x, ya, yb, z) => seg(P(x, ya, z), P(x, yb, z));
  const faceOf = (x, y, z) => L(x - CX + 4, y + CY - 2.5, y - CY + 2.5, z)
    + flat(x - CX + 7, y + 1, x + 2, y + CY - 2.5, 1.2, z) + L(x - CX + 8.5, y - 1.5, y - CY + 3, z) + L(x - CX + 12, y - 1.5, y - CY + 5, z)
    + flat(x + 5, y + 1.5, x + CX - 3, y + CY - 2.5, 1, z) + flat(x + 5, y - CY + 2.5, x + CX - 3, y - 1.5, 1, z);
  const stopAt = (k) => (k === 0 ? [DX, DY, (NDECK + 1) * (CT + 0.2)] : k === 5 ? [ROW, RY, ST] : [-3, stepY(k - 1), LH[k - 1]]);
  const stopX = [0, 1, 2, 3, 4, 5].map((k) => P(...stopAt(k))[0]);   // each stop's place across the screen, at rest

  // the stairs, farthest step first: each a level
  [3, 2, 1, 0].forEach((i) => box(-SW, stepY(i) - SD / 2, SW, stepY(i) + SD / 2, 0, LH[i], 2.5, 1.2));

  // the deck: cards stacked a little unevenly
  for (let i = 0; i <= NDECK; i++) {
    const dx = [1, -0.8, 0.6, -1, 0][i], dy = [-0.9, 1.1, -0.4, 0.7, 0][i], z = i * (CT + 0.2);
    box(DX - CX + dx, DY - CY + dy, DX + CX + dx, DY + CY + dy, z, z + CT, 1.8, 0.5);
  }
  mk("path", { d: faceOf(DX, DY, (NDECK + 1) * (CT + 0.2) - 0.2), class: "nf lo" }, g);

  // the scorecard: a portrait and a name, a rating mark per level, the row the card is written into
  box(SX0, SY0, SX1, SY1, 0, ST, 3.5, 1.2);
  const ring = flatDot(g, C, 7, "dot off"); ring.setAttribute("class", "nf"); place(ring, P(SX0 + 11, SY1 - 10, ST));
  const note = (x, ya, yb) => seg(P(x, ya, ST), P(x, yb, ST));
  mk("path", { d: note(SX0 + 7, SY1 - 23, SY0 + 22) + note(SX0 + 12, SY1 - 23, SY0 + 34), class: "nf lo" }, g);
  const marks = RATE.map((y) => { const d = flatDot(g, C, 1.7, "dot off"); place(d, P(SX0 + 18, y, ST)); return d; });
  const slot = mk("path", { d: flat(ROW - CX - 1.2, RY - CY - 1.2, ROW + CX + 1.2, RY + CY + 1.2, 2.4, ST), class: "nf dash" }, g);
  const NOTES = [[ROW - 9, SY0 + 6], [ROW - 3, SY0 + 12], [ROW + 3, SY0 + 6], [ROW + 9, SY0 + 18]];
  const written = NOTES.map(() => mk("path", { class: "nf lo" }, g)), pen = NOTES.map(() => tween(0));

  // the travelling card, drawn last: nothing on the desk stands in front of it
  const card = solid(g), cface = mk("path", { class: "nf lo" }, g);
  card.sil.classList.add("hi");

  let stop = REST, level = REST, from = stopAt(REST), to = from, last = "", over = false;
  let move = tween(1);
  const pose = (now) => {
    const f = tval(move, now);
    return [lerp(from[0], to[0], f), lerp(from[1], to[1], f), lerp(from[2], to[2], f) + Math.sin(Math.PI * f) * hop];
  };

  function draw(now) {
    const [x, y, z] = pose(now), key = `${x.toFixed(2)}|${y.toFixed(2)}|${z.toFixed(2)}`;
    if (key !== last) {
      last = key;
      put(card, (() => { const [o, i] = rings(x - CX, y - CY, x + CX, y + CY, 1.8, 0.5); return prism(P, front, o, i, z, z + CT); })());
      cface.setAttribute("d", faceOf(x, y, z + CT));
    }
    const landed = tdone(move, now);
    const seated = landed && stop === 5;
    slot.classList.toggle("dash", !seated);
    marks.forEach((d, j) => d.setAttribute("class", seated && j < level ? "dot m" : "dot off"));
    NOTES.forEach(([nx, end], j) => {
      if (seated) tset(pen[j], 1, now, j * 120); else tset(pen[j], 0, now, 0);
      const f = tval(pen[j], now), ya = RY - CY - 4;
      written[j].setAttribute("d", f > 0.02 ? note(nx, ya, lerp(ya, end, f)) : "");
    });
  }

  function go(k, now) {
    if (k === stop) return;
    from = pose(now); to = stopAt(k); stop = k;
    if (k >= 1 && k <= 4) level = k;                             // the last level stood on is the rating it is written with
    move = tween(0); tset(move, 1, now, 0);
  }

  const B = register(stage, (dt, now) => { draw(now); return !tdone(move, now) || pen.some((p) => !tdone(p, now)); });
  bag.add(B.unregister);
  bag.add(pointer(stage, {
    move: (p) => {
      over = true;
      const k = stopX.reduce((n, x, i) => (Math.abs(x - p[0]) < Math.abs(stopX[n] - p[0]) ? i : n), 0);   // the stop nearest the pointer across
      go(k, performance.now());
      read.textContent = k === 0 ? "Q 07" : k === 5 ? "review" : `L${k}`;
      B.wake();
    },
    leave: () => { over = false; go(REST, performance.now()); read.textContent = "rest"; B.wake(); },
  }));
  read.textContent = over ? read.textContent : "rest";
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { hop = v; },
    destroy: bag.dispose,
  };
}

export default {
  name: "journey",
  means: "One interview question's path: drawn from the deck, set on a level, then written into the scorecard.",
  rules: [1, 4, 5, 8],
  range: [8, 14, 20],
  mount,
};
