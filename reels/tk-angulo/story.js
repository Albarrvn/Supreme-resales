/* El ángulo del electrodo · pizarra story */
// plate + rod at angle a (deg from vertical, + leans toward travel) + angle label
const ang = (t, p, a, label, y = 1100) => plateL(160, 920, y, 1) + dr(`M540 ${y} L540 ${y - 330}`, p, '#9AA3AB', 5) + rod(540, y - 5, a, 300, p) + hw(700, y - 330, label, 70, p, RDm);
const STORY = {
  hook: { l: ['¿TU CORDÓN TIENE', 'ESCORIA ATRAPADA?'], box: ['MIRA EL ÁNGULO', 'angulo', RDm], art: t => section(540, 950, 1, PORES, 1) },
  dos: { hits: ['trabajo', 'avance'], l: ['2 ÁNGULOS,', 'NO UNO'], art: (t, k) => pills(t, [['TRABAJO', at(k, 'trabajo')], ['AVANCE', at(k, 'avance')]], 800, 200) },
  trabajo: { l: ['ÁNGULO', 'DE TRABAJO'], box: ['PLANA: 90°', 'noventa', BLm], art: (t, k) => ang(t, D(t, at(k, 'plana'), .5), 0, '90°') },
  trabajo_b: { l: ['JUNTA EN T'], size: 130, box: ['45°', 'cuarenta', GRm],
    art: (t, k) => dr('M160 1150 L920 1150 M540 1150 L540 760', 1, MK, 14) + rod(560, 1130, 45, 300, D(t, at(k, 'cuarenta'), .4)) + arrow(420, 1060, 520, 1130, D(t, at(k, 'piezas'), .3), RDm) + arrow(650, 1010, 560, 1110, D(t, at(k, 'piezas'), .3), RDm) },
  avance: { l: ['ÁNGULO', 'DE AVANCE'], box: ['10° A 15°', 'quince', RDm], art: (t, k) => ang(t, D(t, at(k, 'inclina'), .5), 15, '15°') + arrow(620, 1200, 860, 1200, D(t, at(k, 'caminas'), .4), MK) },
  avance_b: { l: ['ESO SE LLAMA', 'ARRASTRAR'], box: ['¿ESCORIA? ARRASTRA', 'arrastra', GRm],
    art: (t, k) => { const q = D(t, T[k] + .3, 2.5); return plateL(160, 920, 1100, 1) + beadSide(160, mix(180, 880, q), 1100, 1, 40) + rod(mix(180, 880, q) + 10, 1095, 15, 280, 1); } },
  error: { l: ['MUY DERECHO'], size: 120, box: ['ESCORIA ATRAPADA', 'atrapada', RDm], art: (t, k) => ang(t, 1, 0, '0°') + xmark(780, 900, D(t, at(k, 'atrapada'), .3)) },
  error_b: { l: ['MUY ACOSTADO'], size: 120, box: ['NO PENETRA', 'penetra', RDm], art: (t, k) => ang(t, 1, 65, '65°') + xmark(780, 900, D(t, at(k, 'penetra'), .3)) },
  truco: { l: ['TRUCO:', 'ENSAYA APAGADO'], box: ['SIENTE LA POSICIÓN', 'siente', BLm], art: t => welder(540, 1240, 1.05, t, 'happy', 1) },
  final: { l: ['OTRO ÁNGULO,', 'OTRO CORDÓN'], box: ['MISMA MÁQUINA', 'misma', GRm], art: (t, k) => plateL(160, 920, 1100, 1) + beadSide(160, 920, 1100, D(t, T[k] + .3, 1.5), 40) + check(540, 860, D(t, at(k, 'cordon'), .4), 1.3) },
  cierre: { l: ['¿ARRASTRAS', 'O EMPUJAS?'], box: ['COMENTA "GUÍA"', 'guia', RDm], art: (t, k) => pills(t, [['ARRASTRO', at(k, 'arrastras')], ['EMPUJO', at(k, 'empujas')]], 760, 200) },
};
