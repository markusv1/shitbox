// Siimusti keraamikakoda: a long brick pottery house with a tall chimney, inside the wheel room with the shop and the kiln room, where one can throw, fire and take home a mug. Frame: the middle of the house, +z the door end.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, TEL = 0x9c4a34, TEL2 = 0x7c3828, VA = 0xe8e2d0, KATUS = 0x5c5048, KL = 0x2c3c46, PU = 0x8a6440, TU = 0x4a3222, SAVI = 0x9a6a48, HALL = 0x8a8a86, KIVI = 0x9a968e;
  const X0 = -5.8, X1 = 5.6, Z0 = -13.3, Z1 = 13;
  const abi = K => {
    const G = () => K.G, W = K.G?.W;
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const box = (c, x0, y0, z0, x1, y1, z1, so = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), so);
    const cyl = (c, x, y, z, r0, r1, h, n = 10) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z);
    const say = (t, o, s = 2.4) => G().say(o || G().P, t, s);
    const punkt = (k, n, t) => { if (!K.o[k]) { K.o[k] = 1; G().add(n, t); } };
    const jutt = (id, x, z, label, l, q = {}) => K.tegu({ id, x, z, y: q.y || 0, r: q.r || 1.3, label, fn: () => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; say(l[(n - 1) % l.length]); q.tee?.(n); } });
    const heli = (n, v = .8) => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, v);
    const tahvel = (t, w, h, x, y, z, a = 0, so) => { const m = K.silt(t, w, h, so || { bg: '#e8dcb8', fg: '#3a2414' }); m.position.set(x, y, z); m.rotation.y = a; return m; };
    const nurk = (c, pts, o) => { const p = [], [a, b, d] = pts, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], s = (u[1] * v[2] - u[2] * v[1]) * o[0] + (u[2] * v[0] - u[0] * v[2]) * o[1] + (u[0] * v[1] - u[1] * v[0]) * o[2], q = s < 0 ? [...pts].reverse() : pts; for (let i = 2; i < q.length; i++) p.push(...q[0], ...q[i - 1], ...q[i]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); };
    const katus = (c, x0, z0, x1, z1, y, h, inset = 0, gc = c, piki = false) => {
      const P = (u, w, v) => piki ? [v, w, u] : [u, w, v], [u0, u1, v0, v1] = piki ? [z0, z1, x0, x1] : [x0, x1, z0, z1], m = (v0 + v1) / 2, N = (u, w, v) => P(u, w, v);
      nurk(c, [P(u0, y, v0), P(u1, y, v0), P(u1 - inset, y + h, m), P(u0 + inset, y + h, m)], N(0, 1, -1));
      nurk(c, [P(u0, y, v1), P(u1, y, v1), P(u1 - inset, y + h, m), P(u0 + inset, y + h, m)], N(0, 1, 1));
      for (const [u, q, s] of [[u0, u0 + inset, -1], [u1, u1 - inset, 1]]) nurk(inset ? c : gc, [P(u, y, v0), P(u, y, v1), P(q, y + h, m)], N(s, inset ? .5 : 0, 0));
    };
    return { G, maa, box, cyl, say, punkt, jutt, heli, tahvel, nurk, katus };
  };
  const pudel = (K, x, y, z, c, s = 1) => { K.mesh(new T.CylinderGeometry(.11 * s, .08 * s, .2 * s, 8), K.mat(c), x, y + .1 * s, z); };
  function valis(K) {
    const { G, maa, box, cyl, say, punkt, jutt, heli, tahvel, katus } = abi(K);
    box(TEL, X0, -2.5, Z0, X1, 4.4, Z1, true); box(KIVI, X0 - .06, -2.5, Z0 - .06, X1 + .06, .25, Z1 + .06);
    box(TEL2, X0 - .08, 4.1, Z0 - .08, X1 + .08, 4.4, Z1 + .08);
    katus(KATUS, X0 - .35, Z0 - .25, X1 + .35, Z1 + .25, 4.38, 2.7, 0, TEL, true);
    for (const [x, q] of [[X0, -1], [X1, 1]]) for (let z = -11; z <= 11; z += 3.1) { box(VA, x - .06, 1.2, z - .7, x + .06, 3.3, z + .7); box(KL, x + q * .02 - .06, 1.32, z - .58, x + q * .02 + .06, 3.18, z + .58); box(VA, x + q * .04 - .05, 1.32, z - .04, x + q * .04 + .05, 3.18, z + .04); box(TEL2, x - .09, 3.3, z - .85, x + .09, 3.55, z + .85); }
    box(TEL2, -2.2, -2, -7.4, -.9, 13.5, -6.1); box(TEL, -2.1, 13.5, -7.3, -1, 14, -6.2); box(TU, -1.9, 14, -7.1, -1.2, 14.1, -6.4);
    box(VA, -1, 0, Z1, 1, 2.75, Z1 + .08); box(PU, -.75, 0, Z1 + .08, .75, 2.5, Z1 + .12); box(TU, -.02, 0, Z1 + .12, .02, 2.5, Z1 + .13); box(0x222222, .15, 1.1, Z1 + .12, .25, 1.2, Z1 + .16);
    for (const x of [-3.6, 3.4]) { box(VA, x - .9, 1, Z1, x + .9, 2.8, Z1 + .08); box(KL, x - .76, 1.12, Z1 + .08, x + .76, 2.68, Z1 + .1); box(VA, x - .04, 1.12, Z1 + .1, x + .04, 2.68, Z1 + .12); for (const q of [-.4, .4]) pudel(K, x + q, .82, Z1 + .22, SAVI, 1.2); box(PU, x - .9, .74, Z1, x + .9, .82, Z1 + .36); }
    box(KIVI, -1.4, -.8, Z1, 1.4, 0, Z1 + 1.4); K.pind(-1.4, Z1, 1.4, Z1 + 1.4, 0); box(KIVI, -1.6, -1.4, Z1 + 1.4, 1.6, -.22, Z1 + 1.9); K.pind(-1.6, Z1 + 1.4, 1.6, Z1 + 1.9, -.22);
    tahvel('SIIMUSTI SAVIKODA', 3.6, .55, 0, 3.55, Z1 + .1);
    for (const [x, z, c, s] of [[2.3, 14.2, SAVI, 3], [2.95, 14, TEL, 2.2], [-2.4, 14.1, 0x6a5040, 2.6]]) { const y = maa(x, z); pudel(K, x, y - .05, z, c, s); K.ring(x, z, .32, y - 1, y + .7); }
    jutt('suur', 2.5, 15, 'Koputa suurele potile', ['KÕMM, terve', 'kõlab nagu tühi kõht', 'siia mahuks üks inimene. ära proovi'], { y: maa(2.5, 15), r: 1.1, tee: () => punkt('suur', 20, 'koputasid potti') });
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = X0 - 1.6, z = 4 + i * .55, y = maa(x, z); box(j % 2 ? TEL : TEL2, x - .25, y + j * .16 - .1, z - .25, x + .25, y + j * .16 + .04, z + .25); }
    K.takista(X0 - 1.9, maa(X0 - 1.6, 4) - 1, 3.7, X0 - 1.3, maa(X0 - 1.6, 4) + .5, 6);
    K.uks(0, Z1 + .5, 0, { to: 'koda', label: 'Astu savikotta', w: 1.4 });
  }
  const tuba = (K, z0, z1, sein, porand) => {
    const { box } = abi(K), h = 4;
    for (const [a, b, c, d] of [[X0 + .2, z0, X1 - .2, z0], [X1 - .2, z0, X1 - .2, z1], [X1 - .2, z1, X0 + .2, z1], [X0 + .2, z1, X0 + .2, z0]]) K.sein(a, b, c, d, { h, t: .3, m: K.mat(sein) });
    box(porand, X0, -.12, z0, X1, 0, z1); box(VA, X0, h, z0, X1, h + .1, z1); K.pind(X0 + .2, z0, X1 - .2, z1, 0);
    for (let z = z0 + 1.5; z < z1; z += 2.6) box(TU, X0, h - .2, z - .1, X1, h, z + .1);
    for (const x of [X0 + .36, X1 - .36]) for (let z = z0 + 2.5; z < z1 - 1.5; z += 3.1) { box(VA, x - .02, 1.3, z - .65, x + .02, 3.2, z + .65); box(0xa8c8e0, x - .03, 1.42, z - .53, x + .03, 3.08, z + .53); box(VA, x - .04, 1.42, z - .03, x + .04, 3.08, z + .03); }
    K.valgus(0, h - .6, (z0 + z1) / 2, 0xffe0b0, 11, 16);
  };
  const riiul = (K, x, z, w, c) => { const { box } = abi(K); for (const y of [.7, 1.35, 2]) { box(PU, x - w / 2, y - .05, z - .2, x + w / 2, y, z + .2); for (let i = 0; i < w * 3 - 1; i++) pudel(K, x - w / 2 + .25 + i * .33, y, z, c[(i + y * 3 | 0) % c.length], .8 + (i % 3) * .2); } for (const q of [-1, 1]) box(TU, x + q * w / 2 - .04, 0, z - .22, x + q * w / 2 + .04, 2.1, z + .22); K.takista(x - w / 2, 0, z - .25, x + w / 2, 2.1, z + .25); };
  function koda(K) {
    const { G, box, cyl, say, punkt, jutt, heli, tahvel } = abi(K), o = K.o;
    tuba(K, -.6, 12.6, 0xd8ccb4, 0x8a7458);
    box(TU, -.7, 0, 12.4, .7, 2.4, 12.46); box(PU, -.6, 0, 12.36, .6, 2.3, 12.42); K.uks(0, 12.2, PI, { to: null, label: 'Mine õue', w: 1.2 });
    box(TU, -3.6, 0, 3.4, -2.4, .7, 4.6, true); cyl(HALL, -3, .7, 4, .38, .38, .08, 16);
    const kruus = new T.Group(); kruus.position.set(-3, .78, 4); K.g.add(kruus); K.lahti(kruus);
    const m = new T.Mesh(new T.CylinderGeometry(.2, .16, .3, 12), K.mat(SAVI)); m.position.y = .15; kruus.add(m); const sang = new T.Mesh(new T.TorusGeometry(.09, .025, 6, 10), K.mat(SAVI)); sang.position.set(.21, .16, 0); kruus.add(sang);
    let poore = 0; const sea = () => { const e = o.kedral || 0; kruus.visible = e > 0; m.scale.set(1 + (e === 1 ? .5 : 0), [0, .4, .9, 1.3, 1.3][e] || 1, 1 + (e === 1 ? .5 : 0)); m.position.y = .15 * m.scale.y; sang.visible = e >= 4; };
    sea(); K.tick(dt => { poore = Math.max(0, poore - dt); kruus.rotation.y += dt * (poore ? 7 : 0); });
    box(TU, -3.3, 0, 5, -2.7, .46, 5.5); K.iste(-3, 5.25, PI, { h: .46 });
    K.tegu({ id: 'vooli', x: -1.8, z: 4.2, r: 1.4, label: () => ['Pane savi kedrale', 'Vajuta auk sisse', 'Tõmba seinad üles', 'Pane sang külge', 'Vii kruus kuivama'][o.kedral || 0], fn: () => {
      const e = o.kedral || 0; if (!e && (o.kuiv || o.ahjus)) return say('üks kruus juba teel. ahju juurde');
      heli('sammud'); poore = 2.5; if (e < 4) { o.kedral = e + 1; say(['plärts, savi kohal', 'pöial sisse, ära karda', 'ilus. natuke viltu', 'sang nagu kõrv'][e]); } else { o.kedral = 0; o.kuiv = 1; say('kruus valmis, nüüd ahju'); punkt('vooli', 80, 'voolisid savist kruusi'); } sea(); } });
    cyl(SAVI, -4.6, 0, 2.6, .4, .34, .5, 10); K.ring(-4.6, 2.6, .42, 0, .6);
    jutt('savi', -3.9, 2.2, 'Näpi savi', ['külm ja mõnus', 'kohalik savi, maa seest', 'nüüd on küünealused täis'], { tee: () => punkt('savi', 15, 'näppisid savi') });
    K.sein(1.4, 1.5, 5.4, 1.5, { h: .02, t: .02, m: K.mat(PU) });
    riiul(K, 3.6, .1, 3.2, [SAVI, TEL, 0xd8c8a8]); riiul(K, -3.9, 9.6, 2.4, [0x5a7a8a, 0x6a5040, VA]); riiul(K, 3.8, 10.4, 2.4, [TEL, 0x3a5a48, VA]);
    box(PU, 2.4, 0, 6.2, 3.4, .95, 8.2, true); box(TU, 2.35, .95, 6.15, 3.45, 1.02, 8.25); for (const z of [6.6, 7.2, 7.8]) pudel(K, 2.7, 1.02, z, z > 7 ? 0x5a7a8a : SAVI);
    const myyja = K.inimene({ x: 4.3, z: 7.2, a: -H2, nimi: 'müüja Tiiu', jutt: ['kõik on käsitsi, isegi minu väsimus', 'kruus 6, pott 12, naeratus tasuta', 'savi tuleb siitsamast lähedalt', 'maha kukkunud asi on ostetud'], look: { top: 0x7a8a5a, hair: 0x9a5a2a, age: 48 } });
    K.tegu({ id: 'osta', x: 1.6, z: 7.2, r: 1.3, label: 'Osta savikruus (6 €)', fn: () => { if (!G().maksa?.(6)) return say('raha jäi koju', myyja); heli('kolks'); say(K.pick(['ilus kruus, ära lõhu', 'pakin lehe sisse', 'sellest maitseb õlu paremini'])); punkt('osta', 40, 'ostsid Siimusti kruusi'); } });
    K.inimene({ x: -1.4, z: 3, a: -1.2, nimi: 'pottsepp Endel', pose: 'tootab', jutt: ['istu pingile ja vooli, ma vaatan', 'esimene kruus on alati tuhatoos', 'käed märjaks, muidu rebib', 'siin tehakse potte üle saja aasta'], look: { top: 0x8a6a4a, hair: 0x8a8a8a, age: 58 } });
    tahvel('ÕPITUBA: VOOLI ISE', 2.2, .4, -3.2, 2.7, -.38);
    box(TU, -.8, 0, -.45, .8, 2.4, -.38); K.uks(0, .1, 0, { to: 'ahi', label: 'Mine ahjuruumi', w: 1.2 });
  }
  function ahi(K) {
    const { G, box, cyl, say, punkt, jutt, heli, tahvel } = abi(K), o = K.o;
    tuba(K, -12.9, -.9, 0xb8a890, 0x6a5848);
    box(TU, -.8, 0, -1.12, .8, 2.4, -1.05); K.uks(0, -1.5, PI, { to: 'koda', label: 'Tagasi töökotta', w: 1.2 });
    box(TEL, -2.4, 0, -9.6, 1.4, 2.4, -6.6, true); box(TEL2, -2.5, 2.4, -9.7, 1.5, 2.6, -6.5); box(TEL2, -1.1, 2.6, -8.7, .1, 4, -7.5); for (let y = .3; y < 2.4; y += .34) box(TEL2, -2.42, y, -6.62, 1.42, y + .04, -6.58);
    box(0x2a2624, -1.2, .7, -6.62, .2, 1.8, -6.5); const tuli = K.mesh(new T.BoxGeometry(.8, .25, .04), K.mat(0xff8a2a, { emissive: 0xff6a10 }), -.5, .5, -6.56); box(TU, -.9, .4, -6.62, -.1, .66, -6.57);
    K.valgus(-.5, .8, -6, 0xff8a3a, 4, 5);
    K.tegu({ id: 'ahju', x: -.5, z: -5.7, r: 1.4, label: () => o.kuiv ? 'Pane kruus ahju' : o.ahjus ? 'Võta kruus ahjust' : 'Piilu ahju', fn: () => {
      heli('kolks'); if (o.kuiv) { o.kuiv = 0; o.ahjus = 1; return say('tuhat kraadi. võta varsti välja'); } if (o.ahjus) { o.ahjus = 0; o.valmis = 1; say(K.pick(['TULINE. aga ilus', 'ei läinudki katki', 'sinu kätetöö. kahjuks näha'])); return punkt('ahi', 100, 'põletasid oma kruusi'); } say(K.pick(['seal on põrgu moodi', 'soe koht talveks', 'ära pead sisse pista'])); } });
    for (const [x, z] of [[3.6, -7], [3.9, -8.1], [3.2, -8.9]]) { cyl(PU, x, 0, z, .3, .3, .5, 8); K.ring(x, z, .32, 0, .6); }
    K.tegu({ id: 'puu', x: 2.5, z: -7.4, r: 1.2, label: 'Viska halg ahju', fn: () => { heli('kolks'); tuli.visible = true; say(K.pick(['praksub', 'nüüd on soe', 'kütja palk on väike'])); punkt('puu', 20, 'kütsid keraamikaahju'); } });
    riiul(K, -3.6, -12.2, 3, [0xb07858, SAVI]); riiul(K, 2.8, -12.2, 3, [TEL, 0x5a7a8a, VA]);
    jutt('toored', -3.5, -11.2, 'Loe toored potid üle', ['kakskümmend kolm. või neli', 'üks on lömmis, ära räägi', 'need ootavad oma järge']);
    K.tegu({ id: 'minu', x: 3, z: -11.2, r: 1.2, label: 'Imetle riiulit', fn: () => say(o.valmis ? 'seal see on, kõige viltum' : 'minu kruusi veel pole') });
    box(TU, -4.8, 0, -4.4, -3.8, .45, -3.2, true); box(PU, -4.8, .45, -4.4, -3.8, .52, -3.2); K.iste(-4.3, -3.6, H2, { h: .52 });
    K.inimene({ x: 2.2, z: -4.6, a: -.9, nimi: 'ahjumees Villu', jutt: ['ahi ei oota kedagi', 'kui praksub kõvasti, oli õhumull', 'suvel on siin põrgu, talvel paradiis'], look: { top: 0x4a4a52, hair: 0x3a2a1a, age: 40 } });
  }
  Koht({ id: 'siimusti_keraamika', nimi: 'Siimusti savikoda', x: 94163.4, z: 76133.8, a: 1.85, r: 24, kaugus: 350, etak: [396969], jata: false, takso: [94219.8, 76113.7, 0.32], valis, sees: { koda: { h: 4, tee: koda }, ahi: { h: 4, tee: ahi } }, tapp: [] });
}
