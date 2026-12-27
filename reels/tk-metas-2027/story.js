/* 5 metas de soldador para 2027 · pizarra story */
const clock = (x, y, p, t) => dr(`M${x + 150} ${y} a150 150 0 1 0 -300 0 a150 150 0 1 0 300 0`, p, MK, 11) + (p >= 1 ? `<path d="M${x} ${y} L${x} ${y - 110}" stroke="${MK}" stroke-width="10" stroke-linecap="round"/><path d="M${x} ${y} L${x + 90 * Math.sin(t * 2)} ${y - 90 * Math.cos(t * 2)}" stroke="${RDm}" stroke-width="8" stroke-linecap="round"/>` : '');
const page = (x, y, p, w = 420, h = 520) => dr(`M${x - w / 2} ${y - h / 2} L${x + w / 2} ${y - h / 2} L${x + w / 2} ${y + h / 2} L${x - w / 2} ${y + h / 2} Z`, p, MK, 10);
const STORY = {
  hook: { l: ['SOLDADOR 2027:', '5 METAS'], box: ['NO PROPÓSITOS', 'propositos', RDm], art: t => hw(540, 1000, '2027', 230, 1, MK) + ring(540, 930, 330, 1, RDm, 12) },
  uno: { l: ['1. UNA POSICIÓN', 'A LA VEZ'], box: ['NO BRINQUES', 'brinques', RDm], art: (t, k) => pills(t, [['PLANA', T[k] + .4], ['HORIZONTAL', at(k, 'horizontal')]], 800, 200) + arrow(540, 860, 540, 950, D(t, at(k, 'despues'), .3), MK) },
  dos: { l: ['2. 15 MINUTOS', 'DIARIOS'], box: ['NO UN SÁBADO ENTERO', 'sabado', RDm], art: (t, k) => clock(540, 930, D(t, T[k] + .2, .6), t) },
  tres: { l: ['3. FOTOS', 'CADA SEMANA'], box: ['VAS A VER LA DIFERENCIA', 'diferencia', GRm], art: (t, k) => phone(540, 930, D(t, T[k] + .2, .5), beadSide(450, 630, 950, D(t, at(k, 'cordones'), .8), 30)) },
  cuatro: { l: ['4. APRENDE', 'A LEER PLANOS'], box: ['NO TE QUEDAS DE AYUDANTE', 'ayudante', BLm],
    art: (t, k) => page(540, 930, D(t, T[k] + .2, .6), 600, 400) + dr('M330 930 L750 930 M640 930 L700 870 L760 930', D(t, at(k, 'plano'), .6), BLm, 8) + hw(540, 1060, 'PLANO', 50, D(t, at(k, 'plano'), .4), BLm) },
  cinco: { l: ['5. CERTIFÍCATE'], size: 120, box: ['TE ABRE PUERTAS', 'puertas', GRm],
    art: (t, k) => page(540, 900, D(t, T[k] + .2, .6), 520, 380) + hw(540, 860, 'CERTIFICADO', 56, D(t, at(k, 'certificacion'), .4)) + dr('M640 980 a45 45 0 1 0 0.1 0 M615 1020 L600 1090 M665 1020 L680 1090', D(t, at(k, 'papel'), .5), RDm, 9) },
  verdad: { l: ['LOS PROPÓSITOS', 'MUEREN EN FEBRERO'], box: ['LAS METAS SE MIDEN', 'miden', GRm],
    art: (t, k) => page(540, 920, D(t, T[k] + .2, .5), 360, 360) + hw(540, 950, 'FEB', 110, D(t, at(k, 'febrero'), .3), MK) + xmark(540, 920, D(t, at(k, 'febrero') + .3, .3), 1.6) },
  verdad_b: { hits: ['escribelas', 'pegalas', 'miralas'], l: ['HAZLO HOY'], size: 120, art: (t, k) => bullets(t, k, [['ESCRÍBELAS', 'escribelas'], ['PÉGALAS EN EL TALLER', 'pegalas'], ['MÍRALAS CADA DÍA', 'miralas']], 700, 190, 72, 'v') },
  final: { l: ['EL SOLDADOR', 'DE DICIEMBRE'], box: ['SE CONSTRUYE EN ENERO', 'enero', RDm], art: t => welder(540, 1240, 1.05, t, 'happy', 1) },
  final_b: { l: ['NADIE TE LO REGALA'], box: ['NADIE TE LO QUITA', 'quitar', GRm], art: (t, k) => check(540, 950, D(t, at(k, 'quitar'), .4), 2) },
  cierre: { l: ['¿CUÁL ES', 'LA TUYA?'], box: ['COMENTA "GUÍA"', 'guia', RDm], art: (t, k) => pills(t, [['1', T[k] + .4], ['2', T[k] + .55], ['3', T[k] + .7], ['4', T[k] + .85], ['5', T[k] + 1]], 620, 120) },
};
