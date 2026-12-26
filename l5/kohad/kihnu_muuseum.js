// Kihnu museum in the old schoolhouse (the house of the map stays) by the church: striped skirts on the line, the sidecar motorbike that gives a ride, a Kihnu dance in the yard and the rooms of the museum. Frame: the middle of the house, +z the door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, TU = 0x2a2c30;
  let riie = null;
  const triibud = () => riie ||= (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 8; const g = c.getContext('2d'); ['#b8261f', '#b8261f', '#1f1c22', '#e8b52c', '#b8261f', '#2f6a3a', '#b8261f', '#f0ead8', '#b8261f', '#23427a', '#b8261f', '#b8261f', '#e06a1c', '#b8261f', '#f0ead8', '#1f1c22'].forEach((f, i) => { g.fillStyle = f; g.fillRect(i * 8, 0, 8, 8); }); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = T.RepeatWrapping; t.repeat.x = 3; return new T.MeshLambertMaterial({ map: t, side: T.DoubleSide }); })();
  const seelik = (r0, r1, h) => new T.Mesh(new T.CylinderGeometry(r0, r1, h, 16, 1, true), triibud());
  const abi = K => {
    const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
    const CY = (x, y, z, rt, rb, h, c, n = 10) => K.mesh(new T.CylinderGeometry(rt, rb, h, n), K.mat(c), x, y + h / 2, z);
    const maa = (x, z) => { const [X, Z] = K.linna(x, z); return K.G.W.ground(X, Z) - K.raam.y; };
    const silt = (t, w, h, x, y, z, a, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
    const tegu = (id, x, z, label, read, o = {}) => { let i = 0; K.tegu({ id, x, z, y: o.y ?? 0, r: o.r || 1.4, sc: o.sc, on: o.on, label, fn: () => { const G = K.G; if (o.fx) G.fx(o.fx); if (read) G.say(o.kes?.() || G.P, read[i++ % read.length], 2.8); if (o.p && !K.o[id]) { K.o[id] = 1; G.add(o.p[0], o.p[1]); } o.tee?.(); } }); };
    const naine = (x, z, a, y, o) => { const q = K.inimene({ x, z, a, y, pose: o.pose, nimi: o.nimi, jutt: o.jutt, look: { top: o.top || 0xf0ead8, woman: true, age: o.age || 60, pants: 0x1f1c22 } }); const m = seelik(.19, .42, .8); m.position.set(x, y + .55, z); K.g.add(m); return q; };
    return { B, CY, maa, silt, tegu, naine };
  };
  // the motorbike with a sidecar, front to +z, standing on 0
  function moto(K, g, juht) {
    const M = (geo, c, x, y, z) => { const m = new T.Mesh(geo, typeof c == 'number' ? K.mat(c) : c); m.position.set(x, y, z); g.add(m); return m; }, B = (x, y, z, w, h, d, c) => M(new T.BoxGeometry(w, h, d), c, x, y + h / 2, z);
    for (const [x, z] of [[0, -.8], [0, .8], [-1.05, -.45]]) M(new T.CylinderGeometry(.34, .34, .14, 12), 0x17181a, x, .34, z).rotation.z = H2;
    B(0, .45, -.1, .28, .35, 1.4, 0x23427a); B(0, .8, -.25, .32, .12, .65, 0x2a1c14); B(0, .55, .7, .1, .55, .1, TU); B(0, 1.08, .66, .9, .06, .06, TU); M(new T.SphereGeometry(.11, 8, 6), 0xfff0c0, 0, .98, .8);
    B(-.82, .3, -.2, .62, .14, 1.5, 0x23427a); for (const x of [-1.11, -.53]) B(x, .44, -.2, .06, .34, 1.5, 0x23427a); B(-.82, .44, .5, .62, .34, .12, 0x23427a); B(-.82, .44, -.92, .62, .34, .06, 0x23427a); B(-.82, .44, -.5, .52, .08, .5, 0x141416); B(-.82, .78, .6, .5, .26, .04, 0x9ac4d0);
    if (!juht) return;
    B(0, .9, -.3, .34, .55, .26, 0x2f6a3a); M(new T.SphereGeometry(.16, 10, 8), 0xe0b090, 0, 1.6, -.27); M(new T.SphereGeometry(.175, 10, 8, 0, PI * 2, 0, PI * .55), 0xb8261f, 0, 1.63, -.29); for (const x of [-.2, .2]) { B(x, 1.12, .12, .09, .09, .8, 0x2f6a3a); B(x, .5, .12, .12, .45, .12, 0x1f1c22); } const s = seelik(.18, .34, .45); s.position.set(0, .82, -.25); g.add(s);
  }
  const mees = G => G.ALL[G.who]?.m, onKort = G => !!mees(G)?.kort?.parent;
  function kort(G, on) { const m = mees(G); if (!m) return; if (on) { if (!m.kort) { m.kort = seelik(.2, .38, .62); m.kort.position.y = .6; } m.body.add(m.kort); } else m.kort?.removeFromParent(); }
  function valis(K) {
    const A = abi(K), { B, CY, maa, silt, tegu, naine } = A, G = () => K.G, W = (x, z) => K.linna(x, z);
    K.uks(-4.4, 13.2, 0, { to: 'saal', label: 'Mine muuseumi', y: maa(-4.4, 14), w: 1.2 });
    silt('KIHNU MUUSEUM', 3.6, .55, -4.4, maa(-4.4, 14) + 2.75, 13.35, 0, { bg: '#f0ead8', fg: '#23427a' });
    // the church has its own door; only a quiet board by the road
    { const x = -28, z = 13, y = maa(x, z); for (const s of [-.9, .9]) B(x - .05, y - .2, z + s - .05, x + .05, y + 1.6, z + s + .05, 0x5a4230, true); silt('KIHNU KIRIK', 2.1, .5, x + .07, y + 1.4, z, H2, { bg: '#f4f2ea', fg: '#2a2c30' }); tegu('kirik', x + 1, z, 'Vaata kiriku poole', ['vaikne koht', 'siin ei karju', 'kell lõi korra'], { y }); }
    // skirts drying on the line
    { const x = 11; for (const z of [19, 29]) B(x - .06, maa(x, z) - .2, z - .06, x + .06, maa(x, z) + 1.9, z + .06, 0x6a4a2a, true); const y = maa(x, 24); B(x - .015, y + 1.8, 19, x + .015, y + 1.83, 29, TU); for (let i = 0; i < 7; i++) { const m = seelik(.14, .34, .9); m.position.set(x, y + 1.34, 20.2 + i * 1.25); K.g.add(K.lahti(m)); K.tick((dt, t) => { m.rotation.z = Math.sin(t * 1.7 + i) * .09; }); }
      tegu('seelikud', x - 1.2, 24, 'Loe körte', ['seitse körti, üks naine', 'punane on rõõm, sinine on lein', 'triipe ei loe keegi üle', 'minu pükstel pole ühtegi triipu'], { y, p: [15, 'lugesid Kihnu körte'] }); }
    // the motorbike: stands, or drives a ring round the yard with him in the sidecar
    { const CX = -10, CZ = 26, R = 5, g = new T.Group(); K.g.add(K.lahti(g)); moto(K, g, true); K.G.W.sulata(g); let soit = null;
      const pane = a => { const x = CX + Math.sin(a) * R, z = CZ + Math.cos(a) * R; g.position.set(x, maa(x, z), z); g.rotation.y = a + H2; return [x, z, a + H2]; };
      pane(0); const [kx, kz] = [CX, CZ + R]; K.ring(kx, kz, .6, maa(kx, kz) - .5, maa(kx, kz) + .9);
      const korv = (x, z, f) => { const [X, Z] = W(x - Math.cos(f) * .82 - Math.sin(f) * .35, z + Math.sin(f) * .82 - Math.cos(f) * .35); return [X, K.raam.y + maa(x, z) + .46, Z]; };
      const lopp = () => { const q = soit; soit = null; pane(0); const g0 = G(); if (g0.P.sc !== q) return; g0.P.sc = null; g0.P.p.set(...q.out.slice(0, 3)); g0.P.v.set(0, 0, 0); g0.P.face = q.out[3]; g0.say(g0.P, g0.pick(['veel üks tiir', 'püksid on tolmused', 'ta ei pidurda üldse', 'naine juhib, mees kiljub']), 2.8); if (!K.o.soit) { K.o.soit = 1; g0.add(50, 'sõitsid Kihnu külgkorviga'); } };
      tegu('korv', kx - 1.2, kz + 1.4, 'Istu külgkorvi', ['hoia mütsist kinni', 'mees istub korvis, nii on kombeks', 'PÕRR PÕRR'], { r: 2.4, y: maa(kx, kz), fx: 'crank', kes: () => tadi, tee: () => { const g0 = G(); if (g0.P.sc) return; const [X, Z] = W(kx - 1.2, kz + 1.4), [x, y, z] = korv(kx, kz, H2); soit = g0.P.sc = { x, y, z, face: H2 + K.raam.a, t: 0, cam: [0, .4, 6.5], pose: (m, t) => g0.sitLow(m, t), out: [X, K.raam.y + maa(kx - 1.2, kz + 1.4), Z, 0] }; } });
      const tadi = { get p() { return G().P.p; } };
      K.tick(dt => { const q = soit; if (!q) return; if (G().P.sc !== q) { soit = null; pane(0); return; } q.t += dt; const [x, z, f] = pane(q.t * 1.05); [q.x, q.y, q.z] = korv(x, z, f); q.face = f + K.raam.a; q.cam[0] = f + K.raam.a; if (q.t > PI * 4 / 1.05) lopp(); }); }
    // dancing
    { const x = 3, z = 25, y = maa(x, z), H = 0xf0ead8;
      const laulik = K.inimene({ x: x + 3.4, z: z + 1.5, y: maa(x + 3.4, z + 1.5), a: -H2 - .3, look: { top: 0x23427a, age: 63, hat: 1, pants: 0x26282f }, nimi: 'pillimees Manni Mart', jutt: ['lõõts on vanem kui mina', 'naised tantsivad, mina ainult vajutan', 'kui eksid, mängin kiiremini'] });
      const eit = naine(x - 2.3, z - .5, H2, maa(x - 2.3, z - .5), { pose: 'tantsib', top: H, age: 66, nimi: 'tantsuema Roosi', jutt: ['tule tantsi, ära seisa', 'mees tantsib nagu post', 'Kihnus ei istuta, kui lõõts mängib'] });
      naine(x + .6, z - 2.8, 0, maa(x + .6, z - 2.8), { pose: 'tantsib', top: 0xb8261f, age: 38, nimi: 'tantsija Liis', jutt: ['vasak jalg enne', 'triibud peavad lehvima', 'sinu triibud on sinu mure'] });
      void laulik;
      const SAMM = [['vasakule', 'Astu vasakule'], ['paremale', 'Astu paremale'], ['keeruta', 'Keeruta']]; let tants = null;
      const lopp = () => { const q = tants; tants = null; const g0 = G(); if (!q || g0.P.sc !== q.sc) return; g0.P.sc = null; g0.P.p.set(...q.sc.out.slice(0, 3)); g0.P.v.set(0, 0, 0); g0.P.face = q.sc.out[3]; };
      const kask = () => { let k = G().rnd(0, 3) | 0; if (k > 2) k = 2; if (k == tants.k) k = (k + 1) % 3; tants.k = k; G().say(eit, SAMM[k][0] + '!', 3); };
      const astu = k => { const g0 = G(), q = tants; if (!q) return; if (k != q.k) { g0.fx('ow'); g0.say(eit, g0.pick(['teine jalg!', 'see oli mu varvas', 'ei, ei, ei', 'mandrimees...']), 2.4); q.viga++; return; } g0.fx('swing'); if (k == 2) q.keer = 1; else q.sihtx += k ? -.6 : .6; if (++q.n < 6) return kask(); g0.say(eit, q.viga < 2 ? 'nüüd oled peaaegu kihnlane' : 'tantsitud. kuidagi', 2.8); g0.fx('accordion'); if (!K.o.tants) { K.o.tants = 1; g0.add(q.viga < 2 ? 80 : 50, 'tantsisid Kihnu moodi'); } lopp(); };
      tegu('tants', x, z + 1.6, 'Tantsi Kihnu moodi', null, { y, r: 1.8, fx: 'accordion', tee: () => { const g0 = G(); if (g0.P.sc) return; const [X, Z] = W(x, z), [OX, OZ] = W(x, z + 1.6); const sc = g0.P.sc = { x: X, y: K.raam.y + y, z: Z, face: K.raam.a, cam: [K.raam.a + PI, .3, 5], out: [OX, K.raam.y + maa(x, z + 1.6), OZ, K.raam.a + PI], pose: (m, t) => { const s = Math.sin(t * 7); m.armL.rotation.set(-.3, 0, -.9 - s * .2); m.armR.rotation.set(-.3, 0, .9 - s * .2); m.legL.rotation.x = Math.max(0, s) * -.6; m.legR.rotation.x = Math.max(0, -s) * -.6; } }; tants = { sc, n: 0, viga: 0, k: -1, x: 0, sihtx: 0, keer: 0 }; kask(); } });
      SAMM.forEach(([, label], k) => tegu('samm' + k, x, z, label, null, { y, sc: 1, on: () => !!tants && G().P.sc === tants.sc, tee: () => astu(k) }));
      tegu('aitab', x, z, 'Lõpeta tants', ['jalad said otsa'], { y, sc: 1, on: () => !!tants && G().P.sc === tants.sc, tee: lopp });
      K.tick(dt => { const q = tants; if (!q) return; if (G().P.sc !== q.sc) { tants = null; return; } q.x += (q.sihtx - q.x) * Math.min(1, dt * 6); const [X, Z] = W(x + q.x, z); q.sc.x = X; q.sc.z = Z; if (q.keer > 0) { q.keer = Math.max(0, q.keer - dt * 1.6); q.sc.face = K.raam.a + q.keer * PI * 2; } }); }
    naine(-1.5, 19, -.3, maa(-1.5, 19), { pose: 'seisab', top: 0x2f6a3a, age: 71, nimi: 'memm Anne', jutt: ['muuseum on lahti, uks on seal', 'mehed on merel, naised peavad saart', 'mootorratas käivitub, kui ilusti küsida', 'kirikusse minnes pane rätik pähe'] });
    K.tick(() => { const g0 = G(); if (!g0.W.tuba && onKort(g0)) { kort(g0, false); g0.toast('kört jäi muuseumi, see on eksponaat'); } });
  }
  function saal(K) {
    const A = abi(K), { B, CY, silt, tegu, naine } = A, G = () => K.G, x0 = -5.6, x1 = 5.6, z0 = -10.6, z1 = 12.6, h = 3.2;
    B(x0 - .1, -.2, z0 - .1, x1 + .1, .02, z1 + .1, 0x8a6a46); K.pind(x0, z0, x1, z1, .02); B(x0 - .1, h, z0 - .1, x1 + .1, h + .1, z1 + .1, 0xe8e4d8);
    const S = K.mat(0xdfe4d8); K.sein(x0, z0, x1, z0, { h, m: S }); K.sein(x1, z0, x1, z1, { h, m: S }); K.sein(x1, z1, x0, z1, { h, m: S }); K.sein(x0, z1, x0, z0, { h, m: S });
    B(-5, 0, z1 - .14, -3.8, 2.15, z1 - .08, 0x4a3020); K.uks(-4.4, z1 - .1, PI, { to: null, label: 'Mine välja', w: 1.2, y: 0 });
    // skirts along the east wall
    B(x1 - .7, 1.75, -1, x1 - .62, 1.82, 8, 0x6a4a2a); for (const z of [-1, 8]) B(x1 - .7, 0, z - .04, x1 - .62, 1.8, z + .04, 0x6a4a2a); for (let i = 0; i < 6; i++) { const m = seelik(.14, .32, .95); m.position.set(x1 - .66, 1.28, -.2 + i * 1.5); K.g.add(m); } K.takista(x1 - 1, 0, -1.1, x1, 1.8, 8.1);
    silt('PUNANE: RÕÕM\nSININE: LEIN', 1.8, .8, x1 - .11, 2.5, 3.5, -H2, { bg: '#f0ead8', fg: '#23427a' });
    tegu('kort', 3.8, 3.5, 'Pane kört selga', ['triibud selga, nüüd oled kohalik', 'keerutasin, tõusis nagu vihmavari', 'sobib habemega paremini kui arvasin'], { r: 1.4, fx: 'pick', p: [40, 'kandsid Kihnu körti'], tee: () => kort(G(), true) });
    // the loom
    { const x = -3.4, z = 1; for (const dx of [-.9, .9]) for (const dz of [-.8, .8]) B(x + dx - .06, 0, z + dz - .06, x + dx + .06, 1.7, z + dz + .06, 0x8a5a32); for (const dz of [-.8, .8]) { B(x - .95, 1.6, z + dz - .05, x + .95, 1.7, z + dz + .05, 0x8a5a32); B(x - .95, .7, z + dz - .05, x + .95, .8, z + dz + .05, 0x8a5a32); } const m = K.mesh(new T.PlaneGeometry(1.5, 1.5, 1, 1), triibud(), x, .82, z); m.rotation.x = -H2; for (let i = 0; i < 9; i++) B(x - .7 + i * .175, .8, z - .8, x - .69 + i * .175, 1.62, z - .78, 0xf0ead8); K.takista(x - .95, 0, z - .9, x + .95, 1.7, z + .9);
      tegu('kangas', x + 1.6, z, 'Koo triipkangast', ['klõbin, klõbin, triip valmis', 'lõng läks sõlme, mina ka', 'kolm sentimeetrit tunnis', 'vanaema oleks selle ajaga seeliku teinud'], { fx: 'clank', p: [30, 'kudusid triipu'] }); }
    // dowry chests, a boat model, seal skin
    for (const [z, c] of [[-4, 0x2f6a3a], [-5.6, 0x23427a]]) { B(x0 + .1, 0, z - .6, x0 + .9, .6, z + .6, c, true); B(x0 + .1, .6, z - .65, x0 + .95, .72, z + .65, 0x5a4230); B(x0 + .9, .25, z - .5, x0 + .93, .35, z + .5, 0xe8b52c); }
    tegu('vakk', x0 + 1.7, -4.8, 'Kiika veimevakka', ['sada paari kindaid', 'pulmadeks kootud, kümme aastat tööd', 'sokk haises ajaloo järele'], { p: [15, 'kiikasid veimevakka'] });
    B(1.4, 0, -5.2, 3.6, .75, -4.2, 0x8a5a32, true); B(1.9, .75, -4.95, 3.1, .95, -4.5, 0x4a3020); CY(2.5, .95, -4.72, .02, .02, .9, 0x2a2c30, 5); { const m = K.mesh(new T.ConeGeometry(.3, .7, 3), K.mat(0xf0ead8), 2.66, 1.5, -4.72); m.scale.z = .1; }
    tegu('paat', 2.5, -3.5, 'Uuri paadimudelit', ['päris paat oli kümme korda suurem', 'hülgekütid olid kuid jääl', 'mina ei läheks selle peal vanni ka'], { p: [10, 'uurisid hülgeküttide paati'] });
    // naive paintings and photographs
    [[-3, 0x3a7ab0], [0, 0x6a9a4a], [3, 0xd8a04a]].forEach(([x, c], i) => { B(x - 1, 1.2, z0 + .08, x + 1, 2.5, z0 + .12, 0x5a4230); B(x - .9, 1.3, z0 + .12, x + .9, 2.4, z0 + .14, 0xbcd8e8); B(x - .9, 1.3, z0 + .14, x + .9, 1.75, z0 + .15, c); for (let k = 0; k < 4; k++) { const u = x - .65 + k * .4 + (i % 2) * .1; B(u - .1, 1.5, z0 + .15, u + .1, 1.85, z0 + .16, [0xb8261f, 0x23427a][(k + i) % 2]); B(u - .06, 1.85, z0 + .15, u + .06, 2, z0 + .16, 0xe0b090); } });
    silt('NAIVISTIDE MAALID', 2.6, .4, 0, 2.8, z0 + .11, 0, { bg: '#f0ead8', fg: '#2a2c30' });
    tegu('maal', 0, z0 + 1.3, 'Vaata maali', ['kõik naised on triibus ja rõõmsad', 'hüljes on suurem kui maja. õige', 'sellel pildil ma vist olen', 'lehm sõidab paadiga, miks mitte'], { r: 2, p: [15, 'vaatasid naivistide maale'] });
    for (let i = 0; i < 5; i++) { const z = -2 + i * 2.2; B(x0 + .08, 1.5, z, x0 + .11, 2.2, z + .6, 0x2a2c30); B(x0 + .11, 1.58, z + .07, x0 + .12, 2.12, z + .53, 0xb8a888); }
    tegu('foto', x0 + 1.1, 6.6, 'Vaata vanu pilte', ['keegi ei naerata, film oli kallis', 'sama kört, sada aastat hiljem', 'mees pildil näeb välja nagu Torja'], { p: [10, 'vaatasid vanu pilte'] });
    B(-1, 0, 6, 1, .8, 7, 0x9a6a3a, true); for (const x of [-.6, 0, .6]) CY(x, .8, 6.5, .12, .1, .14, 0xf4f2ea); tegu('kama', 0, 7.9, 'Võta silku leivaga', ['soolane nagu meri', 'silk vaatas mind viimast korda', 'nüüd januneb õlle järele'], { fx: 'gulp', p: [15, 'sõid Kihnu silku'] });
    naine(3.2, -1.6, -.5, 0, { pose: 'seisab', top: 0xf0ead8, age: 55, nimi: 'giid Virve-Mai', jutt: ['maja oli vanasti koolimaja', 'UNESCO pani meie kombed kirja', 'körti kantakse iga päev, mitte ainult turistile', 'ära näpi. või näpi vaikselt'] });
    naine(-2.2, -8, .3, 0, { pose: 'seisab', top: 0x23427a, age: 79, nimi: 'kuduja Järsu Juuli', jutt: ['troisärki koon talv läbi', 'sinule kooks ka, aga sa oled lai', 'muster on vanem kui mandril maanteed'] });
    for (const z of [-4, 6]) K.valgus(0, h - .4, z, 0xfff0d8, 8, 12);
  }
  Koht({ id: 'kihnu_muuseum', nimi: 'Kihnu muuseum ja kirik', x: -43027, z: 144434, a: 3.002, r: 45, kaugus: 420, etak: [139228], jata: true, valis, sees: { saal: { h: 3.2, tee: saal } }, takso: [-43010, 144420, 0], tapp: [] });
}
