// Tu carro tiene miles de soldaduras · despiece style (reels/_lemo/ESTILO_DESPIECE.md).
// Car shell (exploding panels + spot-weld dots), spot-weld close-up (copper electrodes, cross-section nugget), robots, crash. Units ~cm.
import { THREE, mergeGeometries, clamp, lerp, seg, eio, eo, back, hash, T, W, shotAt, mat, scene, box, prism, mesh, withS, proj, shake,
  ov, INK, CY, OR, RED, tag, pill, writeOn, start } from './engine.js';

const M = { body: mat(0x1b4752), glass: mat(0x0f2a31), tire: mat(0x0f2a31), floor: mat(0x163c45), sheet: mat(0x2a5a66), cu: mat(0xc27a45),
  hot: mat(0xff8c2a, 4), dot: mat(0x38e1ff, 4), robot: mat(0x23434b), wall: mat(0x163c45) };
const G = () => new THREE.Group();
const P = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const L_ = Math.log;

// ---------- car ----------
const FLOOR = mesh(box(900, 4, 520, 60, -4, 0), M.floor); scene.add(FLOOR);
const WALL = mesh(box(30, 230, 320, 330, 0, 0), M.wall); scene.add(WALL);
const CAR = G(); scene.add(CAR);
const PROF = [[-210, 22], [210, 22], [212, 72], [150, 88], [95, 90], [50, 138], [-110, 138], [-165, 95], [-212, 90]];
const WIN = [[[48, 132], [84, 96], [-4, 96], [-4, 132]], [[-14, 132], [-14, 96], [-150, 96], [-106, 132]]];
const pieces = [];
const piece = (d, ...ms) => { const g = G(); ms.forEach(m => g.add(m)); CAR.add(g); pieces.push({ g, d }); return g; };
for (const s of [1, -1]) {
  const z0 = s > 0 ? 78 : -82, parts = [mesh(prism(PROF, z0, z0 + 4), M.body)];
  WIN.forEach(w => parts.push(mesh(prism(w, s > 0 ? 82 : -83.5, s > 0 ? 83.5 : -82), M.glass)));
  for (const x of [130, -130]) { const w = mesh(new THREE.CylinderGeometry(30, 30, 20, 28).rotateX(Math.PI / 2).translate(x, 30, s * 88), M.tire); parts.push(w); }
  piece(P(0, 0, s * 130), ...parts);
}
piece(P(0, 120, 0), mesh(box(160, 4, 160, -30, 136, 0), M.body));
piece(P(100, 70, 0), mesh(box(60, 4, 160, 122, 86, 0), M.body));
piece(P(-100, 70, 0), mesh(box(48, 4, 160, -188, 88, 0), M.body));
piece(P(0, -45, 0), mesh(box(420, 4, 160, 0, 22, 0), M.body));
const BUMPF = piece(P(120, 0, 0), mesh(box(6, 50, 160, 212, 22, 0), M.body));
piece(P(-120, 0, 0), mesh(box(6, 68, 160, -212, 22, 0), M.body));
// spot-weld dots along the side seams, door seams and roof edges; revealed with drawRange in a shuffled order
const DOTP = [];
for (const s of [1, -1]) {
  const z = s * 84;
  for (let i = 1; i < PROF.length; i++) { const a = PROF[i], b = PROF[(i + 1) % PROF.length], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 15));
    for (let k = 0; k < n; k++) DOTP.push(P(lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n) - 3, z)); }
  for (const x of [-10, 92]) for (let y = 30; y <= 88; y += 14) DOTP.push(P(x, y, z));
  for (let x = -106; x <= 46; x += 15) DOTP.push(P(x, 140, s * 76));
}
DOTP.forEach((p, i) => p.r = hash(i * 7 + 1)); DOTP.sort((a, b) => a.r - b.r);
const DOTS = new THREE.Mesh(withS(mergeGeometries(DOTP.map(p => new THREE.SphereGeometry(3.8, 10, 8).toNonIndexed().translate(p.x, p.y, p.z))), () => 0), M.dot);
CAR.add(DOTS); const VPD = new THREE.SphereGeometry(3.8, 10, 8).toNonIndexed().attributes.position.count;
const showDots = f => DOTS.geometry.setDrawRange(0, Math.round(clamp(f) * DOTP.length) * VPD);

// ---------- spot-weld close-up ----------
const SPOT = G(); scene.add(SPOT);
SPOT.add(mesh(box(140, 3, 60, -10, 0, 0), M.sheet)); SPOT.add(mesh(box(140, 3, 60, 10, 3, 0), M.sheet));
const electrode = () => { const g = G(); g.add(mesh(new THREE.CylinderGeometry(7, 3.5, 8, 28).translate(0, 4, 0), M.cu)); g.add(mesh(new THREE.CylinderGeometry(7, 7, 50, 28).translate(0, 33, 0), M.cu)); return g; };
const EU = electrode(), EL = electrode(); EL.rotation.x = Math.PI; SPOT.add(EU, EL);
const SPOTX = [0, 32, -32, 56, -56];
const NUG = SPOTX.map(x => { const m = new THREE.Mesh(withS(new THREE.SphereGeometry(1, 24, 12), () => 0), M.hot); m.position.set(x, 3, 0); m.scale.set(9, 2.6, 9); SPOT.add(m); return m; });
const MARK = SPOTX.map(x => { const m = mesh(new THREE.CylinderGeometry(6, 6, .6, 24).translate(x, 6, 0), M.dot); SPOT.add(m); return m; });

// ---------- robots ----------
function robot(x, z, ry) { const g = G(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
  g.add(mesh(new THREE.CylinderGeometry(24, 28, 18, 28), M.robot));
  const Tu = G(); Tu.position.y = 18; g.add(Tu); Tu.add(mesh(new THREE.CylinderGeometry(17, 17, 16, 24), M.robot));
  const S = G(); S.position.y = 30; Tu.add(S); S.add(mesh(box(18, 130, 18, 0, 0, 0), M.robot));
  const E = G(); E.position.y = 130; S.add(E); E.add(mesh(box(95, 14, 14, 47, -7, 0), M.robot));
  const Wr = G(); Wr.position.x = 95; E.add(Wr); Wr.add(mesh(box(12, 26, 12, 0, -26, 0), M.cu));
  const tip = new THREE.Object3D(); tip.position.y = -30; Wr.add(tip); return { g, Tu, S, E, Wr, tip }; }
const ROB = [robot(20, -215, -Math.PI / 2), robot(330, 30, Math.PI)];

// ---------- scene state per frame ----------
const impact = () => W('choque', 2) + .15;
let ST;
function setScene(t) {
  const k = shotAt(t); ST = { k, clipZ: null, arcs: [] };
  const car = !['punto', 'calor', 'rapido'].includes(k);
  CAR.visible = FLOOR.visible = car; SPOT.visible = !car; WALL.visible = k === 'choque';
  ROB.forEach(r => r.g.visible = k === 'robots');
  // explode the shell in "mira"
  const e = k === 'mira' ? eio(seg(t, T.mira + .3, W('mira', 6))) * (1 - eio(seg(t, W('mira', 11), W('mira', 13)))) : 0;
  pieces.forEach(p => p.g.position.copy(p.d).multiplyScalar(e));
  DOTS.visible = car && k !== 'mira';
  M.dot.uniforms.uColor.value.set(CY);
  if (k === 'hook') showDots(eo(seg(t, 0, W('hook', 7))));
  else if (k === 'robots') showDots(seg(t, T.robots + .3, W('robots', 15)));
  else showDots(1);
  // crash: the car drives into the wall, the bumper folds, the dots flash
  CAR.position.x = 0; BUMPF.scale.set(1, 1, 1);
  if (k === 'choque') { const ti = impact(); CAR.position.x = lerp(-260, 105, Math.pow(seg(t, T.choque, ti), 1.6));
    if (t > ti) { BUMPF.position.x = 212 * .15 * eo(seg(t, ti, ti + .2)); BUMPF.scale.x = 1 - .15 * eo(seg(t, ti, ti + .2)); }
    if (t > W('choque', 3)) M.dot.uniforms.uColor.value.set(Math.sin(t * 14) > 0 ? '#FFFFFF' : CY); }
  // spot weld: electrodes close, current, nugget grows and sets
  const sq = k === 'punto' ? eio(seg(t, W('punto', 9.5), W('punto', 10.5))) : 1;
  let gap = lerp(42, 0, sq), ex = 0, cycle = -1;
  if (k === 'rapido') { const c = (t - T.rapido - .2) / .62; cycle = Math.floor(c); const f = c - cycle; const i = clamp(cycle, 0, SPOTX.length - 2) + 1;
    ex = SPOTX[i]; gap = c < 0 ? 18 : cycle >= SPOTX.length - 1 ? 18 * eo(clamp((c - SPOTX.length + 1) * 3)) : 18 * (f < .25 ? 1 - f / .25 : f > .7 ? (f - .7) / .3 : 0);
    if (c < 0) ex = SPOTX[1]; }
  EU.position.set(ex, 6 + gap, 0); EL.position.set(ex, -gap, 0);
  const grow = k === 'calor' ? eo(seg(t, W('calor', 3), W('calor', 12))) : k === 'punto' ? .35 * seg(t, W('punto', 16), SHend('punto')) : 1;
  NUG.forEach((m, i) => { const on = i === 0 ? grow : (k === 'rapido' && cycle >= i - 1 && (t - T.rapido - .2) / .62 - (i - 1) > .3 ? 1 : 0);
    m.visible = on > 0.01 && (k === 'calor' || k === 'punto' || k === 'rapido'); m.scale.set(9 * Math.max(on, .01), 2.6 * Math.max(on, .01), 9 * Math.max(on, .01));
    m.material = (k === 'calor' && t > W('calor', 14)) || k === 'rapido' && i === 0 ? M.dot : M.hot;
    MARK[i].visible = k === 'rapido' && (i === 0 || (cycle >= i - 1 && (t - T.rapido - .2) / .62 - (i - 1) > .35)); });
  if (k === 'rapido') NUG.forEach((m, i) => m.visible = false);
  if (k === 'calor') ST.clipZ = lerp(40, 0, eio(seg(t, T.calor + .2, T.calor + 1.2)));
  // robots sweep along the car, sparks on the beat
  ROB.forEach((r, i) => { const w = t * 2.2 + i * 1.7; r.Tu.rotation.y = .35 * Math.sin(w * .5);
    r.S.rotation.z = (i ? -.35 : -.22) + .08 * Math.sin(w); r.E.rotation.z = (i ? -.55 : -.05) + .12 * Math.sin(w * 1.3); r.Wr.rotation.z = -r.S.rotation.z - r.E.rotation.z; });
  scene.updateMatrixWorld(true);
  if (k === 'robots') ROB.forEach((r, i) => { if (((t * 1.8 + i * .5) % 1) < .55) ST.arcs.push(r.tip.getWorldPosition(new THREE.Vector3())); });
  return ST;
}
const SHend = k => { const keys = ['hook', 'mira', 'punto', 'calor', 'rapido', 'robots', 'cuantos', 'choque', 'cierre']; const i = keys.indexOf(k); return i < keys.length - 1 ? T[keys[i + 1]] : T.end; };

const camKeys = [
  [0, [34, 16, L_(2700), 0, 80, 0]], [T.mira - .3, [24, 13, L_(2550), 0, 80, 0]],
  [T.mira + .6, [32, 22, L_(3600), 0, 95, 0]], [T.punto - .2, [40, 22, L_(3450), 0, 95, 0]],
  [T.punto + .6, [30, 18, L_(820), 0, 8, 0]], [T.calor - .2, [24, 15, L_(760), 0, 8, 0]],
  [T.calor + .7, [14, 10, L_(420), 0, 4, 0]], [T.rapido - .2, [10, 10, L_(400), 0, 4, 0]],
  [T.rapido + .5, [26, 34, L_(760), 0, 4, 0]], [T.robots - .2, [34, 36, L_(720), 0, 4, 0]],
  [T.robots + .7, [42, 24, L_(3700), 60, 90, -40]], [T.cuantos - .2, [32, 22, L_(3550), 60, 90, -40]],
  [T.cuantos + .6, [18, 9, L_(2600), 0, 80, 0]], [T.choque - .2, [26, 11, L_(2500), 0, 80, 0]],
  [T.choque + .5, [14, 14, L_(3300), 130, 80, 0]], [T.cierre - .2, [22, 14, L_(3150), 130, 80, 0]],
  [T.cierre + .7, [8, 4, L_(1100), 40, 62, 84]], [T.end, [14, 6, L_(1000), 40, 62, 84]],
];

function arcGlowAt(t, p, i) { const [x, y] = proj(p), r = 26 + 6 * Math.sin(t * 40 + i);
  const g = ov.createRadialGradient(x, y, 0, x, y, r * 2.4); g.addColorStop(0, 'rgba(255,240,210,0.95)'); g.addColorStop(.25, 'rgba(255,140,42,0.65)'); g.addColorStop(1, 'rgba(255,140,42,0)');
  ov.fillStyle = g; ov.beginPath(); ov.arc(x, y, r * 2.4, 0, 7); ov.fill(); }
function bolt(t, a, b, k) { if (k <= 0) return; const [x1, y1] = proj(a), [x2, y2] = proj(b); ov.save(); ov.strokeStyle = CY; ov.shadowColor = CY; ov.shadowBlur = 24; ov.lineWidth = 7; ov.globalAlpha = k;
  for (let j = 0; j < 2; j++) { ov.beginPath(); ov.moveTo(x1, y1); for (let i = 1; i < 8; i++) { const q = i / 8; ov.lineTo(lerp(x1, x2, q) + (hash(i + j * 9 + Math.floor(t * 20)) - .5) * 40, lerp(y1, y2, q)); } ov.lineTo(x2, y2); ov.stroke(); } ov.restore(); }
const fmt = n => n.toLocaleString('en-US');

function overlay(t, st) {
  const k = st.k;
  st.arcs.forEach((p, i) => arcGlowAt(t, p, i));
  if (k === 'hook') { pill(t, -.4, 540, 1160, '¿SOLDADURAS EN TU CARRO?', CY);
    if (t > W('hook', 5)) pill(t, W('hook', 5), 540, 1260, `+${fmt(Math.round(3000 * eo(seg(t, W('hook', 5), W('hook', 7)))))} PUNTOS`, OR);
    if (t > W('hook', 10)) pill(t, W('hook', 10), 540, 1060, 'CASI NINGUNA A MANO', RED); }
  else if (k === 'mira') { tag(t, W('mira', 6), P(-30, 138 + 120 * clamp(eio(seg(t, T.mira + .3, W('mira', 6))) * 1.02), 0), 200, 160, 'LÁMINA', CY);
    if (t > W('mira', 4)) pill(t, W('mira', 4), 540, 1180, 'CIENTOS DE PIEZAS', OR);
    if (t > W('mira', 12)) pill(t, W('mira', 12), 540, 1280, 'HAY QUE PEGARLAS', CY); }
  else if (k === 'punto') { tag(t, W('punto', 7), EU.localToWorld(P(7, 30, 0)), 150, 120, 'COBRE', OR);
    tag(t, W('punto', 12), P(50, 6, 30), 130, 170, 'LÁMINA', CY);
    if (t > W('punto', 3)) pill(t, W('punto', 3), 540, 1180, 'SOLDADURA DE PUNTO', CY);
    if (t > W('punto', 16)) { bolt(t, P(0, 50), P(0, -44), seg(t, W('punto', 16), W('punto', 16) + .15)); pill(t, W('punto', 16.5), 540, 1290, '¡CORRIENTAZO!', OR); } }
  else if (k === 'calor') { if (t > W('calor', 9)) pill(t, W('calor', 9), 540, 1180, '≈ 1,500 °C', OR);
    tag(t, W('calor', 12), P(9, 3, 0), -200, 200, 'PUNTITO', t > W('calor', 14) ? CY : OR);
    if (t > W('calor', 14)) pill(t, W('calor', 14), 540, 1290, 'QUEDA PEGADA', CY); }
  else if (k === 'rapido') { if (t > W('rapido', 2)) pill(t, W('rapido', 2), 540, 1180, '< 1 SEGUNDO', OR);
    writeOn(`${MARKN(t)} PUNTOS`, 540, 1300, 48, CY, 1, 'center'); }
  else if (k === 'robots') { tag(t, W('robots', 4), ROB[0].S.localToWorld(P(0, 90, 0)), -150, -170, 'ROBOT', OR);
    if (t > W('robots', 10)) pill(t, W('robots', 10), 540, 1180, 'DÍA Y NOCHE', CY); }
  else if (k === 'cuantos') { if (t > W('cuantos', 3)) { const n = Math.round(lerp(0, 3000, eo(seg(t, W('cuantos', 3), W('cuantos', 6)))));
      pill(t, W('cuantos', 3), 540, 1180, t > W('cuantos', 8) ? '3,000 – 5,000 PUNTOS' : fmt(n) + ' PUNTOS', CY); } }
  else if (k === 'choque') { if (t > W('choque', 4)) tag(t, W('choque', 4), CAR.localToWorld(DOTP.find(p => p.z > 0 && p.y > 120).clone()), 120, -200, 'PUNTITOS', CY);
    if (t > W('choque', 8)) pill(t, W('choque', 8), 540, 1180, 'AGUANTAN TODO', OR); }
  else { tag(t, W('cierre', 2), P(-10, 58, 86), 170, 230, 'BUSCA AQUÍ', CY);
    if (t > W('cierre', 9)) pill(t, W('cierre', 9), 540, 1160, '¿CUÁNTOS ENCONTRASTE?', OR);
    if (t > W('cierre', 11)) pill(t, W('cierre', 11), 540, 1260, 'COMENTA · ESTAMOS ACTIVOS', CY); }
}
const MARKN = t => 1 + clamp(Math.floor((t - T.rapido - .2) / .62 - .35) + 1, 0, SPOTX.length - 1);

start({ subStyle: 'top', keys: ['carro', 'soldaduras', 'persona', 'carrocería', 'piezas', 'lámina', 'punto', 'electrodos', 'cobre', 'corrientazo', 'derrite', 'puntito', 'pegada', 'segundo', 'robots', 'noche', 'puntos', 'chocas', 'puntitos', 'puerta', 'comenta'],
  camKeys, setScene, overlay, shake: t => shake(t, impact()) * 3 });
