// Kuressaare lossipark ja vallikraav: the boat jetty on the north bank with a rowing boat that goes along the moat, ducks, benches and the park bandstand. Frame: the edge of the moat at the jetty, +z south over the water.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = -131346, Z0 = 130554, VALGE = 0xf4f0e4, PUU = 0x8a6a46, TUME = 0x3a342c, ROHE = 0x4c6a50;
  // the way along the middle of the moat, round the west side of the castle
  const TEE = [[-131344.4, 130561], [-131346, 130566], [-131368, 130590], [-131378, 130612], [-131381, 130634], [-131383, 130662], [-131384, 130680], [-131394, 130697], [-131410, 130711], [-131438, 130730]];
  const OSA = TEE.slice(1).map((b, i) => Math.hypot(b[0] - TEE[i][0], b[1] - TEE[i][1])), PIKK = OSA.reduce((s, v) => s + v, 0);
  const punkt = s => { let i = 0; while (i < OSA.length - 1 && s > OSA[i]) s -= OSA[i++]; const a = TEE[i], b = TEE[i + 1], k = Math.max(0, Math.min(1, s / OSA[i])); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, Math.atan2(b[0] - a[0], b[1] - a[1])]; };
  const kord = (K, k, l) => l[(K.o[k] = ((K.o[k] ?? -1) + 1) % l.length)];
  const silt = (K, x, y, z, a, w, h, read) => { const m = K.tex(256, 128, g => { g.fillStyle = '#3a2a1c'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#f0dca0'; g.textAlign = 'center'; g.textBaseline = 'middle'; read.forEach((q, i) => { g.font = `bold ${i ? 20 : 27}px Georgia,serif`; g.fillText(q, 128, 26 + i * 33, 244); }); }); K.mesh(new T.PlaneGeometry(w, h), m, x, y, z).rotation.y = a; };

  function valis(K) {
    const G = () => K.G, o = K.o, W = World, f = K.g.position, kast = (x0, y0, z0, x1, y1, z1, c) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), false), toru = (r0, r1, h, c, x, y, z, n = 8) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z);
    const maa = (x, z) => W.ground(X0 + x, Z0 + z) - f.y, vesi = (x, z) => { const w = W.vesi(X0 + x, Z0 + z); return w === null || w === undefined ? null : w - f.y; };
    // the drawn water lies as low as the lowest cell around, the walking rules see it higher by the bank: the deck arches over that
    const pinnal = (x, z) => { let m = 1e9; for (const [i, j] of [[0, 0], [5, 0], [-5, 0], [0, 5], [5, 5], [-5, 5]]) m = Math.min(m, vesi(x + i, z + j) ?? 1e9); return m < 1e8 ? m : .3; };
    const joon = (x, z, muidu) => { const w = K.G?.varu.meri?.tase(X0 + x, Z0 + z); return w === null || w === undefined ? muidu : w - f.y; }; // where the water is really drawn
    const vk = joon(0, 8, pinnal(0, 8)), d = Math.max(maa(0, -5), vk + .38);
    const H = []; for (let i = 0; i <= 14; i++) { let y = d; for (const x of [-1.3, 0, 1.3]) for (const k of [-.5, 0, .5]) y = Math.max(y, (vesi(x, i - 5 + k) ?? -9) - .2); H.push(i ? y : maa(0, -5)); }
    const kalle = z => { const q = Math.max(0, Math.min(13.99, z + 5)), i = q | 0; return H[i] + (H[i + 1] - H[i]) * (q - i); };
    // the jetty
    const laud = (x, z0, z1, y0, y1, w, t, c) => { const m = K.mesh(new T.BoxGeometry(w, t, Math.hypot(z1 - z0, y1 - y0)), K.mat(c), x, (y0 + y1) / 2 - t / 2, (z0 + z1) / 2); m.rotation.x = -Math.atan2(y1 - y0, z1 - z0); };
    for (let z = -5, i = 0; z < 8.4; z += .42, i++) laud(0, z, z + .39, kalle(z), kalle(z + .39), 2.6, .1, i % 2 ? PUU : 0x7c5e3e);
    K.pind(-1.3, -5, 1.3, 8.4, (x, z) => kalle(z));
    for (const z of [-1.8, 1.6, 5, 8.3]) for (const x of [-1.25, 1.25]) toru(.1, .1, kalle(z) - vk + 1.6, TUME, x, vk - 1.5, z, 6);
    for (const x of [-1.28, 1.28]) { const loppz = x < 0 ? 8.3 : 4.4; for (let z = -1.8; z < loppz - .1; z += 1.55) { const z1 = Math.min(loppz, z + 1.55), a = kalle(z), b = kalle(z1); laud(x, z, z1, a + .88, b + .88, .06, .08, VALGE); kast(x - .04, a, z - .04, x + .04, a + .85, z + .04, VALGE); K.takista(Math.min(x, x * 1.13), Math.min(a, b) - .5, z - .05, Math.max(x, x * 1.13), Math.max(a, b) + .95, z1); } }
    K.takista(-1.45, d - .5, 8.3, 1.45, d + .95, 8.55); K.takista(1.2, d - .5, 4.45, 1.45, d + .4, 8.4);
    { const y = maa(-2.8, -3.5); toru(.07, .07, 2, TUME, -2.8, y - .2, -3.5); silt(K, -2.8, y + 1.9, -3.45, 0, 1.6, .8, ['PAADILAENUTUS', 'ring linnuse ääres 3 €', 'vallikraavi mitte ujuda']); silt(K, -2.8, y + 1.9, -3.55, PI, 1.6, .8, ['LOSSIPARK', 'muru on söödav', 'pardid ka mitte']); K.takista(-2.95, y - .5, -3.65, -2.65, y + 2.3, -3.35); }
    // the boat: hull, two seats, two oars
    const paat = new T.Group(), kerre = (w, h, l, c, x, y, z) => K.mesh(new T.BoxGeometry(w, h, l), K.mat(c), x, y, z, paat);
    kerre(1.3, .1, 2.6, 0x6a4a30, 0, 0, 0); for (const s of [-1, 1]) { kerre(.1, .42, 2.6, ROHE, s * .7, .18, 0); kerre(.14, .07, 2.7, VALGE, s * .72, .42, 0); const nina = kerre(.1, .42, 1.1, ROHE, s * .36, .18, 1.72); nina.rotation.y = -s * .72; } kerre(1.45, .42, .1, ROHE, 0, .18, -1.32); kerre(1.34, .07, .35, PUU, 0, .24, 0); kerre(1.34, .07, .35, PUU, 0, .24, -1.05); kerre(.5, .06, .5, 0x6a4a30, 0, .02, 1.6);
    const aerud = [-1, 1].map(s => { const g = new T.Group(); g.position.set(s * .72, .45, .15); paat.add(g); K.mesh(new T.BoxGeometry(1.7, .06, .08), K.mat(0xc8a060), s * .55, 0, 0, g); K.mesh(new T.BoxGeometry(.5, .04, .26), K.mat(0xb8332c), s * 1.6, 0, 0, g); return g; });
    paat.position.set(2.2, vk - .05, 6.4); World.sulata(paat, new Set(aerud)); for (const a of aerud) World.sulata(a, new Set()); K.g.add(paat); K.lahti(paat);
    let soit = null, s = 0, suund = 1, kaugeim = 0, wy = null, aer = 0;
    const tagasi = teade => { const g = G(); if (soit && g.P.sc === soit) g.pysti(); soit = null; wy = null; paat.position.set(2.2, vk - .05, 6.4); paat.rotation.y = 0; if (kaugeim > 120 && !o.ring) { o.ring = 1; g.add(200, 'sõudsid linnuse vallikraavis'); } if (teade) g.say(g.P, teade, 2.4); };
    let t0 = null;
    const soua = t => {
      const dt = t0 === null ? 0 : Math.min(.1, t - t0); t0 = t; if (!dt) return;
      const g = G(), y = g.inp?.y || 0, v = Math.abs(y) > .2 ? y * 5.5 * (y < 0 ? .7 : 1) : 2.4;
      s = Math.max(0, Math.min(PIKK, s + v * suund * dt)); kaugeim = Math.max(kaugeim, s); aer += dt * (1 + Math.abs(v)) * 1.2 * (v < 0 ? -1 : 1);
      if (s >= PIKK && suund > 0) { suund = -1; g.say(g.P, 'sild ees, keerame otsa ringi', 2.4); }
      if (s <= 0 && suund < 0) return tagasi('sadamas. keegi ei uppunud');
      const [X, Z, a] = punkt(s), q = f.y + joon(X - X0, Z - Z0, pinnal(X - X0, Z - Z0)); wy = wy === null ? q : wy + (q - wy) * Math.min(1, dt * 2);
      const face = suund > 0 ? a : a + PI; let e = face - paat.rotation.y; e = Math.atan2(Math.sin(e), Math.cos(e)); paat.rotation.y += e * Math.min(1, dt * 2.5);
      const ly = wy - f.y + .04 + Math.sin(t * 1.6) * .03; paat.position.set(X - X0, ly, Z - Z0);
      soit.x = X - Math.sin(paat.rotation.y) * .15; soit.z = Z - Math.cos(paat.rotation.y) * .15; soit.y = f.y + ly + .18; soit.face = soit.cam[0] = paat.rotation.y;
      aerud.forEach((o2, i) => { const k = i ? 1 : -1; o2.rotation.y = k * Math.cos(aer) * .5; o2.rotation.z = -k * (.2 + Math.max(0, Math.sin(aer)) * .18); });
    };
    const mees = K.inimene({ x: -2.3, z: -5.5, y: maa(-2.3, -5.5), a: 2.6, nimi: 'paadimees Kalju', pose: 'seisab', jutt: ['aerud on kaks, ära kaota', 'tagasi tuled ise, mina ei uju', 'lossi vaim ei sõua', 'haug on siin suurem kui paat'], look: { top: 0x2a4a6a, hair: 0x9a9a92, age: 66 } });
    K.tegu({ id: 'paat', x: 0, z: 6.4, y: kalle(6.4), r: 1.6, label: 'Sõua vallikraavis, 3 €', on: () => !G().P.sc, fn: () => { const g = G(); if (!g.maksa?.(3)) return g.say(mees, 'kolm eurot, muidu uju', 2.2); s = 0; suund = 1; kaugeim = 0; wy = null;
      soit = g.P.sc = { x: X0 + 2.2, y: f.y + vk + .2, z: Z0 + 6.4, face: 0, eye: 1.1, cam: [0, .34, 6.5], out: [X0, f.y + kalle(6.4), Z0 + 6.4, PI], pose: (m, t) => { g.sitLow(m, t); const q = Math.sin(aer); for (const a of [m.armL, m.armR]) { a.rotation.x = -1.15 + q * .5; a.userData.k.rotation.x = -.6 - Math.max(0, q) * .8; } m.torso.rotation.x = .1 + q * .16; soua(t); } };
      t0 = null;
      g.toast('kang ette: kiiremini, taha: tagasi', ''); } });
    K.tegu({ id: 'kaldale', x: 0, z: 0, sc: 1, r: 999, label: 'Astu kaldale', on: () => soit && G().P.sc === soit, fn: () => tagasi('maa. kindel maa') });
    K.tegu({ id: 'keera', x: 0, z: 0, sc: 1, r: 999, label: () => suund > 0 ? 'Keera paat tagasi' : 'Sõua edasi', on: () => soit && G().P.sc === soit && s > 3, fn: () => { suund = -suund; G().say(G().P, suund > 0 ? 'veel üks torn' : 'käed said otsa', 2); } });
    K.tick((dt, t) => { if (!soit || G().P.sc !== soit) { soit = null; paat.position.y = joon(2.2, 6.4, vk) + .02 + Math.sin(t * 1.6) * .025; } });
    // ducks on the moat
    const pardid = [[-6, 9], [-9, 12], [-5, 14], [7, 12], [9, 8]].map(([x, z], i) => { const g = new T.Group(), b = (w, h, dd, c, px, py, pz) => K.mesh(new T.BoxGeometry(w, h, dd), K.mat(c), px, py, pz, g); b(.26, .2, .42, i % 2 ? 0x8a6a4a : 0xa8a49a, 0, .08, 0); b(.16, .16, .16, i % 2 ? 0x6a4a30 : 0x2a5a3a, 0, .26, .2); b(.09, .05, .1, 0xe0a030, 0, .24, .33); g.position.set(x, vk, z); World.sulata(g, new Set()); K.g.add(g); K.lahti(g); return { g, x, z, r: 1 + i * .2, v: .3 + i * .07, ph: i * 1.9 }; });
    let sai = 0;
    K.tick((dt, t) => { sai = Math.max(0, sai - dt); for (const p of pardid) { const a = t * p.v + p.ph, x = sai ? (p.x < 0 ? -2.3 : 3.6) + Math.sin(p.ph) * .8 : p.x + Math.sin(a) * p.r, z = sai ? 8.6 + Math.cos(p.ph) * 1.2 : p.z + Math.cos(a) * p.r, dx = x - p.g.position.x, dz = z - p.g.position.z, l = Math.hypot(dx, dz); if (l > .03) { const k = Math.min(1, (sai ? 2.5 : 1.2) * dt / l); p.g.position.x += dx * k; p.g.position.z += dz * k; p.g.rotation.y = Math.atan2(dx, dz); } p.g.position.y = joon(p.x, p.z, vk) + Math.sin(t * 2 + p.ph) * .02; } });
    K.tegu({ id: 'pardid', x: -.6, z: 8, y: kalle(8), r: 1.2, label: 'Toida parte', on: () => !G().P.sc, fn: () => { const g = G(); sai = 6; g.say(g.P, kord(K, 'part', ['prääks ise', 'see oli mu viimane sai', 'see roheline on kõige ahnem']), 2.4); g.hiljem?.(1.5, () => g.toast('PRÄÄKS PRÄÄKS')); if (!o.part) { o.part = 1; g.add(50, 'toitsid vallikraavi parte'); } } });
    // benches looking at the castle
    for (const x of [-7.5, 8]) { const z = -4, y = maa(x, z); kast(x - .9, y + .42, z - .25, x + .9, y + .48, z + .2, PUU); kast(x - .9, y + .5, z - .36, x + .9, y + .98, z - .28, PUU); for (const i of [-.75, .75]) kast(x + i - .05, y - .3, z - .3, x + i + .05, y + .42, z + .15, TUME); K.takista(x - .9, y - .3, z - .38, x + .9, y + .45, z + .2); K.iste(x, z, 0, { h: .48, y }); }
    // the bandstand
    { const x = -16, z = -17, P = []; for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.push(maa(x + Math.sin(a) * 3, z + Math.cos(a) * 3)); } const lo = Math.min(...P, maa(x, z)), y = Math.max(...P, maa(x, z)) + .3;
      toru(3.2, 3.2, y - lo + .2, VALGE, x, lo - .2, z); toru(3.25, 3.25, .06, PUU, x, y - .05, z); K.pind(x - 2.2, z - 2.2, x + 2.2, z + 2.2, y); K.pind(x - 3.1, z - 1.3, x + 3.1, z + 1.3, y); K.pind(x - 1.3, z - 3.1, x + 1.3, z + 3.1, y);
      for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * PI * 2, px = x + Math.sin(a) * 2.9, pz = z + Math.cos(a) * 2.9; toru(.09, .07, 3, VALGE, px, y, pz, 6); K.ring(px, pz, .14, y, y + 3); const b = i / 8 * PI * 2, e = kast(-1.1, -.12, -.03, 1.1, .12, .03, VALGE); e.position.set(x + Math.sin(b) * 2.68, y + 2.75, z + Math.cos(b) * 2.68); e.rotation.y = b; }
      toru(3.6, .5, 1.5, ROHE, x, y + 3, z); toru(.5, .35, .6, VALGE, x, y + 4.4, z); toru(.6, 0, .8, ROHE, x, y + 5, z);
      K.tegu({ id: 'laul', x, z, y, r: 2.6, label: 'Laula kõlakojas', fn: () => { const g = G(); g.fx?.('boing'); g.say(g.P, kord(K, 'laul', ['SAAREMAA ON SUUR SAAAAR', 'lalalaa, õlu on otsas', 'keegi ei plaksuta. jätkan']), 2.8); if (!o.laul) { o.laul = 1; g.add(70, 'andsid kõlakojas kontserdi'); } } }); }
    K.inimene({ x: 6.4, z: -3, y: maa(6.4, -3), a: .3, nimi: 'jalutaja Hille', pose: 'seisab', jutt: ['kraavi taga on päris linnus', 'ma käin siin iga päev. kolm ringi', 'koer jäi koju, tal on uni'], look: { woman: true, top: 0x6a7a4a, hair: 0xb0b0b0, age: 72 } });
  }
  Koht({ id: 'kuressaare_vallikraav', nimi: 'Lossipark ja vallikraav', x: X0, z: Z0, a: 0, r: 30, kaugus: 420, etak: [], takso: [-131407, 130549, -.74], tapp: [], valis });
}
