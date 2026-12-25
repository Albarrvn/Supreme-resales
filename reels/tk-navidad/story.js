/* Feliz Navidad · pizarra story */
const tree = (x, y, p, t, a, s = 1) => { const Z = [[0, -420], [-120, -280], [-60, -280], [-190, -130], [-110, -130], [-260, 30], [260, 30], [110, -130], [190, -130], [60, -280], [120, -280], [0, -420]];
  const d = 'M' + Z.map(([u, v]) => `${x + u * s} ${y + v * s}`).join(' L');
  return dr(d, p, GRm, 12) + dr(`M${x - 40 * s} ${y + 30 * s} L${x - 40 * s} ${y + 120 * s} L${x + 40 * s} ${y + 120 * s} L${x + 40 * s} ${y + 30 * s}`, p, MK, 10)
    + weldDots([[-60, -200], [50, -170], [-120, -60], [0, -90], [120, -40], [-170, 0], [80, 0], [170, 10]].map(([u, v]) => [x + u * s, y + v * s]), t, a)
    + (t >= a + 1.4 ? `<g transform="translate(${x} ${y - 440 * s}) scale(${pop(t, a + 1.4) * s}) rotate(${t * 20})">${star(0, 0, 60, '#F2A900')}</g>` : ''); };
// gift box: body, lid, ribbon and bow
const gift = (x, y, p, s = 1) => dr(`M${x - 170 * s} ${y - 120 * s} L${x + 170 * s} ${y - 120 * s} L${x + 170 * s} ${y + 160 * s} L${x - 170 * s} ${y + 160 * s} Z M${x - 195 * s} ${y - 190 * s} L${x + 195 * s} ${y - 190 * s} L${x + 195 * s} ${y - 120 * s} L${x - 195 * s} ${y - 120 * s} Z`, p, MK, 11)
  + dr(`M${x} ${y - 190 * s} L${x} ${y + 160 * s} M${x} ${y - 190 * s} C${x - 120 * s} ${y - 320 * s} ${x - 170 * s} ${y - 200 * s} ${x} ${y - 190 * s} C${x + 120 * s} ${y - 320 * s} ${x + 170 * s} ${y - 200 * s} ${x} ${y - 190 * s}`, p * 1.3 - .3, RDm, 13);
const bigHeart = (x, y, p, r = 1) => dr(`M${x} ${y + 150 * r} C${x - 260 * r} ${y - 20 * r} ${x - 150 * r} ${y - 230 * r} ${x} ${y - 90 * r} C${x + 150 * r} ${y - 230 * r} ${x + 260 * r} ${y - 20 * r} ${x} ${y + 150 * r}`, p, RDm, 14);
const hearts = (t, a, n = 7) => Array.from({ length: n }, (_, i) => { const q = pop(t, a + i * .12); return q > 0 ? heart(170 + rnd(i) * 740, 1150 - ((t - a - i * .12) * 120 % 500), 30 * q, 1) : ''; }).join('');
const STORY = {
  hook: { l: ['¡FELIZ NAVIDAD!', 'ANTES DE LOS REGALOS'], box: ['ESCUCHA ESTO', 'escucha', RDm], art: t => gift(540, 980, 1) + hearts(t, 0, 5) },
  regalo: { l: ['EL MEJOR REGALO', 'DE ESTE AÑO'], box: ['NO VIENE EN UNA CAJA', 'caja', BLm], art: (t, k) => gift(540, 980, D(t, T[k] + .2, .8), .9) + xmark(540, 960, D(t, at(k, 'caja'), .4), 2.6) },
  oficio: { hits: ['economia', 'jefe', 'nadie'], l: ['UN OFICIO', 'NADIE TE LO QUITA'], art: (t, k) => bullets(t, k, [['NI LA ECONOMÍA', 'economia'], ['NI EL JEFE', 'jefe'], ['NI NADIE', 'nadie', -1]], 700, 190, 72, 'x') },
  manos: { l: ['TUS MANOS', 'VALEN'], size: 130, box: ['COSAS QUE DURAN AÑOS', 'duran', GRm], art: (t, k) => welder(540, 1240, 1.05, t, 'happy', 1) + spark(735, 1080, t, D(t, at(k, 'electrodo'), .2)) },
  familia: { l: ['ESA FAMILIA', 'EN LA MESA'], box: ['POR ELLOS TE LEVANTAS', 'levantas', RDm], art: (t, k) => bigHeart(540, 950, D(t, at(k, 'familia'), 1.2)) + hw(540, 960, 'POR ELLOS', 54, D(t, at(k, 'ellos'), .5)) },
  orgullo: { l: ['SIÉNTETE', 'ORGULLOSO'], size: 130, box: ['LO QUE HACES IMPORTA', 'importa', GRm], art: (t, k) => plateL(160, 920, 1100, 1) + beadSide(160, 920, 1100, D(t, T[k] + .3, 1.2), 40) + check(540, 860, D(t, at(k, 'orgulloso'), .4), 1.3) },
  gracias: { hits: ['like', 'comentario', 'compartida'], l: ['GRACIAS'], size: 160, art: (t, k) => pills(t, [['CADA LIKE', at(k, 'like')], ['CADA COMENTARIO', at(k, 'comentario')], ['CADA COMPARTIDA', at(k, 'compartida')]], 720, 190) },
  gracias_b: { l: ['SIN USTEDES', 'NO HAY PÁGINA'], box: ['FAMILIA SOLDADORA', 'soldadora', RDm], art: (t, k) => bigHeart(540, 950, D(t, T[k] + .2, 1.2)) },
  nuevo: { hits: ['videos', 'trucos', 'contenido'], l: ['EN 2027'], size: 150, art: (t, k) => pills(t, [['MÁS VIDEOS', at(k, 'videos')], ['MÁS TRUCOS', at(k, 'trucos')], ['MÁS CONTENIDO', at(k, 'contenido')]], 720, 190, GRm) },
  nuevo_b: { l: ['TÚ: LA PRÁCTICA', 'YO: EL CONOCIMIENTO'], box: ['TRATO HECHO', 'hecho', GRm], art: t => welder(540, 1240, 1.05, t, 'happy', 0) },
  final: { l: ['¡FELIZ NAVIDAD,', 'FAMILIA!'], box: ['COMAN Y DESCANSEN', 'coman', RDm], art: (t, k) => tree(540, 1130, D(t, T[k] + .1, 1), t, T[k] + .6, .9) },
  cierre: { l: ['¿QUÉ TE', 'REGALARON HOY?'], box: ['COMENTA "GUÍA"', 'guia', RDm], art: (t, k) => gift(540, 980, D(t, T[k] + .2, .8), .8) + hw(540, 1220, 'COMENTA', 70, D(t, at(k, 'comenta'), .5)) },
};
