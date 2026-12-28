/* No te metas a soldador · pizarra story */
const pl = () => plateL(160, 920, 1100, 1);
const STORY = {
  hook: { l: ['NO TE METAS', 'A SOLDADOR'], box: ['SI ERES UNO DE ESTOS 3', 'tres', RDm], art: t => ring(540, 990, 230, 1) + hw(540, 1130, '3', 380, 1, RDm) },
  uno: { l: ['1. LO QUIERES', 'EN UNA SEMANA'], box: ['TODOS EMPIEZAN FEO', 'feos', RDm], art: (t, k) => pl() + messy(160, 920, 1100, D(t, T[k] + .3, 1.5)) },
  dos: { l: ['2. NO AGUANTAS', 'EL CALOR'], box: ['PARTE DEL DÍA', 'dia', BLm], art: t => welder(540, 1240, 1.05, t, 'happy', 1) + spark(800, 1100, t, 1.3) },
  tres: { l: ['3. TE RINDES', 'RÁPIDO'], box: ['TE LO VAN A PICAR', 'picar', RDm], art: (t, k) => pl() + messy(160, 920, 1100, 1) + xmark(540, 880, D(t, at(k, 'mal'), .3), 1.3) },
  pero: { l: ['¿NO TE', 'ASUSTA?'], size: 130, art: (t, k) => hw(540, 1180, '?', 420, D(t, T[k] + .2, .5), RDm) },
  pero_b: { l: ['ENTONCES', 'SIGUE'], size: 130, box: ['SIN UNIVERSIDAD', 'universidad', GRm], art: (t, k) => hw(540, 1130, '$', 320, D(t, at(k, 'pagan'), .4), GRm) },
  mundo: { l: ['SE NECESITA', 'EN TODOS LADOS'], box: ['SIEMPRE HAY TRABAJO', 'trabajo', GRm], art: (t, k) => bullets(t, k, [['CONSTRUCCIÓN', 'construccion'], ['BARCOS', 'barcos'], ['TUBERÍAS', 'tuberias'], ['FÁBRICAS', 'fabricas']], 660, 140, 66, 'v') },
  verdad: { l: ['NO NACIÓ', 'CON PULSO'], size: 130, box: ['SE QUEDÓ', 'quedo', RDm], art: t => welder(540, 1240, 1.05, t, 'happy', 1) },
  final: { l: ['¿SIGUES AQUÍ?'], size: 120, box: ['NO ERES NINGUNA', 'ninguna', GRm], art: (t, k) => check(540, 1000, D(t, at(k, 'ninguna'), .4), 2) },
  cierre: { l: ['¿CUÁL DE LAS 3', 'TE TOCÓ?'], box: ['COMENTA "GUÍA"', 'guia', RDm], art: (t, k) => pills(t, [['1. RÁPIDO', T[k] + .3], ['2. CALOR', T[k] + .6], ['3. ME RINDO', T[k] + .9]], 680, 160) },
};
