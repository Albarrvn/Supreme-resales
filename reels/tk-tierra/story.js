/* La pinza de tierra · pizarra story */
const pinza = (x, y, p) => dr(`M${x} ${y} L${x + 150} ${y - 50} M${x} ${y} L${x + 150} ${y + 20}`, p, MK, 16) + dr(`M${x} ${y} L${x - 90} ${y} Q${x - 200} ${y} ${x - 220} ${y + 120} T${x - 420} ${y + 200}`, p, RDm, 10);
const pl = (p = 1) => plateL(160, 920, 1100, p);
const STORY = {
  hook: { l: ['¿CORDÓN MALO?', 'NO ES LA MÁQUINA'], box: ['ES ESTA PINZA', 'pinza', RDm], art: t => pl() + pinza(620, 1060, 1) + ring(700, 1060, 150, 1) },
  culpa: { l: ['SUBES AMPERAJE,', 'CAMBIAS ELECTRODO'], box: ['Y SIGUE IGUAL', 'igual', RDm], art: (t, k) => pl() + messy(160, 920, 1100, D(t, T[k] + .3, 1.5)) + face(540, 860, 1, 1) },
  que: { l: ['LA PINZA', 'DE TIERRA'], box: ['TIRADA DONDE CAE', 'cae', RDm], art: (t, k) => pinza(560, 1000, D(t, T[k] + .2, .8)) },
  circuito: { l: ['ES UN', 'CIRCUITO'], box: ['SI NO VUELVE, SUFRE', 'sufre', RDm], art: (t, k) => arrow(300, 820, 780, 820, D(t, at(k, 'electrodo'), .4), RDm) + arrow(780, 820, 780, 1200, D(t, at(k, 'pieza'), .4), RDm) + arrow(780, 1200, 300, 1200, D(t, at(k, 'vuelve'), .4), RDm) + arrow(300, 1200, 300, 820, D(t, at(k, 'vuelve') + .4, .4), RDm) + hw(540, 790, 'ELECTRODO', 50, D(t, at(k, 'electrodo'), .3)) + hw(620, 1030, 'PIEZA', 54, D(t, at(k, 'pieza'), .3)) + hw(540, 1270, 'TIERRA', 54, D(t, at(k, 'vuelve'), .3), RDm) },
  uno: { l: ['1. METAL', 'LIMPIO'], box: ['ÓXIDO NO CONDUCE', 'conducen', RDm], art: (t, k) => pl() + brush(420, 1000, D(t, at(k, 'limpio'), .5)) + pinza(680, 1060, 1) },
  uno_b: { l: ['MALA TIERRA', '= ARCO BRINCA'], box: ['SE PEGA', 'pega', RDm], art: (t, k) => pl() + messy(160, 920, 1100, D(t, T[k] + .3, 1.5)) + spark(600, 1040, t, 1.2) },
  dos: { l: ['2. CERCA', 'DE LA JUNTA'], box: ['NO AL OTRO LADO', 'lado', BLm], art: (t, k) => pl() + beadSide(200, 460, 1100, 1, 40) + pinza(600, 1060, D(t, at(k, 'cerca'), .5)) + check(540, 860, D(t, at(k, 'cerca') + .5, .3)) },
  tres: { l: ['3. SOPLO', 'MAGNÉTICO'], box: ['MUEVE LA TIERRA', 'mueve', RDm], art: (t, k) => pl() + rod(540, 1095, 0, 300, 1) + dr('M540 1095 Q620 1070 690 1100', 1, '#FF8C2A', 9) + arrow(560, 950, 760, 950, D(t, at(k, 'lado'), .4), RDm) },
  cuatro: { l: ['4. DIENTES', 'Y CABLE'], box: ['FLOJA = CALIENTA', 'calienta', RDm], art: (t, k) => pinza(560, 1050, 1) + wave(420, 760, 880, 14, t, RDm) + wave(420, 760, 940, 14, t + 1, RDm) },
  final: { l: ['LIMPIA, CERCA', 'Y APRETADA'], box: ['30 SEGUNDOS', 'treinta', GRm], art: (t, k) => bullets(t, k, [['LIMPIA', 'limpia'], ['CERCA', 'cerca'], ['APRETADA', 'apretada']], 760, 170, 80, 'v') },
  cierre: { l: ['¿DÓNDE PONES', 'LA TIERRA?'], box: ['COMENTA "GUÍA"', 'guia', RDm], art: t => pl() + pinza(620, 1060, 1) },
};
