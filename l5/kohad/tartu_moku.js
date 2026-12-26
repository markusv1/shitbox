// Möku, the boys' cellar bar, "Rüütli 18" (the map has no such number: it sits behind the north door of Rüütli 16 at the Munga corner) in Tartu as they remember it: brick vaults, candles, a sofa with a spring out, table football, one barman with one clean glass, the toilet key on an enormous spoon. All people invented.
// Frame: the middle of the house's own door, +z out into the street. The room lends G.varu.tartu_moku to the mission ules/tartu_mokuoo (sleeper, table, light); it is made again every time the room is built.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KX = 117137.7, KZ = 113482.5, KA = 3.491;
  const X0 = -5.4, X1 = 5.4, Z0 = -9.6, H = 2.75;
  const LAUD = { x: 1.6, z: -4.4, y: .86, L: 1.5, W: .9, n: [1, 2, 3, 4, 4, 3, 2, 1], me: [1, 1, 0, 1, 0, 1, 0, 0] };
  const KOHT_MAGAJA = { diivan: [4.85, -6.9, .5, 0], jalka: [1.6, -4.35, .05, 0], peldik: [4.55, -1.8, .05, 0], nagi: [-4.5, -1.3, .05, 0] };
  const tellis = K => { const m = K.tex(256, 256, g => { g.fillStyle = '#8a7a6a'; g.fillRect(0, 0, 256, 256); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) { const x = i * 32 + (j % 2) * 16; g.fillStyle = `hsl(${9 + r() * 12},${36 + r() * 18}%,${24 + r() * 14}%)`; g.fillRect(x + 1.5, j * 16 + 1.5, 29, 13); if (r() < .18) { g.fillStyle = 'rgba(230,220,200,.3)'; g.fillRect(x + 4 + r() * 14, j * 16 + 3, 8 + r() * 8, 7); } } }); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.emissive = new T.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = .12; return m; };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { silt: cell(0, 0, 320, 96), wc: cell(320, 0, 96, 96), tahvel: cell(0, 96, 192, 224), kiri: cell(192, 96, 320, 192), plakat: cell(0, 320, 160, 192), plakat2: cell(160, 320, 160, 192), reegel: cell(320, 320, 192, 128) };
  const pildid = K => { const m = K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, px, c, w, f = 'Georgia,serif') => { g.fillStyle = c; g.font = `bold ${px}px ${f}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
    F('#2a2018', 0, 0, 512, 512);
    F('#1f3a34', 0, 0, 320, 96); g.strokeStyle = '#d8b050'; g.lineWidth = 4; g.strokeRect(6, 6, 308, 84); t('MÖKU', 160, 46, 58, '#f4dc98', 280); t('kelder · üliõpilased ja muud haiged', 160, 80, 14, '#e8d8a8', 290);
    F('#e8e0c8', 320, 0, 96, 96); t('WC', 368, 40, 42, '#3a1a1a', 80); t('küsi lusikat', 368, 76, 13, '#3a1a1a', 88);
    F('#1a221c', 0, 96, 192, 224); t('TÄNA', 96, 122, 28, '#f4f0e0', 180); ['õlu 3', 'pits 2', 'puhas klaas 1 tk', 'kiluvõileib 2', 'luuletus 1', 'võlgu ei anna', 'eriti sulle'].forEach((q, i) => t(q, 96, 156 + i * 23, 17, i > 4 ? '#f0b0a0' : '#e8e4d0', 180));
    F('#d8ccb0', 192, 96, 320, 192); [['SIIN MAGAS PRIIT 2009', 300, 118, -.04], ['eksam on illusioon', 420, 150, .06], ['KES VÕTTIS MU SALLI', 290, 180, .03], ['jumal on surnud. ka kraan', 400, 208, -.05], ['ma tulen kohe tagasi', 280, 236, .07], ['ÄRA KIRJUTA SEINALE', 400, 262, -.02], ['miks', 232, 150, -.2]].forEach(([q, x, y, a]) => { g.save(); g.translate(x, y); g.rotate(a); t(q, 0, 0, 16, '#2a2a5a', 200, '"Comic Sans MS",cursive'); g.restore(); });
    F('#b8402a', 0, 320, 160, 192); t('LUULEÕHTU', 80, 350, 22, '#f8ecd0', 146); t('igal kolmapäeval', 80, 380, 13, '#f8ecd0', 146); g.fillStyle = '#f8ecd0'; g.beginPath(); g.arc(80, 440, 34, 0, 7); g.fill(); t('?', 80, 442, 44, '#b8402a', 40); t('keegi ei tule', 80, 492, 14, '#f8ecd0', 146);
    F('#2a4a6a', 160, 320, 160, 192); t('KAOTATUD', 240, 346, 22, '#f8ecd0', 146); t('mõistus', 240, 378, 26, '#f8d060', 146); for (let i = 0; i < 5; i++) F('#f8ecd0', 180, 400 + i * 18, 60 + (i * 37) % 60, 6); t('leidjale pits', 240, 494, 14, '#f8ecd0', 146);
    F('#f0e8d0', 320, 320, 192, 128); t('LAUAJALKA REEGLID', 416, 340, 15, '#3a1a1a', 180); ['1. keerutada ei tohi', '2. keerutada ikka', '3. kaotaja loeb luulet', '4. võitja ka'].forEach((q, i) => t(q, 416, 366 + i * 20, 13, '#3a1a1a', 180));
  }); m.emissive = new T.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = .4; return m; };
  // flat quads gathered by material: brick takes its uv from the metres
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c, ...a, ...c, ...d); q.u.push(...u[0], ...u[1], ...u[2], ...u[0], ...u[2], ...u[3]); };
    const at = (x, z, a) => (i, y, d = 0) => [x + i * Math.cos(a) + d * Math.sin(a), y, z - i * Math.sin(a) + d * Math.cos(a)];
    const lapp = (m, x, y, z, a, w, h, u, d = 0) => { const p = at(x, z, a); nel(m, p(-w / 2, y, d), p(w / 2, y, d), p(w / 2, y + h, d), p(-w / 2, y + h, d), u); };
    const mur = (m, x, y, z, a, w, h) => lapp(m, x, y, z, a, w, h, [[0, y / 1.6], [w / 1.6, y / 1.6], [w / 1.6, (y + h) / 1.6], [0, (y + h) / 1.6]]);
    return { nel, lapp, mur, lopp(g) { for (const [m, q] of B) { const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); geo.computeVertexNormals(); const o = K.mesh(geo, m); g?.add(o); } B.clear(); } };
  };

  Koht({
    id: 'tartu_moku', nimi: 'Möku', x: KX, z: KZ, a: KA, r: 12, kaugus: 140, etak: [644940], jata: true, takso: [KX + Math.sin(KA) * 5, KZ + Math.cos(KA) * 5, KA + H2],
    valis(K) {
      const m = pildid(K), P = Pliiats(K), maa = World.ground(...K.linna(0, .8)) - K.g.position.y;
      P.lapp(0x2a1a10, 0, maa - .1, .1, 0, 1.5, 2.55); P.lapp(0x5a3420, 0, maa, .13, 0, 1.24, 2.36); P.lapp(m, 0, maa + 1.35, .15, 0, .5, .6, C.plakat);
      P.lapp(m, 0, maa + 2.55, .2, 0, 2, .6, C.silt); P.lapp(m, 1.45, maa + .25, .14, 0, .7, .82, C.tahvel); P.lopp();
      for (const s of [-1.15, 1.15]) { K.box(s - .02, maa + 2.3, .05, s + .02, maa + 2.36, .35, K.mat(0x2a2a2e), false); K.mesh(new T.BoxGeometry(.18, .26, .18), K.mat(0xffdc90, { emissive: 0xd89840 }), s, maa + 2.14, .34); }
      K.uks(0, .35, 0, { to: 'kelder', label: 'Mine Mökusse', y: maa, w: 1.6 });
    },
    sees: { kelder: { h: H, valgus: { taevas: 0xffd0a0, maa: 0x4a2a1c, jou: 1.15 }, tee(K) {
      const G = () => K.G, o = K.o, br = tellis(K), m = pildid(K), P = Pliiats(K);
      K.pind(X0, Z0, X1, 0, 0); K.kitsas = [[X0, Z0, X1, 0]];
      for (let i = 0; i < 18; i++) { const a = X0 + i * (X1 - X0) / 18, b = X0 + (i + 1) * (X1 - X0) / 18; P.nel(i % 2 ? 0x5a3a24 : 0x4e321e, [a, 0, 0], [b, 0, 0], [b, 0, Z0], [a, 0, Z0]); }
      P.nel(0x3a2a22, [X0, H, Z0], [X1, H, Z0], [X1, H, 0], [X0, H, 0]);
      P.mur(br, 0, 0, Z0, 0, X1 - X0, H); P.mur(br, 0, 0, 0, PI, X1 - X0, H); P.mur(br, X0, 0, Z0 / 2, H2, -Z0, H); P.mur(br, X1, 0, Z0 / 2, -H2, -Z0, H);
      // the vaults: brick ribs from wall to wall and the springers under them; a rib that gets between the eye and the player is put away for the moment
      P.lopp(); const roided = [];
      for (const z of [-2.6, -6.2]) { const N = 12, kaar = i => { const a = PI * i / N; return [-Math.cos(a) * X1, 2.15 + Math.pow(Math.sin(a), .6) * (H - 2.17)]; }; for (let i = 0; i < N; i++) { const [x, y] = kaar(i), [x2, y2] = kaar(i + 1), u = [[i * .5, 0], [(i + 1) * .5, 0], [(i + 1) * .5, .2], [i * .5, .2]]; P.nel(br, [x, y - .16, z - .18], [x2, y2 - .16, z - .18], [x2, y2 - .16, z + .18], [x, y - .16, z + .18], [[i * .5, 0], [(i + 1) * .5, 0], [(i + 1) * .5, .25], [i * .5, .25]]); P.nel(br, [x, y - .16, z + .18], [x2, y2 - .16, z + .18], [x2, H, z + .18], [x, H, z + .18], u); P.nel(br, [x2, y2 - .16, z - .18], [x, y - .16, z - .18], [x, H, z - .18], [x2, H, z - .18], u); }
        const roie = new T.Group(); K.g.add(roie); P.lopp(roie); K.lahti(roie); roided.push([z, roie]);
        for (const s of [-1, 1]) K.box(s * X1 - .22, 0, z - .2, s * X1 + .22, 2.05, z + .2, br); }
      for (const [a, b, c, d] of [[X0 - .3, Z0, X0, 0], [X1, Z0, X1 + .3, 0], [X0, Z0 - .3, X1, Z0], [X0, 0, X1, .3]]) K.takista(a, 0, b, c, H, d);
      P.lapp(0x2a1a10, 0, 0, -.02, PI, 1.4, 2.35); P.lapp(0x6a3a20, 0, 0, -.035, PI, 1.16, 2.2); K.uks(0, -.3, PI, { to: null, label: 'Mine välja', w: 1.4 });
      P.lapp(0x2a1a10, X1 - .02, 0, -1.8, -H2, 1.2, 2.3); P.lapp(0x8a7a5a, X1 - .035, 0, -1.8, -H2, 1, 2.16); P.lapp(m, X1 - .05, 1.45, -1.8, -H2, .45, .45, C.wc);
      P.lapp(m, X0 + .02, .9, -4.4, H2, 2.6, 1.55, C.kiri); P.lapp(m, X0 + .02, .7, -7.4, H2, .8, .96, C.plakat); P.lapp(m, X1 - .02, .9, -3.9, -H2, .8, .96, C.plakat2); P.lapp(m, 1.2, 1.2, Z0 + .02, 0, 1.1, .75, C.reegel); P.lapp(m, -.4, .8, Z0 + .02, 0, .95, 1.1, C.tahvel);
      P.lopp();
      // the bar in the far left corner: counter, shelf, one clean glass under its own lamp
      K.box(-5.1, 0, -8.35, -1.9, 1.02, -7.85, K.mat(0x3a2010)); K.box(-5.2, 1.02, -8.45, -1.8, 1.1, -7.75, K.mat(0x8a5a30), false);
      K.asi('pudeliriiul', -3.5, -9.4, 0, { w: 2.8 }); K.asi('olletapp', -4.3, -8.1, 0, { y: 1.1, n: 2 });
      K.mesh(new T.CylinderGeometry(.052, .042, .15, 9, 1, true), K.mat(0xdff4ff, { emissive: 0x6a90a0, side: T.DoubleSide, transparent: true, opacity: .75 }), -2.3, 1.185, -7.95);
      // the key: a spoon as long as an arm with a very small key on a string
      const lusikas = new T.Group(); { const me = K.mat(0xb8bcc4, { emissive: 0x2a2c30 }), l = (g, x, y, z) => { const q = K.mesh(g, me, x, y, z); lusikas.add(q); return q; }; l(new T.CylinderGeometry(.022, .034, .7, 7), 0, 0, 0); l(new T.SphereGeometry(.12, 10, 8), 0, .44, 0).scale.set(1, 1.45, .35); l(new T.TorusGeometry(.04, .009, 5, 10), 0, -.39, 0); const v = K.mesh(new T.BoxGeometry(.025, .12, .012), K.mat(0xd8b040, { emissive: 0x604810 }), .03, -.5, 0); lusikas.add(v); }
      K.g.add(lusikas); K.lahti(lusikas);
      // table football: the body stands still, the rods and the ball are apart so that a match can move them
      const { x: cx, z: cz, y: cy, L, W } = LAUD;
      { const pu = K.mat(0x4a2a14), ro = K.mat(0x1f6a38, { emissive: 0x0a2012 }), va = K.mat(0xe8e8d8), k = (x0, y0, z0, x1, y1, z1, mt) => K.box(x0, y0, z0, x1, y1, z1, mt, false);
        k(cx - W / 2, cy - .2, cz - L / 2, cx + W / 2, cy, cz + L / 2, pu); k(cx - W / 2, cy, cz - L / 2, cx + W / 2, cy + .004, cz + L / 2, ro); k(cx - W / 2, cy + .004, cz - .006, cx + W / 2, cy + .006, cz + .006, va);
        for (const s of [-1, 1]) { k(cx + s * (W / 2) - .03, cy, cz - L / 2 - .05, cx + s * (W / 2) + .03, cy + .09, cz + L / 2 + .05, pu); for (const q of [-1, 1]) k(cx + q * (W / 2 + .16) / 2 - .14, cy, cz + s * (L / 2 + .03) - .03, cx + q * (W / 2 + .16) / 2 + .14, cy + .09, cz + s * (L / 2 + .03) + .03, pu); k(cx - .17, cy - .02, cz + s * (L / 2 + .03) - .025, cx + .17, cy + .002, cz + s * (L / 2 + .03) + .025, K.mat(0x0c0c0c)); }
        for (const x of [-1, 1]) for (const z of [-1, 1]) k(cx + x * (W / 2 - .09) - .05, 0, cz + z * (L / 2 - .12) - .05, cx + x * (W / 2 - .09) + .05, cy - .2, cz + z * (L / 2 - .12) + .05, pu);
        K.takista(cx - W / 2 - .05, 0, cz - L / 2 - .08, cx + W / 2 + .05, cy + .1, cz + L / 2 + .08); }
      const vardad = LAUD.n.map((n, i) => { const g = new T.Group(), meie = LAUD.me[i], u = -L / 2 + (i + .5) * L / 8, z = cz - u, gap = n < 2 ? 0 : [0, .3, .24, .19][n - 1], varv = K.mat(meie ? 0xd83a2a : 0x2a5ad8, { emissive: meie ? 0x400a06 : 0x061240 }), me = K.mat(0xc8ccd4, { emissive: 0x303238 }); const l = (geo, mt, x, y, zz) => { const q = K.mesh(geo, mt, x, y, zz); g.add(q); return q; };
        l(new T.CylinderGeometry(.008, .008, W + .5, 5), me, 0, .11, 0).rotation.z = H2; l(new T.CylinderGeometry(.022, .022, .11, 7), K.mat(0x1a1a1a), (meie ? -1 : 1) * (W / 2 + .24), .11, 0).rotation.z = H2;
        const mehed = []; for (let j = 0; j < n; j++) { const q = new T.Group(); q.position.set((j - (n - 1) / 2) * gap, .11, 0); for (const [geo, mt, y] of [[new T.BoxGeometry(.05, .075, .03), varv, -.025], [new T.BoxGeometry(.06, .035, .026), varv, -.082], [new T.SphereGeometry(.024, 7, 5), K.mat(0xe8c8a0), .035]]) { const s = K.mesh(geo, mt, 0, y, 0); q.add(s); } g.add(q); mehed.push(q); }
        g.position.set(cx, cy, z); K.g.add(g); K.lahti(g); return { g, mehed, u, n, gap, meie }; });
      const pall = K.mesh(new T.SphereGeometry(.027, 9, 7), K.mat(0xfff4d0, { emissive: 0x908060 }), cx, cy + .03, cz); K.lahti(pall);
      // sofa with the spring out, low table, two tables with chairs, candles, coat rack
      K.asi('diivan', 4.85, -6.9, -H2, { w: 2.1, col: 0x6a2a2a });
      { const me = K.mat(0xa8a8a0, { emissive: 0x282824 }); for (let i = 0; i < 7; i++) { const q = K.mesh(new T.TorusGeometry(.055 - i * .002, .008, 5, 10), me, 4.6 + (i % 2) * .012, .5 + i * .035, -6.05 - i * .008); q.rotation.x = H2 + .25; } }
      const kyynlad = [], kyynal = (x, y, z) => { K.mesh(new T.CylinderGeometry(.035, .045, .05, 7), K.mat(0x2a4a2a), x, y + .025, z); K.mesh(new T.CylinderGeometry(.018, .018, .16, 6), K.mat(0xf0e8d0, { emissive: 0x403828 }), x, y + .13, z); const f = K.mesh(new T.SphereGeometry(.022, 6, 5), new T.MeshBasicMaterial({ color: 0xffc040 }), x, y + .245, z); f.scale.y = 1.9; K.lahti(f); kyynlad.push(f); };
      K.box(3.65, 0, -7.3, 4.15, .45, -6.6, K.mat(0x3a2010)); kyynal(3.9, .45, -6.95); kyynal(-2.7, 1.1, -8.1);
      for (const z of [-2.4, -5.2]) { K.asi('laud_ymar', -3.9, z, 0); kyynal(-3.9, .76, z); for (const s of [-1, 1]) K.asi('tool', -3.9 + s * .85, z, -s * H2); K.iste(-3.05, z, -H2, { h: .46 }); }
      K.box(-5.35, 0, -1.3, -5.2, 1.9, -.5, K.mat(0x3a2010), false); for (const [z, c] of [[-.65, 0x2a3a4a], [-.95, 0x5a4a2a], [-1.22, 0x3a2a2a]]) K.box(-5.2, .8, z - .12, -5.02, 1.75, z + .12, K.mat(c), false);
      // the regulars
      const inim = q => K.inimene(q);
      const baar = inim({ x: -3.5, z: -8.85, a: 0, nimi: 'baarmen Ülo', pose: 'tootab', jutt: ['mul on üks puhas klaas. üks', 'võlgu annan ainult surnutele', 'kraan jookseb teisipäeviti iseenesest', 'kes lusika ära kaotab, see jääb siia', 'ma ei ole tige. ma olen avatud kella kaheni'], look: { age: 55, top: 0x2a2a2e, stache: true, hair: 0x8a8a84, hairStyle: 'short', belly: .7 } });
      const filo = inim({ x: -4.75, z: -2.4, a: H2, nimi: 'filosoofiatudeng Ott', pose: 'istub', y: 0, jutt: ['kolmteist aastat bakalaureust', 'kui klaas on must, kas ta on klaas', 'ma ei ole purjus. purjus on kõik mu ümber', 'tõde on olemas, aga ta on eksmatrikuleeritud'], look: { age: 33, glasses: 1, top: 0x4a3a5a, beard: true, hair: 0x4a2a18 } });
      const luuletaja = inim({ x: -4.75, z: -5.2, a: H2, nimi: 'luuletaja Elmar', pose: 'istub', jutt: ['olen pensionil. luule ei lasknud mind', 'riim on see, mis hommikul piinlik on', 'mind avaldati üks kord. seinal', 'õlu eest saad sonetti, poole eest haiku'], look: { age: 71, top: 0x6a5030, hair: 0xd8d8d0, stache: true } });
      const lahkuja = inim({ x: -1.5, z: -1.25, a: .9, nimi: 'Priit, kes kohe läheb', pose: 'seisab', jutt: ['ma hakkan minema', 'see on viimane, ausõna, kaks tuhat üheksa', 'buss läheb viie minuti pärast. läks', 'kus mu teine kinnas on. ahjaa, ta läks ilma minuta'], look: { age: 44, top: 0x3a4a3a, hair: 0x6a5a4a, long: 1 } });
      const magaja = inim({ x: 4.85, z: -6.9, a: 0, y: .5, nimi: 'magaja Tanel', pose: 'magab', look: { age: 27, top: 0x7a6a3a, hair: 0xb8883a } });
      let kus = 'diivan', kaes = false, lc = 0, kust = 1;
      const api = { K, LAUD, vardad, pall, baar, filo, luuletaja, lahkuja, magaja, kyynlad,
        // where the sleeper is: a name of KOHT_MAGAJA or 'kaelas' (on the player's shoulder)
        magab(k) { kus = k; const q = KOHT_MAGAJA[k]; if (!q) return; magaja.g.position.set(q[0], q[2], q[1]); magaja.y = q[2]; magaja.g.rotation.y = q[3]; const [X, Z] = K.linna(q[0], q[1]); magaja.p.set(X, K.g.position.y + q[2], Z); },
        get kus() { return kus; }, KOHT: KOHT_MAGAJA, jalkas: false, lugu: false, lusikas: null, luu: 0 };
      const V = G().varu; V.tartu_moku = api;
      const kohalik = () => { const g = G(); return World.kohalik ? World.kohalik(World.tuba, g.P.p.x, g.P.p.z) : [0, 0]; };
      const haav = (n, why) => G().varu.elu?.viga(n, why), mina = (t, s = 2.4) => G().say(G().P, t, s), kord = (k, l) => l[(o[k] = (o[k] || 0) + 1) % l.length];
      const vaba = () => !api.jalkas && !G().P.sc;
      K.tick((dt, t) => {
        if (G()?.varu.tartu_moku !== api) return;
        const c = G().cam?.position; if (c) { const [, cz] = World.kohalik(World.tuba, c.x, c.z), [, mz] = World.kohalik(World.tuba, G().P.p.x, G().P.p.z); for (const [z, q] of roided) q.visible = Math.abs(cz - z) > .5 && (cz - z) * (mz - z) > 0; }
        kyynlad.forEach((f, i) => { f.visible = !!kust; f.scale.set(1 + Math.sin(t * 2.3 + i) * .08, 1.9 + Math.sin(t * 1.7 + i * 2) * .2, 1); });
        const [px, pz] = kohalik();
        if (kus == 'kaelas') { const a = G().P.face - World.tuba.a; magaja.g.position.set(px + Math.cos(a) * .12, 1.38, pz - Math.sin(a) * .12); magaja.y = 1.38; magaja.g.rotation.y = a + H2; const [X, Z] = K.linna(px, pz); magaja.p.set(X, G().P.p.y + .4, Z); }
        if (kaes) { const a = G().P.face - World.tuba.a; lusikas.position.set(px - Math.cos(a) * .36 + Math.sin(a) * .1, G().P.p.y - World.tuba.y + 1.15, pz + Math.sin(a) * .36 + Math.cos(a) * .1); lusikas.rotation.set(0, a, .25); }
        else if (api.lusikas) { const [x, y, z] = api.lusikas; lusikas.position.set(x, y, z); lusikas.rotation.set(0, 0, 1.5); }
        else { lusikas.position.set(-1.95, 1.6, -9.5); lusikas.rotation.set(0, 0, 0); }
        if (lc > 0 && (lc -= dt) <= 0) lahkuja.g.rotation.y = .9;
      });
      api.vota = v => { kaes = !!v; };
      Object.defineProperty(api, 'kaes', { get: () => kaes });
      // ---------- loose things to do
      const tegu = (id, x, z, r, label, fn, on) => K.tegu({ id, x, z, r, label, fn, on: on ? () => vaba() && on() : vaba });
      tegu('jook', -3.4, -7.3, 1.2, () => G().who == 'habe' ? 'Telli pits, 2 €' : 'Telli õlu, 3 €', () => { const g = G(), h = g.who == 'habe'; if (!g.maksa(h ? 2 : 3)) return g.say(baar, 'raha enne, luule pärast', 2.4); g.fx('cash'); api.lugu ? g.drink(h ? 'laua' : 'beer') : g.take(h ? 'laua' : 'beer'); /* in the mission nothing stays in the hand: it would take the button */ g.say(baar, kord('jook', ['klaas on see üks, ära hammusta', 'vaht on tasuta, ülejäänu mitte', 'joo kiiresti, järgmine ootab klaasi']), 2.4); if (!o.joodud1) { o.joodud1 = 1; g.add(40, 'jõid Mökus'); } });
      tegu('lusikas', -2.1, -7.3, 1, () => kaes ? 'Anna lusikas tagasi' : 'Küsi peldiku võtit', () => { const g = G(); kaes = !kaes; g.fx('pick'); g.say(baar, kaes ? kord('lus', ['suur lusikas, väike võti. nii ei kao', 'kui kaotad, küpsetan su ära']) : 'tubli. eelmine tõi tagasi kahvli', 2.6); }, () => !api.lusikas && !api.lugu);
      tegu('peldik', 4.7, -1.8, 1.1, () => kaes ? 'Mine peldikusse' : 'Proovi peldiku ust', () => { const g = G(); if (!kaes) { g.fx('hit'); return g.say(g.P, kord('uks', ['lukus. võti on lusika küljes', 'keegi laulab seal sees. võti on ikka letil']), 2.4); } g.fx('splash'); if (g.varu.nupud) g.varu.nupud.kusi = 0; mina(kord('wc', ['lusikas ei mahu uksest sisse. mina ka vaevu', 'valgust pole, lootust pole, paber ka mitte', 'seinal on terve doktoritöö']), 2.8); if (!o.wc) { o.wc = 1; g.add(70, 'käisid Möku peldikus ja tulid tagasi'); } });
      tegu('vedru', 4.3, -6, 1, 'Istu vedru otsa', () => { const g = G(); g.fx('boing'); haav(4, 'vedru'); mina(kord('vedru', ['AI KURAT', 'see vedru teab mu nime', 'nüüd on mul auk, mida enne ei olnud'])); if (!o.vedru) { o.vedru = 1; g.add(50, 'diivan hammustas'); } });
      tegu('torgi', 3.9, -7.5, 1.1, 'Torgi magajat', () => { const g = G(); g.say(magaja, kord('torgi', ['veel viis minutit, professor', 'ma ei maga, ma loen silmalaugusid', 'ema, pane õlu külmkappi']), 2.4); }, () => kus == 'diivan' && !api.lugu);
      tegu('vardad', cx, cz + L / 2 + .55, 1, 'Keeruta vardaid', () => { const g = G(); api.luu = 1.2; g.fx('hit'); g.say(filo, kord('keer', ['keerutamine on nihilism', 'pall ei olnud valmis', 'jah. ja see lahendab mida']), 2.4); }, () => !api.lugu);
      K.tick((dt, t) => { if (api.luu > 0) { api.luu -= dt; for (const v of vardad) for (const q of v.mehed) q.rotation.x = api.luu > 0 ? t * 14 : 0; } });
      tegu('kyynal', -2.7, -5.2, 1, () => kust ? 'Puhu küünlad ära' : 'Süüta küünlad', () => { const g = G(); kust = 1 - kust; g.fx(kust ? 'pick' : 'swing'); g.say(baar, kust ? 'no vot, jälle näha' : 'KES PIMEDUSE TEGI. maksad vaha', 2.4); });
      tegu('kysi', -3, -2.4, 1, 'Küsi elu mõtet', () => G().say(filo, kord('motte', ['enne ütle mis on elu. ja mis on mõte. ja mis on küsi', 'mõte on see, mis jääb järele, kui õlu otsas', 'ma kirjutan sellest. lõpetan 2041']), 3), () => !api.lugu);
      tegu('luule', -3, -5.2, 1, 'Osta luuletus, 1 €', () => { const g = G(); if (!g.maksa(1)) return g.say(luuletaja, 'ilma rahata saad proosat', 2.4); g.say(luuletaja, kord('salm', ['oh lusikas, su võti väike / mu põis on täis ja väljas päike', 'ma armastasin kaalujat / ta kaalus mind ja ütles ei', 'Emajõgi, pruun ja lai / keegi sisse kuses, ai']), 3.4); if (!o.salm) { o.salm = 1; g.add(30, 'toetasid eesti kirjandust'); } }, () => !api.lugu);
      tegu('lahku', -1.1, -1.9, .9, 'Soovi head teed', () => { const g = G(); lahkuja.g.rotation.y = 0; lc = 3; g.say(lahkuja, kord('tee', ['aitäh. ma nüüd lähen', 'tegelikult võtaks veel ühe', 'kuhu teed. ahjaa']), 2.6); if (!o.tee) { o.tee = 1; g.add(30, 'saatsid ära mehe, kes ei läinud'); } }, () => !api.lugu);
      tegu('sein', -4.6, -3.8, .9, 'Kirjuta seinale', () => { const g = G(); g.fx('pick'); mina(kord('sein', ['"siin ma olin. vist"', '"Torja võlgu pits"', '"ära usu Kerbi"', '"maksud ka"'])); if (!o.sein) { o.sein = 1; g.add(30, 'jätsid Möku seinale jälje'); } });
      tegu('nagi', -4.6, -.9, 1, 'Tuhni võõraid taskuid', () => { const g = G(), n = kord('nagi', [0, 1, 2, 3]); g.fx('pick'); mina(['bussipilet aastast ammu', 'kuivanud kiluvõileib', 'kellegi diplom, pooleks', 'sent. üks. rikas'][n]); });
      api.kus0 = () => { api.lugu = false; api.jalkas = false; api.magab('diivan'); api.vota(0); api.lusikas = null; kust = 1; };
      K.valgus(-3.4, 2.1, -7.4, 0xffb060, 7, 8); K.valgus(3.4, 2.2, -6.4, 0xff9a50, 7, 8); K.valgus(.4, 2.4, -3, 0xffc880, 7, 9);
    } } }, tapp: []
  });
}
