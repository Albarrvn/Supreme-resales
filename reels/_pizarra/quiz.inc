/* ===== Quiz engine (pizarra) · needs QUIZ = {title:[l1,l2], tag, items:[{q:[..lines], opts:[..], ans, why}], close:[l1,l2]} =====
   keys: hook, q1..qN (question + "Tres, dos, uno"), r1..rN (reveal), cierre */
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
// word index of the n-th (from the end if n<0) occurrence of w in shot k
function wi(k, w, n = 0) { const ws = SH[k].text.split(/\s+/).map(norm), hits = ws.map((x, i) => x === norm(w) ? i : -1).filter(i => i >= 0); return hits[n < 0 ? hits.length + n : n] ?? 0; }
const NQ = QUIZ.items.length, OY = n => n === 2 ? [820, 1080] : [760, 960, 1160];
function optBox(i, s, y, p, st) { // st: 0 neutral, 1 correct, 2 wrong
  if (p <= 0) return ''; const col = st === 1 ? GRm : st === 2 ? '#B8BEC4' : MK, fill = st === 1 ? GRm : 'none', tc = st === 1 ? '#fff' : st === 2 ? '#9AA0A6' : MK;
  const size = Math.min(64, 560 / (s.length * .62));
  let o = dr(`M140 ${y - 75} L940 ${y - 75} L940 ${y + 75} L140 ${y + 75} Z`, p, col, 8, fill === 'none' ? 'none' : fill);
  o += `<g transform="translate(220 ${y}) scale(${pop(p, 0)})"><circle r="48" fill="${st === 1 ? '#fff' : st === 2 ? '#B8BEC4' : [BLm, RDm, '#C77700'][i]}"/><text y="22" font-size="62" fill="${st === 1 ? GRm : '#fff'}" text-anchor="middle" font-weight="900">${i + 1}</text></g>`;
  return o + hw(610, y + size * .35, s, size, D(p, .3, .7), tc); }
function question(t, n, k, reveal) { const it = QUIZ.items[n]; let o = hw(540, 200, `${QUIZ.tag} ${n + 1}/${NQ}`, 52, 1, BLm);
  it.q.forEach((l, j) => o += hw(540, 340 + j * 105, l, Math.min(84, 760 / (l.length * .66)), reveal ? 1 : D(t, T[k] + .15 + j * .35, .6), j === it.q.length - 1 ? RDm : MK));
  it.opts.forEach((s, i) => { const y = OY(it.opts.length)[i];
    o += optBox(i, s, y, reveal ? 1 : D(t, T[k] + .9 + i * .25, .5), !reveal ? 0 : i === it.ans ? (D(t, T[k] + .1, .3) > 0 ? 1 : 0) : 2); });
  return o; }
function countdown(t, k) { let o = ''; const n = SH[k].words; [n - 3, n - 2, n - 1].forEach((w, i) => { const q = pop(t, W(k, w)), nx = i < 2 ? pop(t, W(k, w + 1)) : 0;
  if (q > 0 && nx <= 0) o += `<g transform="translate(540 1390) scale(${q})"><circle r="85" fill="${RDm}"/><text y="42" font-size="120" fill="#fff" text-anchor="middle" font-weight="900">${3 - i}</text></g>`; }); return o; }

function render(t) {
  CLIP = 0; const k = cur(t); let o = '';
  if (k === 'hook') {
    o += `<g transform="translate(${shake(t, 0, 10, .35)} 0)">${hw(540, 380, QUIZ.title[0], Math.min(104, 760 / (QUIZ.title[0].length * .66)), 1)}${hw(540, 510, QUIZ.title[1], Math.min(112, 760 / (QUIZ.title[1].length * .66)), 1, RDm)}</g>`;
    o += QUIZ.hookArt(t) + box(540, 1390, QUIZ.hookBox, pop(t, W('hook', wi('hook', QUIZ.hookBoxW))), MK, 64, -3);
  } else if (k[0] === 'q') { const n = +k.slice(1) - 1; o += question(t, n, k, false) + countdown(t, k);
  } else if (k[0] === 'r') { const n = +k.slice(1) - 1, it = QUIZ.items[n], y = OY(it.opts.length)[it.ans];
    o += question(t, n, k, true) + box(540, 1390, it.why, pop(t, W(k, it.whyW ? wi(k, it.whyW) : 2)), MK, Math.min(56, 740 / (it.why.length * .62)), -2);
  } else {
    const c1 = wi('cierre', 'comenta', 0), c2 = wi('cierre', 'comenta', -1);
    o += hw(540, 340, QUIZ.close[0], 92, D(t, T.cierre + .05, .5)) + hw(540, 470, QUIZ.close[1], 104, D(t, T.cierre + .4, .5), RDm);
    o += box(540, 800, `? / ${NQ}`, pop(t, T.cierre + .3), BLm, 130, -3) + box(540, 1120, 'COMENTA TU NÚMERO', pop(t, W('cierre', c1)), MK, 66, -3);
    o += box(540, 1380, 'COMENTA "GUÍA"', pop(t, W('cierre', c2)), RDm, 84, 3);
  }
  show(t, o);
}
window.render = render; render(0);
</script></body></html>
