// Otepää lipuväljak (talvepealinn): graniitsillutis, 20 m lipumast suure sinimustvalgega, pronkskaru purskkaev, kohviputka ja pingid. Raam: väljaku keskpunkt, +x piki pikka külge, +z edelasse.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 105392, Z0 = 150111, A = -.562;
  const maa = (x, z) => World.ground(X0 + x * Math.cos(A) + z * Math.sin(A), Z0 - x * Math.sin(A) + z * Math.cos(A)) - World.ground(X0, Z0);
  const VA = 0xf4f2ea, SI = 0x2a6fb0, MU = 0x17181c, HA = 0x9a9d9f, TH = 0x55595e, PR = 0x6e4a24, PU = 0x8a5a30;
  const mast = K => {
    const y = maa(0, 0), H = 20;
    K.mesh(K.cyl(.09, .2, H, 8), K.mat(0xd8dcdf), 0, y + H / 2, 0); K.mesh(K.sph(.22, 8, 6), K.mat(0xd8b440), 0, y + H + .15, 0);
    const lipp = new T.Group(), os = [];
    for (let i = 0; i < 7; i++) { const s = new T.Group(); [SI, MU, VA].forEach((c, j) => K.mesh(new T.BoxGeometry(.76, 1.05, .03), K.mat(c), .38, -j * 1.05 - .52, 0, s)); s.position.x = i * .75; lipp.add(s); os.push(s); }
    lipp.position.set(.15, y + H - .1, 0); K.g.add(lipp);
    K.lahti(lipp); K.tick((dt, t) => os.forEach((s, i) => { s.position.z = Math.sin(t * 2.2 - i * .8) * .06 * i; s.rotation.y = Math.cos(t * 2.2 - i * .8) * .12; }));
  };
  Koht({
    id: 'otepaa_lipuvaljak', nimi: 'Otepää lipuväljak', x: X0, z: Z0, a: A, r: 42, kaugus: 280, jata: true, takso: [105359, 150117, 1.0],
    valis(K) {
      const g = () => K.G, o = K.o, M = c => K.mat(c);
      const b = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      const q = [[], []];
      for (let x = -24, i = 0; x < 24; x += 3, i++) for (let z = -15, j = 0; z < 15; z += 3, j++) {
        const p = (u, v) => [u, maa(u, v) + .06, v], P = q[Math.hypot(x + 1.5, z + 1.5) < 8 ? (i + j) % 2 : (i % 4 && j % 4 ? 0 : 1)];
        P.push(...p(x, z + 3), ...p(x + 3, z + 3), ...p(x + 3, z), ...p(x, z + 3), ...p(x + 3, z), ...p(x, z));
      }
      [0xb9b4aa, 0x928d86].forEach((c, i) => { const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(q[i], 3)); G.computeVertexNormals(); K.mesh(G, M(c)); });
      mast(K);
      { const y = maa(0, 0); for (const [r, h, c] of [[2.2, .2, TH], [1.4, .4, HA]]) K.mesh(K.cyl(r, r, h, 12), M(c), 0, y + h / 2, 0); K.ring(0, 0, 1.45, y, y + 1.5); }
      const lm = K.inimene({ x: 2.6, z: 2.4, y: maa(2.6, 2.4), a: .6, nimi: 'lipumees Heino', jutt: ['lipp heisatakse päikesetõusul', 'sinine, must ja valge. järjekord loeb', 'mast on paarkümmend meetrit, ära roni', 'tuulega on ta kõige ilusam', 'Otepää on talvepealinn, küsi kelle käest tahad'], look: { top: 0x2a4a7a, hair: 0xc8c8c8, age: 69 } });
      K.tegu({ id: 'lipp', x: -.2, z: 3, y: maa(0, 3), r: 1.6, label: 'Vaata lippu', fn: () => { g().say(g().P, K.pick(['ilus kõrgel', 'kael jääb kangeks', 'seisan korra sirgelt', 'selle all on hea olla']), 2.4); if (!o.lipp) { o.lipp = 1; g().add(60, 'seisid lipuväljakul'); g().hiljem(2, () => g().say(lm, 'tubli poiss', 2.2)); } } });
      { const x = -13, z = 4, y = maa(x, z);
        K.mesh(K.cyl(2.3, 2.4, .5, 16), M(HA), x, y + .25, z); K.mesh(K.cyl(2.05, 2.05, .06, 16), M(0x5a9ac8), x, y + .53, z); K.ring(x, z, 2.35, y, y + 1.8);
        b(x - .8, y + .5, z - .5, x + .8, y + .85, z + .5, TH);
        const kera = (r, sx, sy, sz, u, v, w, c = PR) => { const m = K.mesh(K.sph(r, 10, 7), M(c), x + u, y + v, z + w); m.scale.set(sx, sy, sz); };
        kera(.6, 1.35, 1, .85, 0, 1.6, 0); kera(.45, 1, 1, 1, .55, 1.85, 0); kera(.3, 1.05, 1, .95, 1.05, 2.15, 0); kera(.14, 1.3, .9, 1, 1.35, 2.07, 0);
        for (const s of [-.17, .17]) { kera(.09, 1, 1, .6, 1, 2.45, s); kera(.04, 1, 1, 1, 1.3, 2.22, s * .6, MU); }
        kera(.06, 1, 1, 1, 1.52, 2.08, 0, MU);
        for (const [u, w] of [[-.55, -.3], [-.55, .3], [.5, -.3], [.5, .3]]) K.mesh(K.cyl(.17, .2, .75, 7), M(PR), x + u, y + 1.2, z + w);
        const juga = [0, 1, 2, 3, 4, 5].map(i => { const m = K.mesh(K.sph(.07, 6, 4), M(0xcfe8ff), x, y, z); K.lahti(m); return m; });
        K.tick((dt, t) => juga.forEach((m, i) => { const u = (t * .7 + i / 6) % 1, a = i * 1.05; m.position.set(x + Math.sin(a) * (1 + u * .8), y + .55 + Math.sin(u * PI) * .9, z + Math.cos(a) * (1 + u * .8)); }));
        K.tegu({ id: 'silita', x: x + 2.9, z, y, r: 1.4, label: 'Silita karu', fn: () => { const n = o.karu = (o.karu || 0) + 1; g().say(g().P, ['nina on läikivaks hõõrutud', 'soe karu. ei ole', 'ma olen nüüd tema sõber', 'ära hammusta'][(n - 1) % 4], 2.4); if (n == 1) g().add(50, 'silitasid pronkskaru'); } });
        K.tegu({ id: 'myndid', x, z: z + 3, y, r: 1.3, label: 'Viska münt (1 €)', fn: () => { if (!g().maksa?.(1)) return g().say(g().P, 'taskus ainult nööp', 2); g().say(g().P, K.pick(['soovin õlut', 'soovin, et opel käivituks', 'soovin lund', 'ei ütle, muidu ei lähe täide']), 2.4); if (!o.soov) { o.soov = 1; g().add(40, 'soovisid purskkaevu juures'); } } });
        K.tegu({ id: 'joo', x, z: z - 3, y, r: 1.3, label: 'Joo karu juurest', fn: () => { g().fx?.('gulp'); g().say(g().P, K.pick(['münditee maik', 'külm nagu jääkaru', 'värske. vist']), 2.4); } }); }
      { const x = 15, z = -9, y = maa(x, z); b(x - 1.6, y - .3, z - 1.4, x + 1.6, y + 1.05, z - 1.2, PU, true); for (const s of [-1.6, 1.45]) b(x + s, y - .3, z - 1.4, x + s + .15, y + 2.5, z + 1.2, PU, true); b(x - 1.6, y - .3, z + 1, x + 1.6, y + 2.5, z + 1.2, PU, true); for (let i = 0; i < 7; i++) b(x - 1.9 + i * .54, y + 2.5, z - 1.8, x - 1.36 + i * .54, y + 2.65, z + 1.4, i % 2 ? VA : SI);
        for (const s of [-.7, -.3, .1]) K.mesh(K.cyl(.07, .06, .14, 8), M(VA), x + s, y + 1.12, z - 1.3); b(x + .6, y + 1.05, z - 1.4, x + 1.1, y + 1.5, z - 1.1, TH);
        const s = K.silt('TALVE KOHV\nsoe jook ja saiake', 2.6, .7, { bg: '#f1ead8', fg: '#1d3557' }); s.position.set(x, y + 2.95, z - 1.82); s.rotation.y = PI;
        const k = K.inimene({ x, z: z - .2, y, a: PI, nimi: 'Kaja', jutt: ['kohv on kuum, ettevaatust', 'glögi on alkoholivaba. peaaegu', 'turistid küsivad, kus lumi on', 'saiake on ahjust, eile'], look: { top: 0x8a2a3a, hair: 0x6a3a20, age: 40, female: 1 } });
        K.tegu({ id: 'kohv', x: x - .7, z: z - 2.3, y, r: 1.2, label: 'Joo kohvi (2 €)', fn: () => { if (!g().maksa?.(2)) return g().say(k, 'enne raha, siis kohv', 2.2); g().fx?.('gulp'); g().say(g().P, K.pick(['nüüd näen kahte lippu', 'silmad lahti', 'kuum-kuum']), 2.4); if (!o.kohv) { o.kohv = 1; g().add(30, 'jõid väljaku kohvi'); } } });
        K.tegu({ id: 'sai', x: x + .8, z: z - 2.3, y, r: 1.2, label: 'Söö saiake (1 €)', fn: () => { if (!g().maksa?.(1)) return g().say(k, 'näljane ja vaene', 2.2); g().fx?.('gulp'); g().say(g().P, 'kaneel, mõnus', 2.2); } }); }
      { const x = 13, z = 8, y = maa(x, z); for (const s of [-1.8, 1.8]) b(x + s - .08, y - .3, z - .08, x + s + .08, y + 2, z + .08, TH, true);
        for (const [a, ry] of [[-.01, PI], [.01, 0]]) { const s = K.silt('OTEPÄÄ\nTALVEPEALINN', 4, 1.3, { bg: '#1d3557' }); s.position.set(x, y + 1.9, z + a * 6); s.rotation.y = ry; }
        const sx = x + 4, sy = maa(sx, z); for (const [r, h] of [[.55, .45], [.4, 1.25], [.27, 1.85]]) K.mesh(K.sph(r, 10, 8), M(VA), sx, sy + h, z); K.mesh(new T.ConeGeometry(.06, .3, 6), M(0xe07a20), sx, sy + 1.87, z - .4).rotation.x = -H2; K.mesh(K.cyl(.2, .22, .3, 8), M(MU), sx, sy + 2.2, z); K.ring(sx, z, .6, sy, sy + 2);
        K.tegu({ id: 'memm', x: sx, z: z - 1.4, y: sy, r: 1.3, label: 'Pane lumememmele müts', fn: () => { g().say(g().P, K.pick(['nüüd on peremees', 'ta ei taha', 'külm pea, soe süda', 'porgand on alles. hea']), 2.4); if (!o.memm) { o.memm = 1; g().add(30, 'ehtisid lumememme'); } } }); }
      for (const [x, z, a] of [[-5, -10, 0], [3, -10, 0], [-5, 11, PI], [3, 11, PI]]) { const y = maa(x, z); K.asi('pink', x, z, a, { y }); K.iste(x, z, a, { h: .45, y }); }
      for (const x of [-20, -8, 8, 21]) for (const z of [-14, 14]) { const y = maa(x, z); K.mesh(K.cyl(.05, .09, 4, 6), M(MU), x, y + 2, z); K.mesh(K.sph(.2, 8, 6), M(0xfff0c0), x, y + 4.1, z); K.ring(x, z, .12, y, y + 4); }
      { const y = maa(-20, -6); K.inimene({ x: -20, z: -6, y, a: H2, pose: 'seisab', nimi: 'vanaproua Linda', jutt: ['lipp õnnistati siinsamas lähedal', 'karu on uus, mina olen vana', 'vanasti oli siin lumi põlvini', 'ära jalutad muruni, väljak on kivist'], look: { top: 0x4a3a5a, hair: 0xe4e4e4, glasses: 1, age: 80, female: 1 } }); }
    },
    kauge(K) { const y = maa(0, 0); K.mesh(K.cyl(.12, .2, 20, 6), K.mat(0xd8dcdf), 0, y + 10, 0); [SI, MU, VA].forEach((c, i) => K.box(.15, y + 18.85 - i * 1.05, -.05, 5.4, y + 19.9 - i * 1.05, .05, K.mat(c), false)); }
  });
}
