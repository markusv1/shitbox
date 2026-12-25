// Eesti piimandusmuuseum in Imavere: the old pale dairy of 1910 with a red roof and a tall chimney, milk cans on the loading stand, a cow to practise on; inside the hall of churns and separators, butter to make and buttermilk to drink. Frame: the middle of the house, +z out of the door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  let PILT;
  const abi = K => {
    const G = () => K.G, W = K.G?.W;
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const box = (c, x0, y0, z0, x1, y1, z1, so = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), so);
    const cyl = (c, x, y, z, r0, r1, h, n = 10, rx = 0, rz = 0) => { const m = K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z); m.rotation.set(rx, 0, rz); return m; };
    const kera = (c, x, y, z, r, sx = 1, sy = 1, sz = 1) => K.mesh(new T.SphereGeometry(r, 8, 6).scale(sx, sy, sz), K.mat(c), x, y, z);
    const say = (t, o, s = 2.4) => G().say(o || G().P, t, s);
    const punkt = (k, n, t) => { if (!K.o[k]) { K.o[k] = 1; G().add(n, t); } };
    const jutt = (id, x, z, label, l, q = {}) => K.tegu({ id, x, z, y: q.y || 0, r: q.r || 1.3, label, fn: () => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; say(l[(n - 1) % l.length], q.kes); q.tee?.(n); } });
    const heli = (n, v = .8) => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, v);
    // one sheet for all the signs of the place: eight rows of [text, background, letters]
    const silt = (i, w, h, x, y, z, a = 0) => {
      PILT ||= K.tex(512, 512, g => SILT.forEach(([t, bg, fg], k) => { g.fillStyle = bg; g.fillRect(0, k * 64, 512, 64); g.fillStyle = fg; g.font = 'bold 38px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, k * 64 + 34, 490); }));
      const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (448 - i * 64 + uv.getY(k) * 64) / 512); const m = K.mesh(q, PILT, x, y, z); m.rotation.y = a; return m;
    };
    // a window on a wall that looks at a: frame, pane, the cross
    const aken = (x, y, z, a, w = 1.1, h = 1.4, raam = 0xf0ece0, klaas = 0x2a3a48) => { const s = Math.sin(a), c = Math.cos(a), q = (col, wd, hh, d) => { const m = K.mesh(new T.BoxGeometry(wd, hh, .04), K.mat(col), x + s * d, y, z + c * d); m.rotation.y = a; }; q(raam, w + .18, h + .18, .02); q(klaas, w, h, .05); q(raam, .07, h, .08); q(raam, w, .06, .08); };
    // triangles as one geometry
    const tahud = (col, p) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(col)); };
    // a pitched roof over a rectangle; pikuti: the ridge runs along x, else along z; kelp: how far the ends lean in
    const katus = (x0, z0, x1, z1, y, rh, col, gcol, pikuti = true, kelp = 0, e = .45) => {
      const u0 = pikuti ? x0 : z0, u1 = pikuti ? x1 : z1, v0 = pikuti ? z0 : x0, v1 = pikuti ? z1 : x1, m = (v0 + v1) / 2;
      const P = (u, yy, v) => pikuti ? [u, yy, v] : [v, yy, u], tri = (l, a, b, c) => pikuti ? l.push(...a, ...b, ...c) : l.push(...a, ...c, ...b);
      const A = P(u0 - .2, y, v0 - e), B = P(u1 + .2, y, v0 - e), C = P(u1 + .2, y, v1 + e), D = P(u0 - .2, y, v1 + e), R = P(u0 - .2 + kelp, y + rh, m), S = P(u1 + .2 - kelp, y + rh, m), l = [], g = [];
      tri(l, D, C, S); tri(l, D, S, R); tri(l, B, A, R); tri(l, B, R, S); tri(kelp ? l : g, A, D, R); tri(kelp ? l : g, C, B, S); tahud(col, l); if (g.length) tahud(gcol, g);
      for (const v of [v0 - e, v1 + e]) { const a = P(u0 - .2, y - .12, v - .06), b = P(u1 + .2, y + .02, v + .06); box(0x3a302a, Math.min(a[0], b[0]), a[1], Math.min(a[2], b[2]), Math.max(a[0], b[0]), b[1], Math.max(a[2], b[2])); }
    };
    // a room: floor, ceiling, four walls
    const tuba = (x0, z0, x1, z1, h, sein, porand, lagi = 0xece6d8) => { box(porand, x0 - .1, -.2, z0 - .1, x1 + .1, 0, z1 + .1); box(lagi, x0 - .1, h, z0 - .1, x1 + .1, h + .1, z1 + .1); const m = K.mat(sein); for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) K.sein(a, b, c, d, { h, t: .2, m }); K.pind(x0, z0, x1, z1, 0); };
    // a shut door drawn on a wall that looks at a
    const uks2 = (x, z, a, w = 1.1, h = 2.2, col = 0x6a4a2a, y = 0) => { const s = Math.sin(a), c = Math.cos(a), q = (cl, wd, hh, dd, u, yy, d) => { const m = K.mesh(new T.BoxGeometry(wd, hh, dd), K.mat(cl), x + u * c + s * d, y + yy, z - u * s + c * d); m.rotation.y = a; }; q(0xe8e0cc, w + .24, h + .12, .06, 0, (h + .12) / 2, .02); q(col, w, h, .06, 0, h / 2, .05); q(0x2a1c10, .04, h, .02, 0, h / 2, .09); q(0xc8a040, .08, .08, .08, .12, 1.05, .1); };
    return { G, W, maa, box, cyl, kera, say, punkt, jutt, heli, silt, aken, tahud, katus, tuba, uks2 };
  };
  const SILT = [['EESTI PIIMANDUSMUUSEUM', '#f0ead0', '#2a3a5a'], ['MEIEREI 1910', '#f0ead0', '#5a2a1a'], ['PIIMAPUKK', '#8a6a40', '#f8f0d8'], ['PETT 1 €', '#2a3a2a', '#e8f0d0'], ['VÕID EI LAENA', '#e8dcb0', '#3a2410'], ['ÕPPELEHM MANNI', '#f0ead0', '#3a2410'], ['KOORELAHUTAJAD', '#3a2a1c', '#f0dca0'], ['SAAL', '#3a2a1c', '#f0dca0']];
  const SE = 0xe8dcb0, PA = 0xa8a08c, KA = 0x9a3c2c, TI = 0xb8c0c4, TU = 0x3a2a1c, PU = 0x8a6238, VA = 0xf4f0e4, KO = 0xe8c850;
  const nou = (K, x, y, z, s = 1) => { const { cyl } = abi(K); cyl(TI, x, y, z, .24 * s, .24 * s, .55 * s, 10); cyl(TI, x, y + .55 * s, z, .24 * s, .12 * s, .14 * s, 10); cyl(TI, x, y + .69 * s, z, .13 * s, .13 * s, .1 * s, 10); cyl(0x80888c, x, y + .42 * s, z, .255 * s, .255 * s, .04 * s, 10); };
  function valis(K) {
    const { G, maa, box, cyl, kera, say, punkt, jutt, heli, silt, aken, katus, uks2 } = abi(K);
    const H = 6.2;
    for (const [x0, z0, x1, z1] of [[-11.1, -1.7, 9.4, 19.9], [-13, -14, 3.7, -1.7], [-3.5, -22.7, 14.5, -16], [-11.4, -18.1, -3.5, -14], [-3.5, -16, 9.3, -14]]) { box(SE, x0, -1, z0, x1, H, z1, true); box(PA, x0 - .08, -1, z0 - .08, x1 + .08, .7, z1 + .08); box(VA, x0 - .05, 3.15, z0 - .05, x1 + .05, 3.32, z1 + .05); }
    katus(-11.1, -1.7, 9.4, 19.9, H, 4.6, KA, SE, false); katus(-13, -18, 3.7, -1.7, H, 3.9, KA, SE, false, 0, .35); katus(-3.5, -22.7, 14.5, -15, H, 3.2, KA, SE, true);
    for (const y of [1.9, 4.6]) {
      for (const x of [-9.3, -2.4, 1, 4.4, 7.6]) aken(x, y, 19.9, 0, 1.2, y > 3 ? 1.5 : 1.7);
      for (let z = 1; z < 19; z += 3.6) { aken(9.4, y, z, H2); aken(-11.1, y, z, -H2); }
      for (const z of [-11.5, -6]) aken(-13, y, z, -H2); for (const x of [0, 4.6, 9.2]) aken(x, y, -22.7, PI);
    }
    aken(-.9, 8, 19.9, 0, 1, 1.1);
    // the door with its little roof, the name over it
    uks2(-5.7, 19.9, 0, 1.6, 2.5, 0x5a3a24); box(PA, -7.2, -.5, 19.9, -4.2, .02, 21.1); K.pind(-7.2, 19.9, -4.2, 21.1, .02);
    box(KA, -7.1, 2.95, 19.9, -4.3, 3.08, 21); for (const x of [-7, -4.4]) box(TU, x, 0, 20.8, x + .1, 2.95, 20.9);
    silt(0, 9, 1.1, 1.2, 3.55, 20.02); silt(1, 3.2, .42, -5.7, 3.4, 20.02);
    // the chimney of the dairy
    box(0x9a5038, 11, 0, -13, 12.8, 14.5, -11.2, true); box(TU, 10.85, 14.5, -13.15, 12.95, 14.9, -11.05); for (const y of [6, 10, 13]) box(PA, 10.95, y, -13.05, 12.85, y + .18, -11.15);
    // the milk stand by the road with cans, the big can
    { const x = 3.5, z = 23.5, y = maa(x, z); box(PU, x - 1.4, y + .8, z - .8, x + 1.4, y + .95, z + .8); for (const u of [-1.3, 1.2]) for (const v of [-.7, .6]) box(TU, x + u, y - .5, z + v, x + u + .1, y + .8, z + v + .1); K.takista(x - 1.4, y - .5, z - .8, x + 1.4, y + .95, z + .8); for (let i = 0; i < 4; i++) nou(K, x - .95 + i * .62, y + .95, z + (i % 2) * .2); silt(2, 1.8, .26, x, y + .66, z + .82);
      K.tegu({ id: 'pukk', x, z: z + 1.6, y: maa(x, z + 1.6), r: 1.3, label: 'Loksuta nõusid', fn: () => { heli('kolks'); say(K.pick(['kõlksub, üks on tühi', 'piimaauto ei tule enam', 'see siin lõhnab juba jogurtiks'])); punkt('pukk', 20, 'loksutasid piimanõusid'); } }); }
    { const x = 7.5, z = 24, y = maa(x, z); cyl(TI, x, y - .3, z, .75, .75, 1.8, 14); cyl(TI, x, y + 1.5, z, .75, .38, .45, 14); cyl(TI, x, y + 1.95, z, .4, .4, .35, 14); cyl(0x80888c, x, y + 1.15, z, .78, .78, .1, 14); K.ring(x, z, .8, y - 1, y + 2.3); }
    // Manni the practice cow
    { const x = -13.6, z = 23, y = maa(x, z), k = (c, x0, y0, z0, x1, y1, z1) => box(c, x + x0, y + y0, z + z0, x + x1, y + y1, z + z1);
      k(VA, -.95, .7, -.42, .95, 1.5, .42); k(0x2a2a2e, -.6, 1.05, -.44, 0, 1.45, .44); k(0x2a2a2e, .45, .75, -.44, .85, 1.1, .44); for (const u of [-.8, .62]) for (const v of [-.34, .18]) k(VA, u, -.4, v, u + .18, .75, v + .16);
      k(VA, .95, 1.2, -.24, 1.5, 1.75, .24); k(0xe8a8a0, 1.5, 1.22, -.18, 1.66, 1.45, .18); for (const v of [-.3, .22]) k(0xd8c8a0, 1.05, 1.75, v, 1.15, 1.95, v + .08); for (const v of [-.13, .09]) k(0x141416, 1.5, 1.55, v, 1.52, 1.64, v + .05); kera(0xe8a8a0, x - .25, y + .66, z, .26, 1.2, .8, 1); for (const u of [-.38, -.12]) cyl(0xe8a8a0, x + u, y + .32, z, .035, .045, .18, 6);
      K.takista(x - 1, y - .5, z - .45, x + 1.6, y + 1.7, z + .45); silt(5, 1.8, .25, x - .1, y + .3, z + .9);
      K.tegu({ id: 'lehm', x, z: z + 1.4, y: maa(x, z + 1.4), r: 1.4, label: 'Lüpsa õppelehma', fn: () => { const n = K.o.lehm = (K.o.lehm || 0) + 1; heli('tilk'); say(['pss pss, ämbris on vett', 'ta ei liiguta üldse, profi', 'kolm liitrit plastmassist piima', 'Manni vaatab sind halvasti'][(n - 1) % 4]); if (n == 3) G().add(60, 'lüpsid õppelehma'); } }); }
    K.inimene({ x: -2.6, z: 23, y: maa(-2.6, 23), a: -.2, nimi: 'meierist Aino', jutt: ['tule sisse, koor ei oota', 'lehm on õues, ära sellele ütle et ta pole päris', 'või sees on meie uhkus', 'piim teeb tugevaks, pett teeb julgeks'], look: { top: 0xf4f0e4, hair: 0xc8a060, age: 47, female: 1 } });
    K.uks(-5.7, 20, 0, { to: 'saal', label: 'Astu muuseumi', w: 1.5 });
  }
  // ---------- inside: the hall of machines and the butter room
  function saal(K) {
    const { G, box, cyl, say, punkt, jutt, heli, silt, aken, tuba, uks2 } = abi(K);
    tuba(-6, -6, 6, 6, 3.3, 0xe4dcc0, 0x8a8478);
    box(0x5a7a8a, -5.9, 0, -5.9, 5.9, 1.1, -5.85); uks2(0, 5.9, PI, 1.3, 2.4); K.uks(0, 5.85, PI, { to: null, label: 'Mine õue', w: 1.3 });
    for (const x of [-3.5, 3.5]) aken(x, 1.9, 5.9, PI, 1.2, 1.5, VA, 0xa8c8e0);
    silt(6, 3.4, .45, -2.4, 2.55, -5.87);
    // separators on a long stand
    box(PU, -5.2, 0, -5.4, -.2, .7, -4.4, true);
    for (const [x, c] of [[-4.5, 0x7a2a24], [-2.8, 0x2a4a6a], [-1.1, 0x3a5a3a]]) { cyl(c, x, .7, -4.9, .2, .14, .4, 10); cyl(c, x, 1.1, -4.9, .26, .26, .18, 12); cyl(TI, x, 1.28, -4.9, .14, .34, .3, 12); box(TI, x + .2, 1.14, -4.95, x + .55, 1.18, -4.85); box(TU, x - .32, .95, -4.92, x - .28, 1.25, -4.88); box(TU, x - .45, .95, -4.92, x - .28, .99, -4.88); }
    let poorle = 0; const vant = new T.Mesh(new T.TorusGeometry(.26, .035, 5, 14), K.mat(TU)); vant.position.set(-3.55, 1.1, -4.6); K.g.add(vant); K.lahti(vant); const pide = new T.Mesh(new T.BoxGeometry(.52, .04, .04), K.mat(TU)); vant.add(pide); K.tick(dt => { poorle = Math.max(0, poorle - dt); if (poorle) vant.rotation.z += dt * 5; });
    K.tegu({ id: 'vant', x: -3.2, z: -3.6, r: 1.2, label: 'Vänta koorelahutajat', fn: () => { poorle = 3; heli('romu', .4); say(K.pick(['ühest torust koor, teisest lõss', 'käsi väsib, lehm naerab', 'see undab nagu opel'])); punkt('vant', 40, 'lahutasid koort'); } });
    // the milk scale
    box(0x54545c, 2.6, 0, -5.3, 3.8, .12, -4.3); box(TI, 2.7, .12, -5.2, 3.7, .18, -4.4); box(TU, 3.15, 0, -5.6, 3.25, 1.6, -5.5); cyl(VA, 3.2, 1.45, -5.45, .32, .32, .08, 14, H2); box(0x8a2a24, 3.19, 1.6, -5.4, 3.21, 1.85, -5.39); K.pind(2.6, -5.3, 3.8, -4.3, .18);
    K.tegu({ id: 'kaal', x: 3.2, z: -3.8, r: 1.2, label: 'Kaalu ennast', fn: () => { say(K.pick(['üheksakümmend liitrit', 'kaal näitab: täispiim', 'kaks piimanõu ja pea'])); punkt('kaal', 30, 'kaalusid end piimakaalul'); } });
    // old cans and a cart
    for (const [x, z] of [[4.8, -2.6], [5.3, -1.9], [4.5, -1.6]]) { nou(K, x, 0, z); K.ring(x, z, .28, 0, 1); }
    box(PU, -5.6, .4, -1.6, -4.6, .5, .6); for (const z of [-1.2, .2]) { const m = K.mesh(new T.TorusGeometry(.38, .05, 5, 12), K.mat(TU), -4.55, .4, z); m.rotation.y = H2; } for (let i = 0; i < 3; i++) nou(K, -5.1, .5, -1.25 + i * .7, .8); K.takista(-5.6, 0, -1.7, -4.5, 1.1, .7);
    jutt('karu', -3.6, -.5, 'Vaata piimakäru', ['hobune viis hommikul viis nõu', 'rattad käivad, hobune on pensionil', 'selle peal veeti ka küla jutud']);
    // glass case with old things
    box(TU, 3.6, 0, 1.6, 5.6, .9, 2.8, true); box(0x9fc0c8, 3.6, .9, 1.6, 5.6, .93, 2.8); for (let i = 0; i < 4; i++) { cyl([KO, VA, PU, TI][i], 3.9 + i * .45, .93, 2.2, .14, .1, .16 + i * .03, 8); }
    jutt('vitriin', 3, 2.2, 'Vaata vitriini', ['võivorm, lehma pildiga', 'vana juustupress, sõrmed eemale', 'piimatalongid. kehtivus läbi'], { tee: () => punkt('vitriin', 20, 'vaatasid vanu piimaasju') });
    K.inimene({ x: 1.6, z: -2, a: .2, nimi: 'giid Helgi', jutt: ['meierei töötas enne mind ja enne sind', 'koorelahutaja on leiutis, mida võib näppida', 'kõrvalruumis saab võid teha', 'palun lõssi mitte maha loksutada'], look: { top: 0x2a5a6a, hair: 0xb8b8b8, age: 61, female: 1, glasses: 1 } });
    // to the butter room
    uks2(5.9, 4, -H2, 1.1, 2.3, 0x7a8a5a); K.uks(5.85, 4, -H2, { to: 'koda', label: 'Mine võikotta', w: 1.1 });
    K.valgus(0, 2.8, -2, 0xfff0d0, 9, 12); K.valgus(0, 2.8, 3, 0xfff0d0, 7, 10);
  }
  function koda(K) {
    const { G, box, cyl, say, punkt, jutt, heli, silt, aken, tuba, uks2 } = abi(K);
    tuba(-4.5, -4.5, 4.5, 4.5, 3, 0xf0ece0, 0x9a5a44);
    box(0x6a8a9a, -4.4, 0, -4.4, 4.4, 1.3, -4.36);
    uks2(-4.4, 2.6, H2, 1.1, 2.3, 0x7a8a5a); K.uks(-4.35, 2.6, H2, { to: 'saal', label: 'Mine saali', w: 1.1 });
    aken(2.6, 1.8, 4.4, PI, 1.2, 1.4, VA, 0xa8c8e0);
    // the churn: a barrel on two legs with a staff in it
    cyl(PU, -1.6, 0, -2.4, .42, .34, 1.05, 12); for (const y of [.2, .8]) cyl(TU, -1.6, y, -2.4, .44 - y * .06, .44 - y * .06, .06, 12); K.ring(-1.6, -2.4, .45, 0, 1.1);
    const nui = new T.Mesh(new T.CylinderGeometry(.04, .04, 1.1, 6), K.mat(0xc8a878)); nui.position.set(-1.6, 1.35, -2.4); K.g.add(nui); K.lahti(nui);
    let visp = 0; K.tick((dt, t) => { visp = Math.max(0, visp - dt); nui.position.y = 1.35 + (visp ? Math.sin(t * 9) * .18 : 0); });
    const void_ = () => (K.o.vispel || 0) >= 3;
    K.tegu({ id: 'vispel', x: -1.6, z: -1.3, r: 1.2, label: () => void_() ? 'Söö oma võileiba' : 'Vispelda võid', fn: () => {
      const g = G();
      if (void_()) { K.o.vispel = 0; g.fx?.('gulp'); return say('ise tehtud, maitseb nagu võit'); }
      visp = 2.2; const n = K.o.vispel = (K.o.vispel || 0) + 1; heli('kolks'); say(['plõks plõks, alles koor', 'käsi valutab, koor mõtleb', 'VÕI ON VALMIS'][n - 1]); if (n == 3) punkt('voi', 100, 'vispeldasid võid'); } });
    // counter with buttermilk and cheese
    box(VA, .4, 0, -3.3, 3.8, 1, -2.6, true); box(PU, .3, 1, -3.4, 3.9, 1.06, -2.5); for (let i = 0; i < 4; i++) { cyl(VA, .8 + i * .3, 1.06, -2.9, .07, .09, .18, 8); } cyl(KO, 2.6, 1.06, -2.9, .32, .32, .2, 14); cyl(KO, 3.3, 1.06, -2.95, .2, .2, .16, 12); silt(3, 1.3, .18, 1.2, .7, -2.58); silt(4, 2.2, .3, 2, 2.3, -4.34);
    const muuja = K.inimene({ x: 2, z: -3.8, a: 0, nimi: 'võimeister Õnne', jutt: ['pett on tervislik, ära küsi kellele', 'või läheb leivale, mitte taskusse', 'juust valmib, sina oota', 'kolm korda vispelda, siis räägime'], look: { top: 0xf4f0e4, hair: 0x6a3a1a, age: 55, female: 1 } });
    for (const [id, x, label, hind, utle, p, t] of [['pett', 1.1, 'Joo petti (1 €)', 1, ['hapu ja uhke', 'kõht korises tänulikult', 'vuntsid on valged'], 40, 'jõid petti'], ['juust', 2.9, 'Söö juustu (2 €)', 2, ['krudiseb hamba all', 'auke ei leidnud', 'veel üks ja ma jään siia'], 40, 'sõid meierei juustu']]) K.tegu({ id, x, z: -1.6, r: 1, label, fn: () => { const g = G(); if (!g.maksa?.(hind)) return say('raha enne, siis ' + id, muuja); g.fx?.('gulp'); if (id == 'pett' && g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 8); say(K.pick(utle)); punkt(id, p, t); } });
    // the shelf of cheeses
    for (const y of [.6, 1.2, 1.8]) { box(PU, 3.9, y, -.8, 4.4, y + .06, 2.6); for (let i = 0; i < 5; i++) cyl(i % 3 ? KO : 0xd8a838, 4.15, y + .06, -.5 + i * .65, .22, .22, .14, 10); } K.takista(3.9, 0, -.8, 4.4, 2, 2.6);
    jutt('riiul', 3.1, 1, 'Nuusuta juustu', ['sokk või juust v', 'valmib alates eelmisest jõulust', 'mees, see lõhnab kallilt']);
    // a bench
    box(PU, -3.9, .4, -.8, -3.4, .47, .8); for (const z of [-.7, .6]) box(TU, -3.85, 0, z, -3.45, .4, z + .1); K.takista(-3.9, 0, -.8, -3.4, .45, .8); K.iste(-3.65, 0, H2, { h: .47 });
    K.valgus(0, 2.5, -1, 0xfff0d0, 9, 11);
  }
  Koht({
    id: 'imavere_piimandusmuuseum', nimi: 'Eesti piimandusmuuseum', x: 60300, z: 76214, a: 3.0, r: 30, kaugus: 400, etak: [261615], takso: [60307.4, 76190.8, -0.31],
    valis, sees: { saal: { h: 3.3, tee: saal }, koda: { h: 3, tee: koda } }, tapp: []
  });
}
