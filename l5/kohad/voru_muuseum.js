// Võrumaa muuseum on Katariina allee: the two storey pale house of the early eighties, inside one hall of the stone age by lake Tamula and one of town and country life with the Võro language. Frame: the middle of the front wing's street wall, +z out.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SEIN = 0xcfc4ae, TELLIS = 0x9a5a42, TUME = 0x383a3c, KL = 0x3d5a6c, VA = 0xf0ece0, PU = 0x8a5a34, LIIV = 0xc0a878, SAVI = 0xa86a40, PN = 0x9a2a2a;
  const abi = K => {
    const M = c => K.mat(c), kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
    const pane = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    const silt = (s, w, h, x, y, z, ry = 0, bg = '#f0e6cc', fg = '#3a2010') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
    return { M, kast, pane, silt };
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const KUJU = [[12.2, 0], [-12.1, 0], [-12.3, -13.3], [0, -13.3], [-.2, -25.3], [12.2, -25.4]];

  Koht({
    id: 'voru_muuseum', nimi: 'Võrumaa muuseum', x: 135651.1, z: 172440.9, a: 139.5 * PI / 180, r: 32, kaugus: 350, etak: [6759505], takso: [135656.3, 172434.8, 2.43],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, { M, kast, pane, silt } = abi(K);
      const tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      KUJU.forEach(([x0, z0], i) => {
        const [x1, z1] = KUJU[(i + 1) % KUJU.length], dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), nx = dz / L, nz = -dx / L;
        const q = (u, out, c, hw, hd, y0, y1, s = false) => K.kastR(x0 + dx * u / L + nx * out, z0 + dz * u / L + nz * out, a, hw, hd, y0, y1, M(c), s);
        q(L / 2, -.18, SEIN, L / 2, .18, -2, 8, true); q(L / 2, .08, TUME, L / 2 + .1, .12, 7.8, 8.3); q(L / 2, .03, TELLIS, L / 2, .03, -2, .8);
        const n = Math.floor((L - 1) / 2.4); for (let k = 0; k < n; k++) { const u = L / 2 + (k - (n - 1) / 2) * 2.4, x = x0 + dx * u / L; q(u + 1.2, .05, TELLIS, .3, .05, .8, 7.8); for (const y of [1.3, 4.6]) { if (i == 0 && y < 2 && Math.abs(x) < 2.2) continue; q(u, .03, TUME, .72, .03, y, y + 1.9); q(u, .06, KL, .64, .02, y + .08, y + 1.82); q(u, .09, TUME, .025, .02, y + .08, y + 1.82); } }
      });
      const s = new T.ShapeGeometry(new T.Shape(KUJU.map(([x, z]) => new T.Vector2(x, -z)))); s.rotateX(-H2); K.mesh(s, M(0x56544f), 0, 8.05, 0);
      kast(TUME, 0, 0, .06, 2.2, 2.7, .08); for (const s of [-1, 1]) { kast(KL, s * .52, .15, .11, .9, 2.4, .03); kast(0xd8b050, s * .12, 1.1, .15, .06, .45, .04); } kast(VA, 0, 2.9, .9, 4.4, .22, 1.8); silt('VÕRUMAA MUUSEUM', 5.4, .6, 0, 3.75, .12);
      K.pind(-1.6, 0, 1.6, 1, .04); K.uks(0, .14, 0, { to: 'muinas', label: 'Astu muuseumi', w: 1.6 });
      { const x = -5.5, z = 2.2, y = maa(x, z); pane(new T.CylinderGeometry(.85, .85, .28, 16), 0x8a8680, x, y + .78, z, H2); pane(new T.CylinderGeometry(.14, .14, .3, 8), 0x3a3836, x, y + .78, z, H2); K.takista(x - .85, y - .2, z - .2, x + .85, y + 1.6, z + .2); tegu('veski', x, z + 1, 'Katsu veskikivi', () => { const g = G(); g.say(g.P, K.pick(['raske. jätan siia', 'vanaisa jahvatas. mina ei viitsi', 'kivi ei vasta']), 2.4); if (!o.veski) { o.veski = 1; g.add(20, 'katsusid veskikivi'); } }); }
      { const x = 5.8, z = 2.4, y = maa(x, z); pane(new T.CylinderGeometry(.45, .45, 3, 10, 1, false, 0, PI), PU, x, y + .45, z, 0, 0, -H2); kast(0x5a3a22, x, y + .42, z, 2.8, .04, .7); for (const s of [-1, 1]) pane(new T.ConeGeometry(.45, .8, 10), PU, x + s * 1.9, y + .45, z, 0, 0, -s * H2); K.takista(x - 2.3, y - .2, z - .5, x + 2.3, y + .5, z + .5); silt('HAABJAS', 1, .28, x, y + .28, z + .48); tegu('paat', x, z + 1.1, 'Sõua kuival', () => { const g = G(), n = o.paat = (o.paat || 0) + 1; heli(K, 'sammud'); g.say(g.P, ['muru on tüüne', 'ei liigu. tüüpiline', 'kapten nõuab õlut'][(n - 1) % 3], 2.4); if (n == 1) g.add(30, 'sõudsid muru peal'); }); }
    },
    sees: {
      muinas: { h: 3.4, valgus: { taevas: 0xffecd0, maa: 0x6a5a48 }, tee(K) {
        const G = () => K.G, o = K.o, { M, kast, pane, silt } = abi(K), tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn }), SE = 0xbfae90;
        K.pind(-11.6, -12.9, 11.6, -.2, 0); for (let i = 0; i < 29; i++) kast(i % 2 ? 0x8a6a48 : 0x7e6042, -11.2 + i * .8, -.1, -6.55, .8, .1, 12.7);
        K.box(-11.75, 0, -13.1, 11.75, 3.4, -12.9, M(SE)); K.box(-11.75, 0, -.2, 11.75, 3.4, -.05, M(SE)); K.box(-11.75, 0, -12.9, -11.6, 3.4, -.2, M(SE)); K.box(11.6, 0, -12.9, 11.75, 3.4, -.2, M(SE)); kast(0xd8d0bc, 0, 3.4, -6.55, 23.5, .1, 12.9);
        for (const x of [-7.2, -4.8, 4.8, 7.2]) { kast(TUME, x, 1.2, -.24, 1.5, 1.9, .04); kast(0xa8c8d8, x, 1.28, -.27, 1.34, 1.74, .03); }
        kast(TUME, 0, 0, -.23, 2, 2.5, .06); K.uks(0, -.22, PI, { to: null, w: 1.6 });
        kast(PU, 6, 0, -12.86, 2, 2.5, .06); silt('LINN JA MAA', 1.9, .42, 6, 2.85, -12.85); K.uks(6, -12.84, 0, { to: 'linn', label: 'Mine järgmisse saali', w: 1.4 });
        silt('TAMULA RAHVAS · kiviaeg', 4.6, .5, -4.6, 2.9, -12.86);
        kast(LIIV, -7, 0, -10.6, 7.4, .12, 4.4); kast(0x4a7a9a, -10.2, .13, -10.6, 1.6, .02, 4.2); K.takista(-10.7, 0, -12.9, -3.3, .9, -8.4);
        for (let i = 0; i < 6; i++) pane(new T.CylinderGeometry(.04, .06, 1.5, 6), TUME, -5.2 + Math.sin(i) * .7, .75, -11.3 + Math.cos(i) * .7, -Math.cos(i) * .5, 0, Math.sin(i) * .5);
        pane(new T.ConeGeometry(.95, 1.3, 9, 1, true), 0x8a6a48, -5.2, .9, -11.3);
        for (let i = 0; i < 4; i++) pane(new T.CylinderGeometry(.05, .05, .5, 5), PU, -7.4, .19, -10, H2, i * .8); pane(new T.ConeGeometry(.16, .45, 6), 0xf08a28, -7.4, .42, -10);
        for (const [x, z] of [[-8.6, -11.4], [-8.2, -9.3]]) { pane(new T.SphereGeometry(.22, 8, 6, 0, PI * 2, PI * .3, PI * .7), SAVI, x, .34, z); pane(new T.TorusGeometry(.16, .025, 4, 10), SAVI, x, .48, z, H2); }
        pane(new T.CylinderGeometry(.02, .02, 2, 5), PU, -9.4, 1, -9.6, 0, 0, .25); pane(new T.ConeGeometry(.06, .2, 4), 0x8a8884, -9.66, 2.05, -9.6, 0, 0, .25);
        const h = K.inimene({ x: -6.5, z: -9.4, y: .12, a: .6, nimi: 'kiviaja Ürgo', pose: 'seisab', jutt: ['uhh. kala', 'tuli hea. tuli soe', 'mina vana. juba kakskümmend viis', 'Opel? meie ajal jalg', 'tegelikult olen praktikant'], look: { top: 0x6a4a2a, hair: 0x3a2a1a, age: 25 } });
        tegu('tuli', -7.2, -7.7, 'Puhu lõkkesse', () => { const g = G(); const [X, Z] = K.linna(-7.4, -10); g.puff?.(g.V(X, g.P.p.y + .6, Z), 8, 0x9a9a9a); g.say(g.P, 'silmad täis kunsttuhka', 2.4); g.say(h, 'uhh. tubli', 2); if (!o.tuli) { o.tuli = 1; g.add(30, 'puhusid muuseumi lõket'); } });
        const vitriin = (x, z, asjad) => { kast(PU, x, 0, z, 1.5, .85, .8, true); kast(0x2a3a3c, x, .85, z, 1.36, .03, .68); for (const s of [-.72, .72]) for (const q of [-.36, .36]) kast(0xc8d4d8, x + s, .85, z + q, .04, .55, .04); kast(0xc8d4d8, x, 1.4, z, 1.5, .03, .8); asjad(x, z); };
        vitriin(2, -5, (x, z) => { for (let i = 0; i < 5; i++) pane(new T.ConeGeometry(.07, .22, 4), 0x8a8884, x - .5 + i * .25, .92, z, H2, i * .6); });
        vitriin(5, -5, (x, z) => { for (let i = 0; i < 9; i++) pane(new T.SphereGeometry(.045, 6, 4), 0xd8901c, x - .4 + i * .1, .92, z + Math.sin(i) * .15); });
        vitriin(8, -5, (x, z) => { pane(new T.TorusGeometry(.2, .03, 5, 14), 0xe8dcc0, x - .2, .9, z, H2); pane(new T.ConeGeometry(.04, .5, 5), 0xe8dcc0, x + .3, .92, z, 0, .5, H2); });
        tegu('kirves', 2, -3.9, 'Uuri kivikirvest', () => { const g = G(); g.say(g.P, 'sellega saaks veel puid lõhkuda', 2.4); if (!o.kirves) { o.kirves = 1; g.add(20, 'uurisid kivikirvest'); } });
        tegu('merevaik', 5, -3.9, 'Loe merevaigu silti', () => { const g = G(); g.say(g.P, 'kiviaja kuldkett. paneks Alxile', 2.4); if (!o.vaik) { o.vaik = 1; g.add(20, 'imetlesid merevaiku'); } });
        tegu('luu', 8, -3.9, 'Koputa klaasile', () => { const g = G(), n = o.klaas = (o.klaas || 0) + 1; heli(K, 'klirin'); g.say(g.P, n < 3 ? 'keegi ei vastanud' : 'PIIKS. valvur ärkab', 2.4); if (n == 3) g.add(30, 'koputasid muuseumi klaasile'); });
        K.asi('pink', 1, -8.4, 0); kast(PU, 1, .42, -8.4, 1.8, .06, .4); K.iste(.6, -8.4, 0, { h: .48 }); K.iste(1.4, -8.4, 0, { h: .48 });
        K.valgus(-6.5, 3, -9, 0xffc880, 8, 9); K.valgus(5, 3.1, -5, 0xfff0d8, 7, 10);
      } },
      linn: { h: 3.4, valgus: { taevas: 0xfff0dc, maa: 0x74665a }, tee(K) {
        const G = () => K.G, o = K.o, { M, kast, pane, silt } = abi(K), tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn }), SE = 0xd4ccb4;
        K.pind(.3, -25, 11.6, -12.9, 0); for (let i = 0; i < 15; i++) kast(i % 2 ? 0x8a6a48 : 0x7e6042, .67 + i * .755, -.1, -18.95, .76, .1, 12.1);
        K.box(.15, 0, -25.2, 11.75, 3.4, -25, M(SE)); K.box(.15, 0, -12.9, 11.75, 3.4, -12.75, M(SE)); K.box(.15, 0, -25, .3, 3.4, -12.9, M(SE)); K.box(11.6, 0, -25, 11.75, 3.4, -12.9, M(SE)); kast(0xd8d0bc, 5.95, 3.4, -18.95, 11.7, .1, 12.4);
        kast(PU, 6, 0, -12.93, 2, 2.5, .06); K.uks(6, -12.94, PI, { to: 'muinas', label: 'Mine tagasi', w: 1.4 });
        kast(TUME, 2.6, 0, -24, 3.8, .2, 1.4, true);
        for (const [x, seelik, vest, p] of [[1.6, PN, VA, 1], [3.6, 0x2a3a5a, VA, 0]]) { p ? pane(new T.CylinderGeometry(.18, .45, .9, 12), seelik, x, .65, -24) : (kast(seelik, x - .13, .2, -24, .2, .85, .22), kast(seelik, x + .13, .2, -24, .2, .85, .22)); kast(vest, x, 1.05, -24, .48, .6, .28); kast(p ? 0x2a2a30 : PN, x, 1.1, -23.85, .34, .45, .03); pane(new T.SphereGeometry(.15, 8, 6), 0xd8b090, x, 1.83, -24); p ? pane(new T.CylinderGeometry(.17, .17, .1, 10), PN, x, 1.98, -24) : pane(new T.CylinderGeometry(.14, .16, .2, 10), 0x1c1c20, x, 2.02, -24); if (p) pane(new T.CylinderGeometry(.11, .11, .03, 10), 0xd8d8e0, x, 1.45, -23.83, H2); }
        silt('RAHVARÕIVAD', 2.2, .4, 2.6, 2.6, -24.96);
        tegu('sold', 1.6, -22.6, 'Imetle sõlge', () => { const g = G(); g.say(g.P, 'sõlg nagu taldrik. supp mahuks sisse', 2.6); if (!o.solg) { o.solg = 1; g.add(30, 'imetlesid suurt sõlge'); } });
        kast(PU, 8.6, 0, -23.8, 1.8, .75, .8, true); pane(new T.BoxGeometry(1.1, .08, .42), 0xc89a5a, 8.6, .82, -23.8, 0, .15); for (let i = 0; i < 6; i++) pane(new T.BoxGeometry(.9, .006, .008), 0xe8e8e8, 8.6, .865, -23.92 + i * .048, 0, .15);
        tegu('kannel', 8.6, -22.6, 'Näpi kannelt', () => { const g = G(), n = o.kannel = (o.kannel || 0) + 1; heli(K, 'klirin'); g.say(g.P, ['plõnn', 'plõnn PLÕNN', 'see oli peaaegu viis'][(n - 1) % 3], 2.2); if (n == 3) g.add(50, 'mängisid muuseumi kannelt'); });
        const tahv = K.silt('VÕRO KIIL\nkohuke? ei, kohopiimakomm\näitüma = aitäh\nhää = hea\nütsik = üksik', 3.6, 1.8, { bg: '#2a4a3a', fg: '#f0ecd8' }); tahv.position.set(11.56, 1.9, -19); tahv.rotation.y = -H2;
        const m = K.inimene({ x: 9.6, z: -20.5, a: -H2 + .5, nimi: 'giid Maie', pose: 'seisab', jutt: ['tere. siin majas räägime võro keelt ka', 'Võru linn on 1784. aastast', 'ärge näppige. no hea küll, kannelt võib', 'kiviaeg on eelmises saalis, teie olete siin', 'äitüma, et tulite'], look: { top: 0x3a5a4a, hair: 0x9a6a3a, glasses: 1, age: 47, female: 1 } });
        tegu('sona', 10.3, -18.4, 'Harjuta võro keelt', () => { const g = G(), n = o.sona = (o.sona || 0) + 1; g.say(g.P, ['äitüma', 'hää ollu', 'üts olu, palun', 'ma kõnõlõ võro kiilt. vist'][(n - 1) % 4], 2.4); g.hiljem?.(2.5, () => g.say(m, ['väga hää', 'aktsent nagu tallinlasel', 'olu saab poest', 'nüüd oled peaaegu võrokene'][(n - 1) % 4], 2.4)); if (n == 4) g.add(60, 'õppisid neli sõna võro keelt'); });
        kast(PU, 3.4, 0, -17.6, 2.6, .8, 1.8, true); kast(0x6a8a5a, 3.4, .8, -17.6, 2.5, .03, 1.7); kast(0x4a7a9a, 2.35, .83, -17.6, .4, .012, 1.7); for (let i = 0; i < 18; i++) { const x = 2.85 + i % 6 * .3, z = -18.2 + (i / 6 | 0) * .55; kast(VA, x, .83, z, .18, .1, .24); pane(new T.ConeGeometry(.17, .09, 4), 0x9a4a34, x, .975, z, 0, PI / 4); } kast(VA, 3.6, .83, -17.3, .1, .32, .1);
        tegu('makett', 3.4, -16, 'Uuri maketti', () => { const g = G(); g.say(g.P, K.pick(['nii väike Võru. Opel ei mahu', 'leidsin poe üles', 'järv on õiges kohas']), 2.4); if (!o.makett) { o.makett = 1; g.add(30, 'uurisid vana Võru maketti'); } });
        K.valgus(4, 3.1, -18, 0xfff0d8, 7, 10); K.valgus(7, 3.1, -23, 0xfff0d8, 6, 8);
      } }
    }, tapp: []
  });
}
