/* No regales tu trabajo · pizarra story */
const clock = (x, y, p, t) => dr(`M${x + 150} ${y} a150 150 0 1 0 -300 0 a150 150 0 1 0 300 0`, p, MK, 11) + (p >= 1 ? `<path d="M${x} ${y} L${x} ${y - 110}" stroke="${MK}" stroke-width="10" stroke-linecap="round"/><path d="M${x} ${y} L${x + 90 * Math.sin(t * 2)} ${y - 90 * Math.cos(t * 2)}" stroke="${RDm}" stroke-width="8" stroke-linecap="round"/>` : '');
const faces = (t, a, sad) => [300, 540, 780].map((x, i) => face(x, 940, D(t, a + i * .2, .4), sad)).join('');
const STORY = {
  hook: { l: ['¿COBRAS BARATO', 'PA’ TENER CLIENTES?'], box: ['EL DOBLE POR LA MITAD', 'mitad', RDm], art: t => hw(540, 1060, '$', 300, 1, GRm) + xmark(540, 960, 1, 1.8) },
  historia: { l: ['EL PRIMER TRABAJO', 'DA MIEDO'], box: ['“COBRO POQUITO”', 'poquito', BLm], art: (t, k) => face(540, 900, D(t, at(k, 'miedo'), .5), true) },
  problema: { l: ['LLEGA POR BARATO,', 'SE VA POR BARATO'], box: ['“EL BARATO”', 'recomienda', RDm], art: (t, k) => arrow(300, 950, 780, 950, D(t, at(k, 'llega'), .4), MK) + arrow(780, 1050, 300, 1050, D(t, at(k, 'va'), .4), RDm) },
  uno: { hits: ['electrodos', 'disco', 'pintura', 'gasolina'], l: ['1. SUMA', 'MATERIALES'], art: (t, k) => pills(t, [['ELECTRODOS', at(k, 'electrodos')], ['DISCO', at(k, 'disco')], ['PINTURA', at(k, 'pintura')], ['GASOLINA', at(k, 'gasolina')]], 660, 150) },
  dos: { l: ['2. PRECIO', 'POR HORA'], box: ['TU TIEMPO VALE', 'vale', GRm], art: (t, k) => clock(540, 930, D(t, T[k] + .2, .6), t) },
  tres: { l: ['3. DEPÓSITO', 'ANTES DE EMPEZAR'], box: ['CUBRE EL MATERIAL', 'material', BLm], art: (t, k) => hw(540, 1040, '$', 260, D(t, at(k, 'deposito'), .4), GRm) + check(760, 880, D(t, at(k, 'empezar'), .3)) },
  cuatro: { l: ['4. FOTOS', 'DE CADA TRABAJO'], box: ['TU PORTAFOLIO', 'portafolio', GRm], art: (t, k) => phone(540, 930, D(t, T[k] + .2, .5), beadSide(450, 630, 950, D(t, at(k, 'terminado'), .8), 30)) },
  cinco: { l: ['5. NO BAJES', 'POR PENA'], box: ['ESE NO ES TU CLIENTE', 'cliente', RDm], art: (t, k) => hw(540, 1040, '$', 260, 1, GRm) + arrow(760, 860, 760, 1100, D(t, at(k, 'bajes'), .4), RDm) + xmark(540, 960, D(t, at(k, 'pena'), .3), 1.6) },
  verdad: { l: ['BIEN HECHO +', 'BUEN PRECIO'], box: ['3 CLIENTES MÁS', 'tres', GRm], art: (t, k) => faces(t, at(k, 'tres')) },
  verdad_b: { l: ['REGALADO'], size: 150, box: ['PIDIENDO LO MISMO', 'mismo', RDm], art: (t, k) => faces(t, at(k, 'tres'), true) },
  final: { l: ['TU OFICIO', 'VALE'], size: 140, box: ['CÓBRALO', 'cobralo', GRm], art: t => welder(540, 1240, 1.05, t, 'happy', 0) },
  cierre: { l: ['¿CUÁNTO COBRASTE', 'LA PRIMERA VEZ?'], box: ['COMENTA "GUÍA"', 'guia', RDm], art: (t, k) => hw(540, 1040, '$ ?', 220, D(t, T[k] + .3, .5), GRm) },
};
