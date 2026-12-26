// Peetri plats in Narva: the wide paved square between the old town hall of offices and the park, with a round fountain, flower beds, benches, lamps, an ice cream stall and pigeons. Only townscape. Frame: a = 0, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = 196330, Z = -1440, FNT = '"Lilita One","Arial Black",sans-serif';
  const AAR = [[-25, -14], [40, -14], [40, -1], [2, 13.5], [-19, 20]];
  const sees = (x, z) => AAR.every(([ax, az], i) => { const [bx, bz] = AAR[(i + 1) % AAR.length]; return (bx - ax) * (z - az) - (bz - az) * (x - ax) >= -.01; });
  Koht({
    id: 'narva_peetri', nimi: 'Peetri plats', x: X, z: Z, a: 0, r: 45, kaugus: 250, etak: [], jata: true, takso: [196330, -1463, 0],
    valis(K) {
      const c = col => typeof col == 'number' ? K.mat(col) : col, G = () => K.G, y0 = World.ground(X, Z), Y = (x, z) => World.ground(X + x, Z + z) - y0;
      const B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(m), s), cyl = (r0, r1, h, n, col, x, y, z) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), c(col), x, y + h / 2, z);
      const plaat = K.tex(256, 256, g => { let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; g.fillStyle = '#6f6a66'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 8; j++) for (let i = -1; i < 5; i++) { const v = 150 + r() * 34 | 0; g.fillStyle = j == 0 || j == 4 && i % 2 ? `rgb(${v},${v - 45},${v - 55})` : `rgb(${v},${v - 4},${v - 12})`; g.fillRect(i * 64 + j % 2 * 32 + 1, j * 32 + 1, 62, 30); } });
      plaat.map.wrapS = plaat.map.wrapT = T.RepeatWrapping; plaat.emissive?.setHex(0); plaat.emissiveMap = null;
      const p = [], u = [], tipp = (x, z) => { p.push(x, Y(x, z) + .07, z); u.push(x / 6, -z / 6); };
      for (let x = -26; x < 40; x += 2) for (let z = -14; z < 20; z += 2) if (sees(x + 1, z + 1)) for (const [i, j] of [[0, 0], [0, 2], [2, 2], [0, 0], [2, 2], [2, 0]]) tipp(x + i, z + j);
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); K.mesh(g, plaat, 0, 0, 0);
      const FX = 2, FZ = -3, fy = Y(FX, FZ);
      cyl(3.7, 3.7, .5, 20, 0x8a847c, FX, fy - .02, FZ); cyl(3.3, 3.3, .04, 20, 0x5a9ac0, FX, fy + .48, FZ); cyl(.6, .45, 1.2, 10, 0xb0aaa0, FX, fy + .4, FZ); cyl(1.2, 1.4, .25, 14, 0xb0aaa0, FX, fy + 1.55, FZ); cyl(.18, .12, .7, 8, 0xb0aaa0, FX, fy + 1.8, FZ); K.ring(FX, FZ, 3.7, fy - 1, fy + 1.2);
      const vesi = c(0xbfe4f4), tilk = []; for (let i = 0; i < 24; i++) { const m = K.lahti(K.mesh(new T.SphereGeometry(.07, 4, 3), vesi, FX, fy + 2.4, FZ)); tilk.push(m); }
      for (const [x, z] of [[-14, -8], [-14, 8], [17, -8], [30, -8]]) { const y = Y(x, z); B(x - 2.2, y - .1, z - 1.2, x + 2.2, y + .42, z + 1.2, 0x7a746c, true); B(x - 2, y + .42, z - 1, x + 2, y + .46, z + 1, 0x4a3422); for (let i = 0; i < 18; i++) K.mesh(new T.SphereGeometry(.17, 5, 3), c([0xd84050, 0xf0c030, 0xf2eee0, 0x8a4ac0][(i + (x > 0 ? 1 : 0)) % 4]), x - 1.7 + i % 6 * .68, y + .56, z - .65 + (i / 6 | 0) * .65); }
      for (const [x, z] of [[-20, -11], [-6, -11.5], [10, -11.5], [24, -11.5], [36, -10]]) { const y = Y(x, z); B(x - .8, y - .1, z - .8, x + .8, y + .5, z + .8, 0x6a5c4c, true); cyl(.16, .12, 2, 6, 0x5a4430, x, y + .5, z); K.mesh(new T.IcosahedronGeometry(1.35, 1), c(0x4a7a3a), x, y + 3.3, z); K.ring(x, z, .3, y, y + 4); }
      for (const [x, z] of [[-9, -12.5], [17, -12.5], [-19, 2], [-9, 12], [13, 4.5], [33, -2]]) { const y = Y(x, z); cyl(.16, .09, 4.2, 8, 0x22262a, x, y, z); B(x - .7, y + 3.9, z - .04, x + .7, y + 3.98, z + .04, 0x22262a); for (const e of [-.7, .7]) K.mesh(new T.SphereGeometry(.22, 8, 6), c(K.mat(0xfff2cc, { emissive: 0x807050 })), x + e, y + 4.15, z); K.ring(x, z, .2, y - 1, y + 4); }
      const pink = (x, z, a) => { const y = Y(x, z), s = Math.sin(a), k = Math.cos(a), osa = (dz, h, hh, d, col) => { const m = K.mesh(new T.BoxGeometry(1.9, hh, d), c(col), x + s * dz, y + h, z + k * dz); m.rotation.y = a; }; osa(0, .44, .07, .46, 0x8a5a2e); osa(-.25, .8, .34, .06, 0x8a5a2e); osa(0, .2, .4, .08, 0x33363a); K.ring(x, z, .4, y - 1, y + .5); K.iste(x, z, a, { h: .47, y }); };
      pink(2, 2.4, 0); pink(-3.6, -3, -H2); pink(7.6, -3, H2); pink(-14, -5.7, 0); pink(-14, 5.7, PI); pink(23.5, -7, 0);
      const silt = K.tex(512, 160, g => { g.fillStyle = '#1f4a6a'; g.fillRect(0, 0, 512, 160); g.strokeStyle = '#f2eee0'; g.lineWidth = 6; g.strokeRect(8, 8, 496, 144); g.fillStyle = '#f2eee0'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `60px ${FNT}`; g.fillText('PEETRI PLATS', 256, 55, 470); g.font = `40px ${FNT}`; g.fillText('ПЕТРОВСКАЯ ПЛОЩАДЬ', 256, 117, 470); });
      { const x = -10, z = -1, y = Y(x, z); for (const e of [-1.45, 1.45]) B(x + e - .06, y - .2, z - .06, x + e + .06, y + 2.5, z + .06, 0x33363a, true); for (const [d, a] of [[.07, 0], [-.07, PI]]) K.mesh(new T.PlaneGeometry(3.2, 1), silt, x, y + 2.05, z + d).rotation.y = a; }
      const JX = 13, JZ = -5, jy = Y(JX, JZ);
      B(JX - 1.3, jy - .1, JZ - 1.1, JX + 1.3, jy + 1.05, JZ + 1.1, 0xf2eee0, true); B(JX - 1.4, jy + 1.05, JZ - 1.2, JX + 1.4, jy + 1.13, JZ + 1.2, 0x8a5a2e);
      for (const e of [-1.25, 1.25]) for (const f of [-1.05, 1.05]) B(JX + e - .04, jy + 1.1, JZ + f - .04, JX + e + .04, jy + 2.5, JZ + f + .04, 0x9aa0a6);
      for (let i = 0; i < 6; i++) B(JX - 1.65 + i * .55, jy + 2.5, JZ - 1.45, JX - 1.1 + i * .55, jy + 2.66, JZ + 1.45, i % 2 ? 0xf2eee0 : 0xd84050);
      cyl(.02, .22, .5, 8, 0xd8a050, JX, jy + 2.66, JZ); K.mesh(new T.SphereGeometry(.26, 8, 6), c(0xf4a8c0), JX, jy + 3.35, JZ);
      const jaa = K.inimene({ x: JX - .5, z: JZ, y: jy, a: 0, pose: 'tootab', nimi: 'jäätisemüüja Lena', jutt: ['мороженое, jäätis', 'vanilli v šokolaadi', 'talvel ka', 'ära tuvidele anna'], look: { age: 34, woman: true, hair: 0x6a3a1a, top: 0xd84050, skin: 0xecc4a4 } });
      K.tegu({ id: 'jaatis', x: JX, z: JZ + 2, y: jy, r: 1.4, label: 'Osta jäätis 2 €', fn() { const g = G(), s = K.o; if (!g.maksa(2)) return g.say(jaa, 'kaks eurot, kullake'); g.fx('gulp'); g.say(g.P, K.pick(['aju jäätus', 'tilgub varbale', 'maitseb nagu suvi']), 2.4); s.jaa = (s.jaa || 0) + 1; if (s.jaa == 1) g.add(20, 'limpsisid Peetri platsil'); } });
      const tuvid = []; for (let i = 0; i < 9; i++) { const g = new T.Group(), x = 6 + Math.sin(i * 2.4) * (1 + i * .25), z = 5 + Math.cos(i * 2.4) * (.6 + i * .18); const keha = new T.Mesh(new T.SphereGeometry(.14, 6, 4), c(0x7a828c)); keha.scale.set(.8, .8, 1.3); keha.position.y = .14; const pea = new T.Mesh(new T.SphereGeometry(.07, 5, 4), c(0x565e6c)); pea.position.set(0, .28, .14); g.add(keha, pea); g.position.set(x, Y(x, z) + .07, z); g.rotation.y = i * 1.7; K.g.add(K.lahti(g)); tuvid.push({ g, y: g.position.y }); }
      let lend = 0, aeg = 0;
      K.tick((dt, t) => { aeg = t; for (let i = 0; i < tilk.length; i++) { const k = (t * .7 + i / 24 * 3) % 1, a = i * PI / 4, r = .15 + k * 1.9; tilk[i].position.set(FX + Math.sin(a) * r, fy + 2.5 + k * 1.6 - k * k * 3.6, FZ + Math.cos(a) * r); }
        if (lend > 0) lend = Math.max(0, lend - dt); const h = Math.sin(Math.min(1, lend / 3) * PI); for (let i = 0; i < tuvid.length; i++) tuvid[i].g.position.y = tuvid[i].y + h * (1.6 + i % 3 * .7) + (lend ? 0 : Math.max(0, Math.sin(t * 3 + i * 2)) * .03); });
      const sy = Y(6, 7.5);
      K.tegu({ id: 'tuvid', x: 6, z: 7, y: sy, r: 2.4, label: 'Hirmuta tuvisid', fn() { const g = G(), s = K.o; lend = 3; g.fx('clank'); g.say(g.P, K.pick(['KŠŠ', 'need olid minu krõpsud', 'tulevad kohe tagasi']), 2.2); if (!s.tuvi) { s.tuvi = 1; g.add(15, 'ajasid tuvid lendu'); } } });
      K.tegu({ id: 'munt', x: FX - 4.4, z: FZ + 1.5, y: fy, r: 1.3, label: 'Viska münt 1 €', fn() { const g = G(), s = K.o; if (!g.maksa(1)) return g.toast('münti pole', 'bad'); g.fx('splash'); g.say(g.P, K.pick(['soovin head pohmakat', 'soovin, et opel käivituks', 'ei ütle, muidu ei täitu']), 2.6); s.munt = (s.munt || 0) + 1; if (s.munt == 3) g.add(25, 'purskkaev võlgneb sulle'); } });
      K.tegu({ id: 'nimi', x: -10, z: .6, y: Y(-10, 0), r: 1.4, label: 'Loe silti', fn() { G().say(G().P, K.pick(['kaks keelt, üks plats', 'lai plats, väike mees', 'siin mahuks palli mängida']), 2.6); } });
      const taat = K.inimene({ x: -3, z: 7, y: Y(-3, 7), a: 1.9, pose: 'seisab', nimi: 'onu Kolja', jutt: ['tuuline plats, jah', 'linnus on sealpool', 'ma toidan tuvisid iga päev', 'здравствуй, poisid', 'jäätis on seal'], look: { age: 71, hair: 0xd0ccc4, top: 0x5a5248, skin: 0xe2ae8a } });
      K.inimene({ x: 2, z: 2.4, y: Y(2, 2.4), a: 0, pose: 'istub', nimi: 'Alina', jutt: ['ootan sõbrannat', 'purskkaev pritsib', 'vaata ette, tuvi'], look: { age: 20, woman: true, hair: 0x1a1210, top: 0x2a7a6a, skin: 0xf0c8a8 } });
      K.tegu({ id: 'leib', x: -2, z: 7.6, y: Y(-2, 7.6), r: 1.3, label: 'Küsi tuvileiba', fn() { G().say(taat, K.pick(['mul endal ka vähe', 'võta koorik, anna neile', 'nad tunnevad mind']), 2.6); lend = Math.max(lend, .5); } });
    }
  });
}
