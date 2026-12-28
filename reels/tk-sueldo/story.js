/* Cuánto gana un soldador · pizarra story */
const lad = (p, i) => dr('M330 1400 L330 740 M750 1400 L750 740', p, MK, 12) + [0, 1, 2, 3, 4].map(j => dr(`M330 ${1340 - j * 130} L750 ${1340 - j * 130}`, p, j === i ? RDm : MK, j === i ? 18 : 9)).join('') + (i >= 0 ? hw(850, 1360 - i * 130, String(i + 1), 70, 1, RDm) : '');
const money = (t, k, s, w) => hw(540, 680, s, 110, D(t, at(k, w), .4), GRm);
const STORY = {
  hook: { l: ['¿CUÁNTO GANA', 'UN SOLDADOR?'], box: ['¿Y EL ÚLTIMO?', 'ultimo', RDm], art: t => lad(1, -1) + hw(540, 680, '$ → $$$$', 120, 1, GRm) + hw(850, 830, '?', 90, 1, RDm) },
  ayudante: { l: ['1. AYUDANTE'], size: 120, box: ['CARGA Y APRENDE', 'aprendes', BLm], art: (t, k) => lad(1, 0) + money(t, k, '$15–18/HORA', 'quince') },
  estructural: { l: ['2. ESTRUCTURAL '], size: 110, box: ['VIVES DEL OFICIO', 'oficio', GRm], art: (t, k) => lad(1, 1) + money(t, k, '$20–30/HORA', 'veinte') },
  tuberia: { l: ['3. TUBERÍA'], size: 120, box: ['+ HORAS EXTRA', 'extra', RDm], art: (t, k) => lad(1, 2) + money(t, k, '$35–50/HORA', 'treinta') },
  inspector: { l: ['4. INSPECTOR', 'CWI'], box: ['REVISA A OTROS', 'revisando', BLm], art: (t, k) => lad(1, 3) + money(t, k, '$80K+/AÑO', 'ochenta') },
  saturacion: { l: ['5. SATURACIÓN'], size: 110, box: ['EN EL FONDO DEL MAR', 'mar', BLm], art: t => wave(140, 940, 720, 18, t, BLm) + wave(140, 940, 790, 18, t + 1, BLm) + welder(540, 1300, .95, t, 'happy', 1) },
  saturacion_b: { l: ['HASTA $200K', 'AL AÑO'], box: ['MUY PELIGROSO', 'peligrosos', RDm], art: (t, k) => lad(1, 4) + money(t, k, '$200,000', 'doscientos') },
  verdad: { l: ['NADIE SALTA', 'AL ÚLTIMO'], box: ['TODOS EMPEZARON ABAJO', 'empezaron', RDm], art: (t, k) => lad(1, 0) + xmark(880, 820, D(t, at(k, 'salta'), .3)) },
  escalera: { l: ['CADA CERTIFICADO', '= UN ESCALÓN'], box: ['MÁS DINERO', 'dinero', GRm], art: (t, k) => lad(1, Math.max(0, Math.min(4, Math.floor((t - T[k]) * 1.4)))) },
  final: { l: ['EL QUE SE', 'CERTIFICA, SUBE'], box: ['NO TE QUEDES', 'queda', RDm], art: (t, k) => lad(1, -1) + arrow(900, 1350, 900, 780, D(t, at(k, 'sube'), .5), GRm, 14) },
  cierre: { l: ['¿EN QUÉ ESCALÓN', 'ESTÁS TÚ?'], box: ['COMENTA "GUÍA"', 'guia', RDm], art: (t, k) => lad(1, -1) + [0, 1, 2, 3, 4].map(j => hw(850, 1360 - j * 130, String(j + 1), 70, D(t, T[k] + .3 + j * .2, .3), RDm)).join('') },
};
