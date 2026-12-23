/* Electrodos húmedos · pizarra story */
const elec = (x, y, p, wet, rot = 0) => `<g transform="rotate(${rot} ${x} ${y})">` + dr(`M${x - 260} ${y} L${x + 200} ${y}`, p, MK, 46) + dr(`M${x - 260} ${y} L${x + 200} ${y}`, p, wet ? '#9DB8C9' : '#D9C9A3', 32) + dr(`M${x + 200} ${y} L${x + 280} ${y}`, p, '#7E8389', 18) + '</g>'
  + (wet && p >= 1 ? [0, 1, 2].map(i => `<path d="M${x - 180 + i * 140} ${y + 30} q-12 24 0 34 q12 -10 0 -34" fill="${BLm}"/>`).join('') : '');
const box3 = (x, y, p, open) => dr(`M${x - 200} ${y - 120} L${x + 200} ${y - 120} L${x + 200} ${y + 120} L${x - 200} ${y + 120} Z` + (open ? ` M${x - 200} ${y - 120} L${x - 260} ${y - 230}` : ''), p, MK, 10);
const STORY = {
  hook: { l: ['¿LOS GUARDAS ASÍ?', 'ESTÁS BOTANDO CHAVOS'], box: ['Y DAÑANDO TUS CORDONES', 'danando', RDm], boxY: 1400,
    art: t => elec(520, 900, 1, true, -8) + elec(560, 1030, 1, true, 6) + plateL(160, 920, 1150, 1) + redX(540, 980, 200, Math.min(1, .5 + t)) },
  humedad: { l: ['EL REVESTIMIENTO', 'CHUPA HUMEDAD'], box: ['Y EN LA ISLA SOBRA', 'isla', BLm],
    art: (t, k) => elec(540, 1000, D(t, T[k] + .1, .5), t > at(k, 'humedad')) + [0, 1, 2, 3, 4].map(i => { const q = lin(t, at(k, 'chupa') + i * .15, at(k, 'chupa') + i * .15 + 1); return q > 0 && q < 1 ? `<circle cx="${300 + i * 110}" cy="${mix(700, 960, q)}" r="14" fill="${BLm}"/>` : ''; }).join('') },
  efecto: { hits: ['chisporrotea', 'prenderlo', 'huequitos'], l: ['ELECTRODO', 'HÚMEDO'], art: (t, k) => bullets(t, k, [['CHISPORROTEA MÁS', 'chisporrotea'], ['CUESTA PRENDERLO', 'prenderlo'], ['HUEQUITOS', 'huequitos']], 680, 190, 70, 'x') },
  culpa: { l: ['NO ERES TÚ.', 'ERA LA CAJA'], box: ['NO ES FALTA DE PRÁCTICA', 'practica', GRm], art: (t, k) => face(540, 820, D(t, T[k] + .2, .6), true) + box3(540, 1130, D(t, at(k, 'caja'), .5), true) + ring(540, 1130, 260, D(t, at(k, 'caja') + .3, .5)) },
  guardar: { hits: ['cerrada', 'seco', 'piso'], l: ['CÓMO', 'GUARDARLOS'], art: (t, k) => bullets(t, k, [['CAJA CERRADA', 'cerrada'], ['LUGAR SECO', 'seco'], ['LEJOS DEL PISO', 'piso']], 700, 190, 72, 'v') },
  nunca: { hits: ['piso', 'guagua', 'abierta'], l: ['NUNCA'], size: 140, art: (t, k) => bullets(t, k, [['EN EL PISO', 'piso'], ['EN LA GUAGUA AL SERENO', 'guagua'], ['EN CAJA ABIERTA', 'abierta']], 700, 190, 66, 'x') },
  siete: { l: ['EL 7018', 'ES EL MÁS DELICADO'], box: ['AL HORNO DE ELECTRODOS', 'horno', RDm],
    art: (t, k) => dr('M300 760 L780 760 L780 1160 L300 1160 Z M340 800 L740 800 L740 1080 L340 1080 Z M760 900 l0 60', D(t, at(k, 'horno'), .6), MK, 10) + elec(540, 940, D(t, at(k, 'abres'), .4), false) + (t > at(k, 'horno') ? [400, 540, 680].map(x => `<path d="M${x} 1120 q-20 -30 0 -60 q20 30 0 60" fill="#F2A900"/>`).join('') : '') },
  regla: { hits: ['mojado', 'cuarteado', 'cayendo'], l: ['REGLA FÁCIL:', 'ESE NO SE USA'], art: (t, k) => bullets(t, k, [['MOJADO', 'mojado'], ['CUARTEADO', 'cuarteado'], ['SE ESTÁ CAYENDO', 'cayendo']], 700, 190, 72, 'x') },
  final: { l: ['SECO = CORDÓN', 'LIMPIO'], box: ['ASÍ DE SIMPLE', 'simple', GRm], art: (t, k) => elec(540, 820, D(t, T[k] + .1, .5), false) + plateL(160, 920, 1150, 1) + beadSide(160, 920, 1150, D(t, at(k, 'cordon'), 1), 44) },
  final_b: { l: ['TE AHORRA', 'CHAVOS Y TIEMPO'], box: ['NO ERA CULPA TUYA', 'culpa', BLm], art: (t, k) => hw(540, 960, '$', 260, D(t, at(k, 'chavos'), .4), GRm) + check(780, 880, D(t, at(k, 'tiempo'), .3)) },
  cierre: { l: ['¿DÓNDE GUARDAS', 'LOS TUYOS?'], box: ['COMENTA "GUÍA"', 'guia', RDm], art: (t, k) => box3(540, 930, D(t, T[k] + .3, .6), false) },
};
