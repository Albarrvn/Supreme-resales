import * as THREE from 'three';
import {wordT} from './camera.js';
import {ease, sparks, room, board, shipyard, ship, water, cookie, addChar, P, sign, box, cyl, cloud, glowMat} from './weld.js';
import {rng} from './kit.js';

export const LOC = {mar: 0, astillero: 400, lab: 1200, taller: 1300};

// liner dressing on top of the kit ship: white upper works + four buff funnels
function liner(len) {
  const s = ship({len, color: '#1d1f26', deckColor: '#b08155', lit: true, name: 'TITANIC'});
  const L = len / 2;
  s.add(box(len - 10, 2.6, 6.2, '#f2ede0', {x: 1, y: 5.7, thick: 0.02}));
  s.add(box(len - 18, 1.8, 5.4, '#f2ede0', {x: 0, y: 7.9, thick: 0.02}));
  for (let i = 0; i < 4; i++) { const x = -L + 14 + i * 7.5; s.add(cyl(1.0, 1.1, 5.2, '#d9a441', {x, y: 11.2})); s.add(cyl(1.05, 1.05, 1.0, '#1d1f26', {x, y: 13.6, thick: 0.01})); }
  for (let i = 0; i < 18; i++) for (const z of [3.12, -3.12]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.6), glowMat('#ffd27a')); w.position.set(-L + 7 + i * 2.4, 5.8, z); if (z < 0) w.rotation.y = Math.PI; s.add(w); }
  // rivet heads along the bow plating (camera side) + a seam that opens
  const heads = [], r = rng(5);
  for (let i = 0; i < 44; i++) { const h = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshToonMaterial({color: '#7d8a8f'})); h.position.set(L - 12 + (i % 22) * 0.45, 1.2 + Math.floor(i / 22) * 0.9, 3.58); h.userData.v = [0.4 + r() * 1.2, 0.5 + r() * 1.5, 0.8 + r()]; h.userData.p0 = h.position.clone(); s.add(h); heads.push(h); }
  const seam = new THREE.Mesh(new THREE.BoxGeometry(10, 0.08, 0.05), glowMat('#ffb347')); seam.position.set(L - 7, 1.65, 3.62); seam.scale.set(0.001, 1, 1); s.add(seam);
  s.userData.heads = heads; s.userData.seam = seam;
  return s;
}
function iceberg(sc = 1) {
  const g = new THREE.Group(), r = rng(9);
  for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(sc * (2 + r() * 2.5), 0), new THREE.MeshToonMaterial({color: i % 2 ? '#e8f6fb' : '#cfeaf4', emissive: i % 2 ? '#6d8ea6' : '#55788f'})); m.position.set((r() - 0.5) * 5 * sc, sc * (1 + r() * 4), (r() - 0.5) * 4 * sc); m.rotation.set(r() * 3, r() * 3, r() * 3); g.add(m); }
  return g;
}
function riveter() { // hydraulic C-frame riveting machine hanging from a gantry
  const g = new THREE.Group();
  g.add(box(0.5, 2.4, 0.6, '#c43d32', {y: 1.2}), box(1.6, 0.45, 0.6, '#c43d32', {x: 0.55, y: 2.25}), box(1.6, 0.45, 0.6, '#c43d32', {x: 0.55, y: 0.25}));
  g.add(cyl(0.12, 0.12, 0.5, '#d8dde2', {x: 1.2, y: 1.85}), cyl(0.12, 0.12, 0.5, '#d8dde2', {x: 1.2, y: 0.65}));
  g.add(cyl(0.05, 0.05, 6, '#3a3f45', {y: 5.4, seg: 6}));
  return g;
}

export function buildWorld() {
  const W = new THREE.Group();
  const chars = [];

  // ======== MAR: the night of the iceberg ========
  const M = LOC.mar;
  W.add(water(M, 600, 400, {z: -60, color: '#1b3048'}));
  const tit = liner(56); tit.position.set(M, 0, -2); W.add(tit);
  const ice = iceberg(1.3); ice.position.set(M + 40, -1, 9); W.add(ice);
  const ice2 = iceberg(0.6); ice2.position.set(M + 70, -1, -30); W.add(ice2);
  for (let i = 0; i < 40; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.35, 6, 4), glowMat('#f4f1ff')); const a = i * 2.39, rr = 220 + (i % 5) * 20; s.position.set(M + Math.cos(a) * rr, 40 + (i * 37) % 120, -200 + Math.sin(a) * 60); W.add(s); }
  const moon = new THREE.Mesh(new THREE.SphereGeometry(8, 20, 14), glowMat('#fff4cf')); moon.position.set(M - 90, 90, -260); W.add(moon);
  const tl = new THREE.PointLight('#ffd9a0', 70, 50, 1.0); tl.position.set(M + 10, 14, 12); W.add(tl);
  const iceL = new THREE.PointLight('#cfe8ff', 40, 40, 1.2); iceL.position.set(M + 30, 10, 18); W.add(iceL);
  const lookout = addChar(W, chars, {palette: 'navy', hat: 'cap', seed: 3}, M + 18, 4.45, 1.2);
  addChar(W, chars, {palette: 'official', hat: 'top', seed: 4}, M - 4, 4.45, 2.0);
  addChar(W, chars, {palette: 'pink', hat: 'none', seed: 5}, M - 2.4, 4.45, 2.2);
  addChar(W, chars, {palette: 'clerk', hat: 'bowler', seed: 6}, M + 3, 4.45, 2.1);
  const ms = {
    rem: sign('3,000,000 REMACHES', 9, 1.9, {bg: '#f2c12e', w: 1100, h: 230, font: 'bold 120px Arial'}),
    saltan: sign('¡REMACHES SALTAN!', 3.2, 0.7, {bg: '#e0533d', fg: '#fff4dc', w: 1000, h: 210, font: 'bold 120px Arial'}),
    q: sign('¿SOLDADO SE SALVABA?', 9, 1.8, {bg: '#bfe6d0', w: 1150, h: 230, font: 'bold 110px Arial'}),
    fecha: sign('14 DE ABRIL, 1912', 7, 1.4, {bg: '#f4ead4', w: 1000, h: 200, font: 'bold 110px Arial'}),
  };
  ms.rem.position.set(M + 29, 8, 8); ms.rem.rotation.y = 0.85; ms.fecha.rotation.y = 0.5; ms.saltan.rotation.y = 0.3; ms.saltan.position.set(M + 21.5, 3.4, 3.2); ms.saltan.scale.setScalar(1); ms.q.position.set(M + 37, 8.5, 22); ms.q.rotation.y = 0.8; ms.fecha.position.set(M + 36, 7, 9);
  Object.values(ms).forEach((s) => W.add(s));
  const splash = sparks(51, 90, 0.18); splash.material.color.set('#e6f6ff'); splash.material.blending = THREE.NormalBlending; W.add(splash);

  // ======== ASTILLERO: Belfast slipway ========
  const A = LOC.astillero;
  W.add(shipyard(A, {seed: 5}));
  const hull = ship({len: 46, color: '#3e4a56', deckColor: '#7d8a8f'}); hull.position.set(A, 1.9, -6); W.add(hull);
  const bel = sign('BELFAST · 1912', 6, 1.3, {bg: '#f4ead4', w: 1000, h: 220, font: 'bold 120px Arial'}); bel.position.set(A - 6, 9.6, -1.8); W.add(bel);
  const todo = sign('TODO REMACHADO', 5.6, 1.1, {bg: '#f2c12e', w: 1000, h: 200, font: 'bold 110px Arial'}); todo.position.set(A - 6, 8.0, -1.7); W.add(todo);
  const mach = riveter(); mach.position.set(A - 1.6, 2.3, -2.2); W.add(mach);
  const machL = new THREE.PointLight('#ffb36b', 0, 6, 1.5); machL.position.set(A - 0.2, 4, -1.0); W.add(machL);
  const acS = sign('ACERO · MÁQUINA', 4.6, 0.9, {bg: '#bfe6d0', w: 900, h: 180, font: 'bold 90px Arial'}); acS.position.set(A - 0.6, 5.3, -1.4); W.add(acS);
  const hiS = sign('HIERRO · A MANO', 4.6, 0.9, {bg: '#e0533d', fg: '#fff4dc', w: 900, h: 180, font: 'bold 90px Arial'}); hiS.position.set(A + 18, 5.0, -1.4); W.add(hiS);
  const op = addChar(W, chars, {palette: 'welder', hat: 'cap', seed: 21}, A - 3.4, 0.05, 0.4);
  addChar(W, chars, {palette: 'navy', hat: 'cap', seed: 22}, A + 3.0, 0.05, 1.2);
  const hm1 = addChar(W, chars, {palette: 'red', hat: 'cap', seed: 23}, A + 16.8, 0.05, 0.2);
  const hm2 = addChar(W, chars, {palette: 'mustard', hat: 'cap', seed: 24}, A + 19.2, 0.05, 0.4);
  addChar(W, chars, {palette: 'teal', hat: 'cap', seed: 25}, A + 21.5, 0.05, 1.6);
  for (let i = 0; i < 6; i++) addChar(W, chars, {palette: ['welder', 'mustard', 'red', 'navy', 'teal', 'engineer'][i], hat: i === 5 ? 'bowler' : 'cap', seed: 30 + i}, A - 16 + i * 6.5, 0.05, 4 + (i % 2) * 2);
  const hammers = [hm1, hm2].map(() => { const h = new THREE.Group(); h.add(box(0.06, 0.7, 0.06, '#8a5a3b', {y: -0.35}), box(0.3, 0.16, 0.16, '#3a3a3f', {y: -0.72})); W.add(h); return h; });
  const yardSp = sparks(41, 80, 0.12); W.add(yardSp);

  // ======== LAB: rivets from the wreck ========
  const B = LOC.lab;
  W.add(room(B, {w: 16, h: 5.5, d: 11, wall: '#bfe0db', seed: 8}));
  const desk = P.desk(3.4); desk.position.set(B - 0.6, 0.05, 0.4); W.add(desk);
  const scope = new THREE.Group(); scope.add(box(0.5, 0.08, 0.4, '#2b2b2e', {y: 0.04}), box(0.08, 0.7, 0.08, '#2b2b2e', {x: -0.15, y: 0.4}), cyl(0.07, 0.09, 0.5, '#e8e0cf', {y: 0.6})); scope.position.set(B - 1.6, 1.0, 0.3); scope.rotation.y = 0.5; W.add(scope);
  const rv = new THREE.Group(); rv.add(cyl(0.06, 0.06, 0.4, '#6b6155', {y: 0.2, seg: 10}), new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshToonMaterial({color: '#6b6155'}))); rv.children[1].position.y = 0.4; rv.position.set(B - 0.6, 1.0, 0.7); W.add(rv);
  const slagB = board(4.4, 2.5, (g, w, h, p) => {
    g.fillStyle = '#2f4a3a'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.fillStyle = '#f2ead6'; g.font = 'bold 40px Arial'; g.fillText('REMACHE DEL TITANIC (POR DENTRO)', w / 2, 52);
    g.fillStyle = '#9aa0a8'; g.fillRect(220, 90, 200, 230); g.beginPath(); g.ellipse(320, 95, 150, 40, 0, Math.PI, 0); g.fill();
    const r = rng(3); g.strokeStyle = '#2b2b2e'; g.lineWidth = 7; const n = Math.round(p * 26);
    for (let i = 0; i < n; i++) { const x = 235 + r() * 170, y = 110 + r() * 190; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 6, y + 26 + r() * 20); g.stroke(); }
    g.fillStyle = '#ffe066'; g.font = 'bold 34px Arial'; if (p > 0.5) g.fillText('ESCORIA', 530, 210);
  });
  slagB.position.set(B + 1.6, 2.9, -5.35); W.add(slagB);
  const muchaS = sign('DEMASIADA ESCORIA', 3.6, 0.7, {bg: '#e0533d', fg: '#fff4dc', w: 900, h: 175, font: 'bold 100px Arial'}); muchaS.position.set(B + 1.6, 1.2, -5.25); W.add(muchaS);
  const ck = cookie(); ck.position.set(B - 2.6, 1.05, 0.9); W.add(ck);
  const fr = sign('AGUA: -2 °C → FRÁGIL', 1.8, 0.32, {bg: '#bfe8ff', w: 900, h: 160, font: 'bold 84px Arial'}); fr.position.set(B - 2.6, 1.95, 0.1); W.add(fr);
  const iceB = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.3, 0.4), new THREE.MeshBasicMaterial({color: '#bfe6f5', transparent: true, opacity: 0.75})); iceB.position.set(B - 3.3, 1.12, 0.6); W.add(iceB);
  const comp = board(4.4, 2.0, (g, w, h, f) => {
    g.fillStyle = '#16324a'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2ead6'; g.textAlign = 'center'; g.font = 'bold 34px Arial'; g.fillText('COMPARTIMIENTOS', w / 2, 44);
    const n = 16, x0 = 40, cw = (w - 80) / n; for (let i = 0; i < n; i++) { const bow = n - 1 - i; const flood = bow < 6 ? Math.min(1, Math.max(0, f * 6 - bow * 0.6)) : 0;
      g.fillStyle = '#d8dde2'; g.fillRect(x0 + i * cw + 2, 80, cw - 4, 200); g.fillStyle = '#3f86b3'; g.fillRect(x0 + i * cw + 2, 80 + 200 * (1 - flood), cw - 4, 200 * flood); }
    g.fillStyle = '#ffe066'; g.font = 'bold 40px Arial'; g.fillText(f > 0.3 ? 'ENTRÓ EN 6 · AGUANTABA 4' : '', w / 2, 335);
  });
  comp.position.set(B - 4.4, 2.9, -5.35); W.add(comp);
  W.add(P.at(P.bookshelf(4), B + 6.0, 0.05, -5.15), P.at(P.filingCabinet(), B - 7.0, 0.05, -5.0), P.at(P.wallClock(), B + 4.0, 4.6, -5.4), P.at(P.rug(6, 3.6), B - 0.6, 0, 0.6), P.at(P.papers(6, 3), B + 0.4, 1.0, 0.3), P.at(P.deskLamp(), B + 0.9, 1.0, 0.1));
  const sci = addChar(W, chars, {palette: 'engineer', hat: 'none', glasses: true, seed: 61}, B - 0.4, 0.05, -0.9);
  addChar(W, chars, {palette: 'pink', hat: 'none', glasses: true, seed: 62}, B + 4.2, 0.05, -2.2);

  // ======== TALLER: riveted vs welded seam ========
  const Tq = LOC.taller;
  W.add(room(Tq, {w: 18, h: 7, d: 12, wall: '#5f8fa3', floor: '#6a6570', seed: 19}));
  W.add(P.at(P.toolRack(1), Tq - 6.5, 0, -5.9), P.at(P.toolRack(2), Tq + 6.5, 0, -5.9), P.at(P.barrel('#c43d32'), Tq + 7.4, 0.05, -4), P.at(P.toolbox(), Tq - 6, 0.05, -3), P.at(P.wallClock(), Tq, 5.4, -5.9));
  const mk = (x, welded) => { const g = new THREE.Group(); g.add(box(2.2, 1.2, 0.12, '#7d8a8f', {x: -1.15, y: 0}), box(2.2, 1.2, 0.12, '#7d8a8f', {x: 1.15, y: 0}));
    const rv2 = []; if (welded) g.add(box(0.14, 1.22, 0.1, '#c9ced4', {z: 0.08})); else for (let i = 0; i < 5; i++) for (const sx of [-0.18, 0.18]) { const h = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshToonMaterial({color: '#5a5f66'})); h.position.set(sx, -0.45 + i * 0.22, 0.08); g.add(h); rv2.push(h); }
    g.position.set(x, 1.6, -1.6); g.userData.rv = rv2; W.add(g); W.add(box(5, 0.12, 1.0, '#3a3f45', {x, y: 0.9, z: -1.6}), box(0.2, 0.9, 0.2, '#3a3f45', {x: x - 2, y: 0.45, z: -1.6}), box(0.2, 0.9, 0.2, '#3a3f45', {x: x + 2, y: 0.45, z: -1.6})); return g; };
  const rivP = mk(Tq - 2.8, false), weldP = mk(Tq + 2.8, true);
  const s1 = sign('REMACHADO', 2.4, 0.55, {bg: '#e0533d', fg: '#fff4dc', w: 620, h: 150, font: 'bold 96px Arial'}); s1.position.set(Tq - 2.8, 2.75, -1.6); W.add(s1);
  const s2 = sign('SOLDADO', 2.4, 0.55, {bg: '#bfe6d0', w: 620, h: 150, font: 'bold 96px Arial'}); s2.position.set(Tq + 2.8, 2.75, -1.6); W.add(s2);
  const q2 = sign('¿SE SALVABA? NADIE SABE', 4.8, 0.7, {bg: '#f2c12e', w: 1100, h: 165, font: 'bold 84px Arial'}); q2.position.set(Tq, 4.0, -1.8); W.add(q2);
  addChar(W, chars, {palette: 'welder', hat: 'cap', seed: 71}, Tq, 0.05, 0.2);
  addChar(W, chars, {palette: 'navy', hat: 'cap', seed: 72}, Tq + 6.2, 0.05, -2.2);

  const update = (t, cam, shot) => {
    for (const c of chars) c.userData.update(t, cam.position);
    const pop = (s, on, a) => { s.visible = on; s.scale.setScalar(on ? Math.max(0.001, ease(t, a, a + 0.3)) : 0.001); };
    // sea
    const atSea = ['hook', 'iceberg', 'saltan', 'cierre'].includes(shot);
    let pop0 = 0;
    if (shot === 'hook') pop0 = ease(t, wordT('hook', 8), wordT('hook', 12));
    if (shot === 'saltan') pop0 = ease(t, wordT('saltan', 7), wordT('saltan', 11));
    if (shot === 'cierre') pop0 = 1;
    tit.userData.heads.forEach((h, i) => { const k = Math.max(0, pop0 * 1.6 - (i % 7) * 0.08); const tt = Math.min(1.2, k); h.position.set(h.userData.p0.x + h.userData.v[0] * tt, h.userData.p0.y + h.userData.v[1] * tt - 2.2 * tt * tt, h.userData.p0.z + h.userData.v[2] * tt); h.visible = !(shot === 'cierre'); });
    tit.userData.seam.scale.x = Math.max(0.001, shot === 'saltan' ? ease(t, wordT('saltan', 12), wordT('saltan', 18)) : (shot === 'cierre' || (shot === 'hook' && pop0 > 0.5) ? 1 : 0.001));
    tit.userData.seam.scale.y = 1 + (shot === 'saltan' ? 4 * ease(t, wordT('saltan', 14), wordT('saltan', 19)) : 0);
    const tilt = shot === 'cierre' ? 0.06 * ease(t, wordT('cierre', 0), wordT('cierre', 9)) : 0; tit.rotation.z = -tilt; tit.position.y = -tilt * 20;
    const ix = shot === 'iceberg' ? 44 - 24 * ease(t, wordT('iceberg', 0), wordT('iceberg', 8)) : (shot === 'saltan' ? 20 - 6 * ease(t, wordT('saltan', 0), wordT('saltan', 20)) : 70);
    ice.position.set(M + ix, -1, 10);
    splash.userData.update(t, [[M + 24, 1.5, 4.5]], shot === 'saltan' || shot === 'iceberg' ? 0.9 : 0, 1.2);
    pop(ms.rem, shot === 'hook', -1); pop(ms.saltan, shot === 'saltan', wordT('saltan', 7)); pop(ms.q, shot === 'cierre', wordT('cierre', 2)); pop(ms.fecha, shot === 'iceberg', wordT('iceberg', 1));
    lookout.userData.armR.rotation.z = shot === 'iceberg' ? 2.4 : 0;
    // yard
    pop(bel, shot === 'mira', wordT('mira', 2)); pop(todo, shot === 'mira', wordT('mira', 9));
    const mOn = shot === 'acero'; mach.position.x = A - 1.6 + (mOn ? Math.floor((t - wordT('acero', 1)) * 1.5) % 4 * 0.6 : 0);
    machL.intensity = mOn ? 6 * (Math.sin(t * 10) > 0 ? 1 : 0.3) : 0; pop(acS, mOn, wordT('acero', 5));
    op.userData.armR.rotation.z = mOn ? 1.4 : 0;
    const hOn = shot === 'hierro'; pop(hiS, hOn, wordT('hierro', 10));
    [hm1, hm2].forEach((c, i) => { const sw = hOn ? 1.6 + 0.9 * Math.abs(Math.sin(t * 6 + i * 1.5)) : 0.3; c.userData.armR.rotation.z = sw; const hp = new THREE.Vector3(); c.userData.armR.getWorldPosition(hp); hammers[i].position.copy(hp); hammers[i].rotation.z = sw; });
    yardSp.userData.update(t, [[A + 18, 2.2, -2.3], [A - 0.4, 3.0, -2.3]], shot === 'hierro' || shot === 'acero' ? 0.7 : 0, 0.4);
    // lab
    slagB.userData.redraw(shot === 'escoria' ? ease(t, wordT('escoria', 8), wordT('escoria', 15)) : (shot === 'fragil' || shot === 'agua' ? 1 : 0));
    pop(muchaS, shot === 'escoria', wordT('escoria', 13));
    const snap = shot === 'fragil' ? ease(t, wordT('fragil', 11), wordT('fragil', 12.5)) : 0;
    ck.userData.halves[0].rotation.z = 0.5 * snap; ck.userData.halves[1].rotation.z = -0.5 * snap; ck.userData.halves[0].position.x = -0.06 * snap; ck.userData.halves[1].position.x = 0.06 * snap;
    pop(fr, shot === 'fragil', wordT('fragil', 3));
    comp.userData.redraw(shot === 'agua' ? ease(t, wordT('agua', 1), wordT('agua', 7)) : 0);
    sci.userData.armR.rotation.z = shot === 'escoria' || shot === 'agua' ? 1.5 + Math.sin(t * 3) * 0.15 : 0;
    // taller
    const tOn = shot === 'soldado', pp = tOn ? ease(t, wordT('soldado', 7), wordT('soldado', 12)) : 0;
    rivP.userData.rv.forEach((h, i) => { const k = Math.max(0, pp * 1.5 - i * 0.05); h.position.z = 0.08 + k * 1.2; h.position.y = -0.45 + Math.floor(i / 2) * 0.22 + k * 0.6 - k * k * 1.4; });
    rivP.children[1].position.x = 1.15 + 0.25 * pp; rivP.children[1].rotation.y = -0.2 * pp;
    pop(s1, tOn, wordT('soldado', 6)); pop(s2, tOn, wordT('soldado', 7)); pop(q2, tOn, wordT('soldado', 14));
  };
  return {group: W, update};
}
