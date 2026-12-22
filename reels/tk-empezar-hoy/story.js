/* Si empezara hoy desde cero · pizarra story */
const pic = (x, y, p, good) => phone(x, y, p, (good ? beadSide(x - 100, x + 100, y + 40, 1, 34) : messy(x - 100, x + 100, y + 40, 1)) + dr(`M${x - 100} ${y + 40} L${x + 100} ${y + 40}`, 1, MK, 6));
const STORY = {
  hook: { l: ['SI EMPEZARA HOY', 'DESDE CERO...'], box: ['LA #3 CASI NADIE LA HACE', 'tercera', RDm], boxY: 1400,
    art: t => ['1', '2', '3'].map((n, i) => hw(260 + i * 280, 980, n, 230, 1, i === 2 ? RDm : MK)).join('') + ring(820, 900, 150, Math.min(1, t / .6)) },
  uno: { l: ['1. LIMPIA EL METAL'], box: ['HASTA VER BRILLO', 'brillo', BLm],
    art: (t, k) => { const c = D(t, at(k, 'limpiaria'), 1.2); let o = plateL(160, 920, 980, 1);
      for (let i = 0; i < 18; i++) { const x = 190 + rnd(i) * 700; if (x > 160 + 760 * c) o += `<circle cx="${x}" cy="${1000 + rnd(i + 3) * 25}" r="${8 + rnd(i + 5) * 10}" fill="#9A5A2A"/>`; }
      return o + brush(mix(80, 800, c), 900, D(t, T[k] + .2, .4)) + (t > at(k, 'brillo') ? [300, 540, 780].map(x => `<path d="M${x} 940 l0 -40 M${x - 20} 920 l40 0" stroke="${BLm}" stroke-width="7"/>`).join('') : ''); } },
  uno_b: { l: ['NO ES CULPA TUYA'], art: (t, k) => bullets(t, k, [['ÓXIDO', 'oxido'], ['PINTURA', 'pintura'], ['GRASA', 'grasa']], 720, 200, 90, 'x') },
  uno_c: { l: ['ESMERILADORA', 'O CEPILLO'], box: ['QUE BRILLE', 'brille', BLm],
    art: (t, k) => brush(460, 900, D(t, at(k, 'cepillo'), .6)) + dr('M300 1050 a140 70 0 1 0 280 0 a140 70 0 1 0 -280 0 M580 1050 L800 1050', D(t, at(k, 'esmeriladora'), .6), MK, 10) },
  dos: { l: ['2. UNA CAJA ENTERA', 'SOLO LÍNEAS RECTAS'], box: ['NADA DE JUNTAS', 'juntas'],
    art: (t, k) => plateL(160, 920, 700, 1) + dr('M160 760 L920 760 L920 1260 L160 1260 Z', 1, MK, 8) + [840, 940, 1040, 1140, 1240].map((y, i) => beadSide(200, 880, y, D(t, at(k, 'electrodos') + i * .5, .6), 30)).join('') },
  dos_b: { l: ['ARCO CORTO', 'VELOCIDAD PAREJA'], box: ['OJO EN EL CHARCO', 'charco', RDm],
    art: (t, k) => eye(540, 720, D(t, at(k, 'ojo'), .5)) + arrow(540, 820, 540, 960, D(t, at(k, 'charco'), .3), GRm, 10) + puddle(540, 1020, 90) + hw(540, 1180, '¿BONITA? → JUNTA', 60, D(t, at(k, 'bonita'), .6), GRm) },
  tres: { l: ['3. FOTO A CADA', 'PRÁCTICA'], box: ['LA QUE NADIE HACE', 'nadie', RDm], art: (t, k) => pic(540, 930, D(t, at(k, 'foto'), .6), false) },
  tres_b: { l: ['DÍA 1 vs HOY'], box: ['TODO LO QUE MEJORASTE', 'mejorado', GRm],
    art: (t, k) => pic(290, 930, D(t, at(k, 'foto'), .6), false) + hw(290, 640, 'DÍA 1', 54, D(t, at(k, 'foto'), .4), RDm) + arrow(450, 930, 630, 930, D(t, at(k, 'cuenta'), .3), MK, 10)
      + pic(790, 930, D(t, at(k, 'cuenta'), .6), true) + hw(790, 640, 'HOY', 54, D(t, at(k, 'cuenta'), .4), GRm) },
  tres_c: { l: ['LA PRUEBA DE QUE', 'SÍ SE PUEDE'], box: ['FUERZA PA’ SEGUIR', 'seguir', GRm], art: t => welder(540, 1240, 1.05, t, 'happy', 0) },
  tres_d: { l: ['NADIE EMPEZÓ', 'SOLDANDO BONITO'], box: ['IGUAL QUE TÚ', 'tu', -1],
    art: (t, k) => plateL(160, 920, 1050, 1) + messy(160, 920, 1050, D(t, at(k, 'feo'), .8)) + hw(540, 800, 'TODOS EMPEZARON ASÍ', 54, D(t, at(k, 'todos'), .6), RDm) },
  cierre: { l: ['GUARDA', 'ESTE VIDEO'], box: ['COMENTA "GUÍA"', 'guia', RDm],
    art: (t, k) => dr('M440 700 L640 700 L640 1060 L540 980 L440 1060 Z', D(t, at(k, 'guarda'), .6), MK, 12, '#FFE066') },
};
