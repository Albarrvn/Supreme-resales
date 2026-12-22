/* Nadie respeta al soldador · pizarra story */
const dw = (k, a = .1, d = 1.2) => t => D(t, T[k] + a, d);
const grid = (xs, ys) => xs.flatMap(x => ys.map(y => [x, y]));
const STORY = {
  hook: { l: ['NADIE RESPETA', 'AL SOLDADOR...'], box: ['HASTA QUE ALGO SE ROMPE', 'hasta', RDm],
    art: t => { const o = { type: 'pro', x: 540, y: 1260, s: 1.05, expr: 'smug', armR: -60, armL: 20, hop: idle(t), visor: 1, hold: 'holder' }; const p = tipOf(o); return character(o, t) + spark(p.x, p.y, t, 1.1); } },
  reja: { l: ['LA REJA', 'DE TU CASA'], box: ['LA SOLDÓ ALGUIEN', 'soldo'],
    art: (t, k) => { const p = D(t, T[k] + .1, 1); let d = 'M240 640 L840 640 L840 1250 L240 1250 Z M240 760 L840 760'; for (let x = 315; x < 840; x += 75) d += ` M${x} 640 L${x} 1250`;
      return dr(d, p, MK, 9) + weldDots([315, 390, 465, 540, 615, 690, 765].map(x => [x, 760]), t, at(k, 'soldo')); } },
  puente: { l: ['EL PUENTE', 'DONDE PASAS'], box: ['LO SOLDÓ ALGUIEN', 'soldo'],
    art: (t, k) => { const p = D(t, T[k] + .1, 1.2); let d = 'M100 900 L980 900 M100 940 L980 940 M150 1250 Q540 560 930 1250'; const hx = [250, 360, 470, 610, 720, 830];
      hx.forEach(x => { const u = (x - 150) / 780, y = (1 - u) * (1 - u) * 1250 + 2 * (1 - u) * u * 560 + u * u * 1250; d += ` M${x} 940 L${x} ${y}`; });
      return dr(d, p, MK, 9) + wave(80, 1000, 1290, 14, t, true) + weldDots(hx.map(x => [x, 940]), t, at(k, 'soldo')); } },
  barco: { l: ['EL BARCO QUE TRAE', 'LA COMIDA A LA ISLA'], box: ['LO SOLDÓ ALGUIEN', 'soldo'],
    art: (t, k) => dr('M120 1000 L960 1000 L860 1200 L220 1200 Z M560 1000 L560 840 L800 840 L800 1000 M600 880 L640 880 M680 880 L720 880 M240 1000 L240 900 L520 900 L520 1000', D(t, T[k] + .1, 1.2), MK, 9)
      + wave(60, 1020, 1235, 16, t, true) + weldDots([[260, 1100], [400, 1100], [540, 1100], [680, 1100], [820, 1100]], t, at(k, 'soldo')) },
  grua: { l: ['LA GRÚA', 'DEL MUELLE'], box: ['LA SOLDÓ ALGUIEN', 'soldo'],
    art: (t, k) => { const p = D(t, T[k] + .1, 1.2); let d = 'M300 1260 L300 660 M400 1260 L400 660 M220 660 L940 660 M220 720 L940 720 M880 720 L880 960 M760 960 L1000 960 L1000 1120 L760 1120 Z';
      for (let y = 1260; y > 700; y -= 100) d += ` M300 ${y} L400 ${y - 100}`; for (let x = 460; x < 940; x += 80) d += ` M${x} 660 L${x + 40} 720`;
      return dr(d, p, MK, 8) + weldDots([[300, 1060], [400, 960], [300, 860], [400, 760], [500, 720], [660, 720]], t, at(k, 'soldo')); } },
  edificio: { l: ['LAS VIGAS', 'DEL EDIFICIO'], box: ['LAS SOLDÓ ALGUIEN', 'soldo'],
    art: (t, k) => { const xs = [220, 420, 660, 860], ys = [700, 900, 1100]; let d = xs.map(x => `M${x} 640 L${x} 1260`).join(' ') + ' ' + ys.map(y => `M200 ${y} L880 ${y}`).join(' ');
      return dr(d, D(t, T[k] + .1, 1.2), MK, 14) + weldDots(grid(xs, ys), t, at(k, 'soldo') - .3); } },
  carro: { l: ['EL CHASIS', 'DE TU CARRO'], box: ['LO SOLDÓ ALGUIEN', 'soldo'],
    art: (t, k) => dr('M140 1080 L200 940 L380 900 L480 800 L720 800 L820 920 L960 960 L960 1080 Z M150 1140 L950 1140 M150 1180 L950 1180 M300 1140 L300 1180 M540 1140 L540 1180 M780 1140 L780 1180 M310 1080 a70 70 0 1 0 0.1 0 M790 1080 a70 70 0 1 0 0.1 0', D(t, T[k] + .1, 1.2), MK, 9)
      + weldDots([[150, 1160], [300, 1160], [540, 1160], [780, 1160], [950, 1160]], t, at(k, 'soldo')) },
  nadie: { l: ['NADIE LO VE.', 'NADIE LO APLAUDE.'], box: ['CALOR · CHISPAS · CARETA', 'calor'],
    art: t => { const o = { type: 'pro', x: 540, y: 1280, s: 1.05, expr: 'happy', armR: -60, armL: 20, hop: idle(t), visor: 1, hold: 'holder' }; const p = tipOf(o); return character(o, t) + spark(p.x, p.y, t, 1.2) + puddle(p.x, p.y + 20, 30); } },
  giro: { l: ['¿Y CUANDO ALGO', 'SE ROMPE?'], box: ['AL SOLDADOR', 'soldador', RDm],
    art: (t, k) => { const p = D(t, T[k] + .1, .8), g = pop(t, at(k, 'rompe')) * 40;
      return `<g transform="translate(${-g} 0)">${dr('M120 880 L520 880 L490 960 L540 1040 L120 1040 Z', p, MK, 10)}</g><g transform="translate(${g} 0)">${dr('M960 880 L560 880 L530 960 L580 1040 L960 1040 Z', p, MK, 10)}</g>` + redX(540, 1200, 60, pop(t, at(k, 'rompe'))); } },
  oficio: { l: ['NO ES SUERTE.', 'ES UN OFICIO.'], box: ['PACIENCIA', 'paciencia', BLm],
    art: (t, k) => hw(540, 640, 'AL PRINCIPIO', 52, D(t, T[k] + .3, .4), '#888') + messy(200, 880, 860, D(t, T[k] + .5, .8)) + arrow(540, 920, 540, 1080, D(t, T[k] + 1.4, .4), RDm, 9)
      + hw(540, 1130, 'CON PRÁCTICA', 52, D(t, at(k, 'paciencia'), .4), GRm) + beadSide(200, 880, 1250, D(t, at(k, 'paciencia') + .2, 1.2), 44) + plateL(180, 900, 1250, D(t, at(k, 'paciencia'), .4)) },
  final: { l: ['NO ESTÁS PERDIENDO', 'EL TIEMPO'], box: ['SOSTIENES EL MUNDO', 'sostener', RDm],
    art: (t, k) => { const q = pop(t, at(k, 'estas', -1)), o = { type: 'pro', x: 540, y: 1300, s: 1, expr: 'happy', armR: -165, armL: 165, hop: idle(t), visor: 0 };
      return character(o, t) + (q > 0 ? `<g transform="translate(540 640) scale(${q})"><circle r="130" fill="#BFE3F5" stroke="${MK}" stroke-width="9"/><path d="M-130 0 L130 0 M0 -130 L0 130 M-110 -60 Q0 -30 110 -60 M-110 60 Q0 30 110 60" stroke="${MK}" stroke-width="5" fill="none"/><path d="M-60 -80 q40 -20 70 10 q-10 40 -50 40 q-30 -10 -20 -50 Z M30 20 q40 -10 60 20 q-20 40 -50 30 Z" fill="${GRm}"/></g>` : ''); } },
  cierre: { l: ['ETIQUETA A UN', 'SOLDADOR QUE RESPETES'], box: ['COMENTA "GUÍA"', 'comenta', RDm],
    art: (t, k) => box(540, 900, '@ ETIQUETA', pop(t, at(k, 'etiqueta') + .3), BLm, 110, -4) },
};
