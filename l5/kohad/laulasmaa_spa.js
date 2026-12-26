// LaSPLÄSH, the seaside spa of Laulasmaa: the pale spa wing with a wooden front; a lobby with the breakfast buffet, pools with sea windows and a sauna. Frame: the middle of the entrance front, +z out of the door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xf1f3f2, TU = 0x2c3238, HA = 0x9aa4aa, PU = 0xa9784c, KL = 0x5f93ab;
  let PILT;
  const silt = (K, i, w, h, x, y, z, a = 0) => { PILT ||= K.tex(512, 512, g => SILT.forEach(([t, bg, fg], j) => { g.fillStyle = bg; g.fillRect(0, j * 64, 512, 64); g.fillStyle = fg; g.font = 'bold 44px Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, j * 64 + 34, 494); })); const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (448 - i * 64 + uv.getY(k) * 64) / 512); const m = K.mesh(q, PILT, x, y, z); m.rotation.y = a; return m; };
  const kast = (K, x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof c == 'number' ? K.mat(c) : c, s);
  // the walls of the real outline with window bands on them, and the flat roof
  const kest = (K, P, h, col, akn, katus = 0x4a5056) => {
    let ala = 0; P.forEach(([x, z], i) => { const [u, v] = P[(i + 1) % P.length]; ala += x * v - u * z; }); const s = ala > 0 ? 1 : -1;
    P.forEach(([x, z], i) => { const [u, v] = P[(i + 1) % P.length], dx = u - x, dz = v - z, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), nx = s * dz / L, nz = -s * dx / L, mx = (x + u) / 2, mz = (z + v) / 2;
      K.kastR(mx, mz, a, L / 2, .18, -2.5, h, K.mat(col), true); K.kastR(mx, mz, a, L / 2 + .2, .24, h, h + .35, K.mat(TU), false);
      if (L > 3.5) for (const [y0, y1, c] of akn) { K.kastR(mx + nx * .2, mz + nz * .2, a, L / 2 - .6, .03, y0, y1, K.mat(c ?? KL, { emissive: 0x14242c }), false); const n = Math.floor((L - 1.2) / 2.8); for (let k = 1; k < n; k++) { const q = .6 + k * (L - 1.2) / n; K.kastR(x + dx * q / L + nx * .24, z + dz * q / L + nz * .24, a, .05, .03, y0, y1, K.mat(VA), false); } } });
    const p = []; for (const t of T.ShapeUtils.triangulateShape(P.map(([x, z]) => new T.Vector2(x, z)), [])) { const [a, b, c] = t.map(i => P[i]), yles = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) > 0; for (const [x, z] of yles ? [a, b, c] : [a, c, b]) p.push(x, h, z); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(katus));
  };
  // a closed room: floor, four walls, ceiling
  const tuba = (K, x0, z0, x1, z1, h, sein, porand, lagi = VA) => { K.pind(x0, z0, x1, z1, 0); kast(K, x0 - .2, -.2, z0 - .2, x1 + .2, 0, z1 + .2, porand); kast(K, x0 - .2, h, z0 - .2, x1 + .2, h + .1, z1 + .2, lagi); kast(K, x0 - .2, 0, z0 - .2, x0, h, z1 + .2, sein, true); kast(K, x1, 0, z0 - .2, x1 + .2, h, z1 + .2, sein, true); kast(K, x0, 0, z0 - .2, x1, h, z0, sein, true); kast(K, x0, 0, z1, x1, h, z1 + .2, sein, true); };
  // a door drawn on a wall, a = looking into the room
  const uksel = (K, x, z, a, to, label, w = 1.6, i) => { const s = Math.sin(a), c = Math.cos(a); K.kastR(x + s * .04, z + c * .04, a, w / 2 + .12, .03, 0, 2.42, K.mat(TU), false); K.kastR(x + s * .08, z + c * .08, a, w / 2, .03, 0, 2.3, K.mat(0x9fd0e0, { emissive: 0x304c58 }), false); if (i != null) silt(K, i, w + .7, .4, x + s * .14, 2.66, z + c * .14, a); K.uks(x + s * .1, z + c * .1, a, { to, label, w }); };
  // once per visit of the list: points and the like
  const kord = (K, k) => (K.o[k] = (K.o[k] || 0) + 1) == 1;
  // swim trunks: the friends as people.js draws them, with nothing on but the trunks; dressed again when out of the water
  const VALIM = { boge: { hair: 0x1c1411, hairStyle: 'mullet', belly: -.3, beard: true }, habe: { muscle: true, longBeard: true, hair: 0xe8c55a, hairStyle: 'short', belly: -.6, height: 1.12, stache: true }, kerb: { hair: 0xeacb62, hairStyle: 'mane', belly: -.3, stache: true, beard: true, skin: 0xdca47e }, euro: { hair: 0x2b1c14, hairStyle: 'long', goatee: true, fit: true, belly: -.6, height: 1.08 }, vargas: { hair: 0x5b3a22, belly: -.3, height: .97, stache: true } };
  const UJUK = { boge: 0xc83a3a, habe: 0x2a7a4a, kerb: 0x2a2a30, euro: 0x2a5ab0, vargas: 0xe0a020 };
  const ujukad = g => { const id = typeof g.who == 'string' ? g.who : g.who?.id, q = g.ALL?.[id]; if (!q || !g.build || !VALIM[id]) return; const c = g.varu.ujukad ||= {}; c[id] ||= g.build(VALIM[id], m => { const k = g.mat(UJUK[id]); g.mesh(g.cyl(.25, .235, .26, 10), k, 0, -.02, 0, m.torso).scale.z = .95; for (const p of [m.legL, m.legR]) g.mesh(g.cyl(.14, .122, .2, 8), k, 0, -.08, 0, p); }); const d = q.d; q.d = c[id]; g.alasti(false); q.d = d; };
  const riidesse = g => g.alasti(false);
  // in a bath or a barrel: dressed again as soon as he is out of it, however he got out
  const vannis = K => { let s = null; K.tick(() => { if (s && K.G.P.sc !== s) { s = null; riidesse(K.G); } }); return sc => { s = sc; ujukad(K.G); }; };
  // guests in swimwear
  const trikoo = (c, naine) => (m, k) => { const mt = new T.MeshLambertMaterial({ color: c }), lisa = (geo, y, p) => { const q = new T.Mesh(geo, mt); q.position.y = y; p.add(q); return q; }; lisa(new T.CylinderGeometry(.25, .235, .26, 10), -.02, m.torso).scale.z = .95; if (naine) lisa(new T.CylinderGeometry(.268, .245, .46, 10), .3, m.torso).scale.z = .9; };
  // swimming: he is steered with the keys or the stick inside the basin [x0, z0, x1, z1], water at vy
  const basseinid = K => {
    const G = () => K.G; let q = null;
    const lopp = () => { const g = G(), s = q; q = null; if (!s) return; riidesse(g); if (g.P.sc === s.sc) g.P.sc = null; const c = g.koht(K, s.b.out[0], s.b.out[1], s.b.out[2]); g.P.p.set(c.x, c.y + .05, c.z); g.P.v.set(0, 0, 0); g.P.face = g.cv.yaw = c.face; g.fx?.('splash'); g.say(g.P, K.pick(['tilgun nagu kraan', 'ujukad jäid jalga', 'vesi jäi kõrva']), 2.2); };
    K.tick((dt, t) => {
      const s = q, g = G(); if (!s) return; if (g.P.sc !== s.sc) { q = null; riidesse(g); return; }
      const i = g.inp || { x: 0, y: 0 }, b = s.b; s.v += (i.y * 2.4 - s.v) * Math.min(1, dt * 2); s.a -= i.x * dt * 1.9; s.suk = Math.max(0, s.suk - dt);
      const nx = s.x + Math.sin(s.a) * s.v * dt, nz = s.z + Math.cos(s.a) * s.v * dt; s.x = Math.max(b.x0 + .7, Math.min(b.x1 - .7, nx)); s.z = Math.max(b.z0 + .7, Math.min(b.z1 - .7, nz));
      const roht = Math.abs(s.v) > .6, [X, Z] = K.linna(s.x, s.z), sc = s.sc; sc.x = X; sc.z = Z; sc.face = s.face0 + s.a; sc.cam[0] = sc.face; sc.y = s.y0 + b.vy + (roht ? -.3 : -1.12) + Math.sin(t * 2.2) * .03 - (s.suk > 0 ? Math.sin(Math.min(1, s.suk / 2) * PI) * 1 : 0); sc.roht = roht;
      if (Math.abs(s.v) > 1 && Math.random() < dt * 5) g.puff?.(g.V(X, s.y0 + b.vy + .05, Z), 1, 0xd8f4ff);
    });
    K.tegu({ id: 'sukeldu', x: 0, z: 0, sc: 1, label: 'Sukeldu', on: () => !!q && G()?.P?.sc === q.sc, fn: () => { const g = G(); q.suk = 2; g.fx?.('splash'); g.say(g.P, K.pick(['BULBULBUL', 'leidsin kapivõtme', 'põhjas on plaaster']), 2.4); if (kord(K, 'sukel')) g.add(50, 'sukeldusid päriselt'); } });
    K.tegu({ id: 'valja', x: 0, z: 0, sc: 1, label: 'Tule veest välja', on: () => !!q && G()?.P?.sc === q.sc, fn: lopp });
    // into the water at (x, z) looking a
    return (b, x, z, a) => { const g = G(); if (g.P.sc) return; ujukad(g); const c = g.koht(K, b.out[0], b.out[1], 0), f0 = g.koht(K, x, z, 0); q = { b, x, z, a, v: 0, suk: 0, y0: c.y, face0: f0.face }; const sc = q.sc = g.P.sc = { x: f0.x, y: c.y + b.vy - 1.12, z: f0.z, face: f0.face + a, roht: false, cam: [f0.face + a, .5, 3.6], out: [c.x, c.y, c.z, c.face], pose: (m, t) => { if (sc.roht) { m.body.rotation.x = 1.3; m.body.position.set(0, .15, -.8); const k = Math.sin(t * 7); m.armL?.rotation.set(-2.6 + k * .9, 0, .3); m.armR?.rotation.set(-2.6 - k * .9, 0, -.3); m.legL?.rotation.set(k * .25, 0, 0); m.legR?.rotation.set(-k * .25, 0, 0); } else { m.armL?.rotation.set(-.5, 0, 1.1 + Math.sin(t * 3) * .3); m.armR?.rotation.set(-.5, 0, -1.1 - Math.sin(t * 3) * .3); } } }; g.fx?.('splash'); g.say(g.P, K.pick(['PLARTS', 'ui, märg', 'soojem kui arvasin']), 2); };
  };
  // the basin itself: a low rim, the tiles, lane stripes and clear water
  const bassein = (K, b, serv = 0xdfe6e8) => { const { x0, z0, x1, z1, vy } = b, h = vy + .08; kast(K, x0, .004, z0, x1, .02, z1, 0x2f8fb8); for (let x = x0 + 1.6; x < x1 - 1; x += 2.4) kast(K, x - .1, .021, z0 + .8, x + .1, .03, z1 - .8, 0x174a68); for (const [a, c, d, e] of [[x0 - .3, z0 - .3, x1 + .3, z0], [x0 - .3, z1, x1 + .3, z1 + .3], [x0 - .3, z0, x0, z1], [x1, z0, x1 + .3, z1]]) kast(K, a, 0, c, d, h, e, serv, true); const m = K.mesh(new T.PlaneGeometry(x1 - x0, z1 - z0), K.mat(0x5fd0e8, { transparent: true, opacity: .55, depthWrite: false, emissive: 0x0a3440 }), (x0 + x1) / 2, vy, (z0 + z1) / 2); m.rotation.x = -H2; K.lahti(m); };
  // buying something to eat or drink, and saying something
  const osta = (K, id, x, z, label, hind, utle, p, tegi, soo = 1, y) => K.tegu({ id, x, z, y, r: 1.3, label, fn: () => { const g = K.G; if (hind && !g.maksa?.(hind)) return g.say(g.P, 'raha jäi riietusruumi', 2.4); if (soo) g.fx?.('gulp'); g.say(g.P, K.pick(utle), 2.4); if (kord(K, id) && p) g.add(p, tegi); } });
  const laud = (K, x, z, c = 0xc8a070) => { kast(K, x - .55, .7, z - .55, x + .55, .77, z + .55, c); kast(K, x - .07, 0, z - .07, x + .07, .7, z + .07, TU); K.takista(x - .55, 0, z - .55, x + .55, .77, z + .55); for (const [d, a] of [[-1.05, 0], [1.05, PI]]) { kast(K, x - .25, .4, z + d - .25, x + .25, .46, z + d + .25, VA); kast(K, x - .04, 0, z + d - .04, x + .04, .4, z + d + .04, TU); kast(K, x - .25, .46, z + d * 1.23 - .03, x + .25, .95, z + d * 1.23 + .03, VA); K.iste(x, z + d, a, { h: .46 }); } };
  const taim = (K, x, z) => { kast(K, x - .25, 0, z - .25, x + .25, .55, z + .25, 0x8a5a3a, true); K.mesh(new T.ConeGeometry(.5, 1.5, 7), K.mat(0x3f7a44), x, 1.3, z); };
  const SILT = [['LaSPLÄSH', '#f4efe4', '#1c5a66'], ['SPAA  SAUN  HOMMIKUSÖÖK', '#1c5a66', '#fff'], ['HOMMIKUSÖÖK 7-11', '#f4efe4', '#5a3a1a'], ['BASSEINID', '#1c5a66', '#fff'], ['SAUN  90°', '#6a2a14', '#ffd9a0'], ['MERI SEAL. ALGUSES', '#f4efe4', '#1c5a66'], ['VASTUVÕTT', '#1c5a66', '#fff'], ['TAGASI', '#f4efe4', '#16181c']];
  const MAJA = [[3.8, -36.5], [3.8, -37.5], [28.3, -37.5], [28.3, -12.4], [12.1, -12.5], [12.3, 0], [-12.3, 0], [-12.3, -12.2], [-13.4, -12.3], [-13.5, -33], [-11.3, -33], [-11.3, -36.5]];
  Koht({
    id: 'laulasmaa_spa', nimi: 'LaSPLÄSH spaa', x: -28468.2, z: 6066.4, a: 2.129, r: 45, kaugus: 500, etak: [17864], takso: [-28462, 6067, .6],
    valis(K) {
      const W = K.G?.W || World, maa = (x, z) => W.ground(...K.linna(x, z)) - K.g.position.y;
      kest(K, MAJA, 11, 0xece9e0, [[.5, 3.2], [4.3, 6.6], [7.8, 10]], 0x6a7076);
      // the wooden front with tall glass, the porch, the deck chairs that look at the sea
      for (let i = 0; i < 16; i++) { const x = -11.8 + i * 1.57; if (Math.abs(x) > 2) kast(K, x - .2, 0, .22, x + .2, 11, .38, i % 2 ? PU : 0x8f6238); }
      kast(K, -3.4, 3, 0, 3.4, 3.3, 3.2, PU); for (const x of [-3.1, 3.1]) kast(K, x - .1, maa(x, 3) - .3, 2.8, x + .1, 3, 3, TU, true);
      uksel(K, 0, .25, 0, 'saal', 'Astu spaasse', 2.6);
      silt(K, 0, 9, 1.35, 0, 9.6, .45); silt(K, 1, 6, .7, 0, 3.7, 3.25);
      for (const x of [-9.5, -7, 7, 9.5]) { const y = maa(x, 3.4); kast(K, x - .4, y + .3, 2.6, x + .4, y + .4, 4, VA); kast(K, x - .4, y + .4, 2.2, x + .4, y + 1.1, 2.6, VA); kast(K, x - .35, y - .2, 2.8, x - .25, y + .3, 3.8, PU); kast(K, x + .25, y - .2, 2.8, x + .35, y + .3, 3.8, PU); K.takista(x - .4, y, 2.2, x + .4, y + .5, 4); }
      { const y = maa(10, 7); kast(K, 9.9, y - .3, 6.9, 10.1, y + 1.6, 7.1, TU, true); silt(K, 5, 3, .5, 10, y + 1.9, 7.12); }
    },
    sees: {
      saal: { h: 3.8, valgus: { taevas: 0xfff8ec, maa: 0x9a8a74 }, tee(K) {
        tuba(K, -11.4, -12, 11.4, -.3, 3.8, 0xe8e0d0, 0xb08a5c);
        uksel(K, 0, -.3, PI, null, 'Mine õue', 2.6); uksel(K, 0, -12, 0, 'bassein', 'Mine basseini', 2.2, 3);
        // the breakfast buffet along the left wall, the reception on the right
        silt(K, 2, 4, .5, -11.33, 2.7, -6, H2);
        kast(K, -11.4, 0, -9.6, -10.2, .92, -2.4, PU, true); kast(K, -11.4, .92, -9.65, -10.15, .98, -2.35, VA);
        for (let i = 0; i < 4; i++) K.mesh(new T.CylinderGeometry(.26, .2, .14, 10), K.mat([0xf0d060, 0xd85a3a, 0xf4ecd8, 0x5aa040][i]), -10.8, 1.05, -9 + i * .75);
        kast(K, -11.2, .98, -5.6, -10.6, 1.6, -5, TU); for (let i = 0; i < 6; i++) K.mesh(new T.CylinderGeometry(.14, .14, .05, 10), K.mat(VA), -10.8, 1.02 + i * .05, -3);
        osta(K, 'puder', -9.6, -8.6, 'Tõsta putru', 0, ['mannapuder, klass kolm', 'moosi läks kõrvale'], 30, 'sõid spaaputru');
        osta(K, 'muna', -9.6, -7, 'Võta seitsmes muna', 0, ['kõik sees hinnas', 'muna, sool, häbitunne', 'kaheksas mahub ka'], 40, 'tühjendasid munakausi');
        osta(K, 'pannkook', -9.6, -5.6, 'Kuhja pannkooke', 0, ['torn on kõrgem kui mina', 'moosi alt ei leia kooki'], 40, 'ehitasid pannkoogitorni');
        osta(K, 'kohv', -9.6, -3.8, 'Vala kohvi', 0, ['kolmas tass ja silmad lahti', 'masin urises'], 20, 'jõid hommikukohvi');
        kast(K, 8.4, 0, -9.5, 9.3, 1.05, -5.5, 0x1c5a66, true); kast(K, 8.3, 1.05, -9.6, 9.4, 1.12, -5.4, VA); silt(K, 6, 2.8, .45, 11.33, 2.7, -7.5, -H2);
        const v = K.inimene({ x: 9.7, z: -7.5, a: -H2, nimi: 'administraator Piret', pose: 'tootab', jutt: ['hommikusöök lõpeb üheteistkümnest', 'hommikumantel on laenuks', 'meri on tasuta ja külm', 'teie tuba pole veel valmis'], look: { top: 0x1c5a66, hair: 0x5b3a22, age: 40, woman: 1 } });
        K.tegu({ id: 'mantel', x: 7.6, z: -7.5, label: 'Küsi hommikumantel', fn: () => { const g = K.G; g.say(v, K.o.mantel ? 'teine? ei' : 'ainult üks suurus: telk', 2.4); if (kord(K, 'mantel')) g.add(30, 'said hommikumantli'); } });
        for (const [x, z] of [[-6, -4], [-6, -8.6], [4, -3.6]]) laud(K, x, z);
        K.inimene({ x: -6, z: -9.65, y: .42, a: 0, nimi: 'puhkaja Uno', pose: 'istub', jutt: ['neljas taldrik', 'naine ütles, et lähme lõõgastuma', 'mantlis võib kõike'], look: { top: 0xf0ece0, pants: 0xf0ece0, hair: 0xbbbbbb, age: 63 } });
        taim(K, 10.6, -1.2); taim(K, -10.6, -1.2); taim(K, 3, -11.4); taim(K, -3, -11.4);
        K.valgus(-6, 3.4, -6, 0xffe8c0, 9, 12); K.valgus(6, 3.4, -6, 0xfff4e0, 8, 12);
      } },
      bassein: { h: 5, valgus: { taevas: 0xf0fcff, maa: 0x7a90a0 }, tee(K) {
        const G = () => K.G, o = K.o, B = { x0: -3, z0: -33, x1: 7, z1: -19, vy: .55, out: [2, -17.4, 0] };
        tuba(K, -12, -36, 26, -13, 5, 0xe4e8e4, 0xcfd4d0, 0x39565c);
        for (let x = -8; x <= 22; x += 7.5) for (const z of [-31, -20]) kast(K, x - .6, 4.9, z - .6, x + .6, 5, z + .6, 0xfffbe8);
        // the windows to the sea
        kast(K, -10, .6, -35.98, 24, 3.8, -35.95, K.mat(0x8fc8e8, { emissive: 0x506878 })); kast(K, -10, .6, -35.94, 24, 1.7, -35.93, K.mat(0x3a7090, { emissive: 0x102838 })); for (let x = -10; x <= 24; x += 3.4) kast(K, x - .06, .6, -35.92, x + .06, 3.8, -35.88, VA);
        uksel(K, 2, -13, PI, 'saal', 'Mine fuajeesse', 2.2, 7); uksel(K, -12, -24, H2, 'saun', 'Mine sauna', 1.2, 4);
        bassein(K, B); const vette = basseinid(K), vann = vannis(K);
        K.tegu({ id: 'ujuma', x: 2, z: -18.1, r: 1.8, label: 'Mine ujuma', fn: () => { vette(B, 2, -20.5, PI); if (kord(K, 'uju')) G().add(70, 'ujusid mereäärses spaas'); } });
        // a counter-current pool and the hot tub
        const V = { x0: 12, z0: -33, x1: 18, z1: -27, vy: .55, out: [15, -25.4, 0] }; bassein(K, V, PU);
        K.tegu({ id: 'vool', x: 15, z: -26.1, r: 1.4, label: 'Roni mullivanni', fn: () => { const g = G(); vette(V, 15, -30, 0); g.hiljem?.(1.5, () => g.say(g.P, K.pick(['mullid lähevad mujale', 'see ei ole minu mull', 'ma ei tule enam välja']), 2.6)); if (kord(K, 'mull')) g.add(50, 'ligunesid mullivannis'); } });
        let mull = 0; K.tick(dt => { mull -= dt; const g = G(); if (mull > 0 || !g?.puff) return; mull = .2; const [X, Z] = K.linna(13 + Math.random() * 4, -32 + Math.random() * 4), c = g.koht(K, 15, -25.4, 0); g.puff(g.V(X, c.y + .6, Z), 1, 0xf0fcff); });
        // the Japanese bath: a wooden barrel
        K.mesh(new T.CylinderGeometry(1.2, 1.05, 1, 14, 1, true), K.mat(PU, { side: T.DoubleSide }), 20, .5, -18); K.mesh(new T.CylinderGeometry(1.14, 1.14, .04, 14), K.mat(0x5ab8c0, { transparent: true, opacity: .7, depthWrite: false }), 20, .85, -18); K.ring(20, -18, 1.2, 0, 1); for (const y of [.25, .75]) K.mesh(new T.TorusGeometry(1.16, .035, 4, 18), K.mat(TU), 20, y, -18).rotation.x = H2;
        K.tegu({ id: 'tynn', x: 20, z: -19.8, label: 'Roni Jaapani vanni', fn: () => { const g = G(); if (g.P.sc) return; const c = g.koht(K, 20, -18, PI), v = g.koht(K, 20, -19.8, PI); g.P.sc = { x: c.x, y: c.y + .1, z: c.z, face: c.face, cam: [c.face + PI, .55, 3.4], out: [v.x, v.y, v.z, v.face], iste: 1, pose: g.sitLow }; vann(g.P.sc); g.fx?.('splash'); g.say(g.P, K.pick(['44 kraadi. keedan', 'olen pelmeen', 'konnichiwa, seljavalu']), 2.6); if (kord(K, 'tynn')) g.add(50, 'keetsid end tünnis'); g.hiljem?.(6, () => { if (g.P.sc?.pose === g.sitLow) { g.P.sc = null; g.P.p.set(v.x, v.y + .05, v.z); } }); } });
        for (const x of [-9, -6.5]) { kast(K, x - .45, .3, -33, x + .45, .42, -31.2, VA); kast(K, x - .45, .42, -33.6, x + .45, .9, -32.9, VA); kast(K, x - .35, 0, -32.8, x + .35, .3, -31.4, HA); K.takista(x - .45, 0, -33.6, x + .45, .45, -31.2); }
        for (const [x, z] of [[-11, -35], [25, -35], [25, -14], [9.5, -34.8]]) taim(K, x, z);
        K.inimene({ x: -6.5, z: -30.2, a: 0, nimi: 'ujuja Heli', pose: 'seisab', jutt: ['basseinis on kakskümmend meetrit', 'ma loen tiire. kaks', 'aknast paistab meri. kurb'], look: { wear: trikoo(0x1c5a66, 1), hair: 0xd8b050, age: 45, woman: 1 } });
        K.inimene({ x: 20.8, z: -15.6, a: -2.4, nimi: 'saunaline Ants', pose: 'seisab', jutt: ['tünn on jaapanlane', 'vanasti oli tiik', 'saunas on parem, kuum ja vait'], look: { wear: trikoo(0x3a3a6a), hair: 0xcccccc, age: 67, belly: 1 } });
        K.valgus(2, 4.5, -26, 0xe0f8ff, 10, 22); K.valgus(17, 4.5, -24, 0xfff0d8, 9, 20); K.valgus(-8, 4.2, -20, 0xfff0d8, 6, 14);
      } },
      saun: { h: 2.9, valgus: { taevas: 0xffc890, maa: 0x4a2a1a, jou: .7 }, tee(K) {
        const G = () => K.G, o = K.o;
        tuba(K, -24, -34, -15, -25, 2.9, 0x9a6a3c, 0x6a4a30, 0x8a5a30);
        uksel(K, -19.5, -25, PI, 'bassein', 'Mine basseini tagasi', 1.2, 7); silt(K, 4, 2.2, .4, -19.5, 2.5, -33.92);
        for (let y = .3; y < 2.8; y += .42) for (const x of [-23.97, -15.03]) kast(K, x - .02, y, -34, x + .02, y + .03, -25, 0x6a4222);
        // two benches, the stove with its stones, a bucket, the cold barrel
        for (const [z0, z1, h] of [[-34, -33.1, .95], [-33.1, -32.2, .46]]) { kast(K, -23, h - .08, z0, -16, h, z1, 0xc89058); for (let x = -23; x <= -16; x += 1.75) kast(K, x - .05, 0, z1 - .1, x + .05, h - .08, z1, 0x7a5030); K.takista(-23, 0, z0, -16, h, z1); }
        for (const x of [-21.5, -19.5, -17.5]) K.iste(x, -32.65, 0, { h: .46 });
        kast(K, -23.7, 0, -28.9, -22.6, .8, -27.8, 0x222226, true); for (let i = 0; i < 14; i++) K.mesh(new T.IcosahedronGeometry(.17, 0), K.mat(i % 3 ? 0x55555a : 0x77716a), -23.45 + i % 4 * .25, .88 + (i > 9 ? .14 : 0), -28.65 + (i / 4 | 0) * .2);
        kast(K, -23.6, .3, -27.79, -22.7, .5, -27.77, K.mat(0xff7a20, { emissive: 0xaa3000 }));
        K.mesh(new T.CylinderGeometry(.22, .18, .34, 10), K.mat(0x7a5030), -22.4, .17, -27.3); K.mesh(new T.CylinderGeometry(.03, .03, .7, 6), K.mat(PU), -22.3, .5, -27.3).rotation.z = .6;
        K.tegu({ id: 'leil', x: -22, z: -28, r: 1.4, label: 'Viska leili', fn: () => { const g = G(); o.leil = (o.leil || 0) + 1; g.fx?.('susin'); const c = g.koht(K, -23, -28.3, 0); for (let i = 0; i < 4; i++) g.puff?.(g.V(c.x, c.y + 1.2 + i * .25, c.z), 5, 0xf4f4f4); g.say(g.P, K.pick(['SSSSSS', 'kõrvad kõrvetavad', 'veel üks ja ma suren', 'see oli hea leil']), 2.4); if (o.leil == 3) g.add(90, 'viskasid kolm kulpi leili'); } });
        K.tegu({ id: 'viht', x: -17, z: -30.6, label: 'Vihtle end', fn: () => { const g = G(); g.fx?.('punch'); g.say(g.P, K.pick(['LATS LATS', 'selg on kask', 'ai. veel']), 2.4); if (kord(K, 'viht')) g.add(50, 'vihtlesid end punaseks'); } });
        for (let i = 0; i < 9; i++) K.mesh(new T.IcosahedronGeometry(.11, 0), K.mat(0x4a7a2a), -16.2 + Math.sin(i * 2.4) * .18, .1 + (i % 3) * .08, -30.5 + Math.cos(i * 2.4) * .18);
        K.mesh(new T.CylinderGeometry(.7, .65, 1, 12, 1, true), K.mat(0x8a5a34, { side: T.DoubleSide }), -16.2, .5, -26.4); K.mesh(new T.CylinderGeometry(.66, .66, .03, 12), K.mat(0x9fd8f0), -16.2, .86, -26.4); K.ring(-16.2, -26.4, .7, 0, 1);
        K.tegu({ id: 'kylm', x: -17.4, z: -26.6, label: 'Kalla külm vesi pähe', fn: () => { const g = G(); g.fx?.('splash'); g.say(g.P, K.pick(['AAAI', 'süda jäi seisma', 'nüüd näen tähti']), 2.4); if (kord(K, 'kylm')) g.add(40, 'valasid jäävee pähe'); } });
        K.inimene({ x: -20.5, z: -32.65, a: 0, y: .46, nimi: 'leilimees Jüri', pose: 'istub', jutt: ['uks kinni', 'leil pole naljaasi', 'kes viskab, see istub üleval', 'olen siin esmaspäevast'], look: { wear: trikoo(0xe8e4d8), hair: 0x999999, age: 58, belly: 1, stache: 1 } });
        K.valgus(-19.5, 2.4, -29.5, 0xffb060, 8, 10); K.valgus(-22.8, 1, -28, 0xff5010, 3, 4);
      } }
    }, tapp: []
  });
}
