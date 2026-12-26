// The aviation museum in Lange near Tartu: old civil aircraft standing outside (a white airliner, a biplane, a helicopter, a glider, a trainer), a cockpit to sit in, the model hall and the windsock. Frame: among the planes, +z the access road to the south, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 120124, Z0 = 123678, A = .372;
  const VALGE = 0xf2f1ec, HALL = 0x9aa4ac, TUME = 0x2a2d30, KLAAS = 0x2c4258, KOLL = 0xe8c030, PUNA = 0xc0382a, ORANZ = 0xe8761e, SIN = 0x2a5a9a;
  function abid(K) {
    const c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
    const P = (col, ...q) => { const p = []; for (let i = 1; i + 1 < q.length; i++) p.push(...q[0], ...q[i], ...q[i + 1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(p.length / 3 * 2).fill(0), 2)); g.computeVertexNormals(); return K.mesh(g, c(col)); };
    const C = (x, y, z, r0, r1, h, col, n = 8) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), c(col), x, y, z);
    const silt = (t, x, y, z, w, h, a = 0, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
    return { c, B, P, C, silt };
  }
  Koht({
    id: 'lange_lennumuuseum', nimi: 'Lennundusmuuseum', x: X0, z: Z0, a: A, r: 65, kaugus: 450, etak: [], jata: true, takso: [120135.3, 123706, A + H2], tapp: [],
    valis(K) {
      const { c, B, P, C, silt } = abid(K), G = () => K.G, W = K.G.W, h0 = W.ground(X0, Z0), maa = (x, z) => { const [X, Z] = K.linna(x, z); return W.ground(X, Z) - h0; };
      const toru = (x0, x1, y, z, r0, r1, col, n = 10) => { C((x0 + x1) / 2, y, z, r0, r1, x1 - x0, col, n).rotation.z = -H2; };
      const tiib = (y, col, ...q) => { const up = q.map(([x, z]) => [x, y + .07, z]), dn = q.map(([x, z]) => [x, y - .07, z]); P(col, ...up); P(col, ...up.slice().reverse()); P(col, ...dn); P(col, ...dn.slice().reverse()); };
      const uim = (z, col, ...q) => { const f = q.map(([x, y]) => [x, y, z + .08]), t = q.map(([x, y]) => [x, y, z - .08]); for (const p of [f, t]) { P(col, ...p); P(col, ...p.slice().reverse()); } };
      const ratas = (x, y, z, r = .4) => { C(x, y + r, z, r, r, .3, TUME, 10).rotation.x = H2; };
      { const x = -2, z = -15, y = maa(x, z), k = y + 3.2;
        toru(x - 12, x + 9, k, z, 1.5, 1.5, VALGE, 14); toru(x - 15.4, x - 12, k, z, .35, 1.5, VALGE, 14); toru(x + 9, x + 14, k + .35, z, 1.5, .3, VALGE, 14); toru(x - 15.6, x - 15.3, k, z, .05, .36, TUME, 10);
        for (const s of [-1, 1]) { B(x - 11, k + .1, z + s * 1.46 - .03, x + 9, k + .35, z + s * 1.46 + .03, SIN); B(x - 11, k - .15, z + s * 1.49 - .02, x + 9, k, z + s * 1.49 + .02, PUNA); for (let q = x - 10; q < x + 8; q += .9) B(q, k + .5, z + s * 1.4 - .04, q + .35, k + .85, z + s * 1.4 + .04, KLAAS); B(x - 13.6, k + .35, z + s * 1.0 - .05, x - 12.4, k + .8, z + s * 1.12, KLAAS);
          tiib(k - .7, HALL, [x - 3, z + s * 1.2], [x + 6, z + s * 13], [x + 8.4, z + s * 13], [x + 3, z + s * 1.2]);
          toru(x + 5.5, x + 10, k + .4, z + s * 2.4, .75, .6, HALL); toru(x + 5.4, x + 5.6, k + .4, z + s * 2.4, .55, .55, TUME); B(x + 7, k + .3, z + s * 1.3, x + 8.5, k + .45, z + s * 1.9, HALL);
          tiib(k + 6.2, HALL, [x + 13, z], [x + 16, z + s * 4.6], [x + 17, z + s * 4.6], [x + 15.6, z]);
          C(x + 2.5, y + 1, z + s * 3, .12, .12, 2.4, HALL); for (const d of [-.5, .5]) ratas(x + 2.5 + d, y, z + s * 3, .45); K.takista(x + 2, y, z + s * 3 - .4, x + 3, y + 2.5, z + s * 3 + .4); }
        uim(z, VALGE, [x + 8, k + 1], [x + 13.8, k + 6.3], [x + 16, k + 6.3], [x + 13.5, k + .6]); uim(z, SIN, [x + 11.4, k + 3.1], [x + 13.8, k + 5.3], [x + 15.2, k + 5.3], [x + 13.8, k + 3.1]);
        const ny = maa(x - 10, z), sy = maa(x - 8.2, z + 4.5); C(x - 10, (ny + y + 1.9) / 2, z, .1, .1, y + 1.9 - ny, HALL); ratas(x - 10, ny, z, .4); K.takista(x - 10.4, ny, z - .3, x - 9.6, y + 2, z + .3);
        for (let i = 0; i < 9; i++) B(x - 8.9, sy + i * (y + 1.76 - sy) / 8, z + 4.3 - i * .32, x - 7.5, sy + i * (y + 1.76 - sy) / 8 + .1, z + 4.6 - i * .32, HALL);
        for (const s of [-.75, .75]) { P(TUME, [x - 8.2 + s - .04, sy + 1, z + 4.5], [x - 8.2 + s + .04, sy + 1, z + 4.5], [x - 8.2 + s + .04, y + 3, z + 1.6], [x - 8.2 + s - .04, y + 3, z + 1.6]); B(x - 8.2 + s - .04, sy, z + 4.4, x - 8.2 + s + .04, sy + 1, z + 4.5, TUME); }
        B(x - 8.8, k - .8, z + 1.3, x - 7.6, k + 1, z + 1.55, TUME); K.takista(x - 9, y, z + 1.4, x - 7.4, y + 3, z + 4.2);
        K.uks(x - 8.2, z + 5, 0, { to: 'salong', label: 'Roni reisilennukisse', y: maa(x - 8.2, z + 5), w: 1.3 }); }
      { const x = -27, z = 6, y = maa(x, z), k = y + 1.9;
        toru(x - 3.4, x + 1, k, z, .95, .9, KOLL, 12); toru(x + 1, x + 6, k + .2, z, .9, .2, KOLL, 12); toru(x - 4.1, x - 3.4, k, z, .8, .95, TUME, 12); B(x - 4.35, k - 1.2, z - .06, x - 4.25, k + 1.2, z + .06, TUME); B(x - 4.35, k - .06, z - 1.2, x - 4.25, k + .06, z + 1.2, TUME);
        tiib(k + 1.45, KOLL, [x - 2.4, z - 7.5], [x - 2.4, z + 7.5], [x - .4, z + 7.5], [x - .4, z - 7.5]); tiib(k - .55, KOLL, [x - 1.9, z - 6], [x - 1.9, z + 6], [x - .2, z + 6], [x - .2, z - 6]);
        for (const s of [-1, 1]) { for (const d of [2.6, 5]) B(x - 1.3, k - .55, z + s * d - .05, x - 1.2, k + 1.45, z + s * d + .05, TUME); tiib(k + .35, KOLL, [x + 4.6, z], [x + 5, z + s * 2.8], [x + 6.2, z + s * 2.8], [x + 6.2, z]); C(x - 2, y + .8, z + s * 1.3, .08, .08, 1.4, TUME); ratas(x - 2, y, z + s * 1.35, .5); B(x - 2.6, k + .25, z + s * .86 - .04, x - 1.6, k + .75, z + s * .9, KLAAS); for (let q = x - .9; q < x + 1; q += .7) B(q, k + .05, z + s * .9 - .04, q + .35, k + .4, z + s * .92, KLAAS); }
        uim(z, KOLL, [x + 4.4, k + .4], [x + 5.6, k + 2.6], [x + 6.4, k + 2.6], [x + 6.2, k + .4]); uim(z, 0x3a7a3a, [x + 5.1, k + 1.7], [x + 5.6, k + 2.6], [x + 6.4, k + 2.6], [x + 6.35, k + 1.7]); ratas(x + 5, y, z, .25); K.takista(x - 4, y, z - 1.4, x + 5, y + 2.6, z + 1.4);
        K.tegu({ id: 'propeller', x: x - 5.4, z, y, r: 1.6, label: 'Keeruta propellerit', fn() { g_('clank', ['ei käivitu, õnneks', 'turtsatas korra', 'käsi jäi alles']); } }); }
      const rootor = (() => { const x = 17, z = 6, y = maa(x, z), k = y + 2.1;
        toru(x - 2.8, x + 2.6, k, z, 1.35, 1.35, VALGE, 12); toru(x - 4.6, x - 2.8, k - .15, z, .5, 1.35, VALGE, 12); toru(x - 4.4, x - 3.2, k + .3, z, .55, 1, KLAAS, 10); toru(x + 2.6, x + 10, k + .55, z, .75, .2, VALGE, 8);
        toru(x - 2.2, x + 1.8, k + 1.45, z, .65, .65, VALGE, 8); C(x - .4, k + 2.35, z, .25, .18, .5, TUME);
        for (const s of [-1, 1]) { B(x - 2.8, k - .55, z + s * 1.3 - .06, x + 2.6, k - .15, z + s * 1.3 + .06, ORANZ); for (let q = x - 2.2; q < x + 2; q += 1.1) C(q, k + .4, z + s * 1.34, .25, .25, .06, KLAAS).rotation.x = H2; ratas(x + 1.2, y, z + s * 1.7, .45); B(x + 1.1, y + .4, z + s * 1.1, x + 1.3, k - .7, z + s * 1.75, HALL); }
        ratas(x - 3, y, z, .35); C(x - 3, y + .8, z, .08, .08, .9, HALL); uim(z, ORANZ, [x + 9, k + .5], [x + 10.2, k + 2.4], [x + 10.9, k + 2.4], [x + 10.2, k + .5]);
        for (const a of [0, H2]) K.mesh(new T.BoxGeometry(.14, 2.6, .05), c(TUME), x + 10.4, k + 2.2, z + .25).rotation.z = a;
        const R = new T.Group(); R.position.set(x - .4, k + 2.65, z); for (let i = 0; i < 5; i++) { const q = new T.Group(), m = new T.Mesh(new T.BoxGeometry(6.6, .07, .4), c(TUME)); m.position.x = 3.4; q.rotation.y = i * PI * .4; q.add(m); R.add(q); } K.g.add(K.lahti(R)); K.takista(x - 4.4, y, z - 1.4, x + 4, y + 3.4, z + 1.4);
        return R; })();
      let v = .12; K.tick(dt => { rootor.rotation.y += v * dt; v += (.12 - v) * Math.min(1, dt * .4); });
      K.tegu({ id: 'rootor', x: 17, z: 9, y: maa(17, 9), r: 1.8, label: 'Anna rootorile hoog', fn() { v = 2.5; g_('swing', ['keegi ei tõusnud õhku', 'soeng läks sassi', 'piloot puudub, tuul on']); } });
      { const x = -30, z = -14, y = maa(x, z), k = y + 1; toru(x - 3, x, k, z, .2, .48, VALGE); toru(x, x + 4, k, z, .48, .1, VALGE); toru(x - 2.2, x - .8, k + .28, z, .2, .38, KLAAS);
        for (const s of [-1, 1]) tiib(k + .1, VALGE, [x - .8, z], [x - .2, z + s * 8.5], [x + .3, z + s * 8.5], [x + .5, z]); uim(z, VALGE, [x + 3, k], [x + 3.8, k + 1.5], [x + 4.3, k + 1.5], [x + 4.1, k]); tiib(k + 1.5, PUNA, [x + 3.6, z - 1.4], [x + 3.6, z + 1.4], [x + 4.3, z + 1.4], [x + 4.3, z - 1.4]); ratas(x - .5, y, z, .28); K.takista(x - 3, y, z - .5, x + 4, y + 1.6, z + .5); }
      { const x = -10, z = 14, y = maa(x, z), k = y + 1.35; toru(x - 2.4, x, k, z, .55, .62, PUNA); toru(x, x + 3.6, k, z, .62, .14, PUNA); toru(x - 2.9, x - 2.4, k, z, .12, .55, VALGE); B(x - 3, k - .8, z - .04, x - 2.93, k + .8, z + .04, TUME); toru(x - 1, x + 1, k + .55, z, .28, .36, KLAAS);
        for (const s of [-1, 1]) { tiib(k - .25, VALGE, [x - 1.3, z], [x - .5, z + s * 4.6], [x + .4, z + s * 4.6], [x + .6, z]); tiib(k + .1, PUNA, [x + 2.6, z], [x + 3.1, z + s * 1.7], [x + 3.7, z + s * 1.7], [x + 3.6, z]); ratas(x - .4, y, z + s * 1.1, .32); C(x - .4, y + .7, z + s * 1.1, .06, .06, .7, HALL); }
        uim(z, PUNA, [x + 2.5, k], [x + 3.3, k + 1.5], [x + 3.9, k + 1.5], [x + 3.7, k]); ratas(x - 2, y, z, .28); K.takista(x - 3, y, z - .7, x + 3.6, y + 2, z + .7); }
      { const x = 33, z = 12, y = maa(x, z); B(x - 1.3, y - .6, z - .9, x + .7, y + .1, z + .9, TUME);
        for (const s of [-1, 1]) B(x - 1.3, y + .1, z + s * .85 - .06, x + .5, y + 1, z + s * .85 + .06, VALGE, true); B(x - 1.45, y + .1, z - .9, x - 1.25, y + 1.05, z + .9, VALGE, true); toru(x - 3.2, x - 1.45, y + .65, z, .12, .85, VALGE, 10); B(x - 1.25, y + 1.05, z - .75, x - .9, y + 1.45, z + .75, 0x1c1e22);
        for (let i = 0; i < 12; i++) C(x - .89, y + 1.16 + (i % 2) * .18, z - .65 + (i >> 1) * .26, .07, .07, .03, [VALGE, KOLL, PUNA][i % 3], 8).rotation.z = H2;
        B(x - .4, y + .1, z - .25, x + .1, y + .55, z + .25, 0x6a4a30); B(x + .1, y + .1, z - .25, x + .22, y + 1.2, z + .25, 0x6a4a30); K.iste(x - .15, z, -H2, { h: .45, y: y + .1 }); K.pind(x - 1.25, z - .8, x + 1.6, z + .8, (px) => px < x + .7 ? y + .1 : y + .1 - (px - x - .7) * .1);
        K.tegu({ id: 'gaas', x: x + .6, z, y, r: 1.6, label: 'Lükka gaasihooba', fn() { g_('horn', ['kohe tõuseme, ei tõuse', 'vrrrrm, tegin suuga', 'küte on otsas', 'torn, siin kapten Kanne']); if (!K.o.piloot) { K.o.piloot = 1; G().add(30, 'olid hetke kapten'); } } });
        silt('PROOVI KAPTENI TOOLI', x + .2, y + 2.1, z - 1.6, 3, .4, 0, { bg: '#1c3a5a', fg: '#fff' }); for (const s of [-1.4, 1.4]) B(x + .2 + s - .05, y - .5, z - 1.65, x + .2 + s + .05, y + 2.3, z - 1.55, TUME, true); }
      function g_(fx, l) { const g = G(); g.fx(fx); g.say(g.P, K.pick(l), 2.6); }
      { const x0 = 27, x1 = 43, z0 = -24, z1 = -10, y = maa(35, -10), cx = (x0 + x1) / 2, w = (x1 - x0) / 2, q = [];
        for (let i = 0; i <= 8; i++) { const a = PI * i / 8; q.push([cx + Math.cos(a) * w, y + 3 + Math.sin(a) * 2.6]); }
        B(x0, y - 2.5, z0, x1, y + 3, z1, HALL, true); for (let i = 0; i < 8; i++) P(i % 2 ? 0x8a949c : 0xb4bcc2, [q[i][0], q[i][1], z1 + .3], [q[i][0], q[i][1], z0 - .3], [q[i + 1][0], q[i + 1][1], z0 - .3], [q[i + 1][0], q[i + 1][1], z1 + .3]);
        for (const [z, f] of [[z1, 1], [z0, 0]]) { const l = q.map(([a, b]) => [a, b, z]); P(HALL, ...(f ? l : l.reverse())); }
        for (let q2 = x0 + 1; q2 < x1; q2 += 1) B(q2, y, z1, q2 + .06, y + 3, z1 + .02, 0x808a92);
        B(cx - 1.1, y, z1, cx + 1.1, y + 2.6, z1 + .06, SIN); silt('MUDELITE SAAL', cx, y + 3.5, z1 + .35, 5, .7, 0, { bg: '#1c3a5a', fg: '#fff' });
        K.uks(cx, z1 + .1, 0, { to: 'saal', label: 'Mine mudelisaali', y, w: 2 }); }
      for (let x = -40; x <= 40; x += 2.5) { if (Math.abs(x) < 4) continue; const y = maa(x, 24); B(x - .05, y - .3, 23.95, x + .05, y + 1.1, 24.05, TUME); if (Math.abs(x + 1.25) > 4 && x < 40) { const Y = maa(x + 2.5, 24); for (const h of [.6, 1]) P(HALL, [x, y + h, 24], [x + 2.5, Y + h, 24], [x + 2.5, Y + h + .08, 24], [x, y + h + .08, 24]); P(HALL, [x + 2.5, Y + .6, 24], [x, y + .6, 24], [x, y + .68, 24], [x + 2.5, Y + .68, 24]); K.takista(x, Math.min(y, Y), 23.9, x + 2.5, Math.max(y, Y) + 1.1, 24.1); } }
      { const y = maa(0, 24); for (const x of [-3.8, 3.8]) B(x - .15, y - .4, 23.85, x + .15, y + 3.9, 24.15, SIN, true); B(-4.2, y + 3.2, 23.9, 4.2, y + 4.2, 24.1, SIN); silt('LENNUNDUSMUUSEUM', 0, y + 3.7, 24.12, 8, .8, 0, { bg: '#1c3a5a', fg: '#fff' }); silt('TULGE VEEL MAANDUMA', 0, y + 3.7, 23.88, 8, .8, PI, { bg: '#1c3a5a', fg: '#fff' }); }
      { const x = 24, z = 18, y = maa(x, z); C(x, y + 3, z, .07, .05, 6.4, VALGE); for (let i = 0; i < 5; i++) toru(x + .1 + i * .42, x + .52 + i * .42, y + 6 - i * .06, z, .34 - i * .045, .3 - i * .045, i % 2 ? VALGE : ORANZ, 8); K.ring(x, z, .15, y, y + 3); }
      const gid = K.inimene({ x: 2, z: 19, y: maa(2, 19), a: 0, pose: 'seisab', nimi: 'Aivar', look: { age: 63, hair: 0xb0a89c, stache: true, top: SIN, skin: 0xd9a27c }, jutt: ['lennukid ei lenda, vaatavad', 'valge oli kunagi reisilennuk', 'kapteni toolis võib istuda', 'tiibadel ei kõnni'] });
      K.tegu({ id: 'gid', x: 2, z: 17.6, y: maa(2, 17.6), r: 1.5, label: 'Küsi lennukite kohta', fn() { G().say(gid, K.pick(['kollane maandub ka kartulipõllule', 'kopter tõstis korra sauna', 'purilennuk on vaikne, nagu sina pole', 'valgel oli kolmkümmend aknakest']), 3); } });
    },
    sees: {
      salong: { h: 2.5, tee(K) {
        const { c, B, P, C, silt } = abid(K), G = () => K.G, x0 = -13, x1 = 1.5, z0 = -16.6, z1 = -13.4;
        K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, 0x4a4e56); B(x0, 0, -15.35, x1, .008, -14.65, 0x8a2a30);
        for (const [z, s] of [[z0, 1], [z1, -1]]) { B(x0, 0, z - s * .15, x1, 1.6, z, 0xd8d4c8, true); P(0xe8e4d8, ...(s > 0 ? [[x0, 1.6, z], [x1, 1.6, z], [x1, 2.5, z + .8], [x0, 2.5, z + .8]] : [[x1, 1.6, z], [x0, 1.6, z], [x0, 2.5, z - .8], [x1, 2.5, z - .8]])); for (let x = x0 + 3.4; x < x1 - .5; x += 1.15) { B(x, .9, z - .01, x + .42, 1.45, z + s * .02, 0xa8c8e0); B(x - .2, 1.85, z + s * .15, x + .7, 1.9, z + s * .55, 0x9a968c); } }
        B(x0, 2.5, z0 + .8, x1, 2.55, z1 - .8, VALGE); B(x0, 2.48, -15.1, x1, 2.5, -14.9, 0xfff6d8);
        for (const [x, s] of [[x0 - .15, 0], [x1, 0]]) B(x, 0, z0, x + .15, 2.6, z1, 0xc8c4b8, true);
        for (const x of [-9, -5, -1]) K.valgus(x, 2.2, -15, 0xfff2e0, 4, 6);
        K.uks(x1 - .08, -15, -H2, { to: null, label: 'Roni alla muuseumi', w: 1.2 }); B(x1 - .04, 0, -15.6, x1, 2.1, -14.4, 0x7a828a);
        const iste = (x, z) => { B(x - .25, .4, z - .28, x + .25, .5, z + .28, SIN); B(x + .2, .5, z - .28, x + .34, 1.25, z + .28, SIN); B(x + .19, 1.05, z - .15, x + .35, 1.2, z + .15, VALGE); B(x - .06, 0, z - .06, x + .06, .4, z + .06, TUME); K.takista(x - .28, 0, z - .28, x + .34, 1, z + .28); K.iste(x, z, -H2, { h: .49 }); };
        for (let x = -8; x < -.6; x += 1.35) for (const z of [-16.2, -15.7, -13.8]) iste(x, z);
        B(-10.2, 0, z0, -10.05, 2.5, -15.45, 0xb8b4a8, true); B(-10.2, 0, -14.55, -10.05, 2.5, z1, 0xb8b4a8, true);
        B(x0, 0, z0, x0 + .5, .95, z1, 0x2a2e34, true); B(x0, 1.3, z0, x0 + .05, 2.1, z1, 0x9fc8e8); for (let z = z0 + .25; z < z1; z += .27) { C(x0 + .51, .8, z, .06, .06, .03, z * 9 & 1 ? KOLL : VALGE).rotation.z = H2; C(x0 + .51, .58, z, .04, .04, .03, PUNA).rotation.z = H2; }
        for (const z of [-15.8, -14.2]) { B(x0 + 1, .4, z - .25, x0 + 1.5, .5, z + .25, 0x6a4a30); B(x0 + 1.45, .5, z - .25, x0 + 1.58, 1.3, z + .25, 0x6a4a30); K.iste(x0 + 1.25, z, -H2, { h: .49 }); B(x0 + .6, .85, z - .2, x0 + .7, 1.1, z - .12, TUME); B(x0 + .6, .85, z + .12, x0 + .7, 1.1, z + .2, TUME); B(x0 + .6, 1.08, z - .2, x0 + .7, 1.13, z + .2, TUME); }
        const tdr = K.inimene({ x: -9.4, z: -14.1, a: H2, pose: 'seisab', nimi: 'Kersti', look: { age: 41, woman: true, hair: 0x2a1c14, top: SIN, skin: 0xecc4a4 }, jutt: ['turvavöö kinni, palun', 'me ei lenda kuhugi', 'kana v kala, mõlemad otsas', 'väljapääs on seal kust tulid'] });
        const nupp = (id, x, z, label, l) => K.tegu({ id, x, z, r: 1, label, fn() { const g = G(); g.fx('clank'); g.say(g.P, K.pick(l), 2.6); } });
        nupp('vajuta', x0 + .9, -15, 'Vajuta punast nuppu', ['midagi ei juhtunud, ime', 'kohvimasin kusagil piiksus', 'kaassõitjad, hoidke kinni']);
        nupp('teata', -10.8, -15, 'Tee teadaanne', ['siin kapten, ma olen kaine, peaaegu', 'paremal näete põldu, vasakul ka', 'maandume Tartus, me juba oleme']);
        K.tegu({ id: 'eine', x: -9.2, z: -15, r: 1, label: 'Küsi lennueinet 3 €', fn() { const g = G(); if (!g.maksa(3)) return g.say(tdr, 'raha jäi maapinnale'); g.fx('gulp'); g.say(g.P, K.pick(['kuivik kõrgusest', 'mahl plasttopsis, klass', 'see pähkel oli üksinda pakis']), 2.4); } });
      } },
      saal: { h: 3.6, tee(K) {
        const { c, B, P, C, silt } = abid(K), G = () => K.G, x0 = 29, x1 = 41, z0 = -20, z1 = -11;
        K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, 0x7a7e84);
        for (const [a, b, d, e] of [[x0 - .15, z0, x0, z1], [x1, z0, x1 + .15, z1], [x0, z0 - .15, x1, z0], [x0, z1, x1, z1 + .15]]) B(a, 0, b, d, 3.6, e, 0xc8d4dc, true);
        B(x0, 3.6, z0, x1, 3.7, z1, VALGE); for (const x of [32, 38]) { C(x, 3.3, -15.5, .35, .15, .3, VALGE); K.valgus(x, 3, -15.5, 0xfff4e0, 7, 10); }
        K.uks(35, z1 - .08, PI, { to: null, label: 'Mine õue', w: 1.8 }); B(34, 0, z1 - .04, 36, 2.4, z1, SIN);
        const mudel = (x, y, z, col) => { B(x - .16, y, z - .025, x + .16, y + .05, z + .025, col); B(x - .04, y + .02, z - .13, x + .02, y + .035, z + .13, col); B(x + .1, y + .04, z - .006, x + .16, y + .12, z + .006, col); };
        const VARV = [VALGE, KOLL, PUNA, SIN, ORANZ, 0x8a9aa8];
        let n = 0; for (const y of [.8, 1.4, 2]) { for (let x = x0 + .5; x < x1 - .3; x += .5) mudel(x, y + .05, z0 + .22, VARV[n++ * 5 % 6]); B(x0 + .2, y, z0, x1 - .2, y + .04, z0 + .45, 0x6a4a30); }
        K.takista(x0 + .2, 0, z0, x1 - .2, 2.3, z0 + .45);
        for (let i = 0; i < 5; i++) { const x = 31 + i * 2, z = -16 + (i % 2) * 2; C(x, 3.15, z, .01, .01, .9, TUME, 4); B(x - .5, 2.65, z - .08, x + .5, 2.78, z + .08, VARV[i]); B(x - .15, 2.7, z - .65, x + .1, 2.73, z + .65, VARV[i]); B(x + .35, 2.75, z - .02, x + .5, 3.05, z + .02, VARV[i]); }
        K.tegu({ id: 'loe', x: 33, z: -19, r: 1.3, label: 'Loe mudeleid', fn() { G().say(G().P, K.pick(['nelisada, lugesin poole peale', 'üks on liimist viltu', 'väikseim on minu pöidlast väiksem']), 2.6); if (!K.o.loe) { K.o.loe = 1; G().add(20, 'lugesid lennukid üle'); } } });
        B(x1 - 2.4, 0, -18, x1 - .4, .2, -15.6, TUME); B(x1 - 1, .2, -17.6, x1 - .5, .9, -16, 0x3a3d42, true); B(x1 - 1.05, .95, -17.7, x1 - .95, 2, -15.9, 0x6ab0e8); B(x1 - 1.06, .95, -17.7, x1 - 1.04, 1.35, -15.9, 0x5a9a4a); B(x1 - 2.1, .2, -17.05, x1 - 1.6, .65, -16.55, 0x6a4a30); B(x1 - 2.2, .2, -17.05, x1 - 2.1, 1.25, -16.55, 0x6a4a30); C(x1 - 1.35, .65, -16.8, .03, .03, .7, TUME);
        K.pind(x1 - 2.4, -18, x1 - 1, -15.6, .2); K.iste(x1 - 1.85, -16.8, H2, { h: .45, y: .2 });
        let lend = 0; K.tegu({ id: 'sim', x: x1 - 2.6, z: -16.8, r: 1.3, label: 'Lenda simulaatoris', fn() { const g = G(); lend++; g.fx(lend % 3 ? 'swing' : 'ow'); g.say(g.P, K.pick(['maandusin järve, lugeb', 'lendasin läbi Raekoja', 'tiib jäi Elvasse maha', 'pehme maandumine, ekraan ei usu']), 2.8); if (lend == 3) g.add(30, 'kukkusid kolm korda, ellu jäid'); } });
        const kuraator = K.inimene({ x: 30.2, z: -14, a: H2, pose: 'seisab', nimi: 'Lembit', look: { age: 70, hair: 0xd8d4cc, beard: true, top: 0x5a4a3a, skin: 0xd9a27c }, jutt: ['ära puutu, liim on noor', 'iga tiib on käsitöö', 'seda ma tegin kolm talve'] });
        K.tegu({ id: 'liim', x: 31.2, z: -14, r: 1.2, label: 'Küsi mudeliliimi', fn() { G().say(kuraator, K.pick(['nuusutamiseks ei anna', 'liim on otsas, kannatus ka', 'liimi oma elu kokku']), 2.6); } });
        silt('MUDELID\nkäed taskus', x0 + .03, 2.3, -16, 2.4, 1, H2, { bg: '#1c3a5a', fg: '#fff' });
      } }
    }
  });
}
