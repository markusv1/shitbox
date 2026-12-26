// Kohtla mine museum at Kohtla-Nõmme: the limestone sorting works with its tall tower, a yard with headframe, mine cars and a giant bucket, the lamp room, and underground a drift with a little train and the face. Frame: +z out of the museum door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, ID = 'kohtla_kaevandus';
  const PAE = 0xbcb29c, PAE2 = 0xa89d86, PL = 0x6c5f4e, RAUD = 0x3a3d42, KOL = 0xe8a91c, ROO = 0x8a4a2a, KL = 0x2c3640, PUIT = 0x7a5a3a;
  const tahk = (K, c, p) => { const q = [], u = []; for (let i = 1; i + 1 < p.length; i++) { q.push(...p[0], ...p[i], ...p[i + 1]); u.push(0, 0, 1, 0, 1, 1); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(c, { side: T.DoubleSide })); };
  const karp = (K, a, b, c, d, e, f, col, s = false) => K.box(a, b, c, d, e, f, K.mat(col), s);
  const tala = (K, p, q, t, col) => { const a = new T.Vector3(...p), b = new T.Vector3(...q), m = K.mesh(new T.BoxGeometry(t, t, a.distanceTo(b)), K.mat(col), (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), b.sub(a).normalize()); return m; };
  const ratas = (K, x, y, z, r, col, a = 0) => { const m = K.mesh(new T.CylinderGeometry(r, r, .25, 10).rotateZ(H2), K.mat(col), x, y, z); m.rotation.y = a; return m; };
  const aknad = (K, a, X, Z, x0, x1, y, w, h, n) => { const c = Math.cos(a), s = Math.sin(a); for (let i = 0; i < n; i++) { const t = x0 + (x1 - x0) * (i + .5) / n, p = (u, v, d) => [X + (t + u) * c + d * s, y + v, Z - (t + u) * s + d * c]; tahk(K, 0xd8d2c2, [p(-w / 2 - .1, -.1, .03), p(w / 2 + .1, -.1, .03), p(w / 2 + .1, h + .1, .03), p(-w / 2 - .1, h + .1, .03)]); tahk(K, KL, [p(-w / 2, 0, .06), p(w / 2, 0, .06), p(w / 2, h, .06), p(-w / 2, h, .06)]); } };
  const hoone = (K, lahe) => {
    karp(K, -11.6, -2, -28, -1, 29, 0, PAE); karp(K, -1, -2, -27.9, 11.5, 16, 0, PAE2); karp(K, 11.4, -2, -20.7, 31.1, 9, -7.6, PAE);
    karp(K, -12, 29, -28.4, -.6, 29.5, .4, PL); karp(K, -1, 16, -28.2, 11.8, 16.5, .3, PL); karp(K, 11.4, 9, -21, 31.4, 9.5, -7.3, PL);
    karp(K, -9, 29.5, -20, -4, 32.5, -8, PAE2); karp(K, -9.3, 32.5, -20.3, -3.7, 33, -7.7, PL);
    if (!lahe) return;
    for (const y of [29.5]) { for (let i = 0; i <= 10; i++) for (const [x, z] of [[-11.8 + i * 1.1, .2], [-11.8 + i * 1.1, -28.2], [-11.8, -28.2 + i * 2.84], [-.8, -28.2 + i * 2.84]]) karp(K, x - .04, y, z - .04, x + .04, y + 1.1, z + .04, RAUD); for (const [a, b, c, d] of [[-11.8, .2, -.8, .2], [-11.8, -28.2, -.8, -28.2], [-11.8, -28.2, -11.8, .2], [-.8, -28.2, -.8, .2]]) tala(K, [a, y + 1.1, b], [c, y + 1.1, d], .1, RAUD); }
    for (let k = 0; k < 7; k++) { const y = 4.6 + k * 3.4; aknad(K, 0, 0, 0, -10.8, -1.8, y, 1, 1.9, 3); aknad(K, -H2, -11.6, 0, -26, -2, y, 1, 1.9, 5); aknad(K, PI, 0, -28, 2, 10, y, 1, 1.9, 3); }
    for (let k = 0; k < 4; k++) aknad(K, 0, 0, 0, -.4, 10.8, 4.4 + k * 3, 1.6, 1.7, 4);
    aknad(K, H2, 11.5, 0, 0, 7, 10.5, 1.4, 2, 2); aknad(K, 0, 0, -7.6, 12, 30.4, 1.4, 1.6, 2.2, 6); aknad(K, 0, 0, -7.6, 12, 30.4, 5.4, 1.6, 2.2, 6);
    aknad(K, 0, 0, 0, -10.8, -3, 1.1, 1.3, 2.1, 3); aknad(K, 0, 0, 0, 3, 10.8, 1.1, 1.3, 2.1, 3);
    tahk(K, ROO, [[-1.3, .02, .06], [1.3, .02, .06], [1.3, 2.8, .06], [-1.3, 2.8, .06]]); karp(K, -.04, 0, .06, .04, 2.8, .1, 0x3a2418); karp(K, -2.2, 3, 0, 2.2, 3.2, 1.6, RAUD); for (const x of [-2, 2]) karp(K, x - .06, 0, 1.4, x + .06, 3, 1.52, RAUD);
    const s = K.silt('KAEVANDUSMUUSEUM', 8, .9, { bg: '#2a2e36', fg: '#f2b51d' }); s.position.set(1.4, 3.75, .1);
  };
  const ouel = (K, G) => {
    const maa = (x, z) => { const [X, Z] = K.linna(x, z), [X0, Z0] = K.linna(0, 0); return World.ground(X, Z) - World.ground(X0, Z0); };
    { const x = -17, z = 22, y = maa(x, z); for (const [a, b] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) { tala(K, [x + a, y - .3, z + b], [x + a * .35, y + 11, z + b * .35], .25, RAUD); K.takista(x + a - .3, y - 1, z + b - .3, x + a + .3, y + 2.5, z + b + .3); } for (const h of [3.5, 7.5]) { const k = 1 - h / 11 * .65; for (const [a, b, c, d] of [[-2, -2, 2, -2], [2, -2, 2, 2], [2, 2, -2, 2], [-2, 2, -2, -2]]) tala(K, [x + a * k, y + h, z + b * k], [x + c * k, y + h, z + d * k], .14, RAUD); } karp(K, x - 1.2, y + 10.9, z - 1.2, x + 1.2, y + 11.1, z + 1.2, RAUD); for (const d of [-.5, .5]) { K.mesh(new T.TorusGeometry(1, .1, 5, 16), K.mat(KOL), x, y + 12.1, z + d); for (let i = 0; i < 4; i++) { const m = K.mesh(new T.BoxGeometry(2, .07, .07), K.mat(KOL), x, y + 12.1, z + d); m.rotation.z = i * PI / 4; } } tala(K, [x - 1, y + 12.1, z], [x - 6, y, z], .06, 0x222226); tala(K, [x + 4.5, y, z], [x + .8, y + 9.5, z], .3, RAUD); K.takista(x + 4.2, y - 1, z - .3, x + 4.8, y + 2, z + .3); }
    { tala(K, [-11.4, 19, -14], [-22.5, 2, -14], 2.2, PAE2); for (const x of [-15, -19]) { const h = 19 - (-11.4 - x) / 11.1 * 17 - 1; karp(K, x - .2, -1, -14.9, x + .2, h, -14.5, RAUD); karp(K, x - .2, -1, -13.5, x + .2, h, -13.1, RAUD); } karp(K, -23.6, -1, -15.5, -21.6, 3.2, -12.5, PAE, true); }
    { const z = 16.5; for (let x = -13; x < -2; x += .9) karp(K, x, maa(x, z) - .03, z - .8, x + .2, maa(x, z) + .05, z + .8, PUIT); for (const d of [-.45, .45]) karp(K, -13.2, maa(-7, z) + .05, z + d - .04, -2, maa(-7, z) + .13, z + d + .04, RAUD); for (const x of [-11, -8, -5]) { const y = maa(x, z); tahk(K, ROO, [[x - 1, y + .45, z + .5], [x + 1, y + .45, z + .5], [x + 1.25, y + 1.35, z + .75], [x - 1.25, y + 1.35, z + .75]]); tahk(K, ROO, [[x - 1, y + .45, z - .5], [x + 1, y + .45, z - .5], [x + 1.25, y + 1.35, z - .75], [x - 1.25, y + 1.35, z - .75]]); for (const e of [-1, 1]) tahk(K, 0x72391f, [[x + e, y + .45, z - .5], [x + e, y + .45, z + .5], [x + e * 1.25, y + 1.35, z + .75], [x + e * 1.25, y + 1.35, z - .75]]); karp(K, x - 1.1, y + 1.05, z - .6, x + 1.1, y + 1.2, z + .6, x == -8 ? 0x3a3026 : PL); for (const e of [-.6, .6]) for (const d of [-.5, .5]) K.mesh(new T.CylinderGeometry(.24, .24, .12, 8).rotateX(H2), K.mat(RAUD), x + e, y + .34, z + d); K.takista(x - 1.3, y - 1, z - .8, x + 1.3, y + 1.3, z + .8); } }
    { const x = 18, z = 19, y = maa(x, z); karp(K, x - 2.4, y - .3, z - 1.8, x + 2.4, y + .35, z + 1.4, KOL, true); karp(K, x - 2.4, y + .35, z - 1.8, x + 2.4, y + 2.6, z - 1.5, KOL, true); for (const e of [-2.4, 2.15]) { tahk(K, KOL, [[x + e, y + .35, z - 1.5], [x + e, y + .35, z + 1.4], [x + e, y + 1, z + 1.4], [x + e, y + 2.6, z - 1.5]]); K.takista(x + e, y - .5, z - 1.5, x + e + .25, y + 2, z + 1.2); } for (let i = 0; i < 5; i++) K.mesh(new T.ConeGeometry(.16, .7, 4).rotateX(H2), K.mat(RAUD), x - 1.8 + i * .9, y + .2, z + 1.7); K.pind(x - 2.1, z - 1.5, x + 2.1, z + 1.4, y + .35); }
    { const x = 29, z = 24, y = maa(x, z); for (const e of [-1.9, 1.9]) for (const d of [-2, 2.2]) ratas(K, x + e, y + 1.2, z + d, 1.2, 0x1e1e20); karp(K, x - 1.6, y + 1.1, z - 3.2, x + 1.6, y + 2, z + 3.4, RAUD); tahk(K, KOL, [[x - 2.3, y + 2.4, z - 4], [x - 2.3, y + 4.2, z - 4], [x - 2.3, y + 4.2, z + 1], [x - 2.3, y + 2.4, z + .4]]); tahk(K, KOL, [[x + 2.3, y + 2.4, z - 4], [x + 2.3, y + 4.2, z - 4], [x + 2.3, y + 4.2, z + 1], [x + 2.3, y + 2.4, z + .4]]); tahk(K, KOL, [[x - 2.3, y + 2.4, z - 4], [x + 2.3, y + 2.4, z - 4], [x + 2.3, y + 2.4, z + .4], [x - 2.3, y + 2.4, z + .4]]); tahk(K, 0xc8901a, [[x - 2.3, y + 2.4, z - 4], [x + 2.3, y + 2.4, z - 4], [x + 2.3, y + 4.2, z - 4], [x - 2.3, y + 4.2, z - 4]]); karp(K, x - 1.8, y + 2, z + 1.4, x + .2, y + 4, z + 3.2, KOL); karp(K, x - 1.7, y + 2.9, z + 3.2, x + .1, y + 3.8, z + 3.25, KL); karp(K, x + .3, y + 2, z + 1.4, x + 1.9, y + 2.4, z + 3.4, KOL); K.takista(x - 2.5, y - 1, z - 4, x + 2.5, y + 4, z + 3.6); }
    { const x = -19, z = 34, y = maa(x, z); karp(K, x - 2, y - .5, z - .4, x - 1.3, y + 2.6, z + .4, PAE2, true); karp(K, x + 1.3, y - .5, z - .4, x + 2, y + 2.6, z + .4, PAE2, true); karp(K, x - 2.2, y + 2.6, z - .5, x + 2.2, y + 3.2, z + .5, PAE2); karp(K, x - 1.3, y, z - .1, x + 1.3, y + 2.6, z, 0x100e0c, true); for (const e of [-.7, 0, .7]) karp(K, x + e - .05, y, z + .05, x + e + .05, y + 2.6, z + .12, RAUD); K.mesh(new T.ConeGeometry(4, 3, 7), K.mat(0x8a7a5e), x, y + 1.2, z - 3.6); K.ring(x, z - 3.6, 3.2, y - 2, y + 2); const s = K.silt('STOLL NR 1', 2.6, .45, { bg: '#e8e0c8', fg: '#2a2018' }); s.position.set(x, y + 2.9, z + .52); }
    return maa;
  };

  Koht({
    id: ID, nimi: 'Kohtla kaevandusmuuseum', x: 138368.9, z: 4426, a: .838, r: 55, kaugus: 800, etak: [290030], takso: [138376, 4432, 2.4],
    valis(K) {
      const G = () => K.G, o = K.o; hoone(K, 1); const maa = ouel(K, G);
      K.takista(-11.6, -3, -28, -1, 29, 0); K.takista(-1, -3, -28, 11.5, 16, 0); K.takista(11.4, -3, -20.7, 31.1, 9, -7.6);
      K.pind(-2.2, -.2, 2.2, 1.8, .06);
      K.uks(0, .3, 0, { to: 'lambiruum', label: 'Mine muuseumi', w: 2.4 });
      const tiit = K.inimene({ x: 4.5, z: 3.5, y: maa(4.5, 3.5), a: -.6, nimi: 'kaevur Valeri', pose: 'seisab', look: { top: 0x35506a, hair: 0x9a9288, age: 61, belly: 1.3 }, jutt: ['üle kolmekümne aasta maa all', 'päike on mulle siiani uus asi', 'kopas tohib istuda, veokiga ei sõida', 'sisse uksest, alla lambiruumist', 'ilma kiivrita pead ei ole'] });
      const tegu = (id, x, z, label, fn, r = 1.8) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      tegu('kopp', 18, 21.4, 'Istu koppa', () => { const g = G(); if (g.P.sc) return; const y = maa(18, 19) + .35, c = g.koht(K, 18, 18.4, 0, y + .5), u = g.koht(K, 18, 21.4, 0, y - .35), q = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, iste: 1, eye: 1, out: [u.x, u.y, u.z, u.face], pose: (m, t) => g.sit(m, t) }; g.say(g.P, K.pick(['siia mahub terve seltskond', 'Opel mahuks ka', 'kaevake mind välja']), 2.4); if (!o.kopp) { o.kopp = 1; g.add(70, 'istusid ekskavaatori kopas'); } });
      tegu('veok', 25.6, 26.4, 'Katsu ratast', () => { const g = G(); g.say(g.P, K.pick(['ratas on minust pikem', 'kuidas sellega parkida', 'bensiin maksab kindlasti palju']), 2.4); if (!o.ratas) { o.ratas = 1; g.add(40, 'mõõtsid end rattaga'); } });
      tegu('vagon', -8, 14.8, 'Lükka vagonetti', () => { const g = G(); g.fx?.('hit'); g.say(g.P, K.pick(['EI LIIGU', 'kaks tonni, vist rohkem', 'keegi on piduri peale pannud']), 2.4); if (!o.vagon) { o.vagon = 1; g.add(40, 'lükkasid vagonetti, peaaegu'); g.say(tiit, 'vanasti lükkas seda üks naine', 2.8); } });
      tegu('torni', -5, 4, 'Vaata torni', () => { const g = G(); g.say(g.P, K.pick(['kõrge küll', 'sealt näeb Kohtla-Järvele', 'kael jääb kangeks']), 2.4); });
    },
    kauge(K) { World.ground(138368.9, 4426); hoone(K); },
    sees: {
      lambiruum: { h: 3.4, valgus: { taevas: 0xfff2dc, maa: 0x7a6a58, jou: .9 }, tee(K) {
        const o = K.o, G = () => K.G, box = (...a) => karp(K, ...a), tegu = (id, x, z, label, fn, r = 1.4) => K.tegu({ id, x, z, r, label, fn });
        const kiiver = () => (G().S.ida_kiiver ||= { on: 0 });
        K.pind(-7, -16, 7, -.4, 0); box(-7, -.2, -16, 7, 0, -.4, 0x6a665e);
        K.sein(-7.1, -16, -7.1, -.4, { h: 3.4, t: .2, m: K.mat(0xc8c0a8) }); K.sein(7.1, -16, 7.1, -.4, { h: 3.4, t: .2, m: K.mat(0xc8c0a8) }); K.sein(-7, -16.1, 7, -16.1, { h: 3.4, t: .2, m: K.mat(0xc8c0a8) }); K.sein(-7, -.3, 7, -.3, { h: 3.4, t: .2, m: K.mat(0xc8c0a8) });
        for (const x of [-7, 6.96]) box(x, 0, -16, x + .04, 1.4, -.4, 0x4a6a5a); box(-7, 3.4, -16, 7, 3.5, -.4, 0xd8d2c0); for (let z = -3; z > -16; z -= 4) box(-7, 3.2, z - .12, 7, 3.4, z + .12, PL);
        box(-.8, 0, -.46, .8, 2.4, -.42, ROO); K.uks(0, -.7, PI, { to: null, label: 'Mine välja', w: 1.6 });
        box(-1.2, 0, -16, 1.2, 2.6, -15.94, 0x2a2a2c); for (let i = 0; i < 8; i++) box(-1.2 + i * .3, 2.6, -15.98, -.9 + i * .3, 2.85, -15.92, i % 2 ? 0x222222 : KOL);
        const s = K.silt('MAA ALLA', 2, .35, { bg: '#2a2e36', fg: '#f2b51d' }); s.position.set(0, 3.1, -15.9);
        K.uks(0, -15.6, 0, { to: 'strekk', label: 'Mine maa alla', w: 1.8 });
        for (const y of [1, 1.7]) box(-7, y, -9, -6.5, y + .06, -3, PUIT); K.takista(-7, 0, -9, -6.4, 2, -3);
        const kk = new T.SphereGeometry(.17, 10, 5, 0, PI * 2, 0, H2); for (const y of [1.06, 1.76]) for (let i = 0; i < 9; i++) K.mesh(kk, K.mat(i % 4 == 2 ? 0xe8e4d8 : KOL), -6.75, y, -8.6 + i * .65);
        for (let i = 0; i < 14; i++) { const z = -8.8 + i * .42; box(-6.95, .3, z, -6.7, .65, z + .22, RAUD); box(-6.72, .65, z + .06, -6.68, .72, z + .16, 0xfff0b0); }
        for (let i = 0; i < 8; i++) { const z = -13 + i * .9; box(6.4, 0, z, 6.95, 2.1, z + .86, i % 2 ? 0x5a7a9a : 0x4e6e8c); box(6.37, 1.5, z + .3, 6.4, 1.56, z + .56, 0x222226); } K.takista(6.3, 0, -13, 7, 2.1, -5.8);
        for (let i = 0; i < 4; i++) { const z = -4.8 + i * .6; box(6.75, .85, z, 6.95, 1.85, z + .45, 0xe8731c); box(6.73, 1.3, z, 6.76, 1.38, z + .45, 0xe4e8ea); }
        box(-4.4, .72, -14, -1.8, .8, -12.6, PUIT, true); for (const x of [-4.2, -2.1]) box(x, 0, -13.9, x + .1, .72, -12.7, RAUD); for (const z of [-14.6, -12]) { box(-4.3, .4, z - .2, -1.9, .46, z + .2, PUIT, true); }
        K.iste(-3.5, -14.6, 0, { h: .46 }); K.iste(-2.6, -12, PI, { h: .46 });
        for (const x of [-4, -3.1, -2.3]) { K.mesh(K.cyl(.14, .11, .08, 10), K.mat(0xe4e4e0), x, .84, -13.3); K.mesh(K.cyl(.05, .04, .12, 8), K.mat(0x8a9aa8), x + .25, .86, -13); }
        box(2.2, 0, -12.6, 5, .9, -10.4, PL, true); box(2.3, .9, -12.5, 4.9, .95, -10.5, 0x6a8a4a); for (const [x, z, h] of [[2.8, -11.9, .7], [3.6, -11.6, .3], [4.3, -11.2, .2]]) box(x - .2, .95, z - .2, x + .2, .95 + h, z + .2, PAE); K.mesh(new T.ConeGeometry(.4, .45, 7), K.mat(0x8a7a5e), 4.4, 1.17, -12);
        box(3, 0, -15.9, 5, .9, -15.2, PUIT, true); for (let i = 0; i < 4; i++) K.mesh(new T.DodecahedronGeometry(.17), K.mat(i % 2 ? 0xa8743a : 0x8a6a44), 3.3 + i * .48, 1.02, -15.5);
        const lamp = K.inimene({ x: -4.9, z: -6, a: H2, nimi: 'lambitädi Zoja', pose: 'seisab', look: { top: 0x3a5a4a, hair: 0xb8703a, female: 1, age: 56 }, jutt: ['kiiver pähe, siis alla', 'lamp tagasi õhtuks', 'number jäta meelde, muidu jääd alla otsituks', 'jakk on suur, kasvad sisse', 'rong ootab, mina mitte'] });
        tegu('kiiver', -5.9, -5, 'Pane kiiver pähe', () => { const g = G(), k = kiiver(); k.on = 1; g.fx?.('pick'); g.say(g.P, K.pick(['nüüd olen kaevur', 'lõhnab eelmise mehe järele', 'ema näeks praegu']), 2.4); if (!o.kiiver) { o.kiiver = 1; g.add(80, 'said kaevurikiivri'); } });
        tegu('tagasi', -5.9, -7.6, 'Pane kiiver riiulile', () => { const g = G(); kiiver().on = 0; g.say(lamp, 'aitäh, pesemata nagu ikka', 2.4); });
        tegu('louna', -3.1, -11.5, 'Söö kaevuri lõunat', () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['kiluleib ja tee', 'maitseb nagu vahetuse lõpp', 'soolast oleks veel']), 2.4); if (!o.louna) { o.louna = 1; g.add(50, 'sõid kaevuri lõuna'); } }, 1.2);
        tegu('kivi', 4, -14.4, 'Nuusuta põlevkivi', () => { const g = G(); g.say(g.P, K.pick(['lõhnab nagu Opel', 'pruun kuld', 'taskusse ei mahu']), 2.4); if (!o.kivi) { o.kivi = 1; g.add(30, 'tutvusid põlevkiviga'); } });
        tegu('makett', 3.6, -9.6, 'Vaata maketti', () => { const g = G(); g.say(g.P, K.pick(['käike on kilomeetrite viisi', 'torn on päriselt suurem', 'kus siin baar on']), 2.4); });
        K.valgus(0, 3, -4, 0xffecc8, 6, 10); K.valgus(-3, 3, -12, 0xffe4b8, 6, 10); K.valgus(3.5, 3, -11, 0xffe4b8, 5, 9);
      } },
      strekk: { h: 2.8, valgus: { taevas: 0xa89c8c, maa: 0x4a4036, jou: .7 }, tee(K) {
        const o = K.o, G = () => K.G, box = (...a) => karp(K, ...a), tegu = (id, x, z, label, fn, r = 1.4, on) => K.tegu({ id, x, z, r, label, fn, on });
        const s0 = G().S; (s0.ida_kiiver ||= { on: 0 }); const uus = !s0.ida_kiiver.on; s0.ida_kiiver.on = 1; if (uus) G().hiljem?.(.8, () => G().say(G().P, 'kiiver pähe, muidu ei lasta', 2.4));
        K.pind(-2.6, -62, 2.6, -12, 0); K.pind(-6, -74, 6, -62, 0);
        box(-2.8, -.2, -62, 2.8, 0, -12, 0x4a433a); box(-6, -.2, -74, 6, 0, -62, 0x4a433a);
        const seinad = (x0, z0, x1, z1) => { K.takista(x0, 0, z0, x1, 2.8, z1); for (const [y0, y1, c, d] of [[0, .7, 0x6e665a, 0], [.7, 1.05, 0x8a6434, .02], [1.05, 1.9, 0x7a7266, 0], [1.9, 2.15, 0x946c38, .02], [2.15, 2.9, 0x655d52, 0]]) box(x0 - (x0 > 0 ? d : 0), y0, z0, x1 + (x1 < 0 ? d : 0), y1, z1, c); };
        seinad(-3.4, -62, -2.6, -12); seinad(2.6, -62, 3.4, -12); seinad(-6.8, -74, -6, -62); seinad(6, -74, 6.8, -62); seinad(-6, -62.4, -2.6, -62); seinad(2.6, -62.4, 6, -62); seinad(-6, -74.8, 6, -74); seinad(-2.6, -12, 2.6, -11.4);
        box(-2.8, 2.8, -62, 2.8, 3, -12, 0x524a40); box(-6, 2.8, -74, 6, 3, -62, 0x524a40);
        for (let z = -16; z > -62; z -= 4) { for (const x of [-2.5, 2.5]) box(x - .1, 0, z - .1, x + .1, 2.6, z + .1, PUIT); box(-2.6, 2.58, z - .12, 2.6, 2.8, z + .12, PUIT); }
        for (const x of [-4, 0, 4]) for (const z of [-65, -70]) box(x - .12, 0, z - .12, x + .12, 2.8, z + .12, x ? PUIT : 0x6e665a); K.takista(-.2, 0, -65.2, .2, 2.8, -64.8); K.takista(-.2, 0, -70.2, .2, 2.8, -69.8); for (const x of [-4, 4]) for (const z of [-65, -70]) K.ring(x, z, .2, 0, 2.8);
        const valge = new T.MeshBasicMaterial({ color: 0xffdc8a }); for (const z of [-14, -22, -34, -50, -66]) { K.mesh(new T.SphereGeometry(.09, 8, 6), valge, 1.7, 2.45, z); box(1.66, 2.54, z - .03, 1.74, 2.6, z + .03, RAUD); }
        for (let i = 0; i < 26; i++) { const x = i % 2 ? 2.35 : (i % 4 ? -2.4 : 2.3), z = -17 - i * 1.7; if (x < 0 && i % 3) continue; K.mesh(new T.DodecahedronGeometry(.12 + (i % 3) * .05), K.mat(i % 3 ? 0x7a6a50 : 0x9a6c34), x, .08, z); }
        for (let z = -18; z > -60; z -= .8) box(-2.1, 0, z - .1, -.5, .06, z + .1, PUIT); for (const x of [-1.75, -.85]) box(x - .04, .06, -60, x + .04, .14, -18, 0x8a8e94);
        K.takista(-2.6, 0, -60, -.4, 1.4, -18);
        const rong = new T.Group(), osa = (geo, col, x, y, z) => { const m = K.mesh(geo, K.mat(col), x, y, z); rong.add(m); return m; }, B = (w, h, d) => new T.BoxGeometry(w, h, d);
        osa(B(1.05, .7, 1.7), KOL, 0, .75, -2.6); osa(B(.7, .4, .6), 0xc8901a, 0, 1.3, -2.3); osa(B(.3, .2, .06), 0xfff4c0, 0, .9, -3.47);
        for (const z of [-.7, 1.1]) { osa(B(1.1, .1, 1.5), RAUD, 0, .42, z); for (const x of [-.53, .53]) osa(B(.06, .55, 1.5), ROO, x, .7, z); for (const e of [-.73, .73]) osa(B(1.1, .55, .06), ROO, 0, .7, z + e); osa(B(1, .1, .36), PUIT, 0, .58, z + .4); }
        for (const z of [-3.1, -2.1, -1.2, -.2, .6, 1.6]) for (const x of [-.45, .45]) osa(new T.CylinderGeometry(.2, .2, .1, 8).rotateZ(H2), 0x222226, x, .34, z);
        const A = -24, L = -55; let koht = o.rong ? L : A, soit = null; rong.position.set(-1.3, 0, koht); K.g.add(rong); K.lahti(rong);
        const lahku = () => { const g = G(), q = soit?.q; if (!q) return; soit = null; if (g.P.sc === q) { g.P.sc = null; const c = g.koht(K, .4, rong.position.z + .9, 0); g.P.p.set(c.x, c.y, c.z); } };
        const soida = () => { const g = G(); if (g.P.sc || soit) return; const algus = koht, ots = koht == A ? L : A, suund = ots < algus ? PI : 0, c = g.koht(K, -1.3, algus + .75, suund, .42), v = g.koht(K, .4, ots + .9, suund), q = g.P.sc = { x: c.x, y: c.y + .24, z: c.z, face: c.face, eye: 1.1, cam: [c.face, .22, 3.4], out: [v.x, v.y, v.z, v.face], pose: (m, t) => g.sitLow(m, t) }; soit = { q, algus, ots, u: 0, n: 0 }; o.rong = ots == L ? 1 : 0; g.varu?.helid?.mangi('masin', g.P.p.x, g.P.p.z, .8); g.say(g.P, ots == L ? 'nüüd läheb pimedaks' : 'tagasi valguse poole', 2.4); };
        K.tick((dt, t) => { const s = soit; if (!s) return; const g = G(); if (g.P.sc !== s.q) { soit = null; return; } s.u = Math.min(1, s.u + dt / 11); const k = s.u * s.u * (3 - 2 * s.u), z = s.algus + (s.ots - s.algus) * k, c = g.koht(K, -1.3, z + .75, 0, .42); rong.position.z = z; rong.position.y = Math.abs(Math.sin(t * 13)) * .015; s.q.x = c.x; s.q.z = c.z;
          if (s.n < 1 && s.u > .35) { s.n = 1; g.fx?.('hit'); g.say(g.P, K.pick(['KOLKS KOLKS', 'kes tule ära pani', 'ma ei näe oma käsi']), 2.2); } if (s.u == 1) { koht = s.ots; o.rong = koht == L ? 1 : 0; lahku(); if (koht == L && !o.soit) { o.soit = 1; g.add(150, 'sõitsid rongiga pimedusse'); } } });
        K.tegu({ id: 'maha', sc: 1, x: -1.3, z: -40, r: 80, on: () => !!soit, label: 'Hüppa maha', fn: () => { koht = soit.ots; o.rong = koht == L ? 1 : 0; rong.position.z = koht; lahku(); } });
        tegu('rong', .3, A, 'Istu rongi peale', soida, 1.5, () => koht == A && !soit);
        tegu('rongt', .3, L, 'Sõida tagasi', soida, 1.5, () => koht == L && !soit);
        tegu('kutsu', .3, -20.5, 'Kutsu rong', () => { koht = A; o.rong = 0; rong.position.z = A; G().fx?.('tuut'); }, 1.2, () => koht == L && !soit);
        box(-.8, 0, -12.04, .8, 2.4, -12, 0x2a2a2c); K.uks(0, -12.4, PI, { to: 'lambiruum', label: 'Sõida üles', w: 1.6 });
        const s = K.silt('ÄRA PUUTU LAGE', 1.8, .3, { bg: '#e8e0c8', fg: '#8a2a20' }); s.position.set(2.56, 1.7, -28); s.rotation.y = -H2;
        box(-4.4, .25, -72.2, -2.4, 1.1, -70.4, KOL, true); for (const x of [-4.4, -2.6]) box(x, 0, -72.2, x + .2, .5, -70.4, 0x222226); tala(K, [-3.4, 1.2, -71], [-3.4, 1.6, -73.6], .16, RAUD); tala(K, [-3.4, 1.55, -73], [-3.4, 1.6, -74], .06, 0xc4ccd2); box(-3.9, 1.1, -70.9, -3.3, 1.7, -70.5, RAUD);
        for (let i = 0; i < 16; i++) K.mesh(new T.DodecahedronGeometry(.22 + (i % 4) * .07), K.mat(i % 3 ? 0x7a6a50 : 0x9a6c34), 1.6 + (i % 5) * .6, .15 + (i > 9 ? .4 : 0), -73.5 + (i % 3) * .5); K.takista(1.3, 0, -73.9, 4.4, .9, -72.3);
        for (let i = 0; i < 9; i++) box(-1.4 + (i % 3) * 1.1, .7 + (i / 3 | 0) * .6, -74, -1.3 + (i % 3) * 1.1, .8 + (i / 3 | 0) * .6, -73.96, 0x14100c);
        box(4.6, 0, -66.4, 5.3, .7, -65.8, 0x8a2a24, true); box(4.9, .7, -66.15, 5, 1.05, -66.05, RAUD); box(4.75, 1.05, -66.16, 5.15, 1.12, -66.04, RAUD);
        box(-5.9, .42, -67, -5.4, .48, -64.6, PUIT, true); K.iste(-5.6, -65.8, H2, { h: .48 });
        const sah = new T.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0 }), pauk = new T.Mesh(new T.PlaneGeometry(4, 2.4), sah); pauk.position.set(0, 1.4, -73.9); pauk.visible = false; K.g.add(pauk); K.lahti(pauk); let tuld = 0; K.tick(dt => { if (tuld > 0) { tuld -= dt; sah.opacity = Math.max(0, tuld / 1.4) * .85; pauk.visible = tuld > 0; } });
        const kolja = K.inimene({ x: 2.2, z: -67.6, a: .2, nimi: 'kaevur Kolja', pose: 'seisab', look: { top: 0xe8731c, hair: 0x4a3a2c, age: 47, beard: true }, jutt: ['siin lõpeb kaevandus ja algab kivi', 'lagi on poltidega kinni, ära sikuta', 'pruun kiht põleb, hall mitte', 'telefon siin ei levi, puhkus', 'suvel ja talvel kaheksa kraadi'] });
        tegu('puur', -3.4, -69.6, 'Puuri auku', () => { const g = G(); for (const t of [0, .5, 1]) g.hiljem?.(t, () => g.varu?.helid?.mangi('drell', g.P.p.x, g.P.p.z, .9)); g.say(g.P, K.pick(['AAAAA', 'käed värisevad veel homme', 'auk tuli kõver']), 2.4); if (!o.puur) { o.puur = 1; g.add(90, 'puurisid seina augu'); } }, 1.6);
        tegu('pauk', 4.4, -66.1, 'Vajuta plahvatusnuppu', () => { const g = G(); if (tuld > 0) return; g.say(kolja, 'KÕRVAD KINNI', 1.6); g.hiljem?.(1.8, () => { tuld = 1.4; g.fx?.('smash'); g.toast('PAUK', 'huge'); g.hiljem(1.6, () => g.say(kolja, K.pick(['see oli õppepauk, rahune', 'tolm settib teisipäevaks', 'päris laengut sulle ei anta']), 2.6)); if (!o.pauk) { o.pauk = 1; g.add(100, 'tegid maa all paugu'); } }); }, 1.5);
        tegu('kuula', 0, -61, 'Kuula vaikust', () => { const g = G(); g.say(g.P, K.pick(['tilk... tilk...', 'keegi koputas. vist kõht', 'nii vaikne et kõrvus kohiseb']), 2.6); g.varu?.elu?.lahe?.(20); if (!o.vaikus) { o.vaikus = 1; g.add(40, 'kuulasid maa all vaikust'); } });
        K.valgus(1, 2.4, -20, 0xffd890, 7, 14); K.valgus(1, 2.4, -40, 0xffc870, 3, 12); K.valgus(0, 2.5, -68, 0xffd8a0, 8, 14);
      } }
    }, tapp: []
  });
}
