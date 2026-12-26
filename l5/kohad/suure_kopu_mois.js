// Suure-Kõpu mõis, a school in a grey-blue late classicist manor: Ionic pilasters, three pediments, a terrace on four square piers, the hall and a classroom. Frame: the middle of the house, +z the front (west).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SH = 0x8d9cab, VA = 0xf0eee6, KAT = 0x4a5258, KIVI = 0x8a8478, KL = 0x33424e, PUU = 0x6a4228, RA = 0x222428;
  const F = 1, E = 9.3, KX = -.9;
  const abi = K => {
    const M = c => K.mat(c), G = () => K.G;
    const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
    const tahud = (list, c, s) => { const p = []; for (const q of list) for (let i = 1; i + 1 < q.length; i++) { const [a, b, d] = [q[0], q[i], q[i + 1]], u = b.map((v, k) => v - a[k]), w = d.map((v, k) => v - a[k]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], out = n.reduce((t, v, k) => t + v * ((a[k] + b[k] + d[k]) / 3 - s[k]), 0); p.push(...a, ...(out < 0 ? d : b), ...(out < 0 ? b : d)); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(p.length / 3 * 2, 2)); g.computeVertexNormals(); return K.mesh(g, M(c)); };
    const silt = (t, w, h, x, y, z, a, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
    const tegu = (id, x, z, y, label, lines, p, tegi, fx) => K.tegu({ id, x, z, y, r: 1.3, label, fn: () => { const g = G(), n = K.o[id] = (K.o[id] || 0) + 1; fx?.(g, n); g.say(g.P, lines[(n - 1) % lines.length], 2.6); if (n == 1) g.add(p, tegi); } });
    const heli = n => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8);
    return { M, G, B, tahud, silt, tegu, heli };
  };
  Koht({
    id: 'suure_kopu_mois', nimi: 'Suure-Kõpu mõis', x: 34621, z: 123025, a: -1.411, r: 42, kaugus: 450, etak: [511522], takso: [34594, 123027, 0.0],
    valis(K) {
      const { M, G, B, tahud, silt, tegu, heli } = abi(K), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      for (const [x0, z0, x1, z1] of [[-26, -8.6, 24.3, 8.7], [-26.4, 8.7, -17.5, 11.5], [15.1, 8.7, 24.3, 11.3], [-7, 8.7, 5.2, 10.2]]) {
        B(x0 - .1, -2.5, z0 - (z0 < 0 ? .1 : 0), x1 + .1, F, z1 + .1, KIVI); B(x0, F, z0, x1, E, z1, SH); K.takista(x0, -2.5, z0, x1, E, z1);
        B(x0 - .15, 5, z0 - (z0 < 0 ? .15 : 0), x1 + .15, 5.18, z1 + .15, VA); B(x0 - .35, E - .15, z0 - (z0 < 0 ? .35 : 0), x1 + .35, E + .2, z1 + .35, VA);
      }
      const aken = (x, z, y, h, a, w = 1.15) => { const s = Math.sin(a), c = Math.cos(a), k = (o, wd, y0, y1, col) => K.kastR(x + s * o, z + c * o, a, wd / 2, .02, y0, y1, M(col), false); k(.02, w + .28, y - .14, y + h + .14, VA); k(.05, w, y, y + h, KL); k(.08, .07, y, y + h, VA); k(.08, w, y + h * .66, y + h * .66 + .07, VA); k(.08, w, y + h * .33, y + h * .33 + .07, VA); };
      const read = (x, z, a) => { aken(x, z, 2, 2.2, a); aken(x, z, 5.9, 2, a); };
      for (const x of [-24.6, -22, -19.4]) read(x, 11.5, 0); for (const x of [17.1, 19.7, 22.3]) read(x, 11.3, 0); for (const x of [-15.2, -12.4, -9.4, 7.6, 10.4, 13]) read(x, 8.7, 0);
      for (let x = -23.5; x < 23; x += 3.6) read(x, -8.6, PI);
      for (const z of [-5.5, -.5, 4.5]) { read(-26, z, -H2); read(24.3, z, H2); }
      for (const x of [-6.55, -3.45, 1.65, 4.75]) { B(x - .3, F, 10.2, x + .3, F + .4, 10.45, VA); B(x - .22, F + .4, 10.2, x + .22, E - .55, 10.36, VA); B(x - .3, E - .55, 10.2, x + .3, E - .15, 10.42, VA); for (const q of [-.3, .3]) K.mesh(new T.CylinderGeometry(.15, .15, .24, 8), M(VA), x + q, E - .45, 10.33).rotation.x = H2; }
      for (const x of [-5, .1, 3.2]) aken(x, 10.2, 5.9, 2, 0);
      for (const x of [-5, 3.2]) aken(x, 10.2, 2, 2.2, 0);
      aken(-2.1, 10.2, 5.9, 2, 0, .9);
      const viil = (x0, x1, z, h, dent) => { const m = (x0 + x1) / 2, y = E + .2; tahud([[[x0, y, z], [x1, y, z], [m, y + h, z]]], SH, [m, y, z - 3]);
        for (const [x, q] of [[x0 - .35, -1], [x1 + .35, 1]]) { tahud([[[x, y, z + .35], [m, y + h + .25, z + .35], [m, y + h + .25, z - 7], [x, y, z - 7]]], KAT, [m, y - 3, z - 3]); tahud([[[x, y, z + .36], [m, y + h + .25, z + .36], [m, y + h - .05, z + .36], [x - q * .5, y, z + .36]]], VA, [m, y, z - 3]); }
        if (dent) for (let x = x0 + .3; x < x1 - .2; x += .55) B(x, E - .38, z + .02, x + .28, E - .15, z + .3, VA); };
      viil(-7, 5.2, 10.2, 2.7, true); viil(-26.4, -17.5, 11.5, 1.9); viil(15.1, 24.3, 11.3, 1.9);
      K.mesh(new T.CircleGeometry(.85, 12, 0, PI), M(VA), KX, E + .55, 10.23); K.mesh(new T.CircleGeometry(.65, 12, 0, PI), M(KL), KX, E + .62, 10.26); B(KX - .04, E + .6, 10.26, KX + .04, E + 1.25, 10.3, VA);
      { const y = E + .2, a = [-26.3, y, 8.9], b = [24.6, y, 8.9], c = [24.6, y, -8.9], d = [-26.3, y, -8.9], e = [-19, y + 3, 0], f = [17.5, y + 3, 0]; tahud([[a, b, f, e], [c, d, e, f], [b, c, f], [d, a, e]], KAT, [KX, y - 5, 0]); }
      for (const [x, z] of [[-18, -2], [-10, 2], [8, -2], [16, 2]]) { B(x - .45, E + 1.5, z - .35, x + .45, E + 4, z + .35, SH); B(x - .55, E + 4, z - .45, x + .55, E + 4.2, z + .45, KAT); }
      B(-6, -2, 10.2, 4.2, F, 14.4, KIVI); K.pind(-5.8, 10.2, 4, 14.45, F);
      for (const x of [-5.4, -2.6, .8, 3.6]) { B(x - .28, F, 13.7, x + .28, 4.55, 14.25, VA, true); B(x - .36, 4.3, 13.62, x + .36, 4.5, 14.33, VA); }
      B(-6, 4.55, 10.2, 4.2, 4.95, 14.4, VA); B(-5.9, 4.95, 10.3, 4.1, 5, 14.3, KIVI);
      for (let x = -5.85; x <= 4.1; x += .45) B(x, 5, 14.24, x + .05, 5.85, 14.29, RA); for (const x of [-5.9, 4.05]) for (let z = 10.5; z < 14.2; z += .45) B(x, 5, z, x + .05, 5.85, z + .05, RA);
      B(-5.95, 5.85, 14.2, 4.15, 5.95, 14.33, RA); for (const x of [-5.95, 4]) B(x, 5.85, 10.2, x + .15, 5.95, 14.3, RA);
      { const h = maa(KX, 17.5), n = 6, d = .34; for (let i = 0; i < n; i++) B(-3.4, -1.5, 14.4 + i * d, 1.6, F - (i + 1) * (F - h) / (n + 1), 14.4 + (i + 1) * d, 0xa8a299); K.pind(-3.4, 14.4, 1.6, 14.4 + n * d + .3, (x, z) => F - Math.max(0, Math.min(1, (z - 14.4) / (n * d + .3))) * (F - h));
        for (const x of [-6, 4]) K.takista(x - .1, -1.5, 10.2, x + .1, F + 1, 14.4); K.takista(-6, -1.5, 14.35, -3.4, F + 1, 14.45); K.takista(1.6, -1.5, 14.35, 4.2, F + 1, 14.45); B(-6, F, 14.3, -3.4, F + .5, 14.45, KIVI); B(1.6, F, 14.3, 4.2, F + .5, 14.45, KIVI); for (const x of [-6, 4.05]) B(x, F, 10.2, x + .15, F + .5, 14.4, KIVI); }
      B(KX - 1.05, F, 10.2, KX + 1.05, F + 2.85, 10.26, VA); K.mesh(new T.CircleGeometry(1.05, 12, 0, PI), M(VA), KX, F + 2.85, 10.27); B(KX - .85, F, 10.26, KX + .85, F + 2.75, 10.32, PUU); K.mesh(new T.CircleGeometry(.85, 12, 0, PI), M(KL), KX, F + 2.82, 10.3); B(KX - .02, F, 10.32, KX + .02, F + 2.75, 10.34, RA);
      silt('SUURE-KÕPU MÕIS · KOOL', 4.6, .38, KX, 4.75, 14.43, 0, { bg: '#f0eee6', fg: '#2a3a4a' });
      K.uks(KX, 10.8, 0, { to: 'saal', label: 'Mine koolimajja', w: 1.7, y: F });
      { B(2.5, F, 10.3, 2.62, F + 2.1, 10.42, RA); B(2.5, F + 2.1, 10.3, 2.62, F + 2.2, 10.95, RA); K.mesh(new T.CylinderGeometry(.08, .22, .32, 10), M(0xc9a03a), 2.56, F + 1.9, 10.82);
        tegu('kell', 2.4, 11.6, F, 'Löö koolikella', ['TUND ALGAB', 'tund lõppes. kiiremini ei saa', 'keegi ei tulnud. nagu ikka'], 60, 'helistasid mõisakella', () => heli('klirin')); }
      { const h = maa(6.5, 16), m = K.inimene({ x: 6.5, z: 16, y: h, a: -.5, nimi: 'Koristaja Helgi', pose: 'seisab', look: { top: 0x3a7a8a, hair: 0x9a8a7a, age: 62, female: 1 }, jutt: ['jalad puhtaks enne', 'härra mõisnik ei käinud porisaabastega', 'sambad on ehtsad, mina ka', 'ülevalt rõdult näeb, kes suitsu teeb'] });
        K.tegu({ id: 'helgi', x: 6.5, z: 17.3, y: h, r: 1.2, label: 'Küsi kummituse kohta', fn: () => { const g = G(); g.say(m, K.pick(['käib küll. kustutab tahvlit', 'kummitus? see on direktor', 'öösel kolistab. ma ei pese pärast teda']), 2.8); if (!K.o.kumm) { K.o.kumm = 1; g.add(40, 'kuulasid mõisa kummitusest'); } } }); }
      for (const x of [-12, 11]) { const h = maa(x, 15); B(x - 1, h + .4, 14.8, x + 1, h + .5, 15.3, PUU); B(x - 1, h + .6, 14.7, x + 1, h + 1, 14.8, PUU); for (const q of [-.9, .8]) B(x + q, h - .2, 14.8, x + q + .1, h + .4, 15.25, RA); K.takista(x - 1, h, 14.7, x + 1, h + .48, 15.3); K.iste(x, 15.05, 0, { h: .5, y: h }); }
    },
    sees: {
      saal: { tee(K) {
        const { M, G, B, silt, tegu, heli } = abi(K), H = 4.8, x0 = -9, x1 = 6, z0 = -5, z1 = 10.2;
        K.pind(x0, z0, x1, z1, F); B(x0, F - .2, z0, x1, F, z1, 0x9a6a38); for (let x = x0 + 1; x < x1; x += 1.5) B(x, F, z0, x + .05, F + .005, z1, 0x7a4e26); B(x0, F + H, z0, x1, F + H + .2, z1, 0xf4f2ea);
        for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) B(a, F, b, c, F + H, d, 0xdfe4e6, true);
        for (const x of [x0 + .05, x1 - .05]) for (const z of [-2, 6]) B(x - .06, F + H - .5, z - 3, x + .06, F + H - .3, z + 3, VA);
        for (const x of [-6.5, 3.5]) for (const z of [-1, 5]) { K.mesh(new T.CylinderGeometry(.22, .26, H - .4, 12), M(VA), x, F + H / 2, z); B(x - .38, F, z - .38, x + .38, F + .2, z + .38, VA); B(x - .34, F + H - .25, z - .34, x + .34, F + H, z + .34, VA); K.ring(x, z, .28, F, F + H); }
        for (const x of [-5.5, -2, 1.5]) { B(x - .8, F + 1.1, z0 + .02, x + .8, F + 3.6, z0 + .05, VA); B(x - .65, F + 1.25, z0 + .05, x + .65, F + 3.45, z0 + .07, 0x9ac0d8); B(x - .03, F + 1.25, z0 + .07, x + .03, F + 3.45, z0 + .09, VA); }
        B(KX - .85, F, z1 - .06, KX + .85, F + 2.8, z1, PUU); K.uks(KX, z1 - .1, PI, { to: null, y: F, w: 1.6 });
        B(x1 - .06, F, 1.3, x1, F + 2.6, 2.7, PUU); silt('1. KLASS', 1, .3, x1 - .08, F + 2.85, 2, -H2, { bg: '#f0eee6', fg: '#222' }); K.uks(x1 - .1, 2, -H2, { to: 'klass', label: 'Mine klassi', y: F, w: 1.3 });
        K.asi('kroonlyhter', KX, 2, 0, { y: F + H - 1.1 }); K.valgus(KX, F + H - 1, 2, 0xffe8c0, 9, 18);
        B(-7.8, F + .75, -3.6, -6.2, F + 1.05, -1.6, 0x141416); B(-7.8, F + 1.05, -3.6, -7.7, F + 1.9, -1.6, 0x1c1c20); for (const [x, z] of [[-7.7, -3.5], [-6.4, -3.5], [-7.1, -1.8]]) B(x, F, z, x + .1, F + .75, z + .1, 0x141416); B(-6.2, F + .78, -3.4, -5.95, F + .86, -1.8, 0xf4f0e4); for (let z = -3.3; z < -1.9; z += .16) B(-6.15, F + .86, z, -5.98, F + .89, z + .07, 0x141416); K.takista(-7.8, F, -3.6, -5.95, F + 1.1, -1.6);
        tegu('klaver', -5.3, -2.6, F, 'Mängi klaverit', ['kirbuvalss. terve versioon', 'üks klahv on 1847. aastast vait', 'BRAVO. ütlesid seinad'], 80, 'andsid aulas kontserdi', () => heli('klirin'));
        [['PARUN VON KÖHA', -1], ['PRAUA VON NOHU', 3], ['PARUNI KOER', 7]].forEach(([n, z], i) => { B(x0 + .02, F + 1.5, z - .6, x0 + .08, F + 3.1, z + .6, 0xb08a30); B(x0 + .08, F + 1.62, z - .48, x0 + .1, F + 2.98, z + .48, [0x3a4a3a, 0x4a2a30, 0x2a3048][i]); B(x0 + .1, F + 1.62, z - .3, x0 + .11, F + 2.25, z + .3, [0x1c1c24, 0x5a2a40, 0x8a5a30][i]); K.mesh(K.sph(.22), M(i == 2 ? 0x9a6a3a : 0xd8b090), x0 + .14, F + 2.5, z); for (const q of [-.08, .08]) B(x0 + .33, F + 2.52, z + q - .025, x0 + .37, F + 2.57, z + q + .025, RA); silt(n, 1.1, .2, x0 + .09, F + 1.34, z, H2, { bg: '#e8d8a8', fg: '#3a2010' }); });
        tegu('parun', x0 + 1.2, -1, F, 'Vaata parunit silma', ['ta vaatab vastu', 'köhatas. ma kuulsin', 'võlgneb vist kellelegi'], 30, 'pidasid paruniga pilgusõda');
        tegu('parkett', KX, 5.5, F, 'Libista sokkidega', ['VIUHH', 'kaks meetrit. rekord', 'Helgi näeb, Helgi mäletab'], 50, 'libistasid aulaparketil', () => heli('sammud'));
        const d = K.inimene({ x: 2.6, z: -2.5, y: F, a: -.4, nimi: 'Direktor Peeter', pose: 'seisab', look: { top: 0x2a2a34, hair: 0xbababa, glasses: 1, age: 56 }, jutt: ['mõisakoolis ei joosta', 'ahi on vanem kui õppekava', 'sammastele ei toetuta', 'sa oled hiljaks jäänud. aastaid'] });
        K.tegu({ id: 'dir', x: 2.6, z: -1.2, y: F, r: 1.2, label: 'Küsi tunnistust', fn: () => { const g = G(); g.say(d, K.pick(['käitumine: rahuldav. vaevu', 'matemaatika kaks. opel ei loe', 'kehaline viis. põgenesid hästi']), 2.8); if (!K.o.tunnistus) { K.o.tunnistus = 1; g.add(60, 'said mõisakooli tunnistuse'); } } });
        K.asi('ahi', 5.3, -4.3, 0, { y: F });
      } },
      klass: { tee(K) {
        const { M, G, B, silt, tegu, heli } = abi(K), H = 3.8, x0 = 6, x1 = 15, z0 = -5, z1 = 8;
        K.pind(x0, z0, x1, z1, F); B(x0, F - .2, z0, x1, F, z1, 0x8a6036); B(x0, F + H, z0, x1, F + H + .2, z1, 0xf4f2ea);
        for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) B(a, F, b, c, F + H, d, 0xe6e0c8, true);
        for (const z of [-3, 1, 5]) { B(x1 - .05, F + .9, z - .8, x1 - .02, F + 3, z + .8, VA); B(x1 - .07, F + 1.05, z - .65, x1 - .05, F + 2.85, z + .65, 0x9ac0d8); B(x1 - .09, F + 1.05, z - .03, x1 - .07, F + 2.85, z + .03, VA); }
        B(x0, F, 1.3, x0 + .06, F + 2.6, 2.7, PUU); K.uks(x0 + .1, 2, H2, { to: 'saal', label: 'Mine aulasse', y: F, w: 1.3 });
        K.asi('tahvel', 10.5, z0 + .12, 0, { y: F });
        for (const x of [8.6, 10.6, 12.6]) for (const z of [0, 2.2, 4.4]) K.asi('koolipink', x, z, PI, { y: F }); for (const q of K.raam.asjad) if (q.n == 'koolipink') q.h = 1.3;
        K.asi('raamaturiiul', 7.4, z1 - .25, PI, { y: F }); K.asi('ahi', x0 + .6, -4.2, 0, { y: F }); K.valgus(10.5, F + H - .4, 1, 0xfff4dc, 7, 14);
        const op = K.inimene({ x: 12.4, z: -3.2, y: F, a: -.3, nimi: 'Õpetaja Ruth', pose: 'seisab', look: { top: 0x6a3a5a, hair: 0x6a4a2a, glasses: 1, age: 48, female: 1 }, jutt: ['istu. mitte sinna', 'näts suust ja opel hoovist', 'kodutöö v', 'viimane pink on kinni pandud'] });
        K.tegu({ id: 'vasta', x: 12.4, z: -1.8, y: F, r: 1.2, label: 'Vasta küsimusele', fn: () => { const g = G(), n = K.o.vasta = (K.o.vasta || 0) + 1; g.say(op, ['mitu sammast maja ees on v', 'kes mõisa ehitas v', 'mis on seitse korda kaheksa v'][(n - 1) % 3], 2.4); g.hiljem?.(2.5, () => g.say(g.P, ['neli. ma lugesin autost', 'ehitajad', 'palju'][(n - 1) % 3], 2.2)); if (n == 3) g.add(90, 'vastasid kolm korda järjest'); } });
        tegu('kriit', 9, -3.9, F, 'Joonista tahvlile', ['opel. neli ratast, peaaegu', 'direktor sarvedega', 'kirjutasid: MA EI JOONISTA TAHVLILE'], 40, 'sodisid tahvli täis');
        tegu('kompott', 14, 6.5, F, 'Joo kompotti', ['rabarber. nagu lapsepõlves', 'põhjas oli üks ploom'], 25, 'jõid koolikompotti', g => { g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 8); });
        B(13.6, F, 6.8, 14.4, F + .8, 7.6, 0x8a6236, true); K.mesh(new T.CylinderGeometry(.18, .18, .4, 10), M(0xc05a6a), 14, F + 1, 7.2);
        K.iste(8.6, .55, PI, { h: .45, y: F });
      } }
    }, tapp: []
  });
}
