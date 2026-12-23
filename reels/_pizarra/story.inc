/* ===== Story engine (pizarra) · needs STORY = { key: { l: [lines], art: (t, k) => svg, box: [text, word, bg] } } =====
   Built as: prefix.inc + story.js + story.inc. First key = hook (title on screen at frame 0). */
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
// word index of the n-th (from the end if n<0) occurrence of w in shot k
function wi(k, w, n = 0) { const ws = SH[k].text.split(/\s+/).map(norm), h = ws.map((x, i) => x === norm(w) ? i : -1).filter(i => i >= 0); return h[n < 0 ? h.length + n : n] ?? 0; }
const at = (k, w, n) => W(k, wi(k, w, n));           // time a word is said
const fit = (s, max, wpx = 760) => Math.min(max, wpx / (s.length * .66));

/* ---- art library ---- */
function plateL(x0, x1, y, p) { return dr(`M${x0} ${y} L${x1} ${y} L${x1} ${y + 60} L${x0} ${y + 60} Z`, p, MK, 8); }
function messy(x0, x1, y, p) { if (p <= 0) return ''; let d = `M${x0} ${y}`; for (let x = x0 + 20, i = 0; x <= x1; x += 20, i++) d += ` Q${x - 10} ${y - 30 - rnd(i) * 70} ${x} ${y - 10 - rnd(i + 9) * 30}`;
  let o = `<path d="${d} L${x1} ${y} Z" fill="${RDm}" opacity=".25"/>` + dr(d, p, MK, 7);
  for (let i = 0; i < 14; i++) if (p > i / 14) o += `<circle cx="${x0 + rnd(i * 3) * (x1 - x0)}" cy="${y - 50 - rnd(i * 7) * 70}" r="${5 + rnd(i) * 7}" fill="${MK}"/>`; return o; }
function poresOn(x0, x1, y, p) { let o = ''; [[.2, 16], [.4, 22], [.62, 14], [.8, 18]].forEach(([f, r], i) => { const q = clamp(p * 4 - i, 0, 1); if (q > 0) o += `<circle cx="${mix(x0, x1, f)}" cy="${y - 22}" r="${r * pop(q, 0)}" fill="${BD}" stroke="${MK}" stroke-width="5"/>`; }); return o; }
function eye(x, y, p) { return dr(`M${x - 110} ${y} Q${x} ${y - 90} ${x + 110} ${y} Q${x} ${y + 90} ${x - 110} ${y} Z`, p, MK, 9) + (p >= 1 ? `<circle cx="${x}" cy="${y}" r="34" fill="${MK}"/><circle cx="${x + 10}" cy="${y - 10}" r="9" fill="#fff"/>` : ''); }
function welder(x, y, s, t, expr = 'happy', visor = 0, armR = -60) { return character({ type: 'pro', x, y, s, expr, armR, armL: 20, hop: idle(t), visor, hold: 'holder' }, t); }
function phone(x, y, p, inner = '') { return dr(`M${x - 130} ${y - 230} L${x + 130} ${y - 230} L${x + 130} ${y + 230} L${x - 130} ${y + 230} Z`, p, MK, 10) + (p >= 1 ? `<circle cx="${x}" cy="${y + 200}" r="12" fill="${MK}"/>` + inner : ''); }
function brush(x, y, p) { return dr(`M${x - 120} ${y} L${x + 60} ${y} M${x + 60} ${y - 30} L${x + 180} ${y - 30} L${x + 180} ${y + 30} L${x + 60} ${y + 30} Z`, p, MK, 10) + (p >= 1 ? Array.from({ length: 8 }, (_, i) => `<path d="M${x + 70 + i * 14} ${y + 30} l0 26" stroke="${MK}" stroke-width="5"/>`).join('') : ''); }
function feet(x, y, p) { return dr(`M${x - 150} ${y} q-10 -60 40 -60 l60 0 q20 0 20 30 l0 30 Z M${x + 40} ${y} q-10 -60 40 -60 l60 0 q20 0 20 30 l0 30 Z`, p, MK, 8); }
function weldDots(pts, t, a) { return pts.map(([x, y], i) => { const q = pop(t, a + i * .18); return q > 0 ? `<g transform="translate(${x} ${y}) scale(${q})"><circle r="16" fill="${RDm}"/><circle r="7" fill="#F2A900"/></g>` : ''; }).join(''); }

// list of lines written as each word is said; mark 'x' (red cross) or 'v' (green tick) on the same word
function bullets(t, k, arr, y0 = 640, gap = 150, size = 62, mark = '') { return arr.map(([s, w, n], i) => { const y = y0 + i * gap, a = at(k, w, n);
  return hw(mark ? 230 : 540, y, s, fit(s, size, mark ? 680 : 760), D(t, a - .15, .5), MK, mark ? 'start' : 'middle') + (mark === 'x' ? xmark(150, y - 22, D(t, a + .2, .3), .45) : mark === 'v' ? check(150, y - 22, D(t, a + .2, .3), .6) : ''); }).join(''); }
const big = (t, k, s, y = 640) => `<g transform="translate(540 ${y}) scale(${pop(t, T[k] + .05)})">${hw(0, 0, s, 150, 1, RDm)}</g>`;
function pills(t, arr, y0 = 700, gap = 160, col = MK) { return arr.map(([s, a], i) => box(540, y0 + i * gap, s, pop(t, a), i % 2 ? BLm : col, 64, i % 2 ? 3 : -3)).join(''); }
function render(t) {
  CLIP = 0; const k = cur(t), s = STORY[k] || {}, hook = k === KEYS[0]; let o = '';
  const ls = s.l || [], sz = ls.map(l => fit(l, s.size || 100)); let y = 300;
  ls.forEach((l, j) => { o += hw(540, y, l, sz[j], hook ? 1 : D(t, T[k] + .1 + j * .3, .5), j === ls.length - 1 ? RDm : MK); y += sz[j] * 1.2; });
  if (hook) { const z = 1 + .25 * (1 - eOut(lin(t, 0, .35))); o = `<g transform="translate(${shake(t, 0, 14, .45)} 0) translate(540 340) scale(${z}) translate(-540 -340)">${o}</g>`; }  // punch-in title on frame 0
  if (s.art) o += s.art(t, k);
  if (s.box) o += box(540, s.boxY || 1390, s.box[0], pop(t, at(k, s.box[1])), s.box[2] || MK, fit(s.box[0], 68, 640), -3);
  show(t, o);
}
window.render = render; render(0);
</script></body></html>
