/* Día 1, día 10, día 100 · pizarra story */
const thin = (x0, x1, y, p) => beadSide(x0, x1, y, p, 14);
const STORY = {
  hook: { l: ['TU PRIMER CORDÓN', 'VA A SALIR FEO'], box: ['DÍA 100: UNA SOLA COSA', 'cien', RDm], boxY: 1400,
    art: t => hw(200, 620, 'DÍA 1', 56, 1, RDm, 'start') + plateL(200, 880, 780, 1) + messy(200, 880, 780, 1)
      + hw(200, 900, 'DÍA 10', 56, 1, BLm, 'start') + plateL(200, 880, 1010, 1) + thin(200, 880, 1010, 1)
      + hw(200, 1130, 'DÍA 100', 56, 1, GRm, 'start') + plateL(200, 880, 1240, 1) + beadSide(200, 880, 1240, Math.min(1, .3 + t / 3), 44) },
  dia1: { l: ['DÍA 1'], size: 150, box: ['NIDO DE GALLINA', 'nido'],
    art: (t, k) => plateL(160, 920, 1050, D(t, T[k] + .2, .4)) + messy(160, 920, 1050, D(t, at(k, 'cordon'), 1)) + rod(480, 960, -25, 300, D(t, at(k, 'pega') - .3, .4)) + hw(800, 760, '¡SE PEGA!', 54, D(t, at(k, 'pega'), .4), RDm) },
  porque1: { l: ['¿POR QUÉ?'], size: 120, box: ['TODOS EMPEZAMOS ASÍ', 'todos', GRm],
    art: (t, k) => bullets(t, k, [['ARCO MUY LARGO', 'arco'], ['OJOS EN LA CHISPA', 'chispa']], 700, 200, 70, 'x') },
  dia10: { l: ['DÍA 10'], size: 150, box: ['FLACO, COMO UN HILO', 'flaco'],
    art: (t, k) => plateL(160, 920, 1050, D(t, T[k] + .2, .4)) + thin(160, 920, 1050, D(t, at(k, 'cordon'), 1)) + check(540, 760, D(t, at(k, 'apaga'), .4)) + hw(540, 880, 'EL ARCO YA AGUANTA', 50, D(t, at(k, 'apaga'), .5), GRm) },
  porque10: { l: ['VAS MUY RÁPIDO'], size: 110, box: ['DALE TIEMPO AL METAL', 'tiempo', BLm],
    art: (t, k) => [700, 790, 880].map((y, i) => arrow(160 + i * 40, y, 880 - i * 30, y, D(t, at(k, 'rapido') + i * .12, .3), RDm, 10)).join('') + hw(540, 1070, 'MIEDO A QUEMAR LA PIEZA', 52, D(t, at(k, 'miedo'), .6)) },
  medio: { l: ['AQUÍ MUCHOS', 'SE RINDEN'], box: ['NO ES TALENTO', 'talento', -1],
    art: (t, k) => face(540, 820, D(t, T[k] + .2, .8), true) + hw(540, 1110, 'TALENTO', 110, D(t, at(k, 'talento'), .5)) + xmark(540, 1080, D(t, at(k, 'talento', -1), .4), 1.6) },
  giro: { l: ['LO QUE NADIE', 'TE EXPLICA'], art: (t, k) => `<g transform="translate(540 940) scale(${pop(t, T[k] + .3)})">${hw(0, 120, '?', 380, 1, RDm)}</g>` + ring(540, 860, 230, D(t, at(k, 'empiezas'), .6)) },
  secreto: { l: ['NO MIRES EL ARCO.', 'MIRA EL CHARCO.'], box: ['EL CHARCO TE GUÍA', 'avanzar', RDm],
    art: (t, k) => eye(540, 720, D(t, T[k] + .1, .6)) + spark(300, 1100, t, .9) + xmark(300, 1100, D(t, at(k, 'arco'), .3), .9)
      + arrow(560, 830, 740, 1040, D(t, at(k, 'charco'), .4), GRm, 10) + (t > at(k, 'charco') ? puddle(760, 1110, 80 + 6 * Math.sin(t * 6)) : '') + check(900, 980, D(t, at(k, 'charco') + .3, .3), .7) },
  dia100: { l: ['DÍA 100'], size: 150, box: ['NO ES SUERTE', 'suerte', GRm],
    art: (t, k) => plateL(160, 920, 1050, D(t, T[k] + .2, .4)) + beadSide(160, 920, 1050, D(t, at(k, 'ondas'), 1.4), 44) + check(540, 800, D(t, at(k, 'punta', -1), .4), 1.2) },
  dia100_b: { l: ['TU DÍA 100', 'TAMBIÉN LLEGA'], box: ['SI NO TE RINDES', 'rindes', RDm],
    art: (t, k) => [['DÍA 1', 0], ['DÍA 10', 1], ['DÍA 100', 2]].map(([s, i]) => hw(200 + i * 340, 1000 - i * 140, s, 56, D(t, T[k] + .2 + i * .3, .3), i === 2 ? GRm : MK)).join('') + arrow(260, 930, 840, 720, D(t, at(k, 'llegar'), .6), GRm, 10) + xmark(540, 900, D(t, at(k, 'diez'), .3), .8) },
  cierre: { l: ['¿EN QUÉ DÍA', 'VAS TÚ?'], box: ['COMENTA "GUÍA"', 'guia', RDm],
    art: (t, k) => pills(t, [['DÍA 1', at(k, 'dia') + .2], ['DÍA 10', at(k, 'dia') + .5], ['DÍA 100', at(k, 'dia') + .8]], 680, 170) },
};
