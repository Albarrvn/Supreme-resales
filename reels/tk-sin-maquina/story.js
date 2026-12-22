/* Suelda mejor sin prender la máquina · pizarra story */
const STORY = {
  hook: { l: ['SUELDA MEJOR', 'SIN PRENDER LA MÁQUINA'], box: ['3 FORMAS', 'tres', RDm], boxY: 1380,
    art: t => dr('M340 700 L740 700 L740 1080 L340 1080 Z M400 760 L680 760 L680 880 L400 880 Z M440 960 a40 40 0 1 0 .1 0 M640 960 a40 40 0 1 0 .1 0', 1, MK, 10) + hw(540, 845, 'OFF', 80, 1, RDm) + redX(540, 900, 210, Math.min(1, .6 + t)) },
  intro: { l: ['LOS BUENOS', 'SE PREPARAN ANTES'], box: ['ANTES DE PRENDER', 'antes', BLm],
    art: (t, k) => welder(540, 1230, 1, t, 'smug', 0) + face(300, 700, D(t, at(k, 'espera'), .6), true) + xmark(300, 700, D(t, at(k, 'bonito'), .3), .9) },
  uno: { l: ['1. ENSAYO EN SECO'], box: ['MÁQUINA APAGADA', 'apagada'],
    art: (t, k) => { const u = lin(t, at(k, 'recorre'), SH[k].end), x = mix(200, 880, u);
      return plateL(160, 920, 1050, D(t, T[k] + .2, .4)) + dr('M200 1040 L880 1040', D(t, T[k] + .4, .6), BLm, 5) + rod(x, 1035, 25, 260, D(t, T[k] + .5, .4)) + hw(540, 820, 'SIN CHISPA, SOLO EL CAMINO', 46, D(t, at(k, 'recorre'), .6), BLm); } },
  uno_b: { l: ['¿LLEGAS CÓMODO', 'DE PUNTA A PUNTA?'], box: ['SI NO, TAMPOCO CON ARCO', 'tampoco', RDm],
    art: (t, k) => plateL(160, 920, 1000, 1) + arrow(540, 900, 180, 900, D(t, at(k, 'punta'), .4), MK, 9) + arrow(540, 900, 900, 900, D(t, at(k, 'punta', -1), .4), MK, 9) + face(540, 740, D(t, at(k, 'comoda'), .6)) },
  dos: { l: ['2. TU CUERPO MANDA'], art: (t, k) => bullets(t, k, [['PIES FIRMES', 'pies'], ['CODO APOYADO', 'codo'], ['RESPIRA ANTES', 'respira']], 700, 210, 72, 'v') },
  dos_b: { l: ['PULSO TRANQUILO', 'CORDÓN TRANQUILO'], box: ['SE NOTA EN CADA ONDA', 'onda'],
    art: (t, k) => hw(200, 720, 'TRANQUILO', 46, D(t, at(k, 'tranquilo'), .4), GRm, 'start') + plateL(200, 880, 860, 1) + beadSide(200, 880, 860, D(t, at(k, 'tranquilo'), 1), 40)
      + hw(200, 1000, 'NERVIOSO', 46, D(t, at(k, 'nervioso'), .4), RDm, 'start') + plateL(200, 880, 1150, 1) + messy(200, 880, 1150, D(t, at(k, 'nervioso'), 1)) },
  dos_c: { l: ['¿INCÓMODO?', 'PARA Y ACOMÓDATE'], box: ['NO HAY PRISA', 'prisa', GRm],
    art: (t, k) => dr('M440 760 L500 760 L500 1060 L440 1060 Z M580 760 L640 760 L640 1060 L580 1060 Z', D(t, at(k, 'para'), .5), MK, 12, MK) + ring(540, 910, 230, D(t, at(k, 'para') + .3, .6), BLm) },
  tres: { l: ['3. APRENDE A', 'LEER CORDONES'], box: ['BUSCA LA DIFERENCIA', 'diferencia', BLm],
    art: (t, k) => hw(200, 700, 'BUENO', 52, D(t, at(k, 'bueno'), .4), GRm, 'start') + plateL(200, 880, 840, 1) + beadSide(200, 880, 840, D(t, at(k, 'bueno'), 1), 40)
      + hw(200, 980, 'MALO', 52, D(t, at(k, 'malo'), .4), RDm, 'start') + plateL(200, 880, 1130, 1) + messy(200, 880, 1130, D(t, at(k, 'malo'), 1)) },
  tres_b: { l: ['QUÉ BUSCAR'], box: ['SI LO VES, LO CORRIGES', 'corregirlo', RDm],
    art: (t, k) => bullets(t, k, [['ONDAS PAREJAS', 'ondas'], ['BORDES LIMPIOS', 'bordes'], ['SIN HUEQUITOS', 'huequitos']], 680, 190, 72, 'v') },
  tres_c: { l: ['TU MEJOR', 'CLASE'], box: ['MIRA LOS TUYOS', 'tuyos', BLm],
    art: (t, k) => hw(540, 760, 'SEMANA PASADA', 54, D(t, at(k, 'semana'), .5), '#777') + plateL(180, 900, 1000, 1) + messy(180, 900, 1000, D(t, at(k, 'semana') + .2, .8)) + eye(540, 1180, D(t, at(k, 'clase'), .5)) },
  cierre: { l: ['YA LO PRACTICASTE', '10 VECES'], box: ['COMENTA "GUÍA"', 'guia', RDm],
    art: (t, k) => Array.from({ length: 10 }, (_, i) => check(180 + (i % 5) * 180, 780 + Math.floor(i / 5) * 200, D(t, at(k, 'diez') - .8 + i * .12, .2), .6)).join('') },
};
