import * as THREE from 'three';
import {wordT} from './camera.js';
import {ease, sparks, room, board, addChar, P, sign, box, cyl, cloud, ground, facade, lampPost, glowMat} from './weld.js';
import {dressPlaza} from './dress.js';

export const LOC = {paris: 0, taller: 400, obra: 800, cafe: 1200};

// lattice tower: tapered square frame with chords, rings and X braces. setBuilt(f) shows members below f*H.
const BROWN = '#8a5f45';
function bar(a, b, r, color) {
  const d = new THREE.Vector3().subVectors(b, a); const m = cyl(r, r, d.length(), color, {seg: 6, thick: 0.006});
  m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); m.userData.y = Math.max(a.y, b.y); return m;
}
export function eiffel(H = 70) {
  const g = new THREE.Group(); const mem = [];
  const w = (y) => 12 * Math.pow(1 - y / H, 2.3) + 0.9;
  const N = 26, ys = Array.from({length: N + 1}, (_, i) => H * Math.pow(i / N, 0.85));
  const C = [[1, 1], [1, -1], [-1, -1], [-1, 1]];
  const pt = (y, c) => new THREE.Vector3(c[0] * w(y), y, c[1] * w(y));
  for (let i = 0; i < N; i++) {
    const y0 = ys[i], y1 = ys[i + 1];
    for (let k = 0; k < 4; k++) {
      mem.push(bar(pt(y0, C[k]), pt(y1, C[k]), 0.22 * (1 - y0 / H) + 0.08, BROWN));
      const a = C[k], b = C[(k + 1) % 4];
      if (i % 2 === 0 && y0 > H * 0.12) mem.push(bar(pt(y1, a), pt(y1, b), 0.06, BROWN));
      if (y0 > H * 0.12 || k % 2) { mem.push(bar(pt(y0, a), pt(y1, b), 0.045, BROWN)); mem.push(bar(pt(y0, b), pt(y1, a), 0.045, BROWN)); }
    }
  }
  // arches under the first platform
  for (let k = 0; k < 4; k++) {
    const a = C[k], b = C[(k + 1) % 4], yA = H * 0.17;
    let prev = null;
    for (let s = 0; s <= 10; s++) { const u = s / 10, x = (a[0] + (b[0] - a[0]) * u), z = (a[1] + (b[1] - a[1]) * u), y = yA * (0.55 + 0.45 * Math.sin(Math.PI * u) * 0) + yA * 0.42 * Math.sin(Math.PI * u);
      const p = new THREE.Vector3(x * w(y), y, z * w(y)); if (prev) mem.push(bar(prev, p, 0.12, BROWN)); prev = p; }
  }
  // platforms
  for (const [f, s] of [[0.17, 1.0], [0.36, 0.8], [0.82, 0.6]]) { const y = H * f, ww = w(y) * 2 + 1.6 * s; const p = box(ww, 0.9 * s, ww, '#7a5240', {y, thick: 0.02}); p.userData.y = y; mem.push(p);
    const rail = box(ww + 0.2, 0.5, ww + 0.2, '#9a6f55', {y: y + 0.6, thick: 0.01}); rail.userData.y = y; mem.push(rail); }
  const top = cyl(0.35, 0.5, 6, '#7a5240', {y: H + 3}); top.userData.y = H; mem.push(top);
  const ant = cyl(0.08, 0.08, 5, '#d8d2c4', {y: H + 8.5, seg: 6}); ant.userData.y = H; mem.push(ant);
  mem.forEach((m) => g.add(m));
  g.userData.setBuilt = (f) => { const lim = f * (H + 12); for (const m of mem) m.visible = m.userData.y <= lim; };
  g.userData.H = H;
  return g;
}

function forge() {
  const f = new THREE.Group();
  f.add(box(1.4, 0.9, 1.0, '#4a4a4f', {y: 0.45}), box(1.2, 0.12, 0.8, '#2b2b2e', {y: 0.95}));
  const coals = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.1, 0.6), glowMat('#ff7a2e')); coals.position.y = 1.02; f.add(coals);
  f.add(cyl(0.18, 0.22, 2.2, '#3a3a3f', {x: -0.45, y: 2.0, z: -0.3}));
  const bel = box(0.5, 0.3, 0.7, '#8a5a3b', {x: 0.95, y: 0.6}); f.add(bel);
  f.userData.coals = coals; return f;
}

export function buildWorld() {
  const W = new THREE.Group();
  const chars = [];

  // ======== PARIS: Champ de Mars with the tower ========
  const S = LOC.paris;
  W.add(ground(320, 240, '#c9b48a', {x: S, z: -40, seed: 5, repeat: 16}));
  W.add(box(26, 0.06, 90, '#8fbf6a', {x: S - 18, y: 0.03, z: 20, thick: 0.001, edges: false}), box(26, 0.06, 90, '#8fbf6a', {x: S + 18, y: 0.03, z: 20, thick: 0.001, edges: false}));
  const tower = eiffel(70); tower.position.set(S, 0, -32); W.add(tower);
  const cols = ['#e6d3b0', '#d9c39d', '#efe0c4', '#cdb592'];
  for (let i = -6; i <= 6; i++) for (const side of [-1, 1]) { const h = 12 + (i % 3) * 2; const f = facade({w: 12, h, color: cols[(i + 12) % 4], cols: 4, rows: 4, seed: 50 + i * 3 + side}); f.position.set(S + side * 46, 0, 10 + i * 13); f.rotation.y = -side * Math.PI / 2; W.add(f); }
  for (let i = 0; i < 10; i++) for (const side of [-1, 1]) W.add(P.at(P.tree(1.4, 20 + i * 2 + side), S + side * 30, 0.05, 30 - i * 8));
  for (let i = 0; i < 8; i++) for (const side of [-1, 1]) W.add(lampPost(S + side * 6.5, 24 - i * 6, 4.5));
  for (let i = 0; i < 8; i++) W.add(cloud(S - 90 + i * 26, 70 + (i % 3) * 10, -160, 8));
  dressPlaza(W, S, chars);
  const r = Math.random; let sd = 3;
  for (let i = 0; i < 14; i++) { const pal = ['red', 'teal', 'mustard', 'clerk', 'navy', 'pink', 'student', 'engineer'][i % 8]; addChar(W, chars, {palette: pal, hat: ['none', 'cap', 'bowler', 'none'][i % 4], glasses: i % 5 === 0, seed: 100 + i}, S - 9 + (i % 7) * 3 + (i > 6 ? 1.5 : 0), 0.05, 6 + (i > 6 ? 6 : 0) + (i % 3) * 1.2); }
  for (const s of [-1, 1]) W.add(P.at(P.bench(), S + s * 4, 0.05, 2, s * 0.2), P.at(P.newsBox(), S + s * 8, 0.05, 3));
  const sp = {
    rem: sign('2,500,000 REMACHES', 6.4, 1.4, {bg: '#f2c12e', w: 1100, h: 240, font: 'bold 120px Arial'}),
    cero: sign('0 SOLDADURAS', 5.6, 1.4, {bg: '#e0533d', fg: '#fff4dc', w: 1000, h: 240, font: 'bold 130px Arial'}),
    anos: sign('1887 → 1889', 8, 2.0, {bg: '#f4ead4', w: 1000, h: 240, font: 'bold 130px Arial'}),
    dos: sign('2 AÑOS Y 2 MESES', 8, 1.6, {bg: '#bfe6d0', w: 1000, h: 200, font: 'bold 110px Arial'}),
    pie: sign('137 AÑOS DE PIE', 8, 2.0, {bg: '#bfe6d0', w: 1000, h: 240, font: 'bold 120px Arial'}),
  };
  sp.rem.position.set(S + 2, 6.2, 14); sp.cero.position.set(S + 2, 4.7, 14); sp.anos.position.set(S, 12, 36); sp.dos.position.set(S, 9.6, 36); sp.pie.position.set(S + 1.5, 9, 16);
  Object.values(sp).forEach((s) => W.add(s));
  const watcher = addChar(W, chars, {palette: 'red', hat: 'cap', seed: 7}, S + 1.6, 0.05, 14);

  // ======== TALLER 1887: workshop where the parts are cut and drilled ========
  const T = LOC.taller;
  W.add(room(T, {w: 24, h: 8, d: 14, wall: '#7fa7b3', floor: '#7a6a5c', seed: 23}));
  const yr = sign('TALLER · 1887', 4.4, 1.0, {bg: '#f4ead4', w: 880, h: 200, font: 'bold 110px Arial'}); yr.position.set(T, 6.3, -6.9); W.add(yr);
  W.add(P.at(P.toolRack(1), T - 9, 0, -6.9), P.at(P.toolRack(2), T + 9.5, 0, -6.9), P.at(P.wallClock(), T + 4.5, 6.2, -6.9), P.at(P.ladder(3.4), T - 11, 0.05, -6.2));
  for (let i = 0; i < 4; i++) W.add(P.at(P.beamStack(3 + (i % 2), 4), T + 3 + i * 1.8, 0.05, -4.6 + (i % 2) * 0.6, 0.1 * i));
  // inventor's bench with a tiny new arc
  const bench = P.desk(2.6, '#6b4430'); bench.position.set(T - 5, 0.05, -1.2); W.add(bench);
  const arcSp = sparks(31, 60, 0.07); W.add(arcSp);
  const arcFl = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), new THREE.MeshBasicMaterial({color: '#e8fbff', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false})); arcFl.position.set(T - 5, 1.12, -1.1); W.add(arcFl);
  const arcL = new THREE.PointLight('#bfe8ff', 0, 6, 1.5); arcL.position.set(T - 5, 1.6, -0.4); W.add(arcL);
  const newS = sign('ARCO: INVENTO NUEVO', 3.4, 0.8, {bg: '#bfe8ff', w: 760, h: 180, font: 'bold 80px Arial'}); newS.position.set(T - 5, 2.9, -2.2); W.add(newS);
  const inventor = addChar(W, chars, {palette: 'engineer', hat: 'none', glasses: true, seed: 41}, T - 6.2, 0.05, -0.2);
  addChar(W, chars, {palette: 'official', hat: 'top', seed: 42}, T - 3.0, 0.05, 0.6);
  // rivet crates + drill press + parts counter
  const rc = sign('REMACHES', 2.2, 0.6, {bg: '#e6b48a', w: 520, h: 140, font: 'bold 90px Arial'});
  for (let i = 0; i < 3; i++) W.add(box(1.4, 1.0, 1.0, '#b98a52', {x: T + 1.5 + i * 1.5, y: 0.55, z: 0.8}));
  rc.position.set(T + 3, 1.4, 1.35); W.add(rc);
  const seguro = sign('LO SEGURO: REMACHE', 4.0, 0.9, {bg: '#bfe6d0', w: 880, h: 200, font: 'bold 90px Arial'}); seguro.position.set(T + 3, 3.0, 0.4); W.add(seguro);
  const drill = new THREE.Group(); drill.add(box(0.8, 0.2, 0.8, '#3a3f45', {y: 0.1}), cyl(0.1, 0.1, 2.6, '#3a3f45', {x: -0.25, y: 1.3}), box(0.9, 0.5, 0.5, '#c43d32', {x: 0, y: 2.4}), box(0.8, 0.1, 0.8, '#6f8193', {y: 1.0}));
  const bit = cyl(0.04, 0.04, 0.6, '#d8dde2', {y: 1.9, seg: 8}); drill.add(bit); drill.position.set(T + 7.5, 0.05, -1.5); W.add(drill);
  const holeP = box(0.7, 0.06, 0.4, '#6f8193', {x: T + 7.5, y: 1.1, z: -1.5}); W.add(holeP);
  const drillSp = sparks(33, 50, 0.05); W.add(drillSp);
  const dw = addChar(W, chars, {palette: 'welder', hat: 'cap', seed: 43}, T + 8.6, 0.05, -0.6);
  addChar(W, chars, {palette: 'mustard', hat: 'cap', seed: 44}, T + 5.6, 0.05, -3.0);
  const counter = board(3.6, 1.6, (g, w, h, n) => { g.fillStyle = '#2f4a3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2ead6'; g.textAlign = 'center'; g.font = 'bold 60px Arial'; g.fillText('PIEZAS DE HIERRO', w / 2, 90); g.font = 'bold 150px Arial'; g.fillStyle = '#ffe066'; g.fillText(Math.round(n).toLocaleString('en-US'), w / 2, 270); });
  counter.position.set(T + 7.0, 4.4, -6.85); W.add(counter);

  // ======== OBRA: the site, forge and the rivet team ========
  const O = LOC.obra;
  W.add(ground(260, 200, '#b39a72', {x: O, z: -30, seed: 61, repeat: 14}));
  const half = eiffel(70); half.position.set(O, 0, -46); half.userData.setBuilt(0.32); W.add(half);
  W.add(P.at(P.crane(40), O + 22, 0, -30), P.at(P.crane(36), O - 24, 0, -36));
  for (let i = 0; i < 6; i++) W.add(P.at(P.beamStack(3 + (i % 3), 5), O - 12 + i * 4.5, 0.05, -8 - (i % 2) * 3, 0.2 * i));
  for (let i = 0; i < 5; i++) W.add(P.at(P.barrel(['#2f6db3', '#c43d32', '#d9a441'][i % 3]), O + 6 + i * 1.2, 0.05, -4 - (i % 2)));
  W.add(P.at(P.fence(20), O, 0.05, -14), P.at(P.ladder(3.4), O - 6, 0.05, -3));
  for (let i = 0; i < 6; i++) addChar(W, chars, {palette: ['welder', 'mustard', 'red', 'navy'][i % 4], hat: 'cap', seed: 70 + i}, O - 14 + i * 5, 0.05, -10 - (i % 2) * 2);
  const fg = forge(); fg.position.set(O - 2.6, 0.05, -0.6); W.add(fg);
  const forgeL = new THREE.PointLight('#ff8a3a', 6, 7, 1.5); forgeL.position.set(O - 2.6, 1.8, 0.2); W.add(forgeL);
  // the joint: two plates on a stand
  const JX = O + 1.2, JY = 1.35, JZ = 0;
  W.add(box(0.3, JY - 0.1, 0.3, '#3a3f45', {x: JX, y: (JY - 0.1) / 2, z: JZ}), box(1.2, 0.1, 0.8, '#3a3f45', {x: JX, y: 0.05, z: JZ}));
  const plA = box(1.6, 0.14, 0.8, '#6f8193', {x: JX - 0.3, y: JY, z: JZ}); const plB = box(1.6, 0.14, 0.8, '#7d8a8f', {x: JX + 0.3, y: JY + 0.14, z: JZ}); W.add(plA, plB);
  const rivMat = new THREE.MeshToonMaterial({color: '#ff5a1e'});
  const rivet = new THREE.Group(); const shank = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.5, 12), rivMat); const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), rivMat);
  head.position.y = 0.25; rivet.add(shank, head); W.add(rivet);
  const tongs = box(0.06, 0.06, 1.0, '#2b2b2e', {}); W.add(tongs);
  const heater = addChar(W, chars, {palette: 'mustard', hat: 'cap', seed: 81}, O - 4.1, 0.05, -0.9);
  const holder = addChar(W, chars, {palette: 'navy', hat: 'cap', seed: 82}, JX + 1.1, 0.05, JZ - 0.7);
  const hammerer = addChar(W, chars, {palette: 'red', hat: 'cap', seed: 83}, JX - 1.1, 0.05, JZ - 0.7);
  const hammer = new THREE.Group(); hammer.add(box(0.06, 0.7, 0.06, '#8a5a3b', {y: -0.35}), box(0.3, 0.16, 0.16, '#3a3a3f', {y: -0.72})); W.add(hammer);
  const pams = [0, 1, 2].map((i) => { const s = sign('¡PAM!', 1.5, 0.6, {bg: '#ffe066', w: 380, h: 150, font: 'bold 110px Arial'}); s.position.set(JX - 1.4 + i * 1.3, 2.6 + (i % 2) * 0.4, JZ + 0.4); s.rotation.z = (i - 1) * 0.15; W.add(s); return s; });
  const rojo = sign('AL ROJO VIVO', 2.6, 0.6, {bg: '#e0533d', fg: '#fff4dc', w: 640, h: 150, font: 'bold 90px Arial'}); rojo.position.set(O - 2.6, 2.6, -0.2); W.add(rojo);
  const enc = sign('SE ENCOGE = APRIETA', 1.5, 0.3, {bg: '#bfe6d0', w: 800, h: 160, font: 'bold 80px Arial'}); enc.position.set(JX, 1.95, JZ + 0.45); W.add(enc);
  const arrL = new THREE.Group(), arrR = new THREE.Group();
  for (const [g2, dir] of [[arrL, 1], [arrR, -1]]) { const a = box(0.36, 0.08, 0.08, '#e0533d', {}); const tip = cyl(0, 0.09, 0.18, '#e0533d', {seg: 8}); tip.rotation.z = -dir * Math.PI / 2; tip.position.x = dir * 0.26; g2.add(a, tip); W.add(g2); }
  const steam = sparks(87, 40, 0.09); steam.material.color.set('#e6eef2'); steam.material.blending = THREE.NormalBlending; W.add(steam);

  // ======== CAFÉ 1887: the artists' letter ========
  const C = LOC.cafe;
  W.add(room(C, {w: 16, h: 5.5, d: 11, wall: '#d98f6b', floor: '#8a5a3b', seed: 15}));
  const tbl = P.desk(2.8, '#5a3a26'); tbl.position.set(C, 0.05, 0.2); W.add(tbl);
  const letter = board(1.4, 1.0, (g, w, h) => { g.fillStyle = '#f7f0de'; g.fillRect(0, 0, w, h); g.fillStyle = '#351f22'; g.textAlign = 'center'; g.font = 'bold 54px Arial'; g.fillText('PROTESTA', w / 2, 70); g.font = '28px Arial'; for (let i = 0; i < 6; i++) g.fillRect(80, 120 + i * 30, w - 160 - (i % 3) * 40, 6); g.font = 'italic 34px Georgia'; ['M.', 'G.', 'Ch.', 'A.'].forEach((s, i) => g.fillText(s + ' ~~~', 120 + (i % 2) * 300, 320 + Math.floor(i / 2) * 26)); }, {cw: 640, ch: 380, frame: '#e6d3b0'});
  letter.rotation.x = -Math.PI / 2 + 0.35; letter.position.set(C, 1.15, 0.35); W.add(letter);
  const horr = sign('¡HORRIBLE!', 3.0, 0.9, {bg: '#e0533d', fg: '#fff4dc', w: 760, h: 220, font: 'bold 130px Arial'}); horr.position.set(C, 3.3, -1.0); W.add(horr);
  const anio = sign('PARÍS · 1887', 3.2, 0.7, {bg: '#f4ead4', w: 760, h: 170, font: 'bold 100px Arial'}); anio.position.set(C, 4.4, -5.35); W.add(anio);
  W.add(P.at(P.bookshelf(5), C - 5.6, 0.05, -5.15), P.at(P.bookshelf(7), C + 5.6, 0.05, -5.15), P.at(P.wallClock(), C + 3.2, 4.3, -5.4), P.at(P.rug(6, 3.6, '#2f5d62', '#e0b04a'), C, 0, 0.4));
  const pic = P.poster('ARTE', 1.2, 1.5, '#cfe3f0'); P.at(pic, C - 3.0, 3.2, -5.45); W.add(pic);
  W.add(P.at(P.mug(), C - 0.9, 1.0, 0.6), P.at(P.mug('#2f6db3'), C + 1.0, 1.0, 0.5), P.at(P.chair(), C - 1.6, 0.05, 1.2, Math.PI), P.at(P.chair(), C + 1.6, 0.05, 1.2, Math.PI));
  const art1 = addChar(W, chars, {palette: 'clerk', hat: 'top', seed: 91}, C - 1.5, 0.05, -0.9);
  addChar(W, chars, {palette: 'navy', hat: 'bowler', glasses: true, seed: 92}, C + 1.5, 0.05, -0.9);
  addChar(W, chars, {palette: 'pink', hat: 'none', seed: 93}, C + 3.6, 0.05, -2.2);
  addChar(W, chars, {palette: 'teal', hat: 'bowler', seed: 94}, C - 3.8, 0.05, -2.0);

  const update = (t, cam, shot) => {
    for (const c of chars) c.userData.update(t, cam.position);
    const pop = (s, on, a) => { s.visible = on; s.scale.setScalar(on ? Math.max(0.001, ease(t, a, a + 0.3)) : 0.001); };
    // paris
    tower.userData.setBuilt(shot === 'rapido' ? 0.08 + 0.92 * ease(t, wordT('rapido', 0), wordT('rapido', 7)) : 1);
    pop(sp.rem, shot === 'hook', -1);
    pop(sp.cero, shot === 'hook' || shot === 'cierre', shot === 'hook' ? wordT('hook', 11) : wordT('cierre', 6));
    pop(sp.anos, shot === 'rapido', wordT('rapido', 1)); pop(sp.dos, shot === 'rapido', wordT('rapido', 4));
    pop(sp.pie, shot === 'cierre', wordT('cierre', 3)); if (shot === 'cierre') sp.cero.position.set(S + 1.5, 7.4, 16); else sp.cero.position.set(S + 2, 4.7, 14);
    watcher.userData.armR.rotation.z = shot === 'hook' || shot === 'cierre' ? 2.5 : 0;
    // taller
    const arcOn = shot === 'porque' ? ease(t, wordT('porque', 7), wordT('porque', 9)) : 0;
    arcSp.userData.update(t, [[T - 5, 1.12, -1.1]], arcOn, 0.25); arcFl.material.opacity = arcOn * (0.6 + 0.4 * Math.sin(t * 60)); arcL.intensity = arcOn * (6 + 3 * Math.sin(t * 40));
    pop(newS, shot === 'porque', wordT('porque', 9)); pop(seguro, shot === 'nadie', wordT('nadie', 8));
    inventor.userData.armR.rotation.z = shot === 'porque' ? 1.2 : 0;
    const drilling = shot === 'fabrica';
    bit.position.y = drilling ? 1.85 - 0.12 * Math.abs(Math.sin(t * 3)) : 1.9; drillSp.userData.update(t, [[T + 7.5, 1.15, -1.5]], drilling ? 0.8 : 0, 0.2);
    dw.userData.armR.rotation.z = drilling ? 1.4 : 0;
    counter.userData.redraw(drilling ? 18038 * ease(t, wordT('fabrica', 3), wordT('fabrica', 11)) : (shot === 'porque' || shot === 'nadie' ? 0 : 18038));
    // obra: rivet cycle
    let rx = O - 2.6, ry = 1.1, rz = -0.6, heat = 1, inJoint = false;
    if (shot === 'fragua') { heat = ease(t, wordT('fragua', 2), wordT('fragua', 10)); }
    else if (shot === 'equipo') { const k = ease(t, wordT('equipo', 2), wordT('equipo', 5)); rx = O - 2.6 + (JX - O + 2.6) * k; ry = 1.1 + (JY + 0.35 - 1.1) * k + Math.sin(k * Math.PI) * 0.8; rz = -0.6 + 0.6 * k; inJoint = k >= 1; }
    else if (shot === 'truco') { inJoint = true; heat = 1 - ease(t, wordT('truco', 7), wordT('truco', 12)); }
    else heat = 0.7;
    if (inJoint) { rx = JX; ry = JY + 0.35 - (shot === 'truco' ? 0 : 0); rz = JZ; }
    rivet.position.set(rx, ry, rz); rivet.scale.set(1, shot === 'truco' ? 1 - 0.25 * (1 - heat) : 1, 1);
    rivMat.color.setRGB(0.42 + 0.58 * heat, 0.45 * (1 - heat) + 0.33 * heat, 0.5 * (1 - heat) + 0.1 * heat);
    tongs.position.set(rx - 0.55, ry + 0.1, rz + 0.2); tongs.rotation.y = 0.9; tongs.visible = shot === 'fragua' || (shot === 'equipo' && !inJoint);
    fg.userData.coals.material.color.setHSL(0.06, 1, 0.5 + 0.08 * Math.sin(t * 7)); forgeL.intensity = 5 + 1.5 * Math.sin(t * 9);
    heater.userData.armR.rotation.z = shot === 'fragua' ? 1.1 + Math.sin(t * 4) * 0.15 : 0.3;
    holder.userData.armR.rotation.z = inJoint ? 1.5 : 0;
    const pamTimes = [10, 11, 12].map((i) => wordT('equipo', i)), last = pamTimes.filter((p) => t >= p - 0.12).pop();
    const swing = shot === 'equipo' && t > wordT('equipo', 8) ? (last !== undefined && t - last < 0.2 ? 2.6 - (t - last) * 8 : 2.6) : 0.4;
    hammerer.userData.armR.rotation.z = swing;
    const hp = new THREE.Vector3(); hammerer.userData.armR.getWorldPosition(hp); hammer.position.copy(hp); hammer.rotation.z = swing; hammer.visible = true;
    pams.forEach((s, i) => pop(s, shot === 'equipo', pamTimes[i]));
    pop(rojo, shot === 'fragua', wordT('fragua', 10));
    pop(enc, shot === 'truco', wordT('truco', 9));
    const sq = shot === 'truco' ? ease(t, wordT('truco', 12), wordT('truco', 16)) : 0;
    arrL.visible = arrR.visible = sq > 0.01; arrL.position.set(JX - 0.95 + 0.15 * sq, JY + 0.07, JZ + 0.45); arrR.position.set(JX + 0.95 - 0.15 * sq, JY + 0.07, JZ + 0.45);
    plA.position.x = JX - 0.3 + 0.02 * sq; plB.position.x = JX + 0.3 - 0.02 * sq;
    steam.userData.update(t, [[JX, JY + 0.5, JZ]], shot === 'truco' ? 0.8 * heat : 0, 0.3);
    // cafe
    pop(horr, shot === 'burla', wordT('burla', 8)); art1.userData.armR.rotation.z = shot === 'burla' ? 1.4 + Math.sin(t * 5) * 0.2 : 0;
  };
  return {group: W, update};
}
