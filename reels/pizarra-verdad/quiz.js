const VM = ['VERDAD', 'MENTIRA'];
const QUIZ = { title: ['¿VERDAD O', 'MENTIRA?'], tag: 'FRASE', hookBox: 'LA ÚLTIMA ENGAÑA', hookBoxW: 'ultima', close: ['¿CUÁNTAS', 'LE PEGASTE?'],
  hookArt: t => box(330, 900, 'VERDAD', pop(t, -.5), GRm, 72, -4) + box(750, 900, 'MENTIRA', pop(t, -.3), RDm, 72, 4) + hw(540, 1180, '?', 220, D(t, -.2, .4), MK),
  items: [
    { q: ['MIRAR EL ARCO', 'UN SEGUNDITO', 'NO HACE DAÑO'], opts: VM, ans: 1, why: 'TE QUEMA LOS OJOS · CARETA', whyW: 'arco' },
    { q: ['UN 7018 MOJADO', 'TE DA POROS'], opts: VM, ans: 0, why: 'LA HUMEDAD = HUEQUITOS', whyW: 'humedad' },
    { q: ['MÁS AMPERAJE', 'ES MÁS FUERTE'], opts: VM, ans: 1, why: 'SOCAVADO · SALPICADURA · HUECO', whyW: 'socavado' },
    { q: ['GALVANIZADO', 'SIN VENTILAR'], opts: VM, ans: 1, why: 'HUMO DE ZINC = FIEBRE', whyW: 'humo' },
    { q: ['CORDÓN BONITO', '= CORDÓN FUERTE'], opts: VM, ans: 1, why: 'POR DENTRO PUEDE NO PENETRAR', whyW: 'dentro' } ] };
