/* 6011 vs 7018 · pizarra story */
const two = p => rod(330, 1150, -8, 360, p, BLm) + rod(750, 1150, 8, 360, p, RDm) + hw(330, 1250, '6011', 90, p, BLm) + hw(750, 1250, '7018', 90, p, RDm);
const STORY = {
  hook: { l: ['6011', 'VS 7018'], size: 170, box: ['¿QUIÉN GANA?', 'resolvemos', RDm], art: t => two(1) + hw(540, 1000, 'VS', 110, 1, MK) },
  numero: { l: ['2 PRIMEROS', '= LA FUERZA'], box: ['60 MIL VS 70 MIL PSI', 'setenta', BLm], art: (t, k) => hw(330, 1050, '60', 240, D(t, at(k, 'sesenta'), .4), BLm) + hw(750, 1050, '70', 240, D(t, at(k, 'setenta'), .4), RDm) },
  once: { l: ['6011:', 'ENTRA PROFUNDO'], box: ['MUERDE LO SUCIO', 'sucio', BLm], art: (t, k) => plateL(160, 920, 1100, 1) + dr('M400 1100 Q540 1340 680 1100', D(t, at(k, 'profundo'), .5), RDm, 12) + arrow(540, 880, 540, 1070, D(t, at(k, 'entra'), .4), RDm) },
  once_b: { l: ['TODA POSICIÓN,', 'CORDÓN FEO'], box: ['MUCHA CHISPA', 'chispa', RDm], art: (t, k) => plateL(160, 920, 1100, 1) + messy(160, 920, 1100, D(t, T[k] + .3, 2)) + spark(700, 1040, t, 1.3) },
  dieciocho: { l: ['7018:', 'EL FINO'], size: 130, box: ['LISO Y FUERTE', 'fuerte', GRm], art: (t, k) => plateL(160, 920, 1100, 1) + beadSide(160, 920, 1100, D(t, T[k] + .3, 1.5), 40) + check(540, 860, D(t, at(k, 'bonito'), .3), 1.3) },
  dieciocho_b: { l: ['EL DE', 'CERTIFICARTE'], box: ['HUMEDAD = POROS', 'poros', RDm], art: (t, k) => section(540, 950, 1, PORES, D(t, at(k, 'poros'), .6)) },
  horno: { l: ['VA EN', 'HORNO'], size: 130, box: ['METAL LIMPIO', 'limpio', BLm], art: (t, k) => { const p = D(t, T[k] + .2, .6); return dr('M300 780 L780 780 L780 1250 L300 1250 Z M340 850 L740 850 L740 1180 L340 1180 Z', p, MK, 11) + [960, 1040, 1120].map(y => rod(380, y, 90, 320, p, RDm)).join('') + wave(360, 720, 900, 12, t, RDm); } },
  gana: { l: ['¿QUIÉN', 'GANA?'], size: 130, box: ['NINGUNO', 'ninguno', RDm], art: (t, k) => two(1) + hw(540, 1000, '=', 150, D(t, at(k, 'ninguno'), .3), MK) },
  regla: { l: ['LA REGLA'], size: 130, art: (t, k) => bullets(t, k, [['SUCIO = 6011', 'sucio'], ['BONITO = 7018', 'verse']], 760, 220, 76, 'v') },
  combo: { l: ['RAÍZ 6011,', 'RELLENO 7018'], box: ['LOS DOS', 'dos', GRm], art: (t, k) => dr('M200 880 L480 1250 L600 1250 L880 880', 1, MK, 12) + (t > at(k, 'raiz') ? `<path d="M480 1250 L600 1250 L575 1195 L505 1195 Z" fill="${BLm}"/>` : '') + (t > at(k, 'relleno') ? `<path d="M505 1195 L575 1195 L700 1030 L380 1030 Z" fill="${RDm}" opacity=".85"/>` : '') },
  cierre: { l: ['¿6011', 'O 7018?'], size: 150, box: ['COMENTA "GUÍA"', 'guia', RDm], art: (t, k) => pills(t, [['6011', at(k, 'once')], ['7018', at(k, 'dieciocho')]], 800, 200) },
};
