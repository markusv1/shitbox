// Võru culture house Kannel: the big pale block of the sixties with a glass front, a canopy on pillars and a high stage tower, inside a foyer and the hall with a stage and a cinema screen. Frame: the middle of the entrance end, +z out of the door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SEIN = 0xd9cfb8, SEIN2 = 0xb9a78a, TUME = 0x3f3a36, KL = 0x3d5a6c, VA = 0xf0ece0, PU = 0x8a5a34, PN = 0x8a2a30, KULD = 0xd8b050;
  const abi = K => {
    const M = c => K.mat(c), kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
    const pane = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    const silt = (s, w, h, x, y, z, ry = 0, bg = '#f0e6cc', fg = '#3a2010') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
    return { M, kast, pane, silt };
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const KUJU = [[16, 0], [-16, 0], [-16, -16.3], [-10.5, -16.5], [-10.6, -23], [-11.6, -23.1], [-11.5, -58], [-9.5, -58], [-9.3, -73.4], [16.2, -73.4]];
  const PLAKAT = ['TÄNA KINOS\nOPEL 2', 'PEOÕHTU\nakordion', 'RAHVATANTS\nja supp', 'KINO\npopkorn 2 €'];

  Koht({
    id: 'voru_kannel', nimi: 'Võru Kannel', x: 136145.4, z: 172697, a: 139 * PI / 180, r: 45, kaugus: 450, etak: [500024], takso: [136151.3, 172690.2, 2.43],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, { M, kast, pane, silt } = abi(K);
      const tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      KUJU.forEach(([x0, z0], i) => {
        const [x1, z1] = KUJU[(i + 1) % KUJU.length], dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), nx = dz / L, nz = -dx / L;
        const q = (u, out, c, hw, hd, y0, y1, s = false) => K.kastR(x0 + dx * u / L + nx * out, z0 + dz * u / L + nz * out, a, hw, hd, y0, y1, M(c), s);
        q(L / 2, -.2, SEIN, L / 2, .2, -2, 10.5, true); q(L / 2, .08, SEIN2, L / 2 + .08, .1, 10.1, 10.7); q(L / 2, .03, 0x8a8478, L / 2, .03, -2, .6);
        if (i) { const n = Math.floor(L / 3.2); for (let k = 0; k < n; k++) { const u = L / 2 + (k - (n - 1) / 2) * 3.2; for (const y of [1.2, 4.6]) { q(u, .03, VA, .68, .03, y, y + 2.1); q(u, .06, KL, .58, .02, y + .1, y + 2); } } }
      });
      const s = new T.ShapeGeometry(new T.Shape(KUJU.map(([x, z]) => new T.Vector2(x, -z)))); s.rotateX(-H2); K.mesh(s, M(0x56544f), 0, 10.4, 0);
      kast(SEIN, 1.5, 10.3, -55, 20, 7.2, 14); kast(SEIN2, 1.5, 17.3, -55, 20.4, .3, 14.4); for (let i = -3; i <= 3; i++) kast(SEIN2, 1.5 + i * 2.7, 10.4, -47.9, .35, 6.9, .15);
      kast(TUME, 0, .1, .02, 22, 8.2, .08); for (let i = 0; i < 12; i++) { const x = -10.1 + i * 1.836; if (Math.abs(x) < 1.4) kast(KL, x, 3.5, .08, 1.6, 4.6, .04); else kast(KL, x, .55, .08, 1.6, 7.55, .04); } kast(VA, 0, 3.45, .12, 22, .16, .06); kast(VA, 0, 5.9, .12, 22, .12, .06);
      for (const x of [-10, -5, 5, 10]) { const y = maa(x, 2.8); K.mesh(K.cyl(.22, .22, 3.6, 10), M(VA), x, y + 1.6, 2.8); K.ring(x, 2.8, .25, y, y + 3); }
      kast(VA, 0, 3.3, 1.6, 23, .35, 3.2); silt('KANNEL', 7, 1.2, 0, 9.2, .14, 0, '#d9cfb8', '#5a2a20'); silt('KINO · TEATER · SAAL', 6, .5, 0, 3.9, 3.22, 0, '#8a2a30', '#ffffff');
      kast(TUME, 0, 0, .1, 2.4, 2.8, .08); for (const s of [-1, 1]) { kast(KL, s * .57, .2, .16, 1, 2.45, .03); kast(KULD, s * .15, 1.1, .2, .07, .5, .05); }
      K.pind(-1.6, 0, 1.6, 1, .04); K.uks(0, .2, 0, { to: 'fuajee', label: 'Astu kultuurimajja', w: 1.8 });
      PLAKAT.slice(0, 2).forEach((s, i) => { const x = i ? 7.5 : -7.5, z = 4.2, y = maa(x, z); kast(TUME, x, y - .3, z, .1, 1.2, .1); kast(TUME, x, y + .8, z, 1.3, 1.7, .1); silt(s, 1.15, 1.5, x, y + 1.65, z + .07, 0, i ? '#e8c030' : '#1c2a4a', i ? '#3a2010' : '#ffffff'); K.takista(x - .65, y - .3, z - .1, x + .65, y + 2.5, z + .1); tegu('plakat' + i, x, z + 1.1, 'Loe plakatit', () => { const g = G(); g.say(g.P, i ? 'akordion ja õlu. olen kohal' : 'OPEL 2. seekord ta käivitub', 2.6); if (!o['pl' + i]) { o['pl' + i] = 1; g.add(20, 'lugesid Kandle plakatit'); } }); });
      { const x = -3.6, z = 4, y = maa(x, z); const m = K.inimene({ x, z, y, a: .4, nimi: 'akordionist Ilmar', pose: 'seisab', jutt: ['mängin peatuseta. kui makstakse', 'kannel on maja nimi, mul on lõõts', 'lugusid on kaks. mõlemad pikad', 'proov jäi vahele, pidu mitte'], look: { top: 0x6a2f2a, hair: 0xa8a8a8, age: 66 } }); kast(PN, x + .1, y + .95, z + .27, .5, .4, .25); for (let i = 0; i < 5; i++) kast(VA, x - .1 + i * .1, y + .95, z + .41, .03, .4, .02);
        tegu('lugu', x, z + 1.2, 'Telli lugu (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(m, 'tasuta ma ainult häälestan', 2.2); heli(K, 'klirin'); const n = o.lugu = (o.lugu || 0) + 1; g.say(m, ['tii-lii-lii, vanaema koer', 'see on valss. vist', 'sama lugu aeglasemalt'][(n - 1) % 3], 2.8); g.cheer?.(g.P); if (n == 1) g.add(40, 'tellisid akordionistilt loo'); }); }
    },
    sees: {
      fuajee: { h: 4, valgus: { taevas: 0xfff4e0, maa: 0x8a7a66 }, tee(K) {
        const G = () => K.G, o = K.o, { M, kast, pane, silt } = abi(K), tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn }), SE = 0xe6dcc4;
        K.pind(-11, -12, 11, -.2, 0); for (let i = 0; i < 22; i++) for (let j = 0; j < 12; j++) kast((i + j) % 2 ? 0xa89880 : 0x8a7a68, -10.5 + i, -.1, -11.5 + j, 1, .1, 1);
        K.box(-11.15, 0, -12.2, 11.15, 4, -12, M(SE)); K.box(-11.15, 0, -.2, 11.15, 4, -.05, M(SE)); K.box(-11.15, 0, -12, -11, 4, -.2, M(SE)); K.box(11, 0, -12, 11.15, 4, -.2, M(SE)); kast(0xd8d0bc, 0, 4, -6.1, 22.3, .1, 12.2);
        for (const x of [-8, -5, 5, 8]) { kast(VA, x, .6, -.24, 2.6, 2.9, .04); kast(0xa8c8d8, x, .7, -.27, 2.4, 2.7, .03); }
        kast(TUME, 0, 0, -.23, 2.2, 2.6, .06); K.uks(0, -.22, PI, { to: null, w: 1.6 });
        for (const x of [-5, 5]) { K.mesh(K.cyl(.3, .3, 4, 12), M(VA), x, 2, -7); K.ring(x, -7, .33, 0, 4); }
        kast(PU, 0, 0, -11.96, 3, 2.9, .06); for (const s of [-1, 1]) { kast(0x6a4428, s * .72, .05, -11.92, 1.36, 2.75, .04); kast(KULD, s * .14, 1.15, -11.88, .06, .4, .04); } silt('SAAL', 1.4, .45, 0, 3.3, -11.95); K.uks(0, -11.94, 0, { to: 'saal', label: 'Mine saali', w: 1.6 });
        kast(PU, -8.6, 0, -6.6, .4, 1.05, 5, true); kast(VA, -8.6, 1.05, -6.6, .55, .07, 5.1); for (let i = 0; i < 11; i++) { kast(TUME, -10.6, 1.75, -8.7 + i * .42, .5, .05, .05); if (i % 3 != 2) kast([0x3a4a6a, 0x6a3a2a, 0x4a5a3a, 0x2a2a30][i % 4], -10.5, .7, -8.7 + i * .42, .3, 1.05, .34); } silt('GARDEROOB', 2.4, .42, -10.96, 2.7, -6.6, H2);
        const g1 = K.inimene({ x: -9.5, z: -5.6, a: H2, nimi: 'garderoobitädi Aino', pose: 'seisab', jutt: ['number ära kaota', 'eelmine aasta jäi siia üks mees', 'jope siia, müts kaasa', 'saalis õllega ei käi. ma näen läbi seina'], look: { top: 0x4a3a5a, hair: 0xd0ccc4, glasses: 1, age: 69, female: 1 } });
        tegu('jope', -7.8, -5.6, 'Anna jope hoiule', () => { const g = G(), n = o.jope = (o.jope || 0) + 1; g.say(g1, n % 2 ? 'sul pole jopet. võtan habeme' : 'siin su number: 1 ja pool', 2.6); if (n == 1) g.add(30, 'käisid Kandle garderoobis'); });
        kast(PN, 7.6, 0, -8.6, 1.8, 1.05, .8, true); kast(VA, 7.6, 1.05, -8.6, 1.9, .06, .9); kast(0xbcd4dc, 7.2, 1.11, -8.6, .6, .55, .5); for (let i = 0; i < 16; i++) pane(new T.SphereGeometry(.07, 5, 3), 0xf4e090, 7.0 + i % 4 * .13, 1.2 + (i >> 2) * .07, -8.5 + i % 3 * .1); for (let i = 0; i < 3; i++) kast(PN, 7.9 + i * .22, 1.11, -8.4, .16, .24, .16); silt('POPKORN', 1.6, .4, 7.6, .7, -8.17);
        const m = K.inimene({ x: 7.6, z: -9.5, a: 0, nimi: 'piletimüüja Kaja', pose: 'seisab', jutt: ['pilet ja popkorn, muu on mure', 'film algas. eile', 'vaikus saalis, krõbin lubatud', 'kommipaber on keelatud relv'], look: { top: 0x8a2a30, hair: 0x3a2a1a, age: 29, female: 1 } });
        tegu('popp', 7.6, -7.5, 'Osta popkorn (2 €)', () => { const g = G(); if (!g.maksa?.(2)) return g.say(m, 'lõhn on tasuta. tera mitte', 2.4); g.fx?.('gulp'); g.say(g.P, K.pick(['soolane. täpselt', 'pool läks habemesse', 'sõin ära enne filmi']), 2.4); if (!o.popp) { o.popp = 1; g.add(40, 'ostsid kinopopkorni'); } });
        for (let i = 0; i < 4; i++) { const x = 10.96, z = -10.4 + i * 2.6 + (i > 1 ? 2.4 : 0); silt(PLAKAT[i], 1.2, 1.5, x, 1.9, z, -H2, ['#1c2a4a', '#8a2a30', '#2a5a4a', '#3a2a18'][i], '#ffffff'); }
        kast(PN, 8, .1, -2.6, 2.4, .36, .8); kast(PN, 8, .46, -2.95, 2.4, .5, .14); K.takista(6.8, 0, -3, 9.2, .5, -2.2); for (const x of [7.4, 8.6]) K.iste(x, -2.6, 0, { h: .48 });
        tegu('peegel', 10, -5, 'Vaata peeglisse', () => { const g = G(); g.say(g.P, K.pick(['kultuurne mees', 'soeng nagu koorikoor', 'sobin lavale. lava taha']), 2.4); if (!o.peegel) { o.peegel = 1; g.add(20, 'sättisid end teatripeeglis'); } }); kast(KULD, 10.97, .4, -5.1, .04, 2.2, 1.2); kast(0xbcd4dc, 10.94, .48, -5.1, .03, 2.04, 1.04);
        for (const x of [-6, 0, 6]) K.valgus(x, 3.6, -6, 0xffe8c0, 7, 10);
      } },
      saal: { h: 5.5, valgus: { taevas: 0x9a90a8, maa: 0x4a3c34 }, tee(K) {
        const G = () => K.G, o = K.o, { M, kast, pane, silt } = abi(K), tegu = (id, x, z, label, fn, r = 1.3, y = 0) => K.tegu({ id, x, z, y, r, label, fn }), SE = 0x7a5a48;
        K.pind(-9, -34, 9, -12.2, 0); kast(0x6a4a34, 0, -.1, -23.1, 18, .1, 22.2);
        K.box(-9.2, 0, -34.2, 9.2, 5.5, -34, M(SE)); K.box(-9.2, 0, -12.2, 9.2, 5.5, -12, M(SE)); K.box(-9.2, 0, -34, -9, 5.5, -12.2, M(SE)); K.box(9, 0, -34, 9.2, 5.5, -12.2, M(SE)); kast(0x4a3a34, 0, 5.5, -23.1, 18.4, .1, 22.4);
        for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { kast(VA, s * 8.97, 0, -14 - i * 3.6, .06, 5.4, .4); kast(0xffe2a0, s * 8.9, 2.8, -15.8 - i * 3.6, .08, .3, .3); }
        kast(TUME, 0, 0, -12.23, 2.2, 2.6, .06); K.uks(0, -12.24, PI, { to: 'fuajee', label: 'Mine fuajeesse', w: 1.6 });
        kast(PU, 0, 0, -31.5, 14, .45, 5, true); K.pind(-7, -34, 7, -29, .45); kast(PU, 0, 0, -28.75, 2, .22, .5); K.pind(-1, -29, 1, -28.5, .22);
        for (const s of [-1, 1]) for (let i = 0; i < 6; i++) K.mesh(K.cyl(.26, .3, 4.4, 8), M(i % 2 ? PN : 0x74222a), s * (6.4 + i * .42), 2.65, -29.6); kast(PN, 0, 4.7, -29.6, 18, .8, .4); for (const s of [-1, 1]) K.takista(s * 7.7 - 1.3, 0, -30, s * 7.7 + 1.3, 4, -29.2);
        kast(TUME, 0, 1, -33.96, 9.4, 3.8, .06);
        const ekraan = K.mesh(new T.PlaneGeometry(9, 3.5), new T.MeshBasicMaterial({ color: 0xd8d8e0 }), 0, 2.9, -33.9); K.lahti(ekraan);
        const auto = new T.Group(); K.g.add(auto); K.lahti(auto); const osa = (c, x, y, w, h) => auto.add(new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: c }))) && auto.children.at(-1).position.set(x, y, 0);
        osa(0xb03a3a, 0, 0, 2.2, .6); osa(0xb03a3a, -.1, .5, 1.2, .5); osa(0x8ab8d0, -.1, .52, 1, .34); osa(0x1c1c20, -.7, -.35, .5, .5); osa(0x1c1c20, .7, -.35, .5, .5); auto.position.set(0, 2.3, -33.86); auto.visible = false;
        let kino = 0;
        K.tick((dt, t) => { if (kino > 0) { kino -= dt; auto.position.x = Math.sin(t * .6) * 3; auto.position.y = 2.3 + Math.abs(Math.sin(t * 2.2)) * .12; ekraan.material.color.setHex(0x8ab0d8); if (kino <= 0) { auto.visible = false; ekraan.material.color.setHex(0xd8d8e0); } } });
        for (let r = 0; r < 7; r++) for (const s of [-1, 1]) { const z = -17 - r * 1.45, x = s * 4; kast(PN, x, .34, z, 5.4, .12, .46); kast(PN, x, .46, z + .26, 5.4, .55, .1); for (let k = 0; k <= 6; k++) kast(TUME, x - 2.7 + k * .9, 0, z + .08, .09, .68, .5); K.takista(x - 2.75, 0, z - .15, x + 2.75, .8, z + .32); for (const u of [-1.35, 1.35]) K.iste(x + u, z - .02, PI, { h: .48 }); }
        const v = K.inimene({ x: -2.65, z: -24.25, y: 0, a: PI, nimi: 'vaataja Peeter', pose: 'istub', jutt: ['pst. film käib', 'ma näen seda kolmandat korda', 'kus su popkorn on v', 'lõpus Opel ei käivitu. ära ütle kellelegi'], look: { top: 0x3a4a5a, hair: 0x6a4a2a, age: 44 } });
        tegu('film', 0, -15.5, 'Pane film käima', () => { const g = G(); kino = 14; auto.visible = true; g.say(v, K.pick(['AGA LÕPUKS', 'peaosas üks vana Opel', 'vaikust, palun']), 2.6); if (!o.film) { o.film = 1; g.add(60, 'vaatasid Kandles filmi'); } });
        tegu('laul', 0, -31, 'Laula laval', () => { const g = G(), n = o.laul = (o.laul || 0) + 1; g.say(g.P, ['MA ARMASTAN ÕLUT JA OPELIT', 'LAA LAA, mu sõnad läksid meelest', 'kõrge noot jäi vahele. meelega'][(n - 1) % 3], 2.8); g.cheer?.(g.P); g.hiljem?.(2.9, () => g.say(v, ['boo. aga südamega', 'veel. ei, tegelikult mitte', 'aplaus. üks käsi'][(n - 1) % 3], 2.4)); if (n == 1) g.add(80, 'laulsid Kandle laval'); }, 2.5, .45);
        for (const z of [-17, -26]) K.valgus(0, 5, z, 0xffd8a8, 7, 12); K.valgus(0, 3.6, -30.5, 0xfff0e0, 6, 8);
      } }
    }, tapp: []
  });
}
