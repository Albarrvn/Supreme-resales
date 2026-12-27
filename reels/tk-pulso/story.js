/* ¿Te tiembla la mano? · pizarra story */
// shaky line that calms down as q goes 0 -> 1
const shaky = (t, q, y = 950) => wave(200, 880, y, 34 * (1 - q) + 2, t * 3, 1);
const STORY = {
  hook: { l: ['¿TE TIEMBLA', 'LA MANO?'], box: ['NO ES QUE NO SIRVAS', 'sirvas', RDm], art: t => shaky(t, 0) },
  normal: { l: ['A TODO EL MUNDO', 'LE PASA'], box: ['NO ESTÁS SOLO', 'solo', BLm], art: t => welder(540, 1240, 1.05, t, 'happy', 0) },
  uno: { l: ['1. APÓYATE'], size: 130, box: ['CODO EN LA MESA', 'codo', GRm],
    art: (t, k) => dr('M160 1150 L920 1150', D(t, T[k] + .2, .5), MK, 14) + ring(540, 1110, 80, D(t, at(k, 'codo'), .5), GRm) + arrow(540, 900, 540, 1010, D(t, at(k, 'recuesta'), .4), GRm) + hw(540, 860, 'CODO', 64, D(t, at(k, 'codo'), .4)) },
  dos: { l: ['2. DOS MANOS'], size: 130, box: ['UNA AGARRA, OTRA GUÍA', 'guia', BLm], art: t => welder(540, 1240, 1.05, t, 'happy', 1) },
  tres: { l: ['3. RESPIRA'], size: 140, box: ['NO AGUANTES EL AIRE', 'respiracion', RDm], art: (t, k) => shaky(t, D(t, at(k, 'respira'), 2.5)) },
  cuatro: { l: ['4. ENSAYA', 'EN FRÍO'], box: ['SIN PRENDER', 'prender', BLm],
    art: (t, k) => plateL(160, 920, 1100, 1) + rod(mix(220, 860, D(t, at(k, 'punta'), 1.6)), 1095, 25, 280, 1) },
  cinco: { l: ['5. PONTE', 'CÓMODO '], box: ['TORCIDO = TEMBLOR', 'torcido', RDm], art: t => welder(540, 1240, 1.05, t, 'happy', 1) },
  verdad: { hits: ['posicion', 'apoyo', 'repeticion'], l: ['EL PULSO', 'NO ES UN DON'], art: (t, k) => pills(t, [['POSICIÓN', at(k, 'posicion')], ['APOYO', at(k, 'apoyo')], ['REPETICIÓN', at(k, 'repeticion')]], 720, 190, GRm) },
  verdad_b: { l: ['NO PELEES', 'CON TU CUERPO'], box: ['APRENDIÓ', 'aprendio', GRm], art: (t, k) => shaky(t, D(t, at(k, 'aprendio'), 1.5)) },
  final: { l: ['PRUÉBALO', 'MAÑANA '], box: ['MIRA TU CORDÓN', 'cordon', GRm], art: (t, k) => plateL(160, 920, 1100, 1) + beadSide(160, 920, 1100, D(t, T[k] + .3, 1.5), 40) + check(540, 860, D(t, at(k, 'cordon') - .2, .4), 1.3) },
  cierre: { l: ['¿CUÁL NO', 'SABÍAS?'], box: ['COMENTA "GUÍA"', 'guia', RDm], art: (t, k) => pills(t, [['1', T[k] + .4], ['2', T[k] + .55], ['3', T[k] + .7], ['4', T[k] + .85], ['5', T[k] + 1]], 620, 120) },
};
