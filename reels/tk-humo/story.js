/* Ese humo te pasa factura · pizarra story */
// rising smoke curls
const smoke = (x, y, t, p = 1, col = '#8A9097') => p <= 0 ? '' : [-50, 0, 50].map((dx, i) => { let d = ''; for (let j = 0; j <= 20; j++) { const yy = y - j * 18, xx = x + dx + Math.sin(j * .5 - t * 3 + i) * (10 + j * 1.5); d += (j ? 'L' : 'M') + xx + ' ' + yy; }
  return `<path d="${d}" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round" opacity="${.6 * p}"/>`; }).join('');
const lungs = (x, y, p) => dr(`M${x - 20} ${y - 200} L${x - 20} ${y - 80} Q${x - 60} ${y - 120} ${x - 120} ${y - 100} Q${x - 220} ${y - 40} ${x - 200} ${y + 120} Q${x - 120} ${y + 160} ${x - 40} ${y + 100} Z M${x + 20} ${y - 200} L${x + 20} ${y - 80} Q${x + 60} ${y - 120} ${x + 120} ${y - 100} Q${x + 220} ${y - 40} ${x + 200} ${y + 120} Q${x + 120} ${y + 160} ${x + 40} ${y + 100} Z`, p, RDm, 10);
const dots = (x, y, t, a) => Array.from({ length: 12 }, (_, i) => { const q = pop(t, a + i * .08); return q > 0 ? `<circle cx="${x + (rnd(i) - .5) * 320}" cy="${y + (rnd(i + 5) - .5) * 200}" r="${8 * q}" fill="${MK}"/>` : ''; }).join('');
const resp = (x, y, p) => dr(`M${x - 150} ${y - 60} Q${x} ${y - 140} ${x + 150} ${y - 60} Q${x + 170} ${y + 60} ${x} ${y + 110} Q${x - 170} ${y + 60} ${x - 150} ${y - 60} Z M${x - 95} ${y + 40} a45 45 0 1 0 0.1 0 M${x + 95} ${y + 40} a45 45 0 1 0 0.1 0`, p, MK, 10);
const STORY = {
  hook: { l: ['ESE HUMO', 'TE LO ESTÁS COMIENDO'], box: ['TE VA A PASAR FACTURA', 'factura', RDm], art: t => welder(540, 1240, 1.05, t, 'happy', 1) + smoke(720, 1000, t) },
  que: { l: ['PARTÍCULAS', 'DE METAL'], box: ['A TUS PULMONES', 'pulmones', RDm], art: (t, k) => lungs(540, 950, D(t, at(k, 'pulmones') - .4, .8)) + dots(540, 950, t, at(k, 'particulas')) },
  peor: { hits: ['cabeza', 'mareo', 'tos'], l: ['LUGAR CERRADO', '= PEOR'], art: (t, k) => bullets(t, k, [['DOLOR DE CABEZA', 'cabeza'], ['MAREO', 'mareo'], ['TOS', 'tos']], 700, 190, 72, 'x') },
  galva: { l: ['¡OJO!', 'GALVANIZADO'], box: ['HUMO BLANCO', 'blanco', RDm], art: (t, k) => plateL(160, 920, 1100, 1) + smoke(540, 1080, t, D(t, at(k, 'humo'), .5), '#B9C2CA') + hw(540, 1220, 'ZINC', 60, D(t, at(k, 'recubrimiento'), .4)) },
  uno: { l: ['1. LA CABEZA', 'FUERA DEL HUMO'], box: ['NO ENCIMA DEL CHARCO', 'encima', RDm], art: (t, k) => smoke(540, 1150, t) + face(800, 860, D(t, T[k] + .2, .5)) + arrow(620, 860, 720, 860, D(t, at(k, 'fuera'), .3), GRm) },
  dos: { l: ['2. VENTILA'], size: 140, box: ['ABANICO DE LADO', 'abanico', BLm], art: (t, k) => smoke(400, 1150, t) + wind(t, D(t, at(k, 'abanico'), .5), 800) },
  tres: { l: ['3. RESPIRADOR', 'CON FILTRO'], box: ['NO LA DE PAPEL', 'papel', RDm], art: (t, k) => resp(540, 920, D(t, at(k, 'respirador'), .8)) + check(820, 780, D(t, at(k, 'filtro'), .3)) },
  cuatro: { l: ['4. QUÍTALE', 'LA CAPA'], box: ['Y SIEMPRE AFUERA', 'afuera', GRm], art: (t, k) => plateL(160, 920, 1100, 1) + spark(540, 1080, t, D(t, at(k, 'esmeril'), .2)) },
  verdad: { l: ['TUS PULMONES', 'NO SE CAMBIAN'], box: ['NI SE COMPRAN', 'compran', RDm], art: (t, k) => lungs(540, 950, D(t, T[k] + .2, .8)) },
  final: { l: ['30 AÑOS', 'DE OFICIO'], box: ['CUÍDATE DESDE HOY', 'hoy', GRm], art: t => welder(540, 1240, 1.05, t, 'happy', 0) },
  cierre: { l: ['¿USAS', 'RESPIRADOR?'], box: ['COMENTA "GUÍA"', 'guia', RDm], art: (t, k) => pills(t, [['SÍ', at(k, 'si')], ['NO', at(k, 'no')]], 760, 200) },
};
