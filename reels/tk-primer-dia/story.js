/* Tu primer día en el taller · pizarra story */
const broom = (x, y, p) => dr(`M${x} ${y - 300} L${x} ${y} M${x - 90} ${y} L${x + 90} ${y} L${x + 70} ${y + 90} L${x - 70} ${y + 90} Z`, p, MK, 10) + (p >= 1 ? [-50, -20, 10, 40].map(d => `<path d="M${x + d} ${y + 10} l${d / 5} 70" stroke="${MK}" stroke-width="5"/>`).join('') : '');
const tape = (x, y, p) => dr(`M${x - 300} ${y} L${x + 300} ${y} L${x + 300} ${y + 80} L${x - 300} ${y + 80} Z`, p, MK, 8, '#FFE066') + (p >= 1 ? Array.from({ length: 13 }, (_, i) => `<path d="M${x - 280 + i * 47} ${y} l0 ${i % 2 ? 24 : 44}" stroke="${MK}" stroke-width="5"/>`).join('') : '');
const STORY = {
  hook: { l: ['TU PRIMER DÍA', 'NO VAS A SOLDAR'], box: ['VAS A HACER ESTO', 'esto', RDm], boxY: 1400,
    art: t => welder(540, 1230, 1.05, t, 'scared', 0) + redX(540, 900, 230, 1) },
  limpiar: { hits: ['barrer', 'recoger', 'escoria'], l: ['A BARRER', 'Y RECOGER'], box: ['Y MUCHOS SE OFENDEN', 'ofende', RDm],
    art: (t, k) => broom(540, 1050, D(t, T[k] + .1, .6)) + [[300, 1180], [420, 1200], [700, 1190], [800, 1170]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${12 * pop(t, at(k, 'escoria') + i * .1)}" fill="${MK}"/>`).join('') },
  esmerilar: { l: ['A ESMERILAR', 'PIEZAS'], box: ['HORAS BISELANDO', 'horas', BLm],
    art: (t, k) => plateL(160, 920, 1100, 1) + dr('M420 1100 L540 1000 L660 1100', D(t, at(k, 'biselando'), .5), RDm, 10) + dr('M300 900 a110 60 0 1 0 220 0 a110 60 0 1 0 -220 0 M520 900 L760 900', D(t, T[k] + .2, .6), MK, 10) + (t > at(k, 'esmerilar') ? spark(410, 980, t, .6) : '') },
  cargar: { hits: ['vigas', 'material', 'almacen'], l: ['A CARGAR', 'MATERIAL'],
    art: (t, k) => bullets(t, k, [['VIGAS', 'vigas'], ['BUSCAR MATERIAL', 'material'], ['ACOMODAR EL ALMACÉN', 'almacen']], 720, 200, 72, 'v') },
  medir: { l: ['A MEDIR', 'Y MARCAR'], box: ['NI EL MEJOR CORDÓN LO ARREGLA', 'arregla', RDm],
    art: (t, k) => tape(540, 820, D(t, T[k] + .1, .6)) + plateL(160, 920, 1100, 1) + dr('M540 1060 L540 1200', D(t, at(k, 'mal'), .3), RDm, 8) + hw(540, 1010, 'MAL MEDIDO', 50, D(t, at(k, 'mal'), .4), RDm) },
  mirar: { l: ['EL SECRETO:', 'MIRA A LOS VIEJOS'], box: ['MIENTRAS TRABAJAS', 'mientras', BLm], art: (t, k) => eye(330, 800, D(t, at(k, 'mira'), .5)) + welder(740, 1240, .95, t, 'smug', 1) + arrow(450, 820, 600, 920, D(t, at(k, 'viejos'), .3), MK, 9) },
  mirar_b: { hits: ['paran', 'limpian', 'revisan'], l: ['LO QUE NINGÚN', 'VIDEO TE ENSEÑA'],
    art: (t, k) => bullets(t, k, [['CÓMO SE PARAN', 'paran'], ['CÓMO LIMPIAN', 'limpian'], ['CÓMO REVISAN', 'revisan']], 720, 200, 72, 'v') },
  preguntar: { l: ['Y PREGUNTA'], size: 130, box: ['APRENDES EL DOBLE', 'doble', GRm],
    art: (t, k) => `<g transform="translate(540 900) scale(${pop(t, at(k, 'pregunta'))})">${hw(0, 110, '?', 320, 1, BLm)}</g>` + hw(540, 1140, 'CON RESPETO', 60, D(t, at(k, 'respeto'), .5)) },
  subir: { l: ['BIEN LO PEQUEÑO =', 'TE DAN LO GRANDE'], box: ['ASÍ SE SUBE', 'sube', GRm],
    art: (t, k) => [0, 1, 2, 3].map(i => dr(`M${200 + i * 170} ${1200 - i * 110} L${370 + i * 170} ${1200 - i * 110} L${370 + i * 170} ${1310} L${200 + i * 170} 1310`, D(t, T[k] + .3 + i * .3, .3), MK, 9)).join('') + `<g transform="translate(${mix(280, 790, lin(t, T[k] + .3, at(k, 'grande')))} ${mix(1170, 840, lin(t, T[k] + .3, at(k, 'grande')))})"><circle r="40" fill="${RDm}"/></g>` },
  subir_b: { l: ['NADIE NACE', 'SABIENDO SOLDAR'], box: ['ESE SE QUEDA', 'queda', RDm],
    art: (t, k) => bullets(t, k, [['LLEGA TEMPRANO', 'temprano'], ['ESCUCHA', 'escucha'], ['NO SE QUEJA', 'queja']], 700, 170, 64, 'v') },
  cierre: { l: ['¿QUÉ TE PUSIERON', 'A HACER TÚ?'], box: ['COMENTA "GUÍA"', 'guia', RDm],
    art: (t, k) => pills(t, [['BARRER', T[k] + .4], ['ESMERILAR', T[k] + .6], ['CARGAR', T[k] + .8], ['MEDIR', T[k] + 1]], 660, 150) },
};
