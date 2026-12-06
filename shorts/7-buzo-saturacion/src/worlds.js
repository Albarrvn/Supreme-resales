import * as THREE from 'three';
import {wordT} from './camera.js';
import {ease, sparks, room, board, ship, water, addChar, glowMat} from './weld.js';
import {rng, sign, box, cyl, cloud} from './kit.js';
import * as P from './props.js';
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
const mug = (c = '#e8e0cf') => cyl(0.06, 0.05, 0.12, c, {y: 0.06, seg: 10, thick: 0.004});

export const LOC = {camara: 0, mar: 400, fondo: 800};

function bunk(x, z) { const g = new THREE.Group(); g.add(box(2.0, 0.12, 0.8, '#5a6170', {y: 0.55}), box(2.0, 0.18, 0.75, '#2f6db3', {y: 0.68}), box(2.0, 0.12, 0.8, '#5a6170', {y: 1.55}), box(2.0, 0.18, 0.75, '#c43d32', {y: 1.68}), box(0.08, 2.0, 0.08, '#3a3f45', {x: -0.96, y: 1.0}), box(0.08, 2.0, 0.08, '#3a3f45', {x: 0.96, y: 1.0})); g.position.set(x, 0, z); return g; }
function gauge(label) {
  return board(1.2, 1.2, (g, w, h, v) => {
    g.fillStyle = '#f7f0de'; g.fillRect(0, 0, w, h); g.strokeStyle = '#351f22'; g.lineWidth = 14; g.beginPath(); g.arc(w / 2, h / 2 + 20, 130, 0, 7); g.stroke();
    for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.75 + 1.5 * i / 10); g.lineWidth = 6; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * 110, h / 2 + 20 + Math.sin(a) * 110); g.lineTo(w / 2 + Math.cos(a) * 128, h / 2 + 20 + Math.sin(a) * 128); g.stroke(); }
    const a = Math.PI * (0.75 + 1.5 * v); g.strokeStyle = '#e0533d'; g.lineWidth = 12; g.beginPath(); g.moveTo(w / 2, h / 2 + 20); g.lineTo(w / 2 + Math.cos(a) * 105, h / 2 + 20 + Math.sin(a) * 105); g.stroke();
    g.fillStyle = '#351f22'; g.font = 'bold 44px Arial'; g.textAlign = 'center'; g.fillText(label, w / 2, 50);
  }, {cw: 400, ch: 400, frame: '#3a3f45'});
}

export function buildWorld() {
  const W = new THREE.Group();
  const chars = [];

  // ======== CÁMARA: the pressurised "can" on deck ========
  const C = LOC.camara;
  W.add(room(C, {w: 10, h: 3.6, d: 7, wall: '#c9d3d8', floor: '#6a7a84', seed: 12}));
  for (let i = 0; i < 6; i++) W.add(cyl(0.06, 0.06, 10, ['#c43d32', '#2f6db3', '#d9a441'][i % 3], {x: C, y: 3.2 - i * 0.12, z: -3.3, seg: 6, thick: 0.004}).rotateZ(Math.PI / 2));
  W.add(bunk(C - 3.4, -2.6), bunk(C + 3.4, -2.6));
  const table = P.desk(1.6, '#7d8a8f'); table.position.set(C, 0.05, -1.4); W.add(table);
  W.add(at(mug('#2f6db3'), C - 0.3, 1.0, -1.2), at(mug(), C + 0.4, 1.0, -1.3), at(P.papers(4, 5), C, 1.0, -1.5), at(P.radio(), C + 0.5, 1.0, -1.7), at(P.wallClock(), C - 3.4, 3.0, -3.4));
  const port = new THREE.Mesh(new THREE.CircleGeometry(0.4, 24), glowMat('#8fd3ff')); port.position.set(C + 0.3, 2.4, -3.45); W.add(port, cyl(0.48, 0.48, 0.1, '#5a6170', {x: C + 0.3, y: 2.4, z: -3.5, seg: 24}).rotateX(Math.PI / 2));
  const pres = gauge('PRESIÓN'); pres.position.set(C - 1.6, 1.95, -3.4); W.add(pres);
  const cal = board(1.6, 1.3, (g, w, h, d) => { g.fillStyle = '#f7f0de'; g.fillRect(0, 0, w, h); g.fillStyle = '#c43d32'; g.fillRect(0, 0, w, 70); g.fillStyle = '#fff'; g.font = 'bold 46px Arial'; g.textAlign = 'center'; g.fillText('DÍAS', w / 2, 52);
    for (let i = 0; i < 28; i++) { const x = 30 + (i % 7) * 50, y = 110 + Math.floor(i / 7) * 62; g.fillStyle = '#351f22'; g.font = 'bold 30px Arial'; g.fillText(String(i + 1), x + 18, y + 20); if (i < d) { g.strokeStyle = '#e0533d'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y - 10); g.lineTo(x + 36, y + 30); g.moveTo(x + 36, y - 10); g.lineTo(x, y + 30); g.stroke(); } } }, {cw: 400, ch: 360, frame: '#5a3a26'});
  cal.position.set(C + 1.9, 1.95, -3.4); W.add(cal);
  const d1 = addChar(W, chars, {palette: 'teal', hat: 'none', seed: 11}, C - 1.1, 0.05, -0.6);
  const d2 = addChar(W, chars, {palette: 'mustard', hat: 'none', seed: 12}, C + 1.3, 0.05, -0.8);
  addChar(W, chars, {palette: 'navy', hat: 'none', seed: 13}, C + 3.4, 0.68, -2.5);
  const cs = {
    dia: sign('$1,000+ POR DÍA', 3.4, 0.8, {bg: '#7fd37a', w: 900, h: 210, font: 'bold 120px Arial'}),
    lata: sign('VIVE EN UNA LATA', 3.2, 0.6, {bg: '#e0533d', fg: '#fff4dc', w: 900, h: 170, font: 'bold 100px Arial'}),
    d28: sign('HASTA 28 DÍAS', 2.4, 0.55, {bg: '#f2c12e', w: 820, h: 190, font: 'bold 110px Arial'}),
    helio: sign('HELIO = VOZ FINITA', 3.0, 0.6, {bg: '#bfe8ff', w: 900, h: 170, font: 'bold 90px Arial'}),
    que: sign('¿¿QUÉ??', 1.4, 0.55, {bg: '#ffffff', w: 420, h: 170, font: 'bold 110px Arial'}),
    lento: sign('SALIR TOMA DÍAS', 2.6, 0.5, {bg: '#bfe6d0', w: 900, h: 170, font: 'bold 100px Arial'}),
    hariasS: sign('¿TÚ LO HARÍAS?', 3.2, 0.75, {bg: '#f2c12e', w: 900, h: 210, font: 'bold 110px Arial'}),
  };
  cs.dia.position.set(C, 2.75, -2.0); cs.lata.position.set(C, 2.05, -2.0); cs.d28.position.set(C + 1.9, 3.2, -2.8); cs.helio.position.set(C, 2.9, -2.4); cs.que.position.set(C + 1.4, 2.35, -0.6); cs.lento.position.set(C - 0.6, 3.2, -2.4); cs.hariasS.position.set(C, 2.7, -2.0);
  Object.values(cs).forEach((s) => W.add(s));
  const lamp = new THREE.PointLight('#ffe2b0', 2, 9, 1.5); lamp.position.set(C, 2.4, 1); W.add(lamp);

  // ======== MAR: dive support vessel on the surface ========
  const M = LOC.mar;
  W.add(water(M, 600, 400, {z: -60, color: '#3f86b3'}));
  const dsv = ship({len: 44, color: '#c43d32', deckColor: '#8d9199', name: 'APOYO DE BUCEO'}); dsv.position.set(M, 0, -4); W.add(dsv);
  const tower = new THREE.Group(); tower.add(box(0.4, 9, 0.4, '#f2c12e', {x: -1.6, y: 4.5}), box(0.4, 9, 0.4, '#f2c12e', {x: 1.6, y: 4.5}), box(3.6, 0.4, 0.4, '#f2c12e', {y: 9})); tower.position.set(M + 6, 4.4, -4); W.add(tower);
  const bellTop = new THREE.Group(); bellTop.add(new THREE.Mesh(new THREE.SphereGeometry(1.1, 18, 12), new THREE.MeshToonMaterial({color: '#f2c12e'}))); bellTop.position.set(M + 6, 7, -4); W.add(bellTop);
  W.add(cyl(1.6, 1.6, 4.2, '#d8dde2', {x: M - 6, y: 6.5, z: -4}).rotateZ(Math.PI / 2));
  const cam2 = sign('CÁMARA', 2.2, 0.5, {bg: '#f4ead4', w: 600, h: 140, font: 'bold 90px Arial'}); cam2.position.set(M - 6, 8.6, -2.2); W.add(cam2);
  for (let i = 0; i < 8; i++) W.add(cloud(M - 90 + i * 26, 60 + (i % 3) * 8, -160, 7));
  const depth = sign('100 METROS ABAJO', 5.4, 1.1, {bg: '#bfe8ff', w: 1000, h: 200, font: 'bold 110px Arial'}); depth.position.set(M + 2, 3.2, 6); W.add(depth);
  const arrowDn = new THREE.Group(); arrowDn.add(box(0.35, 2.4, 0.2, '#e0533d', {y: 0.6}), cyl(0, 0.6, 0.9, '#e0533d', {y: -1.0, seg: 8}).rotateX(Math.PI)); arrowDn.position.set(M + 2, 0.4, 6.2); W.add(arrowDn);
  const money = sign('$200,000 AL AÑO', 5.6, 1.3, {bg: '#7fd37a', w: 1000, h: 230, font: 'bold 120px Arial'}); money.position.set(M + 1, 9.5, 2.5); W.add(money);
  const best = sign('LOS MEJORES', 3.4, 0.7, {bg: '#f4ead4', w: 800, h: 170, font: 'bold 100px Arial'}); best.position.set(M + 1, 8.1, 2.5); W.add(best);
  const bills = sparks(71, 60, 0.5); bills.material.color.set('#7fd37a'); bills.material.blending = THREE.NormalBlending; W.add(bills);
  for (let i = 0; i < 5; i++) addChar(W, chars, {palette: ['red', 'navy', 'mustard', 'welder', 'teal'][i], hat: 'cap', seed: 40 + i}, M - 8 + i * 3.6, 4.45, 1.6);
  const boss = addChar(W, chars, {palette: 'official', hat: 'cap', seed: 49}, M + 1, 4.45, 2.2);

  // ======== FONDO: 100 m down ========
  const F = LOC.fondo;
  W.add(box(200, 0.4, 120, '#3d5a6b', {x: F, y: -0.2, z: -20, thick: 0.01}));
  const r = rng(4);
  for (let i = 0; i < 40; i++) { const rk = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3 + r() * 0.9, 0), new THREE.MeshToonMaterial({color: '#4f6f7f'})); rk.position.set(F - 30 + r() * 60, 0.1, -20 + r() * 26); W.add(rk); }
  for (let i = 0; i < 18; i++) { const k = new THREE.Group(); for (let j = 0; j < 4; j++) k.add(cyl(0.05, 0.08, 1.4 + j * 0.3, '#3f8f5f', {x: j * 0.15 - 0.2, y: 0.7 + j * 0.15, seg: 6, thick: 0.004})); k.position.set(F - 25 + r() * 50, 0, -14 + r() * 18); W.add(k); }
  const pipe = cyl(0.6, 0.6, 120, '#1d1f26', {x: F, y: 0.7, z: -2, seg: 18}); pipe.rotation.z = Math.PI / 2; W.add(pipe);
  // habitat (dry box) around the pipe
  // cutaway habitat: open front so the welder shows
  const hab = new THREE.Group(); hab.add(box(4.2, 0.2, 3, '#f2c12e', {y: 3.1}), box(0.2, 3.2, 3, '#f2c12e', {x: -2.0, y: 1.6}), box(0.2, 3.2, 3, '#f2c12e', {x: 2.0, y: 1.6}), box(4.2, 3.2, 0.2, '#d9a441', {y: 1.6, z: -1.4}), box(4.2, 0.15, 3, '#8d9199', {y: 0.07}));
  const winM = glowMat('#ffe2a6'); const win = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 8), winM); win.position.set(0, 2.85, 0); hab.add(win);
  hab.position.set(F + 2.5, 0, -2); W.add(hab);
  const habL = new THREE.PointLight('#bfe8ff', 0, 7, 1.5); habL.position.set(F + 2.5, 2, 0.2); W.add(habL);
  const welder = addChar(W, chars, {palette: 'teal', hat: 'cap', seed: 81}, F + 1.6, 0.15, -1.1);
  const habSp = sparks(83, 70, 0.08); W.add(habSp);
  const seco = sign('ADENTRO: SECO', 2.6, 0.55, {bg: '#bfe6d0', w: 760, h: 160, font: 'bold 96px Arial'}); seco.position.set(F + 2.5, 3.6, -0.4); W.add(seco);
  // bell on its cable
  const bell = new THREE.Group(); bell.add(new THREE.Mesh(new THREE.SphereGeometry(1.0, 18, 12), new THREE.MeshToonMaterial({color: '#f2c12e', emissive: '#4a3a10'})), cyl(0.04, 0.04, 40, '#2b2b2e', {y: 20.5, seg: 6}));
  const bw = new THREE.Mesh(new THREE.CircleGeometry(0.3, 18), glowMat('#ffe2a6')); bw.position.set(0, 0.1, 0.98); bell.add(bw); W.add(bell);
  const lift = sign('COMO UN ASCENSOR', 3.2, 0.6, {bg: '#f4ead4', w: 900, h: 170, font: 'bold 96px Arial'}); lift.position.set(F - 0.5, 5.0, -1); W.add(lift);
  const bubbles = sparks(91, 120, 0.12); bubbles.material.color.set('#d8f3ff'); bubbles.material.blending = THREE.NormalBlending; W.add(bubbles);
  for (let i = 0; i < 2; i++) addChar(W, chars, {palette: 'navy', hat: 'cap', seed: 85 + i}, F - 2 + i * 7, 0.05, 0.6 + i * 0.4);
  const fish = []; for (let i = 0; i < 8; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.45, 6), new THREE.MeshToonMaterial({color: ['#f2c12e', '#e0533d', '#8fd3ff'][i % 3]})); f.rotation.z = Math.PI / 2; W.add(f); fish.push(f); }

  const update = (t, cam, shot) => {
    for (const c of chars) c.userData.update(t, cam.position);
    const pop = (s, on, a) => { s.visible = on; s.scale.setScalar(on ? Math.max(0.001, ease(t, a, a + 0.3)) : 0.001); };
    // chamber
    pop(cs.dia, shot === 'hook', -1); pop(cs.lata, shot === 'hook', wordT('hook', 10));
    pop(cs.d28, shot === 'lata', wordT('lata', 11)); pop(cs.helio, shot === 'voz', wordT('voz', 3)); pop(cs.que, shot === 'voz', wordT('voz', 7));
    pop(cs.lento, shot === 'salir', wordT('salir', 2)); pop(cs.hariasS, shot === 'cierre', wordT('cierre', 9));
    cal.userData.redraw(shot === 'lata' ? 28 * ease(t, wordT('lata', 6), wordT('lata', 14)) : (shot === 'salir' || shot === 'cierre' ? 28 : 0));
    pres.userData.redraw(shot === 'presion' ? 0.1 + 0.85 * ease(t, wordT('presion', 1), wordT('presion', 7)) : (shot === 'salir' ? 0.95 - 0.85 * ease(t, wordT('salir', 4), wordT('salir', 10)) : 0.95));
    d1.userData.armR.rotation.z = shot === 'voz' ? 1.4 + Math.sin(t * 9) * 0.3 : (shot === 'hook' ? 2.3 : 0);
    d2.userData.armR.rotation.z = shot === 'voz' ? 2.4 : 0;
    port.material.color.set(shot === 'cierre' ? '#ffb36b' : '#8fd3ff');
    // surface
    pop(depth, shot === 'mira', wordT('mira', 7)); arrowDn.visible = shot === 'mira'; arrowDn.position.y = 0.4 - 0.4 * ((t * 1.2) % 1);
    pop(money, shot === 'paga', wordT('paga', 9)); pop(best, shot === 'paga', wordT('paga', 6));
    bills.userData.update(t, [[M + 1, 12, 2.5]], shot === 'paga' ? ease(t, wordT('paga', 9), wordT('paga', 10)) : 0, 3);
    boss.userData.armR.rotation.z = shot === 'paga' ? 2.5 : 0;
    // deep
    const by = shot === 'campana' ? 14 - 11 * ease(t, wordT('campana', 1), wordT('campana', 12)) : 3;
    bell.position.set(F - 4, by, 0.5); pop(lift, shot === 'campana', wordT('campana', 6));
    const weld = shot === 'caja' ? ease(t, wordT('caja', 13), wordT('caja', 15)) : 0;
    habSp.userData.update(t, [[F + 2.5, 1.3, -1.5]], weld, 0.35); habL.intensity = weld * (6 + 3 * Math.sin(t * 40)); winM.color.set(weld > 0.1 ? '#e8fbff' : '#ffe2a6');
    welder.userData.armR.rotation.z = weld > 0 ? 1.3 + Math.sin(t * 6) * 0.1 : 0;
    pop(seco, shot === 'caja', wordT('caja', 9));
    bubbles.userData.update(t, [[F - 4, by + 1, 0.5], [F + 2.5, 3.4, -2], [F - 2, 2, 0.6]], shot === 'campana' || shot === 'caja' ? 0.8 : 0, -1.5);
    fish.forEach((f, i) => f.position.set(F - 20 + ((t * (1 + i * 0.2) * 2 + i * 7) % 40), 2 + (i % 4) * 1.1, -6 + (i % 3) * 2));
  };
  return {group: W, update};
}
