// The witches' eating house on the shore of Uhtjärv: a dark log house with a crooked red roof, cauldron soup, brooms and a deck over the lake. Our own made-up house "Nõiavald". Frame: the door, +z uphill to the road, the lake behind (-z).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PALK = 0x6a4a30, TUME = 0x2e2018, PUIT = 0xa4784a, KATUS = 0x8c3a2a, KIVI = 0x8a867c, ROHI = 0x8fd040, ORANZ = 0xffa030;
  const X0 = -5.5, X1 = 5.5, Z0 = -8, H = 3.2;
  let PAL;
  const pildid = K => {
    if (PAL) return; let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    PAL = K.tex(256, 256, g => { g.fillStyle = '#2a1c12'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 8; j++) { const y = j * 32, q = g.createLinearGradient(0, y, 0, y + 30); q.addColorStop(0, '#94704c'); q.addColorStop(.55, '#6c4c32'); q.addColorStop(1, '#46301e'); g.fillStyle = q; g.fillRect(0, y + 1, 256, 29); for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(20,10,4,.35)'; g.fillRect(r() * 256, y + r() * 28, 6 + r() * 34, 1.5); } } });
    PAL.map.wrapS = PAL.map.wrapT = T.RepeatWrapping;
  };
  const hele = c => new T.MeshBasicMaterial({ color: c });
  const tala = (K, a, b, r, col, n = 5) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), m = K.mesh(new T.CylinderGeometry(r, r, d.length(), n), K.mat(col), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m; };
  const sein = (K, x0, z0, x1, z1, y0, y1) => { const L = Math.hypot(x1 - x0, z1 - z0), g = new T.PlaneGeometry(L, y1 - y0), u = g.attributes.uv; for (let i = 0; i < 4; i++) u.setXY(i, u.getX(i) * L / 2.4, u.getY(i) * (y1 - y0) / 2.4); const m = K.mesh(g, PAL, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.rotation.y = Math.atan2(z0 - z1, x1 - x0); };
  const kolmnurk = (K, a, b, c, col) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([...a, ...b, ...c], 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, .5, 1], 2)); g.computeVertexNormals(); K.mesh(g, K.mat(col)); };
  const aken = (K, x, y, z, a, w = 1, h = 1) => { const m = (ww, hh, dd, c, out) => { const q = K.mesh(new T.BoxGeometry(ww, hh, dd), K.mat(c), x + Math.sin(a) * out, y, z + Math.cos(a) * out); q.rotation.y = a; }; m(w + .2, h + .2, .06, 0xd8c8a0, .02); m(w, h, .06, 0xe8b860, .05); m(.07, h, .06, TUME, .07); m(w, .07, .06, TUME, .07); };
  const silt = (K, text, w, h, x, y, z, ry = 0, bg = '#2e2018', fg = '#e8d8a0') => { const s = K.silt(text, w, h, { bg, fg }); s.position.set(x, y, z); s.rotation.y = ry; };
  const nali = (K, id, x, z, label, read, { y = 0, r = 1.3, p = 30, add, fx, heli, kes, hind, fn } = {}) => K.tegu({ id, x, z, y, r, label, fn() {
    const g = K.G, o = K.o; if (hind && !g.maksa?.(hind)) return g.say(g.P, 'raha sai otsa', 2);
    const n = o[id] = (o[id] || 0) + 1; if (fx) g.fx?.(fx); if (heli) g.varu?.helid?.mangi(heli, g.P?.p?.x, g.P?.p?.z, .8);
    g.say(kes || g.P, read[(n - 1) % read.length], 2.4); if (add && n == 1) g.add(p, add); fn?.(n, g); } });
  const luud = (K, x, y, z, a = 0, k = .25) => { const t = [x + Math.sin(a) * k, y + 1.5, z + Math.cos(a) * k]; tala(K, [x, y + .4, z], t, .025, PUIT); const c = K.mesh(new T.ConeGeometry(.16, .5, 7), K.mat(0xc8a848), x, y + .28, z); c.rotation.set(Math.cos(a) * k / 1.5, 0, -Math.sin(a) * k / 1.5); };
  const pada = (K, x, y, z, s = 1, tuli = true) => {
    K.mesh(new T.SphereGeometry(.6 * s, 12, 8, 0, PI * 2, PI * .28, PI * .72), K.mat(0x22242a), x, y + .65 * s, z); const rg = K.mesh(new T.TorusGeometry(.47 * s, .05 * s, 5, 16), K.mat(0x34363c), x, y + 1.05 * s, z); rg.rotation.x = H2;
    K.mesh(new T.CircleGeometry(.46 * s, 14).rotateX(-H2), hele(0x6aa830), x, y + 1.02 * s, z);
    if (tuli) for (let i = 0; i < 6; i++) { const a = i * 1.05; tala(K, [x, y + .08, z], [x + Math.sin(a) * .75 * s, y + .08, z + Math.cos(a) * .75 * s], .07, TUME, 5); const l = K.lahti(K.mesh(new T.ConeGeometry(.09, .34, 5), hele(i % 2 ? ORANZ : 0xffd050), x + Math.sin(a + .5) * .3 * s, y + .22, z + Math.cos(a + .5) * .3 * s)); K.tick((dt, t) => l.scale.y = 1 + Math.sin(t * 4 + i * 2) * .25); }
    const mullid = [0, 1, 2, 3, 4].map(i => K.lahti(K.mesh(new T.SphereGeometry(.07 * s, 6, 4), hele(ROHI), x, y + s, z)));
    const kulp = new T.Group(); kulp.position.set(x, y + 1.05 * s, z); K.g.add(kulp); K.lahti(kulp); const v = new T.Mesh(new T.CylinderGeometry(.025, .025, .9, 5), K.mat(PUIT)); v.position.set(.22 * s, .3, 0); v.rotation.z = -.35; kulp.add(v);
    let kiire = 0; K.tick((dt, t) => { kiire = Math.max(0, kiire - dt); kulp.rotation.y += dt * (kiire ? 5 : .5); mullid.forEach((m, i) => { const u = (t * (.35 + i * .04) + i * .23) % 1; m.position.set(x + Math.sin(i * 2.3) * .28 * s, y + (1.02 + u * (kiire ? .9 : .3)) * s, z + Math.cos(i * 2.3) * .28 * s); m.scale.setScalar(1 - u * .7); }); });
    return () => { kiire = 3; };
  };
  const kass = (K, x, y, z, a) => { const G = new T.Group(); G.position.set(x, y, z); G.rotation.y = a; K.g.add(G); const m = (geo, c, X, Y, Z) => { const q = new T.Mesh(geo, K.mat(c)); q.position.set(X, Y, Z); G.add(q); return q; }; m(new T.SphereGeometry(.17, 8, 6).scale(1, 1.2, 1.3), 0x18161a, 0, .2, 0); m(new T.SphereGeometry(.12, 8, 6), 0x18161a, 0, .47, .14); for (const d of [-.07, .07]) { m(new T.ConeGeometry(.04, .1, 4), 0x18161a, d, .6, .14); m(new T.SphereGeometry(.022, 5, 4), 0xd8d030, d * .65, .49, .255); } m(new T.CylinderGeometry(.025, .04, .4, 5), 0x18161a, 0, .25, -.27).rotation.x = -.7; return G; };
  const noid = (K, o) => { const p = K.inimene(o), g = p?.m?.head || p?.g; if (p?.m?.head) { const m = K.mat(0x1c1822), a = new T.Mesh(new T.CylinderGeometry(.3, .3, .03, 12), m), b = new T.Mesh(new T.ConeGeometry(.17, .46, 9), m); a.position.y = .2; b.position.y = .44; b.rotation.z = .2; p.m.head.add(a, b); } return p; };
  const LAUD = PUIT;
  const taust = (K, x0, z0, x1, z1, y) => { for (const [w, x, z, a] of [[x1 - x0, (x0 + x1) / 2, z0, 0], [x1 - x0, (x0 + x1) / 2, z1, PI], [z1 - z0, x0, (z0 + z1) / 2, H2], [z1 - z0, x1, (z0 + z1) / 2, -H2]]) K.mesh(new T.PlaneGeometry(w, 9), K.mat(0x140e0a), x, y + 2, z).rotation.y = a; K.mesh(new T.PlaneGeometry(x1 - x0 + 12, z1 - z0 + 12).rotateX(-H2), K.mat(0x140e0a), (x0 + x1) / 2, y - 2.5, (z0 + z1) / 2); };
  Koht({
    id: 'noiariik', nimi: 'Nõiavald', x: 110372, z: 168038, a: 0, r: 40, kaugus: 500, etak: [], takso: [110362, 168054.5, 2.6],
    valis(K) {
      pildid(K); const W = K.G?.W;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const box = (a, b, c, d, e, f, col, s = false) => K.box(a, b, c, d, e, f, K.mat(col), s);
      const all = []; for (const x of [X0, 0, X1]) for (const z of [Z0, -4, 0]) all.push(maa(x, z));
      const F = Math.max(...all) + .12, G = Math.min(...all, maa(X0, -11), maa(X1, -11)) - .4, Y = F + H, R = Y + 4.2;
      K.o.F = F;
      box(X0 - .15, G, Z0 - .15, X1 + .15, F, .15, KIVI); K.takista(X0, G - 1, Z0, X1, Y + 2, 0);
      sein(K, X0, 0, X1, 0, F, Y); sein(K, X1, Z0, X0, Z0, F, Y); sein(K, X1, 0, X1, Z0, F, Y); sein(K, X0, Z0, X0, 0, F, Y);
      for (const [x, z] of [[X0, 0], [X1, 0], [X0, Z0], [X1, Z0]]) for (let y = F + .15; y < Y; y += .3) box(x - .2, y, z - .2, x + .2, y + .22, z + .2, y % .6 < .3 ? PALK : TUME);
      for (const s of [-1, 1]) { const ze = s > 0 ? .9 : Z0 - .9, L = Math.hypot(Math.abs(ze + 4), 4.4), k = Math.atan2(4.4, Math.abs(ze + 4)); const q = K.mesh(new T.BoxGeometry(12.6, .22, L), K.mat(KATUS), 0, (Y - .2 + R) / 2, (ze - 4) / 2); q.rotation.x = s * k; for (let i = 1; i < 6; i++) { const t = i / 6, m = K.mesh(new T.BoxGeometry(12.7, .09, .14), K.mat(0x6a2a20), 0, Y - .2 + (R - Y + .2) * t + .15, ze + (-4 - ze) * t); m.rotation.x = s * k; } }
      for (const s of [-1, 1]) { const x = s * (X1 + .01), a = [x, Y, s > 0 ? 0 : Z0], b = [x, Y, s > 0 ? Z0 : 0], c = [x, R - .3, -4]; kolmnurk(K, a, b, c, PALK); aken(K, x + s * .05, Y + 1.4, -4, s * H2, .7, .8); }
      tala(K, [-6.4, R + .05, -4], [6.4, R + .05, -4], .14, TUME, 6); for (const s of [-1, 1]) { tala(K, [s * 6.3, R, -4], [s * 7, R + .9, -4], .09, TUME, 5); K.mesh(new T.SphereGeometry(.14, 6, 5), K.mat(0xe8e0c8), s * 7, R + .95, -4); }
      { const q = K.mesh(new T.BoxGeometry(.7, 2.2, .7), K.mat(KIVI), 2.6, R - .2, -5.1); q.rotation.z = -.14; const r = K.mesh(new T.BoxGeometry(.95, .2, .95), K.mat(TUME), 2.75, R + .95, -5.1); r.rotation.z = -.14; const suits = [0, 1, 2].map(i => K.lahti(K.mesh(new T.SphereGeometry(.3, 6, 5), K.mat(i == 1 ? 0xa8d898 : 0xc8c8c4), 2.8, R + 1.5, -5.1))); K.tick((dt, t) => suits.forEach((m, i) => { const u = (t * .2 + i / 3) % 1; m.position.set(2.8 + u * 1.4, R + 1.2 + u * 2.6, -5.1); m.scale.setScalar(.4 + u); })); }
      box(-.95, F, 0, .95, F + 2.45, .08, TUME); box(-.75, F, .05, .75, F + 2.3, .13, 0x4a6a3a); box(.45, F + 1.05, .13, .6, F + 1.2, .2, 0xc9a03a);
      for (const x of [-3.6, 3.6]) aken(K, x, F + 1.6, 0, 0, 1.3, 1.1); for (const z of [-2, -6]) { aken(K, X1, F + 1.6, z, H2); aken(K, X0, F + 1.6, z, -H2); }
      silt(K, 'NÕIAVALD', 2.4, .55, 0, F + 2.82, .12); silt(K, 'supp katlast', 1.4, .36, 2.1, F + 2.25, .08);
      K.pind(-1.6, 0, 1.6, 3, (x, z) => { const u = Math.min(1, Math.max(0, (z - .8) / 2.2)); return Math.max(maa(x, z) + .02, F + (maa(x, z) - F) * u); });
      box(-1.6, G, 0, 1.6, F, .8, LAUD); for (let i = 0; i < 6; i++) { const z = .8 + i * .36, y = F + (maa(0, z) - F) * (i + .5) / 6; box(-1.6, y - .3, z, 1.6, y, z + .34, i % 2 ? LAUD : PALK); }
      for (const x of [-1.5, 1.5]) { box(x - .08, G, .7, x + .08, F + 2.3, .86, TUME); K.mesh(new T.SphereGeometry(.16, 8, 6), hele(ORANZ), x, F + 2.45, .78); }
      for (const [x, a] of [[-2.4, .2], [-2.9, -.15], [-3.4, .1]]) luud(K, x, maa(x, .5), .5, a, -.2);
      { const P = [[-42, 11.5], [-30, 14], [-10, 16.5], [-2, 13], [0, 4]], g = new T.BufferGeometry(), v = [];
        for (let i = 0; i < 4; i++) { const [ax, az] = P[i], [bx, bz] = P[i + 1], L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L), ox = (bz - az) / L * .7, oz = (ax - bx) / L * .7;
          for (let j = 0; j < n; j++) { const q = [j / n, (j + 1) / n].flatMap(u => [1, -1].map(s => { const x = ax + (bx - ax) * u + s * ox, z = az + (bz - az) * u + s * oz; return [x, maa(x, z) + .06, z]; })); for (const k of [0, 2, 1, 1, 2, 3]) v.push(...q[k]); } }
        g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(v.length / 3 * 2, 2)); g.computeVertexNormals(); K.mesh(g, K.mat(0x8a7456, { side: T.DoubleSide })); }
      nali(K, 'luuad', -2.9, 1.4, 'Proovi luuda', ['ei tõuse. vale kaal', 'see on parkimisel', 'HOPPA, kukkusin', 'luud tahab load näha'], { y: maa(-2.9, 1.4), add: 'proovisid lennata', fx: 'pick' });
      { const x = 5.6, z = 3.2, y = maa(x, z), sega = pada(K, x, y, z, 1.1); K.ring(x, z, .75, y - 1, y + 1.3);
        for (let i = 0; i < 3; i++) { const a = i * 2.09 + .5; tala(K, [x + Math.sin(a) * 1.3, maa(x + Math.sin(a) * 1.3, z + Math.cos(a) * 1.3) - .2, z + Math.cos(a) * 1.3], [x, y + 2.5, z], .05, TUME); }
        nali(K, 'ouepada', x - 1.4, z, 'Sega õuekatelt', ['mull mull mull', 'see vajab rohkem konnasilmi, nali', 'kulp jäi kinni', 'haiseb hästi'], { y: maa(x - 1.4, z), heli: 'tilk', add: 'segasid suurt katelt', fn: sega }); }
      K.box(X0, F - .18, Z0 - 2.6, X1, F - .02, Z0, K.mat(LAUD), false);
      for (let x = X0; x <= X1; x += 2.2) { box(x - .08, maa(x, Z0 - 2.5) - .5, Z0 - 2.6, x + .08, F + 1, Z0 - 2.44, TUME); } box(X0, F + .9, Z0 - 2.6, X1, F + 1, Z0 - 2.48, TUME); K.takista(X0, F - 2, Z0 - 2.65, X1, F + 1, Z0 - 2.5);
      for (const s of [-1, 1]) { const x = s * X1; box(x - .06, F + .9, Z0 - 2.5, x + .06, F + 1, Z0, TUME); box(x - .06, maa(x, Z0) - .5, Z0 - .12, x + .06, F + 1, Z0, TUME); }
      K.uks(0, .15, 0, { to: 'sook', label: 'Astu nõiakotta', y: F, w: 1.6 });
      { const x = -6, z = 5, y = maa(x, z); box(x - .07, y - .3, z - .07, x + .07, y + 2, z + .07, TUME); silt(K, 'SÖÖKLA →', 1.2, .34, x + .2, y + 1.75, z + .09, 0, '#e8dcc0', '#3a2414'); silt(K, 'LUUAPARKLA ←', 1.2, .34, x - .2, y + 1.35, z + .09, 0, '#e8dcc0', '#3a2414');
        nali(K, 'viit', x, z + 1, 'Loe viita', ['luuad vasakule, kõhud paremale', 'konni mitte toita', 'maksta saab rahas, mitte hinges'], { y: maa(x, z + 1) }); }
      { const x = -5, z = 1.6, y = maa(x, z); K.mesh(new T.CylinderGeometry(.28, .34, .45, 9), K.mat(PALK), x, y + .18, z); K.ring(x, z, .34, y - .5, y + .4); kass(K, x, y + .41, z, .7);
        nali(K, 'kass', x + .2, z + 1, 'Silita musta kassi', ['nurr', 'ta vaatab läbi sinu', 'küünistas, õrnalt', 'see kass on siin boss'], { y: maa(x + .2, z + 1), add: 'silitasid nõiakassi', p: 40 }); }
      noid(K, { x: 3, z: 5.4, y: maa(3, 5.4), a: -.3, nimi: 'nõid Malle', pose: 'seisab', jutt: ['supp on soe, tule sisse', 'järve ääres on kõige parem keeta', 'su sõber küsis armujooki. ei andnud', 'luud on hoolduses', 'konna ma ei pane, ausalt'], look: { top: 0x3a1a4a, hair: 0x8a8a8a, age: 63, female: 1 } });
    },
    sees: {
      sook: { h: 3.4, tee(K) {
        pildid(K); const F = K.o.F || .5, Y = F + H, box = (a, b, c, d, e, f, col, s = false) => K.box(a, b, c, d, e, f, K.mat(col), s), x0 = X0 + .2, x1 = X1 - .2, z0 = Z0 + .2, z1 = -.2;
        box(x0 - 6, F - .4, z0 - 6, x1 + 6, F - .06, 6, 0x140e0a); taust(K, x0 - 6, z0 - 6, x1 + 6, 6, F);
        box(x0, F - .06, z0, x1, F, z1, 0x7a5a3a); for (let x = x0 + .7; x < x1; x += .7) box(x, F, z0, x + .03, F + .005, z1, TUME);
        K.pind(x0, z0, x1, z1, F);
        sein(K, x1, z1, x0, z1, F, Y); sein(K, x0, z0, x1, z0, F, Y); sein(K, x0, z1, x0, z0, F, Y); sein(K, x1, z0, x1, z1, F, Y);
        K.takista(x0 - .4, F - 1, z0 - .4, x1 + .4, Y, z0); K.takista(x0 - .4, F - 1, z1, x1 + .4, Y, z1 + .4); K.takista(x0 - .4, F - 1, z0, x0, Y, z1); K.takista(x1, F - 1, z0, x1 + .4, Y, z1);
        K.mesh(new T.PlaneGeometry(x1 - x0, z1 - z0).rotateX(H2), K.mat(0x3a281a), 0, Y, (z0 + z1) / 2); for (const z of [-2, -4, -6]) box(x0, Y - .2, z - .1, x1, Y, z + .1, TUME);
        box(-.75, F, z1 - .08, .75, F + 2.3, z1, 0x4a6a3a); box(-.95, F + 2.3, z1 - .1, .95, F + 2.45, z1, TUME);
        for (const x of [-3.6, 3.6]) aken(K, x, F + 1.6, z1, PI, 1.3, 1.1); for (const z of [-2, -6]) { aken(K, x1, F + 1.6, z, -H2); aken(K, x0, F + 1.6, z, H2); }
        K.uks(0, z1 - .02, PI, { to: null, label: 'Mine õue', y: F, w: 1.5 });
        K.uks(-3.4, z0 + .05, 0, { to: 'ait', label: 'Mine nõiakambrisse', y: F, w: 1.1 }); box(-4.1, F, z0, -2.7, F + 2.3, z0 + .07, 0x3a1a4a);
        box(.6, F, z0, 4.2, F + .12, z0 + 2.2, 0x4e4942); box(.6, F, z0, 4.2, F + 2.4, z0 + .35, 0x4e4942); box(.6, F, z0 + .35, 1, F + 1.8, z0 + 1.2, 0x4e4942); box(3.8, F, z0 + .35, 4.2, F + 1.8, z0 + 1.2, 0x4e4942);
        for (let i = 0; i < 26; i++) { const x = .75 + (i % 7) * .5 + (i % 2) * .12, y = F + .5 + Math.floor(i / 7) * .48; box(x - .18, y - .13, z0 + .35, x + .18, y + .13, z0 + .38, [0x6a645a, 0x3a362f, 0x5c5248][i % 3]); }
        const sega = pada(K, 2.4, F + .12, z0 + 1.25); K.ring(2.4, z0 + 1.25, .78, F - 1, F + 1.4); K.takista(.6, F - 1, z0, 1, F + 2, z0 + 1.2); K.takista(3.8, F - 1, z0, 4.2, F + 2, z0 + 1.2);
        nali(K, 'sega', 2.4, z0 + 2.9, 'Sega katelt', ['mull mull, abrakadabra', 'supp vaatas vastu', 'kulp on raske nagu Boge', 'lõhn on õige'], { y: F, heli: 'tilk', add: 'segasid nõiasuppi', fn: sega });
        nali(K, 'supp', 3.8, z0 + 2.7, 'Söö nõiasuppi (3 €)', ['kuum, tra', 'maitseb nagu mets ja suits', 'mu kõrvad soojenesid', 'kauss on tühi, kõht täis'], { y: F, hind: 3, fx: 'gulp', add: 'sõid katlasuppi', p: 60 });
        for (let i = 0; i < 14; i++) { const x = -4.6 + i * .7, z = i % 2 ? -2 : -6; for (let j = 0; j < 4; j++) { const q = K.mesh(new T.ConeGeometry(.045, .34, 4).rotateX(PI), K.mat([0x5a7a32, 0x8a7a40, 0x6a5a6a][i % 3]), x + (j - 1.5) * .05, Y - .42 - (j % 2) * .06, z); q.rotation.z = (j - 1.5) * .22; } box(x - .008, Y - .28, z - .008, x + .008, Y - .2, z + .008, TUME); }
        for (const [x, z] of [[-3, -2.9], [2.9, -2.9]]) { K.asi('laud', x, z, 0, { y: F, w: 2.4, d: .9, col: 0x8a6a42 }); for (const s of [-1, 1]) { K.asi('pink', x, z + s * .8, s > 0 ? PI : 0, { y: F, w: 2.2 }); K.iste(x + .4 * s, z + s * .8, s > 0 ? PI : 0, { h: .45, y: F }); } for (const d of [-.7, .5]) { K.mesh(new T.CylinderGeometry(.17, .11, .11, 10), K.mat(0x9a5a3a), x + d, F + .81, z + d * .2); K.mesh(new T.CircleGeometry(.14, 10).rotateX(-H2), K.mat(0x6aa830), x + d, F + .87, z + d * .2); } }
        nali(K, 'leib', -1.3, -2.9, 'Haara leivaviil (1 €)', ['must leib, päris', 'või oli peal, imeline', 'tahaks veel'], { y: F, hind: 1, fx: 'gulp', add: 'sõid nõialeiba', p: 15, r: 1 });
        nali(K, 'kali', 1.3, -2.9, 'Joo kaljakruus (2 €)', ['pole õlu, aga kihiseb', 'kurat, hea', 'vunts jäi vahuseks'], { y: F, hind: 2, fx: 'gulp', add: 'jõid nõiakalja', p: 15, r: 1 });
        noid(K, { x: .2, z: -5.6, y: F, a: .5, nimi: 'kokanõid Tiiu', pose: 'tootab', jutt: ['retsept on salajane, ka mulle', 'soola panen silma järgi, ühe silma', 'kauss tagasi siia', 'ära kalla põrandale, kass sööb'], look: { top: 0x2a4a2a, hair: 0xc05020, age: 51, female: 1 } });
        K.inimene({ x: -3.4, z: -2.1, y: F, a: PI, nimi: 'Peeter', pose: 'istub', jutt: ['kolmas kauss, ei kahetse', 'tulin korraks, olen teisipäevast', 'küsi suppi, mitte retsepti'], look: { top: 0x6a5a3a, hair: 0x8a6a3a, age: 46 } });
        K.valgus(0, Y - .5, -3.6, 0xffc888, 9, 14); K.valgus(2.4, F + 1.5, z0 + 1.8, 0xff8830, 6, 7); K.valgus(-3.6, Y - .6, -5.5, 0xffd8a0, 4, 9);
      } },
      ait: { h: 3.4, tee(K) {
        pildid(K); const F = K.o.F || .5, Y = F + 2.8, box = (a, b, c, d, e, f, col, s = false) => K.box(a, b, c, d, e, f, K.mat(col), s), x0 = X0 + .2, x1 = -1, z0 = Z0 - 3.6, z1 = Z0 + .2;
        box(x0 - 6, F - .4, z0 - 6, x1 + 6, F - .06, z1 + 6, 0x140e0a); taust(K, x0 - 6, z0 - 6, x1 + 6, z1 + 6, F);
        box(x0, F - .06, z0, x1, F, z1, 0x5a4430); K.pind(x0, z0, x1, z1, F);
        sein(K, x1, z1, x0, z1, F, Y); sein(K, x0, z0, x1, z0, F, Y); sein(K, x0, z1, x0, z0, F, Y); sein(K, x1, z0, x1, z1, F, Y);
        K.takista(x0 - .4, F - 1, z0 - .4, x1 + .4, Y, z0); K.takista(x0 - .4, F - 1, z1, x1 + .4, Y, z1 + .4); K.takista(x0 - .4, F - 1, z0, x0, Y, z1); K.takista(x1, F - 1, z0, x1 + .4, Y, z1);
        K.mesh(new T.PlaneGeometry(x1 - x0, z1 - z0).rotateX(H2), K.mat(0x2a1c30), (x0 + x1) / 2, Y, (z0 + z1) / 2);
        box(-4.1, F, z1 - .07, -2.7, F + 2.3, z1, 0x3a1a4a); K.uks(-3.4, z1 - .02, PI, { to: 'sook', label: 'Mine sööklasse', y: F, w: 1.1 });
        K.asi('riiul', -2.6, z0 + .3, 0, { y: F, w: 2 });
        for (let i = 0; i < 16; i++) K.mesh(new T.CylinderGeometry(.08, .1, .2 + (i % 3) * .06, 8), hele([0x70d040, 0xd050a0, 0x50b0e0, 0xe0c040][i % 4]), -3.45 + (i % 8) * .24, F + (i < 8 ? .95 : 1.45), z0 + .36);
        nali(K, 'pudel', -2.6, z0 + 1.2, 'Nuusuta pudelit', ['lõhnab nagu Torja sokk', 'see on köharohi vist', 'roheline susiseb', 'silt ütleb: MITTE JUUA'], { y: F, add: 'nuusutasid nõiarohtu', fx: 'puff' });
        { const x = -4.4, z = z0 + 1.6; K.asi('laud_ymar', x, z, 0, { y: F }); const kuul = K.lahti(K.mesh(new T.SphereGeometry(.2, 12, 9), new T.MeshBasicMaterial({ color: 0x8a70e0 }), x, F + 1, z)); K.tick((dt, t) => kuul.material.color.setHSL(.72 + Math.sin(t * .7) * .1, .7, .65));
          nali(K, 'kuul', x + .1, z + 1.1, 'Vaata kristallkuuli', ['näen opelit. puksiiri otsas', 'näen sind homme. peavaluga', 'näen Kerbi mütsi, üksi', 'udu. tasu uuesti'], { y: F, add: 'lasid tulevikku vaadata', p: 50 }); }
        for (const z of [z0 + 2.4, z0 + 2.9, z0 + 3.4]) luud(K, x1 - .35, F, z, H2, .2); box(x1 - .2, F + 1.2, z0 + 2.2, x1, F + 1.3, z0 + 3.6, TUME);
        nali(K, 'lend', x1 - 1, z0 + 2.9, 'Istu luuale', ['VRRRUM', 'tõusin kaks sentimeetrit', 'pükstesse jäi pind', 'lennuluba puudub'], { y: F, add: 'istusid lennuvahendile', fx: 'pick' });
        kass(K, x0 + .4, F, z1 - .6, 2.3);
        silt(K, 'ÄRA PUUDUTA', 1.2, .34, x0 + .03, F + 2, z0 + 2, H2);
        K.valgus(-3.2, Y - .4, z0 + 1.8, 0xc090ff, 7, 9);
      } }
    }, tapp: []
  });
}
