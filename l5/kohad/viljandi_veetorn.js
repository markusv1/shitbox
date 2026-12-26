// Viljandi vana veetorn (1911): eight-sided red brick tower with a wooden top; inside the pumps, the old tank and a room to look out from. Frame: the middle of the tower on the real outline, +z south, the door on the north side.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const P = [[-.4, -4.6], [3.1, -3.6], [4.6, -.1], [3.4, 3.1], [.4, 4.6], [-2.9, 3.4], [-4.4, .1], [-3.4, -3.1]];
  const DA = Math.atan2(.276, -.96), Y1 = 10.5, Y2 = 21.6;
  let TELL, PUIT, AKEN;
  const pildid = K => {
    if (TELL) return; let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    TELL = K.tex(256, 256, g => { g.fillStyle = '#b9a48c'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 24; j++) for (let i = -1; i < 9; i++) { const v = r() * 36 - 18; g.fillStyle = `rgb(${158 + v | 0},${66 + v / 2 | 0},${48 + v / 3 | 0})`; g.fillRect(i * 32 + (j % 2) * 16 + .8, j * 10.67 + .8, 30.4, 9.2); } });
    PUIT = K.tex(128, 128, g => { g.fillStyle = '#6a3a28'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#73412c' : '#5e3222'; g.fillRect(i * 16 + 1, 0, 14, 128); g.fillStyle = '#3c2015'; g.fillRect(i * 16, 0, 1.5, 128); } });
    for (const [m, k] of [[TELL, .5], [PUIT, .5]]) { m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.map.repeat.set(k, k); }
  };
  const nel = (K, m, q) => { const p = [], u = []; for (const [a, b, c, d] of q) { const w = Math.hypot(b[0] - a[0], b[2] - a[2]); for (const [v, x, y] of [[a, 0, a[1]], [b, w, b[1]], [c, w, c[1]], [a, 0, a[1]], [c, w, c[1]], [d, 0, d[1]]]) { p.push(...v); u.push(x, y); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return K.mesh(g, m); };
  const ring = (s, y) => P.map(([x, z]) => [x * s, y, z * s]);
  const voo = (s0, y0, s1, y1, sees) => P.map((_, i) => { const j = (i + 1) % 8, a = ring(s0, y0), b = ring(s1, y1); return sees ? [a[i], a[j], b[j], b[i]] : [a[j], a[i], b[i], b[j]]; });
  const serv = (s, i) => { const [ax, az] = P[i], [bx, bz] = P[(i + 1) % 8], dx = (bx - ax) * s, dz = (bz - az) * s, x = (ax + bx) / 2 * s, z = (az + bz) / 2 * s, L = Math.hypot(dx, dz); return { x, z, L, a: Math.atan2(dz / L, -dx / L), nx: dz / L, nz: -dx / L }; };
  const aken = (K, s, i, y, w, h, out = .06, kaar = 1) => { const e = serv(s, i), c = Math.cos(e.a), n = Math.sin(e.a), at = (u, v, d) => [e.x + u * c + d * n, v, e.z - u * n + d * c]; const q = (w, h, y, d, m) => { const l = [at(-w / 2, y, d), at(w / 2, y, d), at(w / 2, y + h, d), at(-w / 2, y + h, d)]; nel(K, m, [l]); }; q(w + .24, h + .2, y - .1, out, K.mat(0xd8cdb8)); q(w, h, y, out + .02, K.mat(0x27323c, { emissive: 0x0a0c10 })); q(.06, h, y, out + .04, K.mat(0xe8e0d0)); q(w, .06, y + h * .55, out + .04, K.mat(0xe8e0d0)); if (kaar) q(w * .7, .22, y + h + .1, out, K.mat(0xd8cdb8)); };
  const korpus = (K, lahe) => {
    const M = lahe ? TELL : K.mat(0x9c4632), W = lahe ? PUIT : K.mat(0x653624);
    nel(K, M, voo(1.02, -1, 1.02, 1.1)); nel(K, M, voo(1, 1.1, .94, Y2 - 1.2));
    nel(K, K.mat(0xc7bba4), [...voo(1.02, 1.1, 1.0, 1.35), ...voo(.95, Y2 - 1.3, 1.05, Y2 - .5), ...voo(1.05, Y2 - .5, 1.05, Y2 - .2)]);
    nel(K, W, voo(1.08, Y2 - .2, 1.08, Y2 + 3.8));
    nel(K, K.mat(0x3a2418), [...voo(1.14, Y2 - .25, 1.14, Y2), ...voo(1.16, Y2 + 3.7, 1.16, Y2 + 4)]);
    const k = P.map((_, i) => { const a = ring(1.22, Y2 + 3.9); return [a[(i + 1) % 8], a[i], [0, Y2 + 7.9, 0], [0, Y2 + 7.9, 0]]; }); nel(K, K.mat(0x47504f), k);
    K.mesh(K.cyl(.06, .06, 1.2, 6), K.mat(0x26282a), 0, Y2 + 8.4, 0); K.mesh(K.sph(.18, 8, 6), K.mat(0xc9a44a), 0, Y2 + 8.3, 0);
    if (!lahe) return;
    for (let i = 0; i < 8; i++) { aken(K, 1.08, i, Y2 + 1.1, 1.5, 1.7, .05, 0); for (const [y, s] of [[4.6, .99], [9.4, .977], [14.2, .962]]) if ((i + (y > 6 && y < 12 ? 1 : 0)) % 2 == 0) aken(K, s, i, y, .6, 1.2); if (i % 2) aken(K, .945, i, 18.2, .5, .7); }
  };

  const tahvel = (K, t, w, x, y, z, a, col = '#f1e6c8') => { const m = K.silt(t, w, w * .22, { bg: col, fg: '#3a2010', font: 'Georgia,serif' }); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); return m; };
  const tuba = (K, y, h, aknad) => {
    pildid(K); const s = .82, sein = [];
    if (aknad) { for (let i = 0; i < 8; i++) { const a = ring(s, 0), b = a[(i + 1) % 8], c = a[i], at = (t, v) => [c[0] + (b[0] - c[0]) * t, y + v, c[2] + (b[2] - c[2]) * t], q = (t0, t1, v0, v1) => sein.push([at(t0, v0), at(t1, v0), at(t1, v1), at(t0, v1)]); q(0, 1, 0, .9); q(0, 1, 2.5, h); q(0, .12, .9, 2.5); q(.88, 1, .9, 2.5); q(.49, .51, .9, 2.5); } }
    else sein.push(...voo(s, y, s, y + h, true));
    nel(K, TELL, sein);
    const l = ring(s, y), k = ring(s, y + h);
    for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; nel(K, K.mat(i % 2 ? 0x8a6844 : 0x7c5c3a), [[[0, y, 0], l[j], l[i], [0, y, 0]]]); nel(K, K.mat(0x55402c), [[[0, y + h, 0], k[i], k[j], [0, y + h, 0]]]); const e = serv(s, i); K.kastR(e.x + e.nx * .2, e.z + e.nz * .2, e.a, e.L / 2 + .15, .22, y, y + h, null); }
    K.pind(-3.9, -3.9, 3.9, 3.9, y);
  };
  const trepp = (K, y) => { for (let i = 0; i < 9; i++) { const a = 1.0 + i * .13, x = Math.sin(a) * 2.95, z = Math.cos(a) * 2.95; K.kastR(x, z, a, .22, .42, y + .1 + i * .26, y + .18 + i * .26, K.mat(0x4a3424), false); K.kastR(x * .9, z * .9, a, .03, .03, y + .18 + i * .26, y + 1.05 + i * .26, K.mat(0x26282a), false); } };
  const loe = (K, id, x, z, y, label, p, tegi, ...jutt) => K.tegu({ id, x, z, y, r: 1.3, label, fn: () => { const o = K.o, n = o[id] = (o[id] || 0) + 1; K.G.say(K.G.P, jutt[(n - 1) % jutt.length], 2.6); if (n == 1 && p) K.G.add(p, tegi); } });

  Koht({
    id: 'viljandi_veetorn', nimi: 'Viljandi veetorn', x: 51686.4, z: 117741.4, a: 0, r: 25, kaugus: 420, etak: [8172141], takso: [51688, 117732, 0.0],
    valis(K) {
      pildid(K); korpus(K, 1);
      for (let i = 0; i < 8; i++) { const e = serv(1, i); K.kastR(e.x - e.nx * .2, e.z - e.nz * .2, e.a, e.L / 2 + .05, .25, -1, 8, null); }
      const e = serv(1.015, 0), c = Math.cos(e.a), n = Math.sin(e.a), at = (u, d) => [e.x + u * c + d * n, e.z - u * n + d * c];
      for (const [w, h, col, d] of [[1.9, 3, 0xd8cdb8, .05], [1.5, 2.7, 0x4a2e1c, .09], [.06, 2.7, 0x2a180e, .12]]) K.kastR(...at(0, d), e.a, w / 2, .03, 0, h, K.mat(col), false);
      tahvel(K, 'VANA VEETORN 1911', 2.6, ...[at(0, .12)[0], 3.5, at(0, .12)[1]], e.a);
      K.pind(e.x - 1.2, e.z - 1.8, e.x + 1.2, e.z + .4, .05);
      K.uks(e.x + e.nx * .3, e.z + e.nz * .3, DA, { to: 'all', label: 'Astu torni', w: 1.5 });
      const [bx, bz] = at(2.6, 1.3);
      K.asi('lill', ...at(-1.7, .6), e.a); K.iste(bx, bz, DA, { h: .45 }); K.kastR(bx, bz, e.a, .7, .2, .35, .45, K.mat(0x7a5430), false);
      const m = K.inimene({ x: at(-2.6, 1.6)[0], z: at(-2.6, 1.6)[1], a: DA, nimi: 'torniuudistaja Mati', pose: 'seisab', look: { top: 0x3a5a4a, hair: 0xb0b0b0, glasses: 1, age: 64 }, jutt: ['kaheksa nurka. lugesin kaks korda', 'vett siin enam pole. küsisin', 'üleval näeb järve ja naabri pesu', 'mu naine ütles et mine vaata midagi. vaatan'] });
      K.tegu({ id: 'nurgad', x: at(-.2, 4)[0], z: at(-.2, 4)[1], r: 1.6, label: 'Loe nurki', fn: () => { const o = K.o, n = o.nurk = (o.nurk || 0) + 1; K.G.say(K.G.P, ['üks, kaks, kolm… kaheksa', 'sain üheksa. käisin liiga ringi', 'ikka kaheksa'][(n - 1) % 3], 2.6); if (n == 1) K.G.add(30, 'lugesid torni nurgad üle'); if (n == 2) K.G.say(m, 'ma ütlesin ju', 2); } });
    },
    kauge(K) { korpus(K, 0); },
    sees: {
      all: { h: 6, tee(K) {
        tuba(K, 0, 6); const d = K.mat(0x35566a), ru = K.mat(0x7a4a32), kr = K.mat(0x26282a);
        K.uks(1.14, -3.4, DA + PI, { to: null, w: 1.2 }); trepp(K, 0); K.uks(2.4, 1.4, -2.1, { to: 'paak', label: 'Mine trepist üles', w: 1.1 });
        for (const x of [-1.7, -.2]) { K.mesh(K.cyl(.38, .42, .9, 12), d, x, .65, 2.1); K.box(x - .5, 0, 1.6, x + .5, .22, 2.6, kr); const w = K.mesh(new T.TorusGeometry(.34, .05, 6, 16), ru, x, .9, 1.62); K.mesh(K.cyl(.11, .11, 4.6, 8), d, x, 3.4, 2.35); K.ring(x, 2.1, .45, 0, 1.2); }
        const h = K.lahti(new T.Group()); h.position.set(-2.55, 1.2, .2); h.rotation.y = H2; K.g.add(h); K.mesh(new T.TorusGeometry(.42, .055, 6, 18), K.mat(0xa8382c), 0, 0, 0, h); for (let i = 0; i < 3; i++) K.mesh(new T.BoxGeometry(.8, .06, .05), K.mat(0xa8382c), 0, 0, 0, h).rotation.z = i * PI / 3; K.box(-2.9, 0, .1, -2.65, 1.3, .3, kr, false);
        let keerd = 0; K.tick(dt => { if (keerd > 0) { keerd -= dt; h.rotation.z += dt * 3; } });
        K.tegu({ id: 'ratas', x: -1.9, z: .2, r: 1.2, label: 'Keera ventiili', fn: () => { const o = K.o, n = o.ratas = (o.ratas || 0) + 1; keerd = 2.2; K.G.say(K.G.P, ['midagi mulksus', 'kellegi dušš läks külmaks', 'roostes nagu mu põlv', 'LASE KÄIA VANA'][(n - 1) % 4], 2.4); if (n == 1) K.G.add(40, 'keerasid linna veevärki'); } });
        const t = K.inimene({ x: -1.8, z: -1.6, a: .9, nimi: 'kassatädi Helju', pose: 'seisab', look: { top: 0x8a3a5a, hair: 0xd0d0d0, glasses: 1, female: 1, age: 70 }, jutt: ['pilet on. raha pole veel küsitud', 'trepp on järsk, ära hinga kurjalt', 'üleval on vaade, all on mina', 'vesi on tasuline, vaade ka'] });
        K.tegu({ id: 'pilet', x: -1.1, z: -1.1, r: 1.1, label: 'Osta pilet (2 €)', on: () => !K.o.pilet, fn: () => { if (!K.G.maksa(2)) return K.G.say(t, 'kahe euro jagu vaadet jääb nägemata', 2.4); K.o.pilet = 1; K.G.say(t, 'palun. ära üleval alla sülita', 2.4); K.G.add(40, 'ostsid torni pileti'); } });
        K.asi('laud', -1.55, -1.45, .9, { w: .8, d: .5 });
        tahvel(K, 'PUMBAMAJA', 1.8, -1.2, 2.6, 2.9, PI + .5);
        loe(K, 'kraan', -.9, 1.2, 0, 'Joo kraanist', 20, 'jõid torni vett', 'maitseb nagu 1911', 'külm ja rauane', 'janu läks, plommid ka');
        K.valgus(0, 4, 0, 0xffe2b0, 9, 11);
      } },
      paak: { h: 8, tee(K) {
        tuba(K, Y1, 8); const Y = Y1, ru = K.mat(0x5a4438);
        K.uks(2.4, 1.4, -2.1, { to: 'vaade', label: 'Mine trepist üles', w: 1.1, y: Y }); K.uks(-2.6, 1.2, 2.0, { to: 'all', label: 'Mine trepist alla', w: 1.1, y: Y }); trepp(K, Y);
        K.mesh(K.cyl(1.15, 1.15, 3, 16), ru, .3, Y + 2.5, .7); for (const y of [1.2, 2.5, 3.8]) K.mesh(K.cyl(1.2, 1.2, .1, 16), K.mat(0x2e2620), .3, Y + y, .7); for (const [x, z] of [[-.45, -.05], [1.05, -.05], [-.45, 1.45], [1.05, 1.45]]) K.box(x - .12, Y, z - .12, x + .12, Y + 1, z + .12, K.mat(0x26282a)); K.ring(.3, .7, 1.2, Y, Y + 4);
        let kaja = 0; K.tegu({ id: 'koputa', x: .2, z: -1.1, y: Y, r: 1.2, label: 'Koputa paaki', fn: () => { kaja++; K.G.say(K.G.P, ['KOMM', 'keegi koputas vastu', 'tühi nagu mu rahakott', 'põhjas loksub midagi'][(kaja - 1) % 4], 2.2); K.G.varu?.helid?.mangi('klirin', K.G.P.p.x, K.G.P.p.z, .9); if (kaja == 2) K.G.add(30, 'koputasid vee peale'); } });
        loe(K, 'pilt1', 1.9, -1.5, Y, 'Vaata vana fotot', 20, 'uurisid torni ajalugu', 'kaks vuntsidega meest ja ämber', 'torn oli toona sama punane. foto ei ole', 'keegi on mustale valgele lehma joonistanud');
        for (const i of [1, 6]) { const e = serv(.8, i); tahvel(K, i == 1 ? 'TÖÖS ~1960-NI' : 'VEEPAAK', 1.5, e.x, Y + 1.9, e.z, e.a + PI); }
        const v = K.inimene({ x: 2.3, z: -.3, y: Y, a: -H2, nimi: 'sanitaartehnik Uku', pose: 'seisab', look: { top: 0x35607a, hair: 0x5a3a1a, age: 45 }, jutt: ['kes selle paagi siia tõstis, sel oli selg', 'leke on. juba aastast 61', 'ära küsi, ma olen puhkusel', 'mutrivõti on muuseumieksponaat. ka minu oma'] });
        K.asi('tooriistakapp', .2, 2.7, PI, { y: Y });
        K.valgus(1, Y + 4, -1, 0xffe2b0, 9, 10);
      } },
      vaade: { h: 3.6, valis: true, auk: false, tee(K) {
        tuba(K, Y2, 3.6, 1); const Y = Y2;
        K.uks(-2.6, 1.2, 2.0, { to: 'paak', label: 'Mine trepist alla', w: 1.1, y: Y }); K.box(-2.3, Y, 1.9, -1.4, Y + 1, 2.1, K.mat(0x4a3424));
        const vaata = (id, x, z, lbl, ...l) => loe(K, id, x, z, Y, lbl, 40, 'vaatasid Viljandit ülevalt', ...l);
        vaata('louna', 0, 2.8, 'Vaata järve', 'järv. pikk nagu esmaspäev', 'keegi jookseb ümber järve. vabatahtlikult', 'paadid nagu herned');
        vaata('laane', -2.8, -.6, 'Vaata lossimägesid', 'varemed. keegi ei paranda', 'rippsild kõigub siit ka', 'kiik käib ilma minuta');
        vaata('pohja', 0, -2.8, 'Vaata alla platsile', 'mu opel paistab. kahjuks', 'inimesed on siit väiksemad ja viisakamad', 'sülitada ei tohi. kassatädi näeb');
        K.asi('pink', 1.1, 1.0, PI + .8, { y: Y }); K.mesh(K.cyl(.05, .07, 1.2, 8), K.mat(0x26282a), 1.9, Y + .6, -1.6); const t = K.mesh(K.cyl(.09, .12, .7, 10), K.mat(0xc9a44a), 1.9, Y + 1.3, -1.6); t.rotation.set(H2, .8, 0, 'YXZ'); K.ring(1.9, -1.6, .15, Y, Y + 1.4);
        K.tegu({ id: 'toru', x: 1.5, z: -1.1, y: Y, r: 1, label: 'Piilu pikksilmaga', fn: () => { const n = K.o.toru = (K.o.toru || 0) + 1; K.G.say(K.G.P, ['näen Tartut. ei, see on kuur', 'naabrimees grillib alukates', 'keegi vaatab pikksilmaga vastu', 'euro otsas, pilt kadus'][(n - 1) % 4], 2.6); if (n == 1) K.G.add(20, 'piilusid linna'); } });
        const tu = K.inimene({ x: -1.2, z: -1.5, y: Y, a: PI * 1.2, nimi: 'turist Kaie', pose: 'seisab', look: { top: 0xd8a83a, hair: 0x8a5a2a, female: 1, age: 38 }, jutt: ['pildista mind, aga ilma minuta', 'ma kardan kõrgust. ronisin ikka', 'kas see ongi kogu vaade v', 'järve taga on veel Eestit'] });
        K.valgus(0, Y + 3, 0, 0xfff2d8, 6, 9);
      } }
    }
  });
}
