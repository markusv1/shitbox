// Pärnu Iseseisvuse väljak: the granite balcony of the lost Endla house, where the independence manifesto was first read out (23.02.1918), quiet round it; fountain, benches and the meeting clock further off. Frame: the foot of the monument, +z its front.
{
  const T = THREE, PI = Math.PI, GR = 0x9a9896, GH = 0xb4b2ae, TUM = 0x6e6c6a;
  let PILT;
  const pilt = K => PILT ||= K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (s, y, z, c = '#f0e8d0', x = 256, w = 480) => { g.fillStyle = c; g.font = z + 'px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y, w); };
    F('#3c3a3a', 0, 0, 512, 256); t('MANIFEST', 30, 'bold 38'); t('kõigile Eestimaa rahvastele', 68, 28);
    ['Eesti rahvas ei ole aastasadade jooksul', 'kaotanud tungi iseseisvuse järele.', 'Põlvest põlve on temas kestnud', 'salajane lootus...'].forEach((s, i) => t(s, 114 + i * 30, 24)); t('Esimest korda ette loetud 23. veebruaril 1918', 238, 20, '#d8c890');
    F('#3c3a3a', 0, 256, 512, 64); t('KOHTUMISE KELL', 290, 'bold 34');
    F('#8a8c90', 0, 320, 192, 192); g.fillStyle = '#f4f0e4'; g.beginPath(); g.arc(96, 416, 86, 0, 7); g.fill(); g.strokeStyle = '#222'; g.lineWidth = 6; for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; g.beginPath(); g.moveTo(96 + Math.sin(a) * 66, 416 - Math.cos(a) * 66); g.lineTo(96 + Math.sin(a) * 78, 416 - Math.cos(a) * 78); g.stroke(); } g.beginPath(); g.moveTo(96, 416); g.lineTo(96, 352); g.moveTo(96, 416); g.lineTo(132, 438); g.stroke();
  });
  const tahvel = (K, u0, v0, u1, v1, w, h, x, y, z, a = 0) => { const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, (u0 + (u1 - u0) * uv.getX(k)) / 512, 1 - (v1 - (v1 - v0) * uv.getY(k)) / 512); const m = K.mesh(q, pilt(K), x, y, z); m.rotation.y = a; };
  Koht({
    id: 'parnu_keskvaljak', nimi: 'Iseseisvuse väljak', x: -12416.5, z: 116260.2, a: .07, r: 48, kaugus: 350, jata: true, etak: [], takso: [-12440, 116292, 1.62],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, M = c => K.mat(c), maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const kast = (x0, y0, z0, x1, y1, z1, c, solid = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), solid);
      const h = maa(0, 0);
      for (const s of [-1, 1]) { kast(s < 0 ? -3.6 : 1.1, h - .4, -.6, s < 0 ? -1.1 : 3.6, h + 5.6, .1, GR); kast(s * 3.35 - .3, h - .4, .1, s * 3.35 + .3, h + 5.6, .28, GH); }
      kast(-1.1, h + 5.0, -.6, 1.1, h + 5.6, .1, GR); kast(-1.1, h - .4, -.6, 1.1, h + 5.0, -.35, TUM);
      kast(-3.85, h + 5.6, -.75, 3.85, h + 5.95, .45, GH); kast(-2.4, h + 5.95, -.65, 2.4, h + 6.2, .3, GR);
      for (const s of [-1, 1]) kast(s * 1.2 - .13, h + 3.3, .1, s * 1.2 + .13, h + 5.0, .2, GH);
      kast(-1.35, h + 5.0, .1, 1.35, h + 5.18, .24, GH);
      for (const x of [-1.9, -.65, .65, 1.9]) { kast(x - .16, h + 2.55, .1, x + .16, h + 3.0, .65, TUM); kast(x - .16, h + 2.15, .1, x + .16, h + 2.55, .35, TUM); }
      kast(-2.35, h + 3.0, .1, 2.35, h + 3.3, 1.35, GH);
      for (let i = 0; i <= 12; i++) { const x = -2.2 + i * 4.4 / 12; K.mesh(new T.CylinderGeometry(.06, .11, .72, 6), M(GH), x, h + 3.66, 1.22); }
      for (const s of [-1, 1]) { for (const z of [.4, .72]) K.mesh(new T.CylinderGeometry(.06, .11, .72, 6), M(GH), s * 2.2, h + 3.66, z); kast(s * 2.2 - .15, h + 3.3, 1.07, s * 2.2 + .15, h + 4.14, 1.37, GR); kast(s * 2.2 - .12, h + 4.02, .1, s * 2.2 + .12, h + 4.14, 1.22, GR); }
      kast(-2.35, h + 4.02, 1.08, 2.35, h + 4.16, 1.36, GR);
      tahvel(K, 0, 0, 512, 256, 2.1, 1.05, 0, h + 1.75, -.33); tahvel(K, 0, 0, 512, 256, 1.7, .85, -2.25, h + 1.7, .13); tahvel(K, 0, 0, 512, 256, 1.7, .85, 2.25, h + 1.7, .13);
      kast(-4.4, h - .4, -1.1, 4.4, h + .1, 1.9, 0x8a8886); K.pind(-4.4, -1.1, 4.4, 1.9, h + .1);
      K.takista(-3.65, h - .5, -.65, -1.1, h + 6, .3); K.takista(1.1, h - .5, -.65, 3.65, h + 6, .3); K.takista(-1.1, h - .5, -.65, 1.1, h + 6, -.3);
      for (const [x, z] of [[-.5, .25], [.15, .35], [.6, .2], [-2.6, .55], [2.5, .5]]) for (let i = 0; i < 5; i++) K.mesh(new T.SphereGeometry(.075, 6, 4), M([0x2f62b0, 0xf4f2ea, 0x26262a, 0xf4f2ea, 0x2f62b0][i]), x + Math.sin(i * 2.4) * .11, h + .17 + (i % 2) * .04, z + Math.cos(i * 2.4) * .11);
      for (const x of [-6, 6]) { const y = maa(x, -.3); K.mesh(new T.CylinderGeometry(.05, .08, 8.4, 8), M(0xd8d8d8), x, y + 4.2, -.3); K.mesh(new T.SphereGeometry(.1, 8, 6), M(0xc9a03a), x, y + 8.45, -.3); [0x2f62b0, 0x1c1c20, 0xf4f2ea].forEach((c, i) => kast(x + .06, y + 7.9 - i * .35, -.32, x + 1.7, y + 8.25 - i * .35, -.28, c)); K.ring(x, -.3, .12, y, y + 4); }
      let vaikne = 0; K.tick(() => { if (K.raam?.pinnad) K.raam.pinnad = null; const g = G(); if (!g?.varu || !g.P) return; const p = g.P.p, [x, z] = K.linna(0, 1), v = Math.hypot(p.x - x, p.z - z) < 11 ? 1 : 0; if (v != vaikne) { vaikne = v; if (v) { g.varu.vait = 'valjak'; } else if (g.varu.vait === 'valjak') g.varu.vait = false; } });
      const tegu = (id, x, z, label, fn, r = 1.8) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      tegu('loe', 0, 2.6, 'Loe manifesti', () => { const g = G(), n = o.loe = (o.loe || 0) + 1; g.say(g.P, ['eesti rahvas ei ole aastasadade jooksul', 'kaotanud tungi iseseisvuse järele', 'siin loeti see esimest korda ette'][(n - 1) % 3], 3.4); if (n == 2) g.add(100, 'lugesid manifesti'); });
      tegu('seisa', 3, 3.2, 'Seisa hetkeks vaikselt', () => { const g = G(); g.say(g.P, '...', 3); if (!o.seis) { o.seis = 1; g.add(50, 'seisid vaikselt'); } }, 1.6);
      const px = -36.1, pz = 5.3, py = maa(px, pz);
      K.mesh(new T.CylinderGeometry(2.6, 2.75, .9, 20, 1, true), K.mat(GR, { side: T.DoubleSide }), px, py + .1, pz); const serv = K.mesh(new T.TorusGeometry(2.6, .14, 6, 24), M(GH), px, py + .55, pz); serv.rotation.x = PI / 2;
      const vesi = K.mesh(new T.CircleGeometry(2.55, 20), M(0x5a8aa8), px, py + .42, pz); vesi.rotation.x = -PI / 2;
      K.mesh(new T.CylinderGeometry(.2, .32, 1.4, 10), M(GH), px, py + .7, pz); K.mesh(new T.CylinderGeometry(.8, .3, .22, 14), M(GR), px, py + 1.45, pz);
      const juga = new T.Group(); K.g.add(juga); K.lahti(juga); juga.position.set(px, py + 1.55, pz); const vm = K.mat(0xcfe8f4, { transparent: true, opacity: .7 });
      juga.add(K.mesh(new T.ConeGeometry(.09, 1.3, 8), vm, 0, .65, 0)); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; juga.add(K.mesh(new T.SphereGeometry(.07, 6, 4), vm, Math.sin(a) * .55, .45, Math.cos(a) * .55)); juga.add(K.mesh(new T.SphereGeometry(.06, 6, 4), vm, Math.sin(a) * 1.05, -.1, Math.cos(a) * 1.05)); }
      K.tick((dt, t) => { juga.scale.y = 1 + Math.sin(t * 2.2) * .08; juga.rotation.y = t * .4; });
      K.ring(px, pz, 2.75, py - 1, py + .8);
      tegu('munt', px + 3.6, pz, 'Viska münt purskkaevu (1 €)', () => { const g = G(), n = o.munt = (o.munt || 0) + 1; if (!g.maksa?.(1)) { o.munt--; return g.say(g.P, 'pole mida visata', 2); } g.fx?.('gulp'); g.say(g.P, ['soovin et opel peaks vastu', 'soovin külma õlut', 'soovin oma eurot tagasi'][(n - 1) % 3], 2.4); if (n == 1) g.add(60, 'soovisid purskkaevu ääres'); }, 1.8);
      const pink = (x, z, a) => { const y = maa(x, z), s = Math.sin(a), c = Math.cos(a), b = (dx, dz, hw, hd, y0, y1, col) => K.kastR(x + dx * c + dz * s, z - dx * s + dz * c, a, hw, hd, y + y0, y + y1, M(col), false); b(0, 0, .85, .23, .4, .47, 0x8a6038); b(0, -.24, .85, .035, .6, .95, 0x8a6038); for (const q of [-.75, .75]) { b(q, 0, .035, .22, 0, .4, 0x26262a); b(q, -.26, .03, .025, .4, .9, 0x26262a); } K.kastR(x, z, a, .85, .26, y, y + .45, M(0x8a6038), false); K.ring(x - .5 * c, z + .5 * s, .26, y, y + .45); K.ring(x, z, .26, y, y + .45); K.ring(x + .5 * c, z - .5 * s, .26, y, y + .45); K.iste(x + s * .03, z + c * .03, a, { h: .47, y }); };
      for (const x of [-24, -20, -16]) pink(x, 14.5, PI); pink(10.5, 8, -PI / 2); pink(10.5, 2, -PI / 2);
      for (const [a, r] of [[0, 4], [PI, 4], [PI / 2, 4]]) pink(px + Math.sin(a) * r, pz + Math.cos(a) * r, a + PI);
      const kx = -26, kz = 7, ky = maa(kx, kz);
      K.mesh(new T.CylinderGeometry(.09, .14, 3.2, 8), M(0x26262a), kx, ky + 1.6, kz); kast(kx - .48, ky + 3.1, kz - .14, kx + .48, ky + 4.05, kz + .14, 0x26262a);
      for (const s of [-1, 1]) { tahvel(K, 0, 320, 192, 512, .84, .84, kx, ky + 3.58, kz + s * .15, s > 0 ? 0 : PI); tahvel(K, 0, 256, 512, 320, 1.6, .2, kx, ky + 2.85, kz + s * .11, s > 0 ? 0 : PI); }
      kast(kx - .8, ky + 2.74, kz - .09, kx + .8, ky + 2.96, kz + .09, 0x3c3a3a); K.ring(kx, kz, .18, ky, ky + 3);
      const ootaja = K.inimene({ x: kx + 1.2, z: kz + .3, y: ky, a: .5, nimi: 'ootaja Siim', pose: 'seisab', jutt: ['ta ütles kell kaks. ei öelnud mis päeval', 'kõik saavad siin kokku. peale minu omade', 'kell näitab õiget aega kaks korda päevas', 'kui näed punase mütsiga naist, ütle et läksin'], look: { top: 0x3a5a7a, hair: 0x6a4a2a, age: 31 } });
      K.inimene({ x: px + .1, z: pz - 4, y: maa(px, pz - 4), a: 0, nimi: 'tuvitädi Õie', pose: 'istub', jutt: ['tuvid on täna pirtsakad', 'vanasti oli siin teatrimaja', 'istu, aga ära saia peale'], look: { top: 0x7a5a4a, hair: 0xd8d8d8, age: 75, female: 1 } });
      tegu('oota', kx, kz + 1.6, 'Oota sõpru', () => { const g = G(); g.say(g.P, 'ootan. keegi ei tule', 2.4); g.hiljem?.(2.5, () => g.say(ootaja, K.pick(['tere tulemast klubisse', 'mina olen kolmandat tundi', 'sõbrad käisid poes, kindlasti']), 2.4)); if (!o.ootas) { o.ootas = 1; g.add(40, 'ootasid kella all'); } });
    }, tapp: []
  });
}
