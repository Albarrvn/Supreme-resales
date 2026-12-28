/* ¿Un robot te quita el trabajo? · pizarra story */
const robot = (x, y, s, p, t) => `<g transform="translate(${x} ${y}) scale(${s})">` + dr('M-110 -260 L110 -260 L110 -90 L-110 -90 Z', p, MK, 11) + dr('M-60 -90 L-60 0 M60 -90 L60 0 M-150 0 L150 0 M0 -260 L0 -320', p, MK, 11) + (p >= 1 ? `<circle cx="-45" cy="-180" r="22" fill="${BLm}"/><circle cx="45" cy="-180" r="22" fill="${BLm}"/><circle cx="0" cy="-332" r="15" fill="${RDm}"/>` : '') + dr(`M110 -170 L230 ${-120 + 20 * Math.sin(t * 4)} L300 -60`, p, MK, 13) + '</g>';
const STORY = {
  hook: { l: ['¿UN ROBOT TE QUITA', 'EL TRABAJO?'], box: ['MIRA ESTO', 'mira', RDm], art: t => robot(470, 1250, 1.2, 1, t) + spark(830, 1178, t, 1.2) },
  fabrica: { l: ['EN LA FÁBRICA:', 'EL ROBOT GANA'], box: ['MILES IGUALES', 'miles', BLm], art: t => robot(330, 1250, 1, 1, t) + spark(630, 1190, t, 1) + [0, 1, 2].map(i => `<rect x="${600 + ((t * 120 + i * 140) % 420)}" y="1190" width="90" height="60" fill="none" stroke="${MK}" stroke-width="8"/>`).join('') + dr('M150 1250 L960 1250', 1, MK, 10) },
  pero: { l: ['PERO NECESITA', 'LO MISMO'], box: ['UNA Y OTRA VEZ', 'vez', RDm], art: t => robot(540, 1250, 1.1, 1, t) },
  campo: { l: ['AFUERA', 'ES OTRO CUENTO'], box: ['PUENTE, TUBO, BARCO', 'barco', BLm], art: (t, k) => dr('M140 1050 Q540 720 940 1050 M140 1050 L940 1050', D(t, at(k, 'puente'), .6), MK, 11) + dr('M160 1200 L920 1200 M160 1270 L920 1270', D(t, at(k, 'tuberia'), .5), MK, 10) },
  campo_b: { l: ['CADA JUNTA', 'ES DISTINTA'], box: ['EL ROBOT NO LLEGA', 'llega', RDm], art: (t, k) => wind(t, k, 760) + welder(540, 1270, 1, t, 'happy', 1) },
  mofle: { l: ['¿UN ROBOT', 'DEBAJO DEL CARRO?'], box: ['¡NI LOCO!', 'bayamon', RDm], art: (t, k) => { const p = D(t, T[k] + .2, .6); return dr('M180 1050 L300 930 L700 930 L860 1050 L920 1050 L920 1150 L160 1150 L160 1050 Z', p, MK, 11) + ring(330, 1160, 55, p, MK) + ring(750, 1160, 55, p, MK) + xmark(540, 820, D(t, at(k, 'bayamon'), .3), 1.3); } },
  falta: { l: ['VAN A FALTAR', 'SOLDADORES'], box: ['CIENTOS DE MILES', 'cientos', GRm], art: (t, k) => Array.from({ length: 8 }, (_, i) => face(255 + (i % 4) * 190, 880 + Math.floor(i / 4) * 230, D(t, at(k, 'faltar') + i * .1, .3))).join('') },
  quien: { l: ['¿QUIÉN LO', 'ARREGLA?'], box: ['UN SOLDADOR QUE SABE', 'sabe', GRm], art: t => robot(350, 1250, .85, 1, t) + welder(700, 1270, .9, t, 'happy', 0) },
  consejo: { l: ['NO LE TENGAS', 'MIEDO AL ROBOT'], box: ['SIGUE APRENDIENDO', 'aprender', BLm], art: t => welder(540, 1240, 1.05, t, 'happy', 1) },
  final: { l: ['NO COMPITE.', 'LA MANEJA.'], box: ['TÚ MANDAS', 'maneja', RDm], art: (t, k) => robot(470, 1250, 1.1, 1, t) + check(830, 820, D(t, at(k, 'maneja'), .3), 1.3) },
  cierre: { l: ['¿TE PUEDE', 'REEMPLAZAR?'], box: ['COMENTA "GUÍA"', 'guia', RDm], art: (t, k) => pills(t, [['SÍ', at(k, 'si')], ['NO', at(k, 'no')]], 760, 200) },
};
