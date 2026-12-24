/* Nochebuena · pizarra story */
// tree drawn like a welded zigzag, weld-dot lights, star on top
const tree = (x, y, p, t, a, s = 1) => { const Z = [[0, -420], [-120, -280], [-60, -280], [-190, -130], [-110, -130], [-260, 30], [260, 30], [110, -130], [190, -130], [60, -280], [120, -280], [0, -420]];
  const d = 'M' + Z.map(([u, v]) => `${x + u * s} ${y + v * s}`).join(' L');
  return dr(d, p, GRm, 12) + dr(`M${x - 40 * s} ${y + 30 * s} L${x - 40 * s} ${y + 120 * s} L${x + 40 * s} ${y + 120 * s} L${x + 40 * s} ${y + 30 * s}`, p, MK, 10)
    + weldDots([[-60, -200], [50, -170], [-120, -60], [0, -90], [120, -40], [-170, 0], [80, 0], [170, 10]].map(([u, v]) => [x + u * s, y + v * s]), t, a)
    + (t >= a + 1.4 ? `<g transform="translate(${x} ${y - 440 * s}) scale(${pop(t, a + 1.4) * s}) rotate(${t * 20})">${star(0, 0, 60, '#F2A900')}</g>` : ''); };
const bigHeart = (x, y, p, r = 1) => dr(`M${x} ${y + 150 * r} C${x - 260 * r} ${y - 20 * r} ${x - 150 * r} ${y - 230 * r} ${x} ${y - 90 * r} C${x + 150 * r} ${y - 230 * r} ${x + 260 * r} ${y - 20 * r} ${x} ${y + 150 * r}`, p, RDm, 14);
const hearts = (t, a, n = 7) => Array.from({ length: n }, (_, i) => { const q = pop(t, a + i * .12); return q > 0 ? heart(170 + rnd(i) * 740, 1150 - ((t - a - i * .12) * 120 % 500), 30 * q, 1) : ''; }).join('');
const STORY = {
  hook: { l: ['¿ESTÁS VIENDO ESTO', 'EN NOCHEBUENA?'], box: ['ESTO ES PARA TI', 'ti', RDm], art: t => tree(540, 1100, 1, t, 0) },
  ano: { l: ['ESTE AÑO', 'PRENDISTE EL ARCO'], box: ['NADIE TE MIRABA', 'mirando', MK], art: (t, k) => welder(540, 1240, 1.05, t, 'happy', 1) + spark(735, 1080, t, D(t, at(k, 'arco'), .2)) },
  dudas: { l: ['CORDÓN FEO', 'ELECTRODO PEGADO'], box: ['PENSASTE DEJARLO', 'dejarlo', BLm], art: (t, k) => plateL(160, 920, 1100, 1) + messy(160, 920, 1100, D(t, at(k, 'feo'), 1)) + face(540, 820, D(t, at(k, 'pego'), .5), true) },
  seguiste: { l: ['Y AUN ASÍ', 'VOLVISTE'], size: 130, box: ['ESO NO LO HACE CUALQUIERA', 'cualquiera', GRm], art: (t, k) => plateL(160, 920, 1100, 1) + beadSide(160, 920, 1100, D(t, at(k, 'volviste'), 1.4), 40) + check(540, 860, D(t, at(k, 'cualquiera') - .3, .4), 1.3) },
  patio: { hits: ['patio', 'prestada', 'miedo'], l: ['CON LO QUE', 'TENÍAS'], art: (t, k) => bullets(t, k, [['EN EL PATIO', 'patio'], ['MÁQUINA PRESTADA', 'prestada'], ['CON MIEDO', 'miedo']], 700, 190, 72, 'v') },
  gracias: { l: ['GRACIAS'], size: 160, art: (t, k) => pills(t, [['CADA LIKE', at(k, 'like')], ['CADA COMENTARIO', at(k, 'comentario')], ['CADA COMPARTIDA', at(k, 'compartiste')]], 720, 190) + hearts(t, at(k, 'like')) },
  gracias_b: { l: ['ESTA PÁGINA', 'CRECIÓ POR USTEDES'], box: ['DE CORAZÓN, GRACIAS', 'corazon', RDm], art: (t, k) => bigHeart(540, 950, D(t, at(k, 'crecio'), 1.2)) },
  navidad: { l: ['SUELTA LA CARETA', 'APAGA LA MÁQUINA'], box: ['ABRAZA A TU FAMILIA', 'familia', GRm], art: (t, k) => welder(540, 1240, 1.05, t, 'happy', 0) + hearts(t, at(k, 'abraza'), 5) },
  navidad_b: { l: ['EL TALLER', 'VA A ESTAR AHÍ'], box: ['ELLOS NO SIEMPRE', 'siempre', RDm], art: (t, k) => bigHeart(540, 950, 1, .9) + hw(540, 960, 'FAMILIA', 54, D(t, at(k, 'ellos'), .5), MK) },
  nuevo: { l: ['2027:', 'UNA SOLA META'], size: 120, box: ['MEJOR QUE EL ÚLTIMO', 'ultimo', RDm],
    art: (t, k) => plateL(160, 920, 820, 1) + messy(160, 920, 820, D(t, T[k] + .4, .8)) + arrow(540, 900, 540, 1010, D(t, at(k, 'proximo'), .4), RDm) + plateL(160, 920, 1150, 1) + beadSide(160, 920, 1150, D(t, at(k, 'proximo'), 1.2), 40) },
  nuevo_b: { hits: ['trabajo', 'salud', 'chavos'], l: ['UN AÑO', 'PRÓSPERO'], art: (t, k) => pills(t, [['MUCHO TRABAJO', at(k, 'trabajo')], ['SALUD', at(k, 'salud')], ['CHAVOS EN EL BOLSILLO', at(k, 'chavos')]], 720, 190, GRm) },
  final: { l: ['¡FELIZ NAVIDAD!', 'Y PRÓSPERO 2027'], box: ['FAMILIA SOLDADORA', 'soldadora', RDm], art: (t, k) => tree(540, 1130, D(t, T[k] + .1, 1), t, T[k] + .6, .9) },
  cierre: { l: ['¿DE DÓNDE ME VES', 'ESTA NOCHEBUENA?'], box: ['COMENTA', 'comenta', RDm],
    art: (t, k) => dr('M540 1120 C420 960 400 900 400 860 A140 140 0 1 1 680 860 C680 900 660 960 540 1120 Z M590 860 A50 50 0 1 0 490 860 A50 50 0 1 0 590 860', D(t, T[k] + .3, 1), RDm, 12) + hw(540, 1230, 'TE LEO A TODOS', 64, D(t, at(k, 'leo'), .5), MK) },
};
