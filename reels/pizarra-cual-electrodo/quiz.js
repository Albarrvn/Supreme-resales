const QUIZ = { title: ['¿QUÉ ELECTRODO', 'USARÍAS?'], tag: 'TRABAJO', hookBox: '¿LE PEGAS A LOS 5?', hookBoxW: 'solo', close: ['¿CUÁNTAS', 'LE PEGASTE?'],
  hookArt: t => [['6010', 330], ['6013', 540], ['7018', 750]].map(([s, x], i) => rod(x, 1220, 0, 380, D(t, -.6 + i * .2, .5)) + hw(x, 1300, s, 60, D(t, -.2 + i * .2, .4), [BLm, RDm, '#C77700'][i])).join(''),
  items: [
    { q: ['TUBO CON ÓXIDO,', 'PENETRACIÓN HONDA'], opts: ['6013', '7018', '6010'], ans: 2, why: 'ARCO FUERTE, PENETRA HONDO', whyW: 'arco' },
    { q: ['LÁMINA FINITA,', 'ACABADO BONITO'], opts: ['6010', '6013', '7018'], ans: 1, why: 'ARCO SUAVE, NO ABRE HUECO', whyW: 'arco' },
    { q: ['VIGA QUE VAN', 'A INSPECCIONAR'], opts: ['7018', '6013', '6011'], ans: 0, why: 'BAJO HIDRÓGENO · SIEMPRE SECO', whyW: 'bajo' },
    { q: ['MÁQUINA SOLO AC,', 'METAL SUCIO'], opts: ['6011', '6010', '7018'], ans: 0, why: 'COMO EL 6010, PERO CON AC', whyW: 'como' },
    { q: ['¿CUÁL AGUANTA', 'MÁS TENSIÓN?'], opts: ['6011', '6013', '7018'], ans: 2, why: '70,000 PSI VS 60,000', whyW: 'mil' } ] };
