/* 15 minutos al día · pizarra story */
const step = (t, k, kind, h = 40) => plateL(160, 920, 1150, 1) + (kind === 'messy' ? messy(160, 920, 1150, D(t, T[k] + .3, 1)) : beadSide(160, 920, 1150, D(t, T[k] + .3, 1.2), h));
const clock = (x, y, p, t) => dr(`M${x + 150} ${y} a150 150 0 1 0 -300 0 a150 150 0 1 0 300 0`, p, MK, 11) + (p >= 1 ? `<path d="M${x} ${y} L${x} ${y - 110}" stroke="${MK}" stroke-width="10" stroke-linecap="round"/><path d="M${x} ${y} L${x + 90 * Math.sin(t * 2)} ${y - 90 * Math.cos(t * 2)}" stroke="${RDm}" stroke-width="8" stroke-linecap="round"/>` : '');
const STORY = {
  hook: { l: ['15 MINUTOS AL DÍA', 'DURANTE UN AÑO'], box: ['MIRA LO QUE PASA', 'mira', RDm], boxY: 1400, art: t => clock(540, 930, 1, t) },
  semana1: { l: ['SEMANA 1'], size: 140, box: ['TE FRUSTRAS. NORMAL.', 'normal', BLm], art: (t, k) => step(t, k, 'messy') + face(540, 820, D(t, at(k, 'frustras'), .5), true) },
  semana1_b: { l: ['PERO VUELVES', 'AL OTRO DÍA'], box: ['SIN EXCUSAS', 'excusas', RDm], art: (t, k) => clock(540, 900, D(t, T[k] + .2, .6), t) },
  mes1: { l: ['MES 1'], size: 140, box: ['LÍNEAS RECTAS', 'rectas', MK], art: (t, k) => step(t, k, 'bead', 18) + check(540, 820, D(t, at(k, 'primera'), .3)) },
  mes3: { l: ['MES 3'], size: 140, box: ['YA LEES EL CHARCO', 'charco', BLm], art: (t, k) => step(t, k, 'bead', 30) + eye(540, 820, D(t, at(k, 'charco'), .5)) },
  mes6: { l: ['MES 6'], size: 140, box: ['¿CÓMO LO HACES?', 'haces', GRm],
    art: (t, k) => dr('M200 1150 L880 1150 M540 1150 L540 760', D(t, at(k, 'juntas'), .6), MK, 14) + beadSide(200, 530, 1150, D(t, at(k, 'solape'), 1), 30) + beadSide(550, 880, 1150, D(t, at(k, 'solape') + .5, 1), 30) },
  ano1: { l: ['1 AÑO'], size: 150, box: ['LA MANO YA SABE', 'mano', GRm], art: (t, k) => step(t, k, 'bead', 46) + check(540, 820, D(t, at(k, 'limpios'), .4), 1.4) },
  secreto: { l: ['NO FUE TALENTO'], box: ['SIN SALTARTE UNO', 'saltarte', RDm],
    art: (t, k) => Array.from({ length: 28 }, (_, i) => check(170 + (i % 7) * 125, 760 + Math.floor(i / 7) * 120, D(t, at(k, 'minutos') + i * .05, .15), .45)).join('') },
  verdad: { l: ['2 HORAS UN SÁBADO', 'Y NADA EN UN MES'], box: ['SE QUEDA IGUAL', 'igual', RDm],
    art: (t, k) => dr('M200 1150 L880 1150 M200 1150 L200 760', 1, MK, 8) + dr('M200 1100 L320 900 L360 1100 L880 1100', D(t, at(k, 'sabado'), 1), RDm, 10) + hw(330, 860, '2 HORAS', 44, D(t, at(k, 'horas'), .3), RDm) },
  verdad_b: { l: ['CORTAS', 'Y SEGUIDAS'], box: ['ASÍ APRENDE LA MANO', 'aprende', GRm],
    art: (t, k) => dr('M200 1150 L880 1150 M200 1150 L200 760', 1, MK, 8) + dr('M200 1120 L300 1080 L400 1030 L500 970 L600 910 L700 850 L800 790 L880 760', D(t, at(k, 'cortas'), 1.4), GRm, 10) },
  final: { l: ['LA CONSTANCIA', 'LE GANA AL TALENTO'], box: ['SIEMPRE', 'siempre', RDm], art: t => welder(540, 1240, 1.05, t, 'happy', 0) },
  cierre: { l: ['COMENTA "YO"', 'SI EMPIEZAS HOY'], box: ['COMENTA "GUÍA"', 'guia', RDm], art: (t, k) => box(540, 900, 'YO', pop(t, at(k, 'yo')), BLm, 160, -4) },
};
