const QUIZ = { title: ['EXAMEN DE', 'SOLDADOR'], tag: 'PREGUNTA', hookBox: '¿SACAS 5 DE 5?', hookBoxW: 'sacas', close: ['¿CUÁNTAS', 'SACASTE?'],
  hookArt: t => { let o = dr('M300 700 L780 700 L780 1240 L300 1240 Z', D(t, -.6, .5), MK, 9) + dr('M450 680 L630 680 L630 730 L450 730 Z', D(t, -.2, .2), MK, 9, MK);
    [800, 940, 1080].forEach((y, i) => { o += dr(`M360 ${y} L420 ${y}`, D(t, -.1 + i * .1, .2), MK, 8) + dr(`M460 ${y} L720 ${y}`, D(t, 0 + i * .1, .3), '#9AA0A6', 10) + check(390, y - 10, D(t, W('hook', 7) + i * .15, .3), .55); }); return o; },
  items: [
    { q: ['¿QUÉ ELECTRODO', 'VA EN HORNO?'], opts: ['6011', '7018', '6013'], ans: 1, why: 'MOJADO = POROS', whyW: 'mojado' },
    { q: ['¿QUÉ TAN LARGO', 'ES EL ARCO?'], opts: ['EL GROSOR DEL ALAMBRE', 'DOS DEDOS', 'LO MÁS LARGO POSIBLE'], ans: 0, why: 'ARCO LARGO = CORDÓN FEO', whyW: 'arco' },
    { q: ['HUEQUITOS EN', 'EL CORDÓN'], opts: ['SOCAVADO', 'SOBREMONTA', 'POROSIDAD'], ans: 2, why: 'SUCIO · HÚMEDO · ARCO LARGO', whyW: 'pieza' },
    { q: ['SE TE PEGA', 'EL ELECTRODO'], opts: ['MUCHO AMPERAJE', 'POCO AMPERAJE', 'ELECTRODO NUEVO'], ans: 1, why: 'SÚBELE UN POQUITO', whyW: 'subele' },
    { q: ['EN E7018,', '¿QUÉ ES EL 70?'], opts: ['70 AMPERIOS', '70 GRADOS', '70,000 PSI'], ans: 2, why: 'RESISTENCIA, NO AMPERIOS', whyW: 'resistencia' } ] };
