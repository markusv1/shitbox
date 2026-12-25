// Vallikäär ja vallikraav: lageda taeva all kontserdilava pinkidega ja kraavi kaldal pardid, keda saab sööta. Vesi ja kaldad tulevad kaardilt. Frame: +z itta (tänava poole), lava seljaga kraavi poole.
{
  const PI = Math.PI, H2 = PI / 2, X = -13195, Z = 116352, VALGE = 0xf2efe6, PUU = 0xa8773f, TUME = 0x34302c, PUNA = 0x8a2a30;
  Koht({
    id: 'parnu_vallikraav', nimi: 'Vallikäär ja vallikraav', x: X, z: Z, a: H2, r: 55, kaugus: 420, etak: [], jata: true, takso: [-13129.5, 116352, PI],
    valis(K) {
      const T = K.T, G = () => K.G, o = K.o, M = c => K.mat(c), gy = (x, z) => { const [u, v] = K.linna(x, z); return K.G.W.ground(u, v) - K.raam.y; };
      const box = (x0, y0, z0, x1, y1, z1, c, solid = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), solid);
      const kolm = (p, c) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p.flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length * 2), 2)); g.computeVertexNormals(); K.mesh(g, M(c), 0, 0, 0); };
      // stage with a wooden back and a sloped roof; steps at the front
      const S = -3, F = 19, g0 = gy(S, 16), Y = g0 + .9;
      box(S - 6, g0 - 1, 13, S + 6, Y, F, TUME); K.pind(S - 6, 13, S + 6, F, Y); box(S - 6, Y - .06, 13, S + 6, Y, F, PUU);
      for (let i = 0; i < 3; i++) box(S - 1.5, g0 - .5, F + i * .5, S + 1.5, Y - (i + 1) * .25, F + (i + 1) * .5, PUU, true);
      for (const [a, b] of [[S - 6, S - 1.5], [S + 1.5, S + 6]]) K.takista(a, g0 - 1, F - .2, b, Y, F);
      for (let i = 0; i < 12; i++) box(S - 6 + i, Y, 13, S - 5 + i, Y + 4.4, 13.3, i % 2 ? 0xc49a5c : 0xb0854a);
      K.takista(S - 6, Y - .5, 12.9, S + 6, Y + 4, 13.35);
      for (const x of [S - 5.8, S + 5.8]) { box(x - .15, Y, 18.6, x + .15, Y + 3.8, 18.9, VALGE); K.ring(x, 18.75, .2, Y - .5, Y + 3); }
      const r = [[S - 6.6, Y + 4.8, 12.6], [S + 6.6, Y + 4.8, 12.6], [S + 6.6, Y + 3.8, 19.6], [S - 6.6, Y + 3.8, 19.6]];
      kolm([r[0], r[2], r[1], r[0], r[3], r[2], r[0], r[1], r[2], r[0], r[2], r[3]], PUNA);
      const s = K.silt('VALLIKÄÄRU LAVA', 6, .6, { bg: '#8a2a30', fg: '#fff2d0' }); s.position.set(S, Y + 3.5, 19.66);
      for (let row = 0; row < 4; row++) for (const x of [S - 3.6, S + 3.6]) { const z = 23.5 + row * 2.2, g = gy(x, z); box(x - 2.6, g + .36, z - .2, x + 2.6, g + .45, z + .2, VALGE); for (const d of [-2.3, 2.3]) box(x + d - .1, g - .4, z - .15, x + d + .1, g + .36, z + .15, TUME); K.takista(x - 2.6, g - .5, z - .2, x + 2.6, g + .44, z + .2); K.iste(x - .8, z, PI, { h: .45, y: g }); }
      const laulja = K.inimene({ x: S, z: 16.5, y: Y, a: 0, nimi: 'trubaduur Sulev', pose: 'seisab', jutt: ['publik on pardid ja sina', 'mikker töötab, mina mitte eriti', 'õhtul on siin rahvast, praegu akustika', 'viskad mündi, laulan vähem'], look: { top: 0x3a5a3a, hair: 0x6a4a2a, age: 47, glasses: 1 } });
      K.inimene({ x: S + 2.8, z: 23.5, y: gy(S + 2.8, 23.5), a: PI, nimi: 'kuulaja Taimi', pose: 'istub', jutt: ['tulin hea koha peale, kolm tundi vara', 'eile oli siin orkester', 'kass kuulas ka, läks ära'], look: { top: 0xc86a4a, female: 1, age: 59 } });
      K.tegu({ id: 'esine', x: S + 1.6, z: 17, y: Y, r: 2.6, label: 'Esine laval', fn: () => { const g = G(), n = o.esine = (o.esine || 0) + 1; g.fx?.(n % 2 ? 'accordion' : 'choir'); g.say(g.P, ['TERE PÄRNU', 'see lugu on emale', 'sõnad läksid meelest', 'ARVASIN ET OLETE ROHKEM'][(n - 1) % 4], 3); g.hiljem(3, () => g.say(laulja, K.pick(['aplaus oli tuul', 'pardid lahkusid saalist', 'peaaegu hea, peaaegu']), 2.6)); if (n == 1) g.add(90, 'esinesid Vallikäärul'); } });
      // the moat: ducks off the bank, one feeds them from dry land
      const BX = 4.5, BZ = -31.2, [wx, wz] = K.linna(4.5, -36), vesi = K.G.W.vesi?.(wx, wz), W = (vesi ?? K.raam.y - 1.5) - K.raam.y;
      const pardid = [], KODU = [[3, -36], [6.5, -35], [4.5, -38], [1.5, -39], [7.5, -38.5], [2, -34.8]];
      KODU.forEach(([x, z], i) => {
        const p = new T.Group(), m = (geo, c, px, py, pz) => { const q = new T.Mesh(geo, M(c)); q.position.set(px, py, pz); p.add(q); return q; }, roh = i % 2 == 0;
        m(new T.SphereGeometry(.22, 8, 6), roh ? 0x9a8a78 : 0x8a6a44, 0, .08, 0).scale.set(.8, .65, 1.35); m(new T.SphereGeometry(.1, 8, 6), roh ? 0x2a6a44 : 0x7a5a38, 0, .3, .24); m(new T.BoxGeometry(.08, .04, .14), 0xe8a020, 0, .28, .37); m(new T.ConeGeometry(.08, .18, 5), 0x5a4a34, 0, .14, -.3).rotation.x = -1.9;
        p.position.set(x, W, z); K.g.add(p); K.lahti(p); pardid.push({ p, x, z, f: i * 1.7 });
      });
      let nalg = 0;
      K.tick((dt, t) => { nalg = Math.max(0, nalg - dt); pardid.forEach((d, i) => { const tx = nalg ? BX + (i - 2.5) * .7 : d.x + Math.sin(t * .25 + d.f) * 1.8, tz = nalg ? -33.4 - (i % 2) * .7 : d.z + Math.cos(t * .19 + d.f * 2) * 1.5, q = d.p.position, dx = tx - q.x, dz = tz - q.z, l = Math.hypot(dx, dz); if (l > .05) { const v = Math.min(l, (nalg ? 1.6 : .5) * dt); q.x += dx / l * v; q.z += dz / l * v; d.p.rotation.y = Math.atan2(dx, dz); } q.y = W + Math.sin(t * 2 + d.f) * .02; }); });
      const bg = gy(BX, BZ);
      const s2 = K.silt('PARTE VÕIB SÖÖTA\nkraavi ära roni', 1.8, .7, { bg: '#2f5f3f' }), sg = gy(7.5, -30); s2.position.set(7.5, sg + 1.4, -30); K.mesh(K.cyl(.05, .05, 1.6, 6), M(TUME), 7.5, sg + .6, -30.05); K.ring(7.5, -30, .1, sg - 1, sg + 1.4);
      const onu = K.inimene({ x: 2.2, z: -30, y: gy(2.2, -30), a: PI, nimi: 'pardiisa Heino', pose: 'seisab', jutt: ['see pruun on Malle, ta hammustab', 'sai on otsas, nad teavad su nägu', 'ma olen neid lugenud. kuus. alati kuus', 'talvel nad küsivad raha'], look: { top: 0x4a4a6a, hair: 0xd0d0d0, age: 72 } });
      K.tegu({ id: 'pardid', x: BX, z: BZ, y: bg, r: 2.4, label: 'Sööda parte', fn: () => { const g = G(), n = o.sai = (o.sai || 0) + 1; nalg = 7; g.fx?.('splash'); const c = g.koht(K, BX, -33.5, 0, W + .2); g.puff?.(new T.Vector3(c.x, c.y + 1.2, c.z), 12, 0xe8d0a0, { sp: 1.2, up: 1.5, s: .06 }); g.say(g.P, ['prääks prääks, tulge siia', 'sina juba said', 'see oli minu võileib', 'nad on rohkem kui kuus'][(n - 1) % 4], 2.4); if (n == 1) { g.add(60, 'söötsid vallikraavi parte'); g.hiljem(2.4, () => g.say(onu, 'nüüd oled nende oma', 2.4)); } } });
    }
  });
}
