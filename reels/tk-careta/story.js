/* Tu careta te miente · pizarra story */
const mask = (x, y, p, shade) => dr(`M${x - 220} ${y - 230} Q${x} ${y - 330} ${x + 220} ${y - 230} L${x + 230} ${y + 160} Q${x} ${y + 270} ${x - 230} ${y + 160} Z`, p, MK, 11, '#3A3F47') + (p >= 1 ? `<rect x="${x - 150}" y="${y - 120}" width="300" height="130" rx="16" fill="${shade}" stroke="${MK}" stroke-width="8"/>` : '');
const STORY = {
  hook: { l: ['¿NO VES EL CHARCO?', 'NO ERES TÚ'], box: ['ES TU CARETA', 'careta', RDm], boxY: 1400,
    art: t => mask(540, 950, 1, '#0B0B0B') + `<text x="540" y="935" font-size="90" fill="#555" text-anchor="middle">?</text>` },
  intro: { l: ['"NO TENGO PULSO"'], box: ['NO ESTÁ VIENDO NADA', 'nada', RDm], art: (t, k) => eye(540, 900, D(t, T[k] + .2, .5)) + xmark(540, 900, D(t, at(k, 'nada'), .3), 1.4) },
  tono: { l: ['1. EL TONO', 'DEL LENTE'], box: ['ELECTRODO: 10 A 12', 'doce', BLm],
    art: (t, k) => [['#6E7781', '9'], ['#454C55', '10'], ['#2A2F36', '11'], ['#111', '12']].map(([c, n], i) => `<g opacity="${D(t, at(k, 'oscuro') + i * .15, .2)}"><rect x="${170 + i * 190}" y="800" width="160" height="110" rx="12" fill="${c}" stroke="${MK}" stroke-width="7"/>${hw(250 + i * 190, 990, n, 60, 1)}</g>`).join('') + arrow(200, 1080, 880, 1080, D(t, at(k, 'amperaje'), .4), RDm, 9) + hw(540, 1160, 'MÁS AMPERAJE = MÁS OSCURO', 42, D(t, at(k, 'amperaje'), .5), RDm) },
  tono_b: { l: ['NI MUY OSCURO,', 'NI MUY CLARO'], box: ['QUE VEAS EL CHARCO CLARO', 'veas', GRm],
    art: (t, k) => mask(300, 1000, D(t, at(k, 'oscuro'), .4), '#050505') + xmark(300, 950, D(t, at(k, 'charco'), .3)) + mask(780, 1000, D(t, at(k, 'claro'), .4), '#B8D4E0') + xmark(780, 950, D(t, at(k, 'vista'), .3)) },
  sucio: { l: ['2. LENTE', 'SUCIO'], box: ['TODO BORROSO', 'borroso', RDm],
    art: (t, k) => mask(540, 1000, D(t, T[k] + .1, .5), '#2A2F36') + [[-90, -90], [-30, -60], [40, -100], [100, -70], [0, -40], [-110, -40]].map(([x, y], i) => `<circle cx="${540 + x}" cy="${1000 + y}" r="${10 * pop(t, at(k, 'chispas') + i * .1)}" fill="#C9A86A"/>`).join('') },
  sucio_b: { l: ['EL CUBRE LENTE', 'ES BARATO'], box: ['CÁMBIALO', 'cambialo', GRm], art: (t, k) => dr('M340 800 L740 800 L740 1000 L340 1000 Z', D(t, at(k, 'plastico'), .5), MK, 9) + arrow(540, 1040, 540, 1180, D(t, at(k, 'cambialo'), .3), GRm, 10) },
  angulo: { l: ['3. TU', 'CABEZA'], box: ['EL ELECTRODO TE TAPA', 'tapa', RDm],
    art: (t, k) => eye(250, 820, D(t, T[k] + .1, .4)) + arrow(330, 860, 520, 1060, D(t, at(k, 'lado'), .4), RDm, 9) + rod(600, 1100, 35, 280, 1) + puddle(640, 1120, 60) },
  angulo_b: { l: ['DE FRENTE,', 'DETRÁS DEL ARCO'], box: ['MIRA EL CHARCO', 'charco', GRm],
    art: (t, k) => eye(540, 760, D(t, T[k] + .1, .4)) + arrow(540, 850, 470, 1060, D(t, at(k, 'frente'), .4), GRm, 9) + rod(640, 1100, 35, 280, 1) + puddle(460, 1110, 70) + check(820, 900, D(t, at(k, 'arco'), .3)) },
  final: { l: ['VES EL CHARCO =', 'CORDÓN NUEVO'], box: ['EL MISMO DÍA', 'dia', GRm], art: (t, k) => plateL(160, 920, 1100, 1) + beadSide(160, 920, 1100, D(t, at(k, 'cordon'), 1), 44) },
  final_b: { l: ['ANTES DE OTRA', 'MÁQUINA...'], box: ['REVISA TU CARETA', 'careta', RDm], art: (t, k) => mask(540, 1000, D(t, at(k, 'revisa'), .5), '#2A2F36') + ring(540, 950, 280, D(t, at(k, 'careta') + .2, .5)) },
  cierre: { l: ['¿QUÉ TONO', 'USAS TÚ?'], box: ['COMENTA "GUÍA"', 'guia', RDm], art: (t, k) => pills(t, [['9', T[k] + .4], ['10', T[k] + .6], ['11', T[k] + .8], ['12', T[k] + 1]], 660, 150) },
};
