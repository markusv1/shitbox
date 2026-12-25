// Vana-Antsla mõis: the long one-storey manor house on a high plinth with its classicist door and the park in front; inside the hall and the cookery class of the vocational school that once lived here. Frame: the front door, +z out to the park.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xe6cf98, VA = 0xf2eee0, SO = 0x8a8478, KT = 0x8a3e30, TE = 0x2e3a48, PR = 0x6a4426, TUME = 0x3a2a1c, ROH = 0x4f7a3a;
  const P = [[-29.4, 0], [-29.4, -7], [-35.4, -7], [-35.4, -24], [-5.1, -24], [-5.1, -15.4], [37.4, -15.4], [37.4, 7.1], [29.4, 7.1], [29.4, 0]];
  const KATUS = [[-29.4, 29.4, -15.4, 0, 'x'], [29.4, 37.4, -15.4, 7.1, 'z'], [-35.4, -29.4, -24, -7, 'z'], [-29.4, -5.1, -24, -15.4, 'x']];
  const Y = 1.3, E = 6;
  const abi = K => {
    const M = c => K.mat(c), B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, M(m), s);
    const tahk = (m, ...p) => { const q = []; for (let i = 1; i + 1 < p.length; i++) q.push(...p[0], ...p[i], ...p[i + 1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.computeVertexNormals(); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(q.length / 3 * 2), 2)); g.setIndex([...Array(q.length / 3).keys()]); K.mesh(g, M(m)); };
    const katus = (x0, x1, z0, z1, telg, y, h) => { x0 -= .5; x1 += .5; z0 -= .5; z1 += .5; const a = [x0, y, z1], b = [x1, y, z1], c = [x1, y, z0], d = [x0, y, z0];
      if (telg == 'x') { const m = (z0 + z1) / 2, k = Math.min((x1 - x0) / 2, (z1 - z0) / 2), p = [x0 + k, y + h, m], q = [x1 - k, y + h, m]; tahk(KT, a, b, q, p); tahk(KT, c, d, p, q); tahk(KT, b, c, q); tahk(KT, d, a, p); }
      else { const m = (x0 + x1) / 2, k = Math.min((x1 - x0) / 2, (z1 - z0) / 2), p = [m, y + h, z1 - k], q = [m, y + h, z0 + k]; tahk(KT, b, c, q, p); tahk(KT, d, a, p, q); tahk(KT, a, b, p); tahk(KT, c, d, q); } };
    return { M, B, tahk, katus };
  };
  Koht({
    id: 'vana_antsla_mois', nimi: 'Vana-Antsla mõis', x: 107626.3, z: 171591.4, a: .343, r: 55, kaugus: 600, etak: [373831], takso: [107628.3, 171603.3, -1.22], tapp: [],
    valis(K) {
      const { M, B, tahk, katus } = abi(K), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, o = K.o, G = () => K.G;
      const silt = (text, w, h, x, y, z, bg, fg) => { const s = K.silt(text, w, h, { bg, fg }); s.position.set(x, y, z); };
      const y0 = maa(0, 3), Y0 = y0 + Y, EE = y0 + E;
      for (let i = 0; i < P.length; i++) { const [ax, az] = P[i], [bx, bz] = P[(i + 1) % P.length], L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, nx = uz, nz = -ux, a = Math.atan2(nx, nz);
        const Q = (u, y, d = 0) => [ax + ux * u + nx * d, y, az + uz * u + nz * d], riba = (m, u0, u1, h0, h1, d) => tahk(m, Q(u1, h0, d), Q(u0, h0, d), Q(u0, h1, d), Q(u1, h1, d));
        riba(SEIN, 0, L, Y0, EE, 0); riba(SO, -.08, L + .08, y0 - 3, Y0, .08); riba(VA, -.15, L + .15, Y0, Y0 + .18, .12); riba(VA, -.3, L + .3, EE - .35, EE + .05, .22); riba(VA, -.05, .35, Y0, EE, .05); riba(VA, L - .35, L + .05, Y0, EE, .05);
        const n = Math.floor((L - .6) / 2.7), s = L / n;
        for (let k = 0; k < n; k++) { const u = (k + .5) * s, [x, , z] = Q(u, 0); if (Math.abs(x) < 2.6 && Math.abs(z) < .1) continue;
          riba(VA, u - .75, u + .75, Y0 + .9, Y0 + 3.45, .05); riba(TE, u - .62, u + .62, Y0 + 1.02, Y0 + 3.3, .07); riba(VA, u - .04, u + .04, Y0 + 1.02, Y0 + 3.3, .09); riba(VA, u - .62, u + .62, Y0 + 2.45, Y0 + 2.53, .09); riba(VA, u - .9, u + .9, Y0 + 3.6, Y0 + 3.78, .1); riba(TE, u - .5, u + .5, y0 + .45, y0 + .95, .1); } }
      for (const [x0, x1, z0, z1, telg] of KATUS) katus(x0, x1, z0, z1, telg, EE, 3.4);
      for (const x of [-18, -8, 9, 20]) { B(x - .4, EE + 1.5, -8.2, x + .4, EE + 4.4, -7.2, 0xd8d0bc); B(x - .5, EE + 4.4, -8.3, x + .5, EE + 4.6, -7.1, SO); }
      for (const [x0, x1, z0, z1] of [[-29.4, 29.4, -15.4, 0], [29.4, 37.4, -15.4, 7.1], [-35.4, -29.4, -24, -7], [-29.4, -5.1, -24, -15.4]]) K.takista(x0, -3, z0, x1, EE, z1);
      for (const x of [-1.9, -1.35, 1.35, 1.9]) { B(x - .16, Y0, .02, x + .16, Y0 + 3.5, .3, VA); B(x - .22, Y0 + 3.5, .02, x + .22, Y0 + 3.68, .36, VA); }
      B(-2.3, Y0 + 3.68, 0, 2.3, Y0 + 4.05, .45, VA); tahk(VA, [-2.3, Y0 + 4.05, .4], [2.3, Y0 + 4.05, .4], [0, Y0 + 5.3, .4]); tahk(SEIN, [-1.7, Y0 + 4.18, .42], [1.7, Y0 + 4.18, .42], [0, Y0 + 5.05, .42]);
      B(-1.05, Y0, .02, 1.05, Y0 + 3.1, .08, VA); B(-.9, Y0, .08, .9, Y0 + 2.95, .12, PR); B(-.02, Y0, .12, .02, Y0 + 2.95, .14, TUME); for (const x of [-.46, .46]) for (const y of [.25, 1.15, 2.05]) B(x - .3, Y0 + y, .12, x + .3, Y0 + y + .7, .14, 0x7c5230);
      silt('VANA-ANTSLA MÕIS', 2.6, .34, 0, Y0 + 3.86, .47, '#f2eee0', '#3a2a1c');
      const z1 = 3.9, Yz = maa(0, z1);
      B(-2.2, y0 - 2, 0, 2.2, Y0, 1.3, 0x9a9488); const n = 7; for (let i = 0; i < n; i++) B(-2.2, y0 - 2, 1.3 + i * (z1 - 1.3) / n, 2.2, Y0 - (i + .5) * (Y0 - Yz) / n, 1.3 + (i + 1) * (z1 - 1.3) / n, i % 2 ? 0x9a9488 : 0x8e897f);
      K.pind(-2.2, -.05, 2.2, z1, (x, z) => z < 1.3 ? Y0 : Y0 + (Yz - Y0) * (z - 1.3) / (z1 - 1.3));
      for (const x of [-2.3, 2.2]) { B(x, y0 - 1, 0, x + .1, Y0 + .9, 1.3, TUME); K.takista(x, y0 - 1, 0, x + .1, Y0 + 1.1, 2.4); for (let i = 0; i < 4; i++) B(x, Yz - .2, 1.6 + i * .7, x + .1, Y0 + .9 - (i + .5) * .32, 1.7 + i * .7, TUME); }
      K.uks(0, .3, 0, { to: 'saal', label: 'Astu mõisa', w: 1.9, y: Y0 });
      silt('kutsekool\nII korrust pole, ära otsi', 1.3, .6, 3.6, Y0 + 2.2, .16, '#e8e2d0', '#222');
      for (let z = 4; z < 12; z += 2) tahk(0xc0b498, [-1.6, maa(-1.6, z + 2) + .04, z + 2], [1.6, maa(1.6, z + 2) + .04, z + 2], [1.6, maa(1.6, z) + .04, z], [-1.6, maa(-1.6, z) + .04, z]);
      for (const [x, z, k] of [[-24, 9, 1.2], [-15, 14, 1], [-9, 8, .8], [11, 9, .9], [18, 15, 1.25], [25, 9, 1]]) { const h = maa(x, z); K.mesh(new T.CylinderGeometry(.22 * k, .34 * k, 3.4 * k, 7), M(0x6a4a30), x, h + 1.7 * k, z); for (const [u, v, w, r] of [[0, 4.6, 0, 2], [-1.1, 3.8, .4, 1.3], [1.2, 4, -.3, 1.4], [.2, 6, .2, 1.3]]) K.mesh(new T.IcosahedronGeometry(r * k, 1), M(r > 1.5 ? 0x46702f : ROH), x + u * k, h + v * k, z + w * k); K.ring(x, z, .4 * k, h - 1, h + 3); }
      for (const x of [-5, 5]) { const h = maa(x, 7); B(x - 1, h + .4, 6.75, x + 1, h + .48, 7.2, PR); B(x - 1, h + .6, 7.2, x + 1, h + .95, 7.28, PR); for (const u of [-.9, .8]) B(x + u, h - .3, 6.8, x + u + .1, h + .42, 7.15, TUME); K.takista(x - 1, h - .5, 6.75, x + 1, h + .45, 7.3); K.iste(x, 7, PI, { h: .48, y: h }); }
      const h = maa(-3.4, 5.5), aednik = K.inimene({ x: -3.4, z: 5.5, y: h, a: .3, nimi: 'aednik Malle', pose: 'seisab', jutt: ['park on kaitse all, ära murra', 'siin on sadakond sorti puid', 'järve taga käisin, ära uju', 'vanasti siit sõideti tõllaga'], look: { top: ROH, hair: 0xb0aca0, female: 1, age: 63, hat: 1 } });
      K.tegu({ id: 'puud', x: 9, z: 6, y: maa(9, 6), r: 1.8, label: 'Loenda puid', fn: () => { const n = o.puud = (o.puud || 0) + 1; G().say(G().P, ['üks, kaks... kaheksa... sassis', 'sada nelikümmend. vist', 'see siin on lehis või kuusk'][(n - 1) % 3], 2.4); if (n == 1) G().add(30, 'loendasid mõisapargi puid'); } });
      K.tegu({ id: 'uks2', x: 3.2, z: 4.6, y: maa(3.2, 4.6), r: 1.4, label: 'Uuri uhket ust', fn: () => { const n = o.uks2 = (o.uks2 || 0) + 1; G().say(n % 2 ? G().P : aednik, n % 2 ? 'sambad ja kolmnurk. peen' : 'ukse pärast käiakse siin pilti tegemas', 2.6); } });
    },
    kauge(K) { const { B, katus } = abi(K); B(-29.4, -2, -15.4, 29.4, E, 0, SEIN); B(29.4, -2, -15.4, 37.4, E, 7.1, SEIN); B(-35.4, -2, -24, -29.4, E, -7, SEIN); B(-29.4, -2, -24, -5.1, E, -15.4, SEIN); for (const [x0, x1, z0, z1, t] of KATUS) katus(x0, x1, z0, z1, t, E, 3.4); },
    sees: {
      saal: { h: 4.2, valgus: { taevas: 0xfff4dc, maa: 0x8a7458 }, tee(K) {
        const { M, B } = abi(K), G = () => K.G, o = K.o, x0 = -7, x1 = 7, z0 = -12, h = 4.2;
        const ytle = (id, l, who) => { const n = o[id] = (o[id] || 0) + 1; G().say(who || G().P, l[(n - 1) % l.length], 2.4); return n; };
        const punkt = (id, p, mis) => { if (!o['p_' + id]) { o['p_' + id] = 1; G().add(p, mis); } };
        const tegu = (id, x, z, label, fn, r = 1.4) => K.tegu({ id, x, z, r, label, fn });
        K.pind(x0, z0, x1, 0, 0); for (let i = 0; i < 14; i++) for (let j = 0; j < 12; j++) B(x0 + i, -.06, z0 + j, x0 + i + 1, 0, z0 + j + 1, (i + j) % 2 ? 0x9a7448 : 0x86623a);
        for (const [a, b, c, d] of [[x0 - .2, z0, x0, 0], [x1, z0, x1 + .2, 0], [x0 - .2, z0 - .2, x1 + .2, z0], [x0 - .2, 0, x1 + .2, .2]]) B(a, 0, b, c, h, d, 0xc8d4c0, true);
        for (const [a, b, c, d] of [[x0, z0, x0 + .03, 0], [x1 - .03, z0, x1, 0], [x0, z0, x1, z0 + .03]]) { B(a, 0, b, c, 1, d, VA); B(a, h - .25, b, c, h, d, VA); }
        B(x0, h, z0, x1, h + .1, 0, VA);
        B(-.9, 0, -.04, .9, 2.9, 0, PR); K.uks(0, -.2, PI, { to: null, label: 'Mine parki', w: 1.8 });
        for (const x of [-4.4, 4.4]) { B(x - .75, 1.1, z0 + .03, x + .75, 3.5, z0 + .06, VA); B(x - .65, 1.2, z0 + .06, x + .65, 3.4, z0 + .08, 0xa8c8e0); B(x - .03, 1.2, z0 + .08, x + .03, 3.4, z0 + .1, VA); B(x - .95, 1, z0 + .08, x - .6, 3.7, z0 + .2, 0x7a2a2a); B(x + .6, 1, z0 + .08, x + .95, 3.7, z0 + .2, 0x7a2a2a); }
        B(-1.5, 0, z0, 1.5, 1.5, z0 + .7, VA, true); B(-.8, 0, z0 + .7, .8, .95, z0 + .72, 0x14100c); B(-1.7, 1.5, z0, 1.7, 1.68, z0 + .85, VA); B(-.9, 1.68, z0, .9, h, z0 + .4, VA);
        const tuli = [0, 1, 2].map(i => { const m = new T.Mesh(new T.ConeGeometry(.12, .45, 6), new T.MeshBasicMaterial({ color: i == 1 ? 0xffd060 : 0xf08030 })); m.position.set(-.3 + i * .3, .22, z0 + .78); m.visible = !!o.tuli; K.g.add(m); K.lahti(m); return m; });
        K.tick((dt, t) => tuli.forEach((m, i) => { if (m.visible) m.scale.y = 1 + Math.sin(t * 6 + i * 2) * .18; }));
        tegu('kamin', 0, z0 + 1.6, 'Süüta kamin', () => { o.tuli = 1; tuli.forEach(m => m.visible = true); ytle('kamin', ['soe. nagu parun', 'halg praksub', 'ära sokke siin kuivata']); punkt('kamin', 30, 'kütsid mõisa kaminat'); });
        const portree = (z, c, nina) => { B(x0 + .02, 1.6, z - .65, x0 + .08, 3.2, z + .65, 0xc9a03a); B(x0 + .08, 1.72, z - .53, x0 + .1, 3.08, z + .53, 0x2a2430); B(x0 + .1, 1.72, z - .38, x0 + .11, 2.3, z + .38, c); K.mesh(new T.SphereGeometry(.24, 8, 6), M(0xe0b890), x0 + .1, 2.55, z).scale.x = .2; B(x0 + .11, 2.5, z - .02, x0 + .11 + nina, 2.56, z + .02, 0xc89070); };
        portree(-3, 0x3a5a3a, .06); portree(-6, 0x6a2a2a, .1); portree(-9, 0x2a3a6a, .16);
        tegu('portree', x0 + 1.4, -6, 'Vaata portreesid', () => { ytle('portree', ['vasakult paremale: nina kasvab', 'see vaatab minu rahakotti', 'keegi neist ei naera']); punkt('portree', 20, 'uurisid mõisaportreesid'); });
        B(3.6, .7, z0 + .7, 5.9, 1.05, z0 + 2, 0x14100c); B(3.7, .72, z0 + 2, 5.8, .8, z0 + 2.3, VA); for (let i = 0; i < 12; i++) B(3.84 + i * .16, .8, z0 + 2.02, 3.9 + i * .16, .83, z0 + 2.18, 0x14100c); for (const x of [3.7, 5.7]) B(x, 0, z0 + 1, x + .1, .7, z0 + 1.1, 0x14100c); K.takista(3.6, 0, z0 + .7, 5.9, 1.1, z0 + 2.3);
        tegu('klaver', 4.7, z0 + 3, 'Klimberda klaverit', () => { const g = G(); for (const s of [0, .35, .7]) g.hiljem?.(s, () => g.varu?.helid?.mangi('orel', g.P?.p?.x, g.P?.p?.z, .5)); ytle('klaver', ['kirbuvalss, ühe näpuga', 'kolm klahvi vaikivad', 'parun pööras hauas külge']); punkt('klaver', 30, 'mängisid mõisas klaverit'); });
        tegu('valss', -2, -5, 'Tantsi valssi', () => { const g = G(); g.cheer(g.P); g.say(g.P, 'üks kaks kolm, üks kaks AI', 2.4); punkt('valss', 25, 'tantsisid mõisasaalis'); });
        K.asi('kroonlyhter', 0, -5.5, 0, { y: h - 1.3, vana: 0 });
        K.asi('diivan', x0 + 1.2, -10.4, H2 / 2, { vana: 1 });
        for (const x of [-3, 3]) K.asi('tool', x, -.9, PI, { vana: 1 });
        K.iste(3, -.9, PI, { h: .47 });
        K.inimene({ x: -4.3, z: -8, a: .6, nimi: 'giid Silvi', pose: 'seisab', jutt: ['maja on ehitatud mitmes jaos', 'all olid vana linnuse müürid, räägitakse', 'siin käisid koolitüdrukud sussidega', 'köök on paremal. seal tehakse süüa'], look: { top: 0x4a3a6a, hair: 0x6a4a2a, female: 1, age: 48 } });
        B(x1 - .04, 0, -6.8, x1, 2.6, -5.2, PR); K.uks(x1 - .2, -6, -H2, { to: 'kook', label: 'Mine kokandusklassi', w: 1.4 });
        const s = K.silt('KOKANDUSKLASS →', 1.6, .3, { bg: '#f2eee0', fg: '#3a2a1c' }); s.position.set(x1 - .05, 2.95, -6); s.rotation.y = -H2;
        K.valgus(0, 3.4, -4, 0xffe6bc, 8, 12); K.valgus(0, 3.2, -9, 0xffdca8, 8, 12);
      } },
      kook: { h: 3.4, valgus: { taevas: 0xfff6e8, maa: 0x80705a }, tee(K) {
        const { M, B } = abi(K), G = () => K.G, o = K.o, x0 = 7, x1 = 17, z0 = -10, h = 3.4;
        const ytle = (id, l, who) => { const n = o[id] = (o[id] || 0) + 1; G().say(who || G().P, l[(n - 1) % l.length], 2.4); return n; };
        const punkt = (id, p, mis) => { if (!o['p_' + id]) { o['p_' + id] = 1; G().add(p, mis); } };
        const tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn });
        K.pind(x0, z0, x1, 0, 0); for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) B(x0 + i, -.06, z0 + j, x0 + i + 1, 0, z0 + j + 1, (i + j) % 2 ? 0xd8d0bc : 0x8a3a2a);
        for (const [a, b, c, d] of [[x0 - .2, z0, x0, 0], [x1, z0, x1 + .2, 0], [x0 - .2, z0 - .2, x1 + .2, z0], [x0 - .2, 0, x1 + .2, .2]]) B(a, 0, b, c, h, d, 0xe8e2cc, true);
        for (const [a, b, c, d] of [[x0, z0, x0 + .02, 0], [x1 - .02, z0, x1, 0], [x0, z0, x1, z0 + .02]]) B(a, 0, b, c, 1.6, d, 0xf4f4f0);
        B(x0, h, z0, x1, h + .1, 0, VA);
        B(x0, 0, -6.8, x0 + .04, 2.6, -5.2, PR); K.uks(x0 + .2, -6, H2, { to: 'saal', label: 'Mine saali', w: 1.4 });
        for (const z of [-2.5, -7.5]) { B(x1 - .05, 1.1, z - .8, x1 - .02, 2.8, z + .8, VA); B(x1 - .07, 1.18, z - .72, x1 - .05, 2.72, z + .72, 0xa8c8e0); }
        for (const x of [8.4, 9.8, 11.2]) K.asi('pliit', x, z0 + .4, 0, { vana: 1 });
        K.asi('kraanikauss', 12.9, z0 + .35, 0, {}); K.asi('kylmik', 14.6, z0 + .4, 0, { vana: 1 }); K.asi('kapp', 16.1, z0 + .4, 0, { vana: 1 });
        K.asi('laud', 10.5, -5.5, 0, { w: 3 }); K.asi('laud', 14, -3, H2, { w: 2 });
        K.mesh(new T.CylinderGeometry(.24, .2, .28, 10), M(0x9da3a7), 9.8, 1.06, z0 + .4);
        const meister = K.inimene({ x: 10.5, z: -6.7, a: 0, nimi: 'kokaõpetaja Ilme', pose: 'tootab', jutt: ['põll ette', 'sool käib tundega', 'kes jättis piima peale', 'siit on tulnud sada head kokka. ja sina'], look: { top: VA, hair: 0x5a3a22, female: 1, age: 58 } });
        for (const [x, c] of [[9.6, 0xd8b060], [11.4, 0xb8402a]]) K.mesh(new T.CylinderGeometry(.18, .14, .09, 10), M(c), x, .82, -5.5);
        tegu('puder', 9.8, z0 + 1.5, 'Sega putru', () => { const n = ytle('puder', ['mulks', 'põhja kõrbes, vaikselt', 'lusikas jäi püsti']); if (n > 1) G().say(meister, 'ringiga, mitte sõjaga', 2.2); punkt('puder', 30, 'keetsid mõisas putru'); });
        tegu('maitse', 10.5, -4.4, 'Maitse kooki', () => { G().fx('gulp'); ytle('maitse', ['soe saiake, ime', 'soola asemel suhkur. või vastupidi', 'küsi retsepti, ta ei anna']); punkt('maitse', 25, 'maitsesid koolikööki'); });
        tegu('kylm', 14.6, z0 + 1.5, 'Ava külmkapp', () => ytle('kylm', ['üks purk, silt: MITTE TORKIDA', 'hapukoor aastast teadmata', 'õlut pole. kool ikkagi']));
        tegu('retsept', 14.4, -3, 'Loe retsepti', () => ytle('retsept', ['mulgikapsad: aega, aega, sealiha', 'kama: sega ja ära hinga peale', 'servas: Ilme saladus, ära loe']), 1.6);
        const s = K.silt('KÄED ENNE PUHTAKS', 2, .35, { bg: '#f4f4f0', fg: '#222' }); s.position.set(12.9, 2.3, z0 + .05);
        K.valgus(10, 3, -5, 0xffefd0, 8, 12); K.valgus(15, 3, -4, 0xffefd0, 6, 10);
      } }
    }
  });
}
