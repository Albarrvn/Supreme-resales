/* El cordón feo es tu maestro · pizarra story */
const bead = (t, k, kind) => { const p = D(t, T[k] + .2, 1); return plateL(160, 920, 1150, 1) + (kind === 'flaco' ? beadSide(160, 920, 1150, p, 14) : kind === 'gordo' ? dr('M200 1150 Q200 1010 540 1000 Q880 1010 880 1150', p, MK, 9, '#F5C8CB') : beadSide(160, 920, 1150, p, 40)); };
const STORY = {
  hook: { l: ['ESE CORDÓN FEO', 'ES TU MAESTRO'], box: ['EL MEJOR QUE VAS A TENER', 'mejor', RDm], boxY: 1400,
    art: t => plateL(160, 920, 1050, 1) + messy(160, 920, 1050, 1) + ring(540, 960, 330, Math.min(1, t / .8)) },
  intro: { l: ['CADA DEFECTO', 'TE DICE ALGO'], box: ['APRENDE A LEERLO', 'leerlo', BLm],
    art: (t, k) => plateL(160, 920, 1100, 1) + messy(160, 920, 1100, 1) + [280, 540, 800].map((x, i) => hw(x, 800, '?', 130, D(t, at(k, 'defecto') + i * .25, .3), RDm)).join('') },
  intro_b: { l: ['¿CUÁL TE SALE', 'A TI?'], art: (t, k) => pills(t, [['HUEQUITOS', at(k, 'mira') + .2], ['FLACO', at(k, 'mira') + .5], ['GORDO', at(k, 'mira') + .8], ['ZANJA', at(k, 'mira') + 1.1]], 680, 165) },
  poros: { l: ['HUEQUITOS'], size: 120, box: ['LIMPIA + ARCO CORTO', 'acorta', GRm],
    art: (t, k) => bullets(t, k, [['PIEZA SUCIA', 'sucia'], ['ELECTRODO HÚMEDO', 'humedo'], ['ARCO MUY LARGO', 'largo']], 600, 120, 54, 'x') + plateL(160, 920, 1180, 1) + beadSide(160, 920, 1180, 1, 46) + poresOn(160, 920, 1180, D(t, at(k, 'huequitos'), 1)) },
  flaco: { l: ['FLACO COMO HILO'], box: ['MÁS DESPACIO', 'baja', GRm],
    art: (t, k) => bead(t, k, 'flaco') + arrow(200, 900, 880, 900, D(t, at(k, 'rapido'), .3), RDm, 10) + hw(540, 820, 'MUY RÁPIDO', 64, D(t, at(k, 'rapido'), .4), RDm) },
  gordo: { l: ['ALTO Y REDONDO'], box: ['SÚBELE AMPERAJE', 'subele', GRm],
    art: (t, k) => bead(t, k, 'gordo') + hw(540, 820, 'POCO AMPERAJE', 64, D(t, at(k, 'poco'), .4), RDm) },
  zanja: { l: ['ZANJA AL LADO'], box: ['BAJA AMPERAJE + ÁNGULO', 'bajale', GRm],
    art: (t, k) => bead(t, k) + dr('M220 1150 Q540 1185 860 1150', D(t, at(k, 'zanja'), .5), RDm, 12) + ring(800, 1160, 90, D(t, at(k, 'zanja') + .3, .4)) + hw(540, 820, 'MUCHO AMPERAJE', 64, D(t, at(k, 'mucho'), .4), RDm) },
  escoria: { l: ['ESCORIA ADENTRO'], box: ['PICA Y CEPILLA', 'pica', GRm],
    art: (t, k) => section(540, 1000, D(t, T[k] + .2, .8), [], 0) + [[-60, -40], [50, 10], [-10, 70]].map(([x, y], i) => `<path d="M${540 + x - 22} ${1000 + y} l22 -18 l24 14 l-8 22 l-28 4 Z" fill="${MK}" opacity="${D(t, at(k, 'escoria') + i * .2, .2)}"/>`).join('') + hw(540, 1230, 'NO LIMPIASTE ENTRE PASADAS', 46, D(t, at(k, 'limpiaste'), .6), RDm) },
  final: { l: ['NO ES UN', 'FRACASO'], box: ['TE DICE QUÉ CAMBIAR', 'cambiar', BLm],
    art: (t, k) => t < at(k, 'diciendote') ? face(540, 880, D(t, T[k] + .2, .6), true) : face(540, 880, 1) },
  final_b: { l: ['TODOS LOS BUENOS', 'PASARON POR AHÍ'], box: ['NO SE RINDIERON', 'rindieron', GRm], art: t => welder(540, 1240, 1.05, t, 'happy', 0) },
  cierre: { l: ['¿QUÉ DEFECTO', 'TE SALE MÁS?'], box: ['COMENTA "GUÍA"', 'guia', RDm],
    art: (t, k) => pills(t, [['HUEQUITOS', T[k] + .4], ['FLACO', T[k] + .6], ['GORDO', T[k] + .8], ['ZANJA', T[k] + 1]], 660, 150) },
};
