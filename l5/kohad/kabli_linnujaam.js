// Kabli bird station: the tall funnel trap of net, a watch tower one climbs, and the ringing hut (the shed of the map stays). A bird is taken out, ringed and let go. Frame: between the hut and the net, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PU = 0x7a5432, TU = 0x3c2c1c, HX = 5.5, HZ = 5.8, HA = -.19, TH = 4.5;
  const lind = K => { const g = new T.Group(), o = (geo, c, x, y, z) => World.mesh(geo, K.mat(c), x, y, z, g); o(new T.SphereGeometry(.09, 8, 6), 0x7a8a5a, 0, 0, 0).scale.set(1, .9, 1.3); o(new T.SphereGeometry(.06, 8, 6), 0xd8b84a, 0, .07, .1); o(new T.ConeGeometry(.02, .06, 4), 0x2a2a2a, 0, .06, .17).rotation.x = H2; o(new T.BoxGeometry(.05, .015, .13), 0x4a5a3a, 0, .02, -.15); g.userData.t = [-1, 1].map(s => { const w = new T.Group(); World.mesh(new T.BoxGeometry(.16, .012, .09), K.mat(0x55663c), s * .08, 0, 0, w); w.position.set(s * .07, .03, 0); g.add(w); return w; }); return g; };
  Koht({
    id: 'kabli_linnujaam', nimi: 'Kabli linnujaam', x: -15432, z: 157600, a: 0, r: 50, kaugus: 400, etak: [5775753], jata: true, takso: [-15409, 157640, -H2],
    valis(K) {
      const y = LAAS_E.maa(K), m = c => K.mat(c), post = (x, z, h, r = .1) => { const b = y(x, z); K.mesh(K.cyl(r, r, h, 6), m(PU), x, b + h / 2, z); K.ring(x, z, r + .05, b - 1, b + h); };
      // the funnel trap: wide and tall to the north, narrow to the south
      const vork = K.tex(128, 128, g => { g.clearRect(0, 0, 128, 128); g.strokeStyle = '#2c3430'; g.lineWidth = 2; for (let i = 0; i <= 128; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 128); g.moveTo(0, i); g.lineTo(128, i); g.stroke(); } }); vork.alphaTest = .25; vork.side = T.DoubleSide; vork.map.wrapS = vork.map.wrapT = T.RepeatWrapping;
      const nel = (a, b, c, d) => { const g = new T.BufferGeometry(), w = Math.hypot(b[0] - a[0], b[2] - a[2]) / 2, h = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]) / 2; g.setAttribute('position', new T.Float32BufferAttribute([a, b, c, a, c, d].flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, w, 0, w, h, 0, 0, w, h, 0, h], 2)); g.computeVertexNormals(); K.mesh(g, vork); };
      const R = [[-40, 7, 11], [-31, 4.6, 7.5], [-22, 2.4, 4], [-15, 1, 2]], X = -8, P = ([z, w, h], s, t) => [X + s * w, y(X + s * w, z) + (t ? h : 0), z];
      R.forEach((r, i) => { for (const s of [-1, 1]) post(X + s * r[1], r[0], r[2], .12); K.box(X - r[1], P(r, 1, 1)[1] - .05, r[0] - .05, X + r[1], P(r, 1, 1)[1] + .05, r[0] + .05, m(PU), false); const q = R[i + 1]; if (!q) return; for (const s of [-1, 1]) { nel(P(r, s, 0), P(q, s, 0), P(q, s, 1), P(r, s, 1)); for (let k = 0; k < 20; k++) { const u = k / 20, x = X + s * (r[1] + (q[1] - r[1]) * u), z = r[0] + (q[0] - r[0]) * u; K.ring(x, z, .25, y(x, z) - 1, y(x, z) + 2); } } nel(P(r, -1, 1), P(r, 1, 1), P(q, 1, 1), P(q, -1, 1)); });
      const by = y(X, -14); K.box(X - .5, by + .7, -15, X + .5, by + 1.5, -13.6, m(0x8a6a44)); K.takista(X - 1.1, by - 1, -15.3, X + 1.1, by + 1.5, -14.4); for (const x of [-.4, .4]) for (const z of [-14.8, -13.8]) K.box(X + x - .05, by, z - .05, X + x + .05, by + .7, z + .05, m(TU), false);
      K.tegu({ id: 'mord', x: X, z: -12.6, y: by, r: 1.5, label: 'Võta lind mõrrast', on: () => !K.o.lind, fn: () => { const g = K.G; K.o.lind = 1; g.fx('pick'); g.say(g.P, 'väike kollane. ma hoian õrnalt', 2.6); g.toast('vii lind majakesse rõngastada'); } });
      // the watch tower with its stair
      const tx = -4, tz = 30, b = y(tx, tz);
      for (const x of [tx - 1.4, tx + 1.4]) for (const z of [tz - 1.4, tz + 1.4]) { K.box(x - .1, b - .5, z - .1, x + .1, b + TH + 1, z + .1, m(PU), false); K.takista(x - .12, b - 1, z - .12, x + .12, b + TH + 1, z + .12); }
      K.box(tx - 1.5, b + TH - .15, tz - 1.5, tx + 1.5, b + TH, tz + 1.5, m(0x9a7a50), false); K.pind(tx - 1.5, tz - 1.5, tx + 1.5, tz + 1.5, b + TH);
      const rinne = (x0, z0, x1, z1, h) => { K.box(x0, h + .95, z0, x1, h + 1.05, z1, m(TU), false); K.takista(x0, h, z0, x1, h + 1.1, z1); };
      rinne(tx - 1.55, tz - 1.55, tx + 1.55, tz - 1.45, b + TH); rinne(tx - 1.55, tz + 1.45, tx + 1.55, tz + 1.55, b + TH); rinne(tx + 1.45, tz - 1.5, tx + 1.55, tz + 1.5, b + TH); rinne(tx - 1.55, tz - 1.5, tx - 1.45, tz - .7, b + TH); rinne(tx - 1.55, tz + .7, tx - 1.45, tz + 1.5, b + TH);
      const s0 = tx - 9.5, s1 = tx - 1.5, a0 = y(s0, tz), h = x => a0 + (b + TH - a0) * (x - s0) / (s1 - s0);
      K.pind(s0, tz - .7, s1, tz + .7, x => h(x));
      for (let i = 0; i < 20; i++) { const x = s0 + i * .4; K.box(x, h(x + .4) - .08, tz - .7, x + .4, h(x + .4), tz + .7, m(0x8a6a44), false); }
      for (let i = 0; i < 8; i++) for (const s of [-1, 1]) { const x = s0 + i, z = tz + s * .78; rinne(x, z - .05, x + 1, z + .05, h(x + .5)); K.box(x, h(x) - .1, z - .04, x + .08, h(x + .5) + 1, z + .04, m(TU), false); }
      K.tegu({ id: 'vaata', x: tx + .4, z: tz, y: b + TH, r: 1.2, label: 'Vaata linde', fn: () => { const g = K.G; g.say(g.P, K.pick(['sealt tuleb terve parv. või on prillid mustad', 'meri, männid, mõrd. kõik näha', 'kajakas vaatab vastu', 'kui siit sülitad, lendab Lätti']), 2.6); if (!K.o.torn) { K.o.torn = 1; g.add(40, 'ronisid linnutorni'); } } });
      // boards, and the flight of the freed bird
      LAAS_E.silt(K, 'KABLI LINNUJAAM', 1, y(1, 9), 9, 0, 2.6);
      LAAS_E.silt(K, '← KABLI RAND', -18, y(-18, 9), 9, 0, 2);
      const l = lind(K); l.visible = false; K.g.add(l); K.lahti(l); let lend = -1;
      K.tick((dt, t) => { if (lend < 0) return; lend += dt; const u = lend; l.position.set(HX - u * 2.2, y(HX, HZ) + 1.4 + u * 1.3 + Math.sin(u * 5) * .15, HZ + 1.2 + u * 1.5); l.rotation.y = -.9; l.userData.t.forEach((w, i) => w.rotation.z = Math.sin(t * 14) * (i ? 1 : -1) * .8); if (u > 7) { lend = -1; l.visible = false; } });
      K.tegu({ id: 'lase', x: HX - 1.2, z: HZ + 1, r: 1.5, label: 'Lase lind lahti', on: () => K.o.lind == 2, fn: () => { const g = K.G; K.o.lind = 0; l.visible = true; lend = 0; g.fx('pick'); g.say(g.P, K.pick(['head teed. ära õlut joo', 'lenda, Aafrika ootab', 'kirjuta, kui kohale jõuad']), 2.8); K.o.arv = (K.o.arv || 0) + 1; if (K.o.arv == 1) g.add(100, 'rõngastasid linnu'); } });
      K.uks(HX, HZ, HA, { to: 'maja', label: 'Astu linnumajja', w: 1.2 });
    },
    sees: { maja: { h: 2.8, valgus: { taevas: 0xfff4e0, maa: 0x7a6a54 }, tee(K) {
      const x0 = HX - 2.8, x1 = HX + 2.8, z0 = HZ - 4.6, z1 = HZ, m = c => K.mat(c), sein = K.mat(0xb89868, { emissive: 0x241c10 });
      K.pind(x0, z0, x1, z1, 0); K.box(x0, -.1, z0, x1, 0, z1, m(0x7a5c3c), false); K.box(x0, 2.8, z0, x1, 2.9, z1, m(0x8a6c48), false);
      K.box(x0 - .15, 0, z0 - .15, x1 + .15, 2.8, z0, sein); K.box(x0 - .15, 0, z1, x1 + .15, 2.8, z1 + .15, sein); K.box(x0 - .15, 0, z0, x0, 2.8, z1, sein); K.box(x1, 0, z0, x1 + .15, 2.8, z1, sein);
      // the table with scales, pliers and strings of rings
      const tx = HX, tz = z0 + .6; K.box(tx - 1.1, .82, tz - .45, tx + 1.1, .9, tz + .45, m(PU), false); for (const x of [-1, 1]) for (const z of [-.35, .35]) K.box(tx + x - .04, 0, tz + z - .04, tx + x + .04, .82, tz + z + .04, m(TU), false); K.takista(tx - 1.1, 0, tz - .45, tx + 1.1, .9, tz + .45);
      K.box(tx - .8, .9, tz - .15, tx - .45, .98, tz + .15, m(0xd8d8d0), false); K.mesh(K.cyl(.14, .14, .02, 12), m(0xa8b0b4), tx - .62, 1.01, tz); K.box(tx + .1, .9, tz, tx + .35, .93, tz + .06, m(0x30343a), false);
      for (let i = 0; i < 8; i++) K.mesh(new T.TorusGeometry(.035, .008, 5, 10), m(0xc4ccd2), tx + .5 + i * .07, .92, tz - .1).rotation.x = H2;
      for (let i = 0; i < 4; i++) { const x = x0 + .8 + i * 1.33, s = K.silt(['RASVATIHANE', 'PÖIALPOISS', 'SISIKE', 'PUNARIND'][i], 1.1, .3, { bg: '#f0ead8', fg: '#2a2a30' }); s.position.set(x, 1.9, z0 + .02); K.g.add(s); }
      for (let i = 0; i < 5; i++) { K.box(x0 + .05, 1.5 + (i % 2) * .4, z0 + .8 + i * .6, x0 + .3, 1.75 + (i % 2) * .4, z0 + 1.2 + i * .6, m([0x8a3a2e, 0x3a5a6a, 0x6a6a3a][i % 3]), false); }
      const l = lind(K); l.position.set(tx - .1, 1.01, tz + .15); l.visible = K.o.lind > 0; K.g.add(l); K.lahti(l); K.tick((dt, t) => { l.visible = K.o.lind > 0; l.rotation.y = Math.sin(t * 2) * .5; });
      K.tegu({ id: 'rongas', x: tx, z: tz + 1, r: 1.3, label: 'Pane rõngas jalga', on: () => K.o.lind == 1, fn: () => { const g = K.G; K.o.lind = 2; g.fx('pick'); g.say(g.P, 'valmis. nüüd on tal ka sõrmus', 2.6); g.toast('vii lind õue ja lase lahti'); } });
      K.inimene({ x: x1 - .9, z: z0 + 1.4, a: -H2, nimi: 'rõngastaja Liis', pose: 'seisab', jutt: ['mõrrast toodud lind tule lauale', 'kaalume, mõõdame, rõngas jalga ja minema', 'mitte pigistada. ta pole õllepurk', 'väikseim kaalub vähem kui su münt'], look: { top: 0x3a5a3a, hair: 0xb89050, age: 34 } });
      K.box(x0, .42, z1 - 2.6, x0 + .5, .5, z1 - .8, m(PU), false); K.takista(x0, 0, z1 - 2.6, x0 + .5, .5, z1 - .8); K.iste(x0 + .3, z1 - 1.7, H2, { h: .5 });
      K.uks(HX, HZ, HA + PI, { to: null, label: 'Mine välja', w: 1.2 });
      K.valgus(HX, 2.4, HZ - 2.3, 0xfff0d0, 7, 10);
    } } }
  });
}
