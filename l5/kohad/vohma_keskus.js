// Võhma keskus: the little square of the former meat factory town, with a monument to the sausage, a sausage stall, the factory clock and a one-room museum of the meat works. Frame: the middle of the square, +z towards Tallinna street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const KIVI = 0x8a867c, VA = 0xece6d6, PUU = 0x7a5432, TU = 0x33261c, TE = 0x8a3428, KO = 0xd8b868, VORST = 0x8a3a22, ME = 0x9aa0a4, MU = 0x1e2024;
  const abi = K => {
    const M = c => K.mat(c), G = () => K.G;
    const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
    const pane = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    const silt = (t, w, h, x, y, z, a, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
    const tegu = (id, x, z, y, label, lines, p, tegi, fx) => K.tegu({ id, x, z, y, r: 1.2, label, fn: () => { const g = G(), n = K.o[id] = (K.o[id] || 0) + 1; fx?.(g, n); g.say(g.P, lines[(n - 1) % lines.length], 2.6); if (n == 1) g.add(p, tegi); } });
    const ost = (id, x, z, y, label, hind, m, utle, p, tegi) => K.tegu({ id, x, z, y, r: 1.1, label, fn: () => { const g = G(); if (!g.maksa?.(hind)) return g.say(m, 'raha enne, vorst pärast', 2.4); g.fx?.('gulp'); g.say(g.P, utle, 2.4); if (!K.o[id]) { K.o[id] = 1; g.add(p, tegi); } } });
    const heli = n => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8);
    const vorst = (x, y, z, r, l, rx = 0, ry = 0, rz = 0, c = VORST) => { const q = new T.Group(); pane(new T.CylinderGeometry(r, r, l, 10), c, x, y, z, rx, ry, rz); const d = new T.Vector3(0, l / 2, 0).applyEuler(new T.Euler(rx, ry, rz, 'YXZ')); for (const s of [-1, 1]) pane(new T.SphereGeometry(r, 10, 6), c, x + d.x * s, y + d.y * s, z + d.z * s); };
    return { M, G, B, pane, silt, tegu, ost, heli, vorst };
  };
  Koht({
    id: 'vohma_keskus', nimi: 'Võhma keskus', x: 48437, z: 87962, a: 1.277, r: 24, kaugus: 300, takso: [48474, 87962, -0.29],
    valis(K) {
      const { M, G, B, pane, silt, tegu, ost, heli, vorst } = abi(K), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const x = -10 + i * 2.5, z = -8 + j * 2.4, h = maa(x + 1.25, z + 1.2); B(x, h - .2, z, x + 2.48, h + .03, z + 2.38, (i + j) % 2 ? 0x9a968c : 0x8c887e); }
      { const h = maa(0, 0); B(-1.6, h - .3, -1.1, 1.6, h + .35, 1.1, KIVI, true); B(-1.1, h + .35, -.7, 1.1, h + 1.5, .7, 0xa29e92, true);
        B(-.07, h + 1.5, -.07, .07, h + 2.7, .07, ME); B(-.55, h + 2.6, -.07, .55, h + 2.75, .07, ME); for (const x of [-.5, -.17, .17, .5]) B(x - .05, h + 2.7, -.05, x + .05, h + 3.35, .05, ME);
        vorst(0, h + 3.45, 0, .4, 2.2, 0, 0, H2 - .18); for (const s of [-1, 1]) pane(new T.CylinderGeometry(.04, .09, .3, 6), KO, s * 1.62, h + 3.45 + s * .28, 0, 0, 0, H2 - .18);
        silt('VÕHMA VORSTILE\ntänulik rahvas', 1.9, .7, 0, h + .95, .72, 0, { bg: '#2a2a2c', fg: '#e8d8a0' });
        tegu('kummarda', 0, 2, h, 'Kummarda vorstile', ['au sulle, keeduvorst', 'mütsi maha, sinep püsti', 'vanasti lõhnas terve linn'], 60, 'austasid vorsti ausammast');
        tegu('nuusuta', -2.3, 0, h, 'Nuusuta ausammast', ['pronks. aga lootus jääb', 'küüslauku ei ole'], 20, 'nuusutasid ausammast'); }
      { const x = 8, z = 5, h = maa(x, z); pane(new T.CylinderGeometry(.09, .13, 3.2, 8), MU, x, h + 1.6, z); K.ring(x, z, .15, h, h + 3); pane(new T.CylinderGeometry(.55, .55, .22, 16), MU, x, h + 3.6, z, H2); for (const s of [1, -1]) { pane(new T.CylinderGeometry(.47, .47, .02, 16), VA, x, h + 3.6, z + s * .12, H2); B(x - .02, h + 3.6, z + s * .14 - .01, x + .02, h + 3.95, z + s * .14 + .01, MU); B(x, h + 3.58, z + s * .14 - .01, x + .28, h + 3.62, z + s * .14 + .01, MU); }
        silt('KOMBINAAT 1928', 1.5, .3, x, h + 2.8, z + .14, 0, { bg: '#7a2a20', fg: '#f4ecd8' });
        tegu('kell', x, z + 1.2, h, 'Vaata kella', ['vahetus lõppes ammu', 'kolm läbi. alati kolm läbi', 'keegi võiks üles keerata'], 30, 'kontrollisid vabriku kella'); }
      { const x = -7.5, z = 3, h = maa(x, z);
        B(x - 1.6, h - .2, z - 1.2, x + 1.6, h + 2.4, z - 1.05, KO, true); for (const q of [-1.6, 1.45]) B(x + q, h - .2, z - 1.05, x + q + .15, h + 2.4, z + .4, KO, true); B(x - 1.45, h - .2, z + .4, x + 1.45, h + 1, z + .75, PUU, true); B(x - 1.6, h + 1, z + .3, x + 1.6, h + 1.08, z + .9, VA);
        pane(new T.BoxGeometry(3.8, .12, 2.9), TE, x, h + 2.55, z - .1, .1); silt('VORSTILETT', 2.6, .45, x, h + 2.25, z + .78, 0, { bg: '#f4ecd8', fg: '#8a2418' });
        B(x - 1.4, h + 1.9, z - .7, x + 1.4, h + 1.95, z - .65, ME); for (let i = 0; i < 8; i++) vorst(x - 1.2 + i * .34, h + 1.6, z - .67, .07, .4); for (let i = 0; i < 5; i++) vorst(x - .9 + i * .25, h + 1.15, z + .6, .055, .3, H2);
        const m = K.inimene({ x, z: z - .35, y: h, a: 0, nimi: 'Aino', pose: 'seisab', look: { top: 0xe8e8e0, hair: 0xb8a090, age: 64, female: 1 }, jutt: ['kolmkümmend aastat vorsti, käed mäletavad', 'see on päris. enam-vähem', 'sinep on tasuta, leib mitte', 'poes müüakse paberit, mina müün vorsti'] });
        ost('viiner', x - .8, z + 1.5, h, 'Osta viiner (2 €)', 2, m, 'nahk plaksus. õige', 50, 'sõid Võhma viineri');
        ost('sult', x + .8, z + 1.5, h, 'Osta sülti (3 €)', 3, m, 'väriseb nagu sina hommikul', 70, 'sõid sülti'); }
      { const x = 6, z = -6.5, h = maa(x, z), y = h + 2.9;
        B(x - 3, h - .5, z - 2.2, x + 3, h + .4, z + 2.2, KIVI); B(x - 2.9, h + .4, z - 2.1, x + 2.9, y, z + 2.1, KO); K.takista(x - 3, h - .5, z - 2.2, x + 3, y + 2, z + 2.2);
        for (const s of [1, -1]) pane(new T.BoxGeometry(6.6, .14, 2.75), TE, x, y + .62, z + s * 1.18, s * .52); for (const q of [-2.88, 2.88]) for (let i = 0; i < 5; i++) B(x + q - .04, y + i * .24, z - 2.1 + i * .42, x + q + .04, y + (i + 1) * .24, z + 2.1 - i * .42, KO);
        for (const q of [-1.8, 1.8]) { B(x + q - .65, h + 1.1, z + 2.1, x + q + .65, h + 2.4, z + 2.14, VA); B(x + q - .55, h + 1.2, z + 2.14, x + q + .55, h + 2.3, z + 2.16, 0x33424e); B(x + q - .03, h + 1.2, z + 2.16, x + q + .03, h + 2.3, z + 2.18, VA); }
        B(x - .6, h + .05, z + 2.1, x + .6, h + 2.45, z + 2.15, PUU); B(x + .3, h + 1.2, z + 2.15, x + .4, h + 1.3, z + 2.2, KO);
        silt('KOMBINAADI TUBA', 3, .42, x, h + 2.72, z + 2.2, 0, { bg: '#f4ecd8', fg: '#3a2010' });
        K.uks(x, z + 2.6, 0, { to: 'tuba', label: 'Mine muuseumituppa', w: 1.2, y: h }); }
      for (const x of [-4, 4]) { const h = maa(x, 7); B(x - 1, h + .4, 6.8, x + 1, h + .48, 7.3, PUU); B(x - 1, h + .6, 6.7, x + 1, h + 1, 6.8, PUU); for (const q of [-.9, .8]) B(x + q, h, 6.8, x + q + .1, h + .4, 7.25, MU); K.takista(x - 1, h, 6.7, x + 1, h + .45, 7.3); K.iste(x, 7.05, 0, { h: .48, y: h }); }
      { const h = maa(-4, -5), m = K.inimene({ x: -4, z: -5, y: h, a: .6, nimi: 'Kalju', pose: 'seisab', look: { top: 0x4a5a3a, hair: 0xd8d8d8, age: 74 }, jutt: ['kaheksasada inimest käis tööl', 'raudtee tõi sead, viis konservid', 'praegu on vaikne. liiga vaikne', 'mul oli kapis alati viiner'] });
        K.tegu({ id: 'kalju', x: -3.2, z: -3.9, y: h, r: 1.2, label: 'Küsi vanu aegu', fn: () => { const g = G(); g.say(m, K.pick(['tapamaja korsten läks mõraga. pandi rauad ümber', 'tuulega teadis Pärnu ka, mis päev on', 'palka anti rahas, preemiat maksas']), 3); if (!K.o.kalju) { K.o.kalju = 1; g.add(40, 'kuulasid kombinaadi lugusid'); } } }); }
      { const h = maa(-9, 8); for (const q of [-9.9, -8.2]) B(q, h - .2, 7.95, q + .1, h + 1.4, 8.05, MU); silt('VÕHMA\nsüda, maks ja neerud', 2.2, .9, -9, h + 1.7, 8.07, 0, { bg: '#2a5a3a', fg: '#f4f0e0' }); }
    },
    sees: {
      tuba: { tee(K) {
        const { M, G, B, pane, silt, tegu, heli, vorst } = abi(K), H = 3, x0 = 2, x1 = 11, z0 = -11, z1 = -4.3;
        K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, 0x8a8478); B(x0, H, z0, x1, H + .2, z1, 0xe8e4d8);
        for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) B(a, 0, b, c, H, d, 0xd8e0dc, true);
        for (const [a, b, c, d] of [[x0, z0, x0 + .02, z1], [x1 - .02, z0, x1, z1], [x0, z0, x1, z0 + .02]]) B(a, 0, b, c, 1.3, d, 0x6a9a8a);
        B(5.4, 0, z1 - .06, 6.6, 2.4, z1, PUU); K.uks(6, z1 - .1, PI, { to: null, w: 1.1 }); K.valgus(6.5, H - .4, -7.5, 0xfff0d0, 7, 13);
        B(2.3, .75, -10.6, 4.1, .85, -9.5, PUU); for (const x of [2.35, 4]) for (const z of [-10.55, -9.65]) B(x, 0, z, x + .08, .75, z + .08, TU); K.takista(2.3, 0, -10.6, 4.1, .9, -9.5);
        pane(new T.CylinderGeometry(.14, .14, .6, 10), ME, 3.2, 1.1, -10.1, 0, 0, H2); pane(new T.CylinderGeometry(.22, .1, .3, 10), ME, 3.1, 1.38, -10.1); B(3.5, 1.05, -10.12, 3.6, 1.45, -10.06, MU); B(3.55, 1.4, -10.1, 3.75, 1.48, -10.02, PUU); vorst(2.6, .93, -9.9, .07, .45, 0, 0, H2);
        tegu('vanta', 3.2, -8.8, 0, 'Vänta hakkmasinat', ['krr krr krr', 'tuli välja vorst. vist', 'ära sõrmi sisse topi'], 50, 'väntasid hakkmasinat', () => heli('clank'));
        B(9.2, 0, -10.4, 10.4, .12, -9.4, ME); B(9.75, .12, -10.5, 9.85, 1.5, -10.4, ME); pane(new T.CylinderGeometry(.3, .3, .1, 14), VA, 9.8, 1.75, -10.45, H2); B(9.79, 1.75, -10.39, 9.81, 2, -10.37, TE);
        K.tegu({ id: 'kaalu', x: 9.8, z: -8.8, r: 1.2, label: 'Astu kaalule', fn: () => { const g = G(); g.say(g.P, K.pick(['92 kilo. puhas liha', '81 kilo, millest pool on kali', 'esimene sort', 'teine sort. vabandust']), 2.6); if (!K.o.kaal) { K.o.kaal = 1; g.add(30, 'kaalusid ennast nagu toodang'); } } });
        for (const z of [-8.4, -6.6]) { B(x1 - .6, 1.9, z - .8, x1 - .55, 1.95, z + .8, ME); for (let i = 0; i < 6; i++) vorst(x1 - .57, 1.55, z - .65 + i * .26, .07, .5); B(x1 - .62, 0, z - .82, x1 - .55, 1.95, z - .76, ME); B(x1 - .62, 0, z + .76, x1 - .55, 1.95, z + .82, ME); } K.takista(x1 - .7, 0, -9.3, x1, 2, -5.7);
        tegu('rest', x1 - 1.5, -7.5, 0, 'Näpista vorsti', ['eksponaat. kahju', 'muuseumitöötaja nägi'], 25, 'näpistasid eksponaati');
        for (const y of [.5, 1.1, 1.7]) { B(x0, y, -7.6, x0 + .45, y + .05, -5.4, PUU); for (let i = 0; i < 7; i++) { pane(new T.CylinderGeometry(.11, .11, .2, 10), ME, x0 + .25, y + .15, -7.4 + i * .3); pane(new T.CylinderGeometry(.113, .113, .09, 10), TE, x0 + .25, y + .15, -7.4 + i * .3); } } K.takista(x0, 0, -7.6, x0 + .45, 1.9, -5.4);
        tegu('konserv', x0 + 1.3, -6.5, 0, 'Loe purgi silti', ['tõusnud põrsas tomatis', 'parim enne 1994', 'koostis: liha ja usk'], 30, 'uurisid konserve');
        for (let i = 0; i < 4; i++) { const x = 4.8 + i * 1.15; B(x - .45, 1.45, z0 + .02, x + .45, 2.15, z0 + .06, TU); B(x - .37, 1.52, z0 + .06, x + .37, 2.08, z0 + .07, [0x9a9488, 0xb0a890, 0x8a8a84, 0xa89c80][i]); }
        silt('PARIM VAHETUS', 2.2, .3, 6.5, 2.45, z0 + .07, 0, { bg: '#7a2a20', fg: '#f4ecd8' });
        tegu('foto', 6.5, -9.8, 0, 'Otsi fotolt tuttavat', ['see on vist vanaema', 'kõigil valged mütsid, otsi siis', 'üks mees peidab viinerit'], 30, 'otsisid fotodelt tuttavaid');
        const m = K.inimene({ x: 7.8, z: -9, a: -.5, nimi: 'Giid Sirje', pose: 'seisab', look: { top: 0xf0f0ea, hair: 0x8a4a2a, glasses: 1, age: 51, female: 1 }, jutt: ['müts pähe, siin on hügieen', 'ekskursioon kestab ühe viineri', 'see masin töötas kolmes vahetuses'] });
        K.tegu({ id: 'maitse', x: 7.8, z: -7.8, r: 1.2, label: 'Küsi degusteerimist', fn: () => { const g = G(), n = K.o.maitse = (K.o.maitse || 0) + 1; if (n > 3) return g.say(m, 'muuseum ei ole söökla', 2.4); g.fx?.('gulp'); g.say(m, ['üks ketas. näki aeglaselt', 'teine ketas, ära harju', 'viimane. päriselt'][n - 1], 2.4); if (n == 3) g.add(60, 'degusteerisid kolm ketast'); } });
      } }
    }, tapp: []
  });
}
