// Rõuge Suurjärv, Estonia's deepest lake: a sand beach on the north shore, a swimming jetty, changing booth, benches and the sign with the depth. Frame: the middle of the waterline, +z out on the lake (south), +x east.
{
  const T = THREE, PI = Math.PI, LIIV = 0xdcc893, PU = 0x9a7448, TU = 0x4a3826, VA = 0xeeeade;
  Koht({
    id: 'rouge_suurjarv', nimi: 'Rõuge Suurjärv', x: 131878, z: 185566, a: 0, r: 70, kaugus: 450, etak: [], jata: true, takso: [131884, 185528, 1.4], tapp: [],
    valis(K) {
      const M = c => K.mat(c), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, o = K.o, G = () => K.G;
      const vee = (x, z) => W?.vesi?.(...K.linna(x, z)), B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, M(m), s);
      const punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } }, utle = (l, k, who) => { const n = o[k] = (o[k] || 0) + 1; G().say(who || G().P, l[(n - 1) % l.length], 2.4); };
      const w = vee(0, 14), VY = w == null ? maa(0, 8) : w - K.g.position.y, D = Math.max(VY + .45, maa(0, -1) + .06);
      const tahk = (m, ...p) => { const q = []; for (let i = 1; i + 1 < p.length; i++) q.push(...p[0], ...p[i], ...p[i + 1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.computeVertexNormals(); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(q.length / 3 * 2), 2)); g.setIndex([...Array(q.length / 3).keys()]); K.mesh(g, M(m)); };
      for (let x = -15; x < 12; x += 3) for (let z = -12; z < 0; z += 3) { if ((x == -15 || x == 9) && z == -12) continue; const q = (u, v) => [u, maa(u, v) + .06, v]; tahk((x + z) % 2 ? LIIV : 0xd6c088, q(x, z + 3), q(x + 3, z + 3), q(x + 3, z), q(x, z)); }
      const z0 = -3, z1 = 14; for (let z = z0, i = 0; z < z1; z += .55, i++) B(-1.2, D - .12, z, 1.2, D, z + .5, i % 2 ? PU : 0x86623a);
      K.pind(-1.2, z0, 1.2, z1, D); B(-3.2, D - .12, z1 - 2.4, -1.2, D, z1, PU); K.pind(-3.2, z1 - 2.4, -1.15, z1, D);
      for (let z = 0; z <= z1; z += 2.8) for (const x of [-1.25, 1.15]) B(x, Math.min(VY, D) - 2, z - .06, x + .1, D + .02, z + .06, TU);
      for (let i = 0; i < 4; i++) { const y = Math.max(maa(0, z0 - .9), D - .2 * (i + 1)); B(-1.2, y - .3, z0 - .35 * (i + 1), 1.2, y, z0 - .35 * i, PU); } K.pind(-1.2, z0 - 1.4, 1.2, z0, (x, z) => D + (maa(0, z0 - 1.4) - D) * (z0 - z) / 1.4);
      for (const x of [-1.15, .95]) { B(x, D, z1 - .5, x + .06, D + 1, z1 - .44, 0xc8ccd0); B(x + .14, D, z1 - .5, x + .2, D + 1, z1 - .44, 0xc8ccd0); B(x, D + .94, z1 - .5, x + .2, D + 1, z1 - .44, 0xc8ccd0); }
      for (let z = 3; z < z1 + .1; z += 3.6) { B(1.18, D, z - .04, 1.26, D + .95, z + .04, TU); } B(1.18, D + .9, 3, 1.26, D + .97, z1 - .2, TU); K.takista(1.18, D - .5, 3, 1.3, D + 1, z1);
      { const h = maa(3.4, -4); B(3.36, h - .3, -4.04, 3.44, h + 1.4, -3.96, VA); const r = K.mesh(new T.TorusGeometry(.32, .09, 6, 14), M(0xd8442a), 3.4, h + 1.15, -3.9);
        K.tegu({ id: 'rongas', x: 3.4, z: -3, y: maa(3.4, -3), r: 1.2, label: 'Katsu päästerõngast', fn: () => utle(['rõngas. loodan et ei lähe vaja', 'pähe ei mahu', 'kriimuline, aga ujub'], 'rongas') }); }
      { const x = -3.6, z = -6, h = maa(x, z); for (const u of [-1, .9]) B(x + u, h - .3, z - .05, x + u + .1, h + 2, z + .05, TU); const t = K.silt('RÕUGE SUURJÄRV\nsügavus 38 m\nEesti sügavaim', 2.1, 1, { bg: '#eeeade', fg: '#1c3a5a' }); t.position.set(x, h + 1.55, z + .06); const t2 = K.silt('RÕUGE SUURJÄRV\nsügavus 38 m\nEesti sügavaim', 2.1, 1, { bg: '#eeeade', fg: '#1c3a5a' }); t2.position.set(x, h + 1.55, z - .06); t2.rotation.y = PI;
        K.tegu({ id: 'silt', x, z: z + 1.3, y: maa(x, z + 1.3), r: 1.3, label: 'Loe silti', fn: () => { utle(['38 meetrit. kolm maja otsa', 'põhja pole keegi mu tuttav näinud', 'seitse järve reas, see on suurim sügavuselt'], 'silt'); punkt('p_silt', 20, 'said teada Suurjärve sügavuse'); } }); }
      { const x = 8, z = -7, h = maa(x, z); for (const [a, b, c, d] of [[-1, -1, -.9, 1], [.9, -1, 1, 1], [-1, -1, 1, -.9]]) B(x + a, h - .3, z + b, x + c, h + 2.1, z + d, 0x5a8aa8, true); B(x - 1.1, h + 2.1, z - 1.1, x + 1.1, h + 2.2, z + 1.1, 0x8a3e30);
        K.tegu({ id: 'kabiin', x, z: z + 1.5, y: maa(x, z + 1.5), r: 1.3, label: 'Vaheta püksid', fn: () => { utle(['märjad kleepuvad', 'kabiinis puhub tuul alt', 'valed püksid, pole minu omad'], 'kabiin'); punkt('p_kabiin', 10, 'vahetasid Rõuges püksid'); } }); }
      for (const x of [4, -6.5]) { const z = -11.5, h = maa(x, z); B(x - 1, h + .4, z - .2, x + 1, h + .48, z + .25, PU); B(x - 1, h + .6, z - .28, x + 1, h + .95, z - .2, PU); for (const u of [-.85, .75]) B(x + u, h - .3, z - .15, x + u + .1, h + .42, z + .2, TU); K.takista(x - 1, h - .5, z - .3, x + 1, h + .45, z + .25); K.iste(x, z, 0, { h: .48, y: h }); }
      { const h = maa(7.5, -2.6); const g = new T.Group(), l = (c, x, y, z, w, hh, d) => { const m = new T.Mesh(new T.BoxGeometry(w, hh, d), M(c)); m.position.set(x, y, z); g.add(m); }; l(0x2a6a5a, 0, .1, 0, 1.3, .2, 3.2); for (const s of [-1, 1]) l(0x2a6a5a, s * .68, .32, 0, .1, .45, 3.2); for (const z of [-1.6, 1.6]) l(0x2a6a5a, 0, .32, z, 1.45, .45, .1); for (const z of [-.7, .6]) l(PU, 0, .42, z, 1.3, .06, .25); g.position.set(7.5, h, -2.6); g.rotation.y = .4; K.g.add(g); K.ring(7.5, -2.6, 1, h - .5, h + .6);
        K.tegu({ id: 'paat', x: 7.5, z: -4.8, y: maa(7.5, -4.8), r: 1.3, label: 'Uuri paati', fn: () => utle(['aerud kadunud', 'põhjas on vesi ja konn', 'laenatud, tagasi toomata'], 'paat') }); }
      const sukel = () => { const g = G(); g.fx?.('splash'); utle(['KÜLM. KURAT', 'põhja ei paista', 'nagu 38 meetrit jääd', 'ujusin. keegi ei näinud', 'varbad on läinud'], 'sukel', g.P); g.varu.elu?.lahe(15); punkt('p_sukel', 80, 'hüppasid Eesti sügavaimasse järve'); };
      K.tegu({ id: 'hype', x: 0, z: z1 - .9, y: D, r: 1.3, label: 'Hüppa järve', fn: sukel });
      K.tegu({ id: 'kivi', x: -2.4, z: z1 - 1, y: D, r: 1.2, label: 'Viska lutsu', fn: () => { G().fx?.('splash'); utle(['1... 2... plumps', 'seitse hüpet, ausõna', 'kivi läheb nüüd 38 meetrit'], 'kivi'); punkt('p_kivi', 15, 'viskasid Suurjärvel lutsu'); } });
      const h = maa(3.5, -8), ujuja = K.inimene({ x: 3.5, z: -8, y: h, a: .2, nimi: 'ujuja Aivar', pose: 'seisab', jutt: ['vesi on 17 kraadi. umbes', 'pinnalt soe, jalad talvituvad', 'allikad toidavad, sellepärast selge', 'mine silla otsast'], look: { top: 0xe0a050, hair: 0x6a5030, age: 52 } });
      K.tegu({ id: 'kysi', x: 3.5, z: -7, y: maa(3.5, -7), r: 1.2, label: 'Küsi vee kohta', fn: () => utle(['KÜLM. aga sa oled suur poiss', 'mina käin aastaringi', 'ära joo kõike ära'], 'kysi', ujuja) });
    }
  });
}
