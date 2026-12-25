// Võõpsu jõesadam Võhandu kaldal: a plank quay and pier, a ticket hut, a white river boat to the islands, a fisherman and nets. Frame: the river bank, +z towards the water (east), +x north.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xeeeae0, PU = 0x8a6a44, PU2 = 0x6e5234, TU = 0x34302c, SI = 0x2a5a8a, PN = 0xb83a2a;
  Koht({
    id: 'voopsu_sadam', nimi: 'Võõpsu sadam', x: 166916, z: 144832, a: H2, r: 30, kaugus: 300, etak: [], jata: true, takso: [166872, 144866, 2.0], tapp: [],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
      const silt = (s, w, h, x, y, z, ry = 0, bg = '#2a5a8a', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
      const punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
      const utle = (s, t = 2.4, who) => G().say(who || G().P, s, t);
      const vy = (x, z) => { const w = G()?.W?.vesi?.(...K.linna(x, z)); return w == null ? -.1 : w - K.g.position.y; }, vee = vy(0, 9), D = Math.max(vy(0, 3) - .22, maa(0, -1) + .06);
      const tegu = (id, x, z, label, fn, y = D, r = 1.4) => K.tegu({ id, x, z, y, r, label, fn });
      const laud = (x0, z0, x1, z1) => { K.pind(x0, z0, x1, z1, D); const l = x1 - x0 > z1 - z0, n = Math.round((l ? x1 - x0 : z1 - z0) / .5); for (let i = 0; i < n; i++) l ? kast(i % 2 ? PU : PU2, x0 + (i + .5) * (x1 - x0) / n, D - .14, (z0 + z1) / 2, (x1 - x0) / n - .02, .14, z1 - z0) : kast(i % 2 ? PU : PU2, (x0 + x1) / 2, D - .14, z0 + (i + .5) * (z1 - z0) / n, x1 - x0, .14, (z1 - z0) / n - .02); };
      const post = (x, z, h = .5) => { K.mesh(K.cyl(.11, .13, 3.4 + h, 8), M(TU), x, D + h - (3.4 + h) / 2, z); K.ring(x, z, .14, vee - 2, D + h); };
      laud(-10, -1, 10, 5); laud(-1.3, 5, 1.3, 13);
      for (let x = -10; x <= 10; x += 4) post(x, 5.05, .45); for (const z of [9, 13]) for (const x of [-1.35, 1.35]) post(x, z, .55);
      for (let z = -1.3; z > -4; z -= .6) { const h = maa(0, z), y = D + (z + 1) * .34; if (y - h < .05) break; kast(PU2, 0, y - .5, z - .1, 20, .5, .62); K.pind(-10, z - .45, 10, z + .35, y); }
      { const x = -6.5, z = -5, h = maa(x, z); kast(0xc8a878, x, h - .4, z, 3.2, 3, 2.6, true); for (const s of [-1, 1]) { const m = K.mesh(new T.BoxGeometry(3.6, .12, 1.75), M(PN), x, h + 2.98, z + s * .72); m.rotation.x = s * .5; } kast(VA, x, h + 1.1, z + 1.32, 1.4, .9, .04); kast(0x35495a, x, h + 1.18, z + 1.34, 1.2, .74, .04); kast(PU2, x, h + 1.02, z + 1.45, 1.6, .08, .3); silt('PILETID', 1.5, .34, x, h + 2.3, z + 1.34, 0, '#f4f0e2', '#2a5a8a');
        tegu('pilet', x, z + 2.1, 'Küsi piletit', () => utle(K.pick(['kassapidaja on kalal', 'sedel: tulen varsti. kuupäev 2019', 'maksa kaptenile, ütleb sedel']), 2.6), h); }
      { const x = 7, z = -4, h = maa(x, z); for (const s of [-1.3, 1.3]) { kast(TU, x + s, h - .3, z, .12, 2.9, .12); K.ring(x + s, z, .1, h - 1, h + 2.6); } silt('VÕÕPSU SADAM\nPiirissaar ja muud saared', 3.2, .9, x, h + 2.1, z + .08); silt('VÕÕPSU SADAM\nsinu auto jääb siia', 3.2, .9, x, h + 2.1, z - .08, PI);
        tegu('plaan', x, z + 1.2, 'Loe sõiduplaani', () => { utle(K.pick(['väljumine: kui kapten ärkab', 'talvel saab jääd mööda. ei soovita', 'Peipsi on kohe ümber nurga'])); punkt('plaan', 20, 'lugesid sõiduplaani'); }, h); }
      const paat = (c, L, lai, kajut) => { const q = new T.Group(), l = (col, x, y, z, W, h, d, ry = 0) => { const m = new T.Mesh(new T.BoxGeometry(W, h, d), M(col)); m.position.set(x, y, z); m.rotation.y = ry; q.add(m); };
        l(c, 0, .12, 0, lai, .24, L); for (const s of [-1, 1]) { l(c, s * lai / 2, .42, -.2, .12, .5, L - .4); l(c, s * lai / 4, .42, L / 2 - .02, .12, .5, lai * .72, -s * .9); l(TU, s * lai / 2, .7, -.2, .18, .08, L - .4); } l(c, 0, .42, -L / 2, lai + .12, .5, .12); l(PU, 0, .5, -L / 2 + .8, lai - .2, .08, .34);
        if (kajut) { l(VA, 0, .95, .5, lai - .5, 1.2, 1.8); l(0x35495a, 0, 1.15, .5, lai - .46, .45, 1.6); l(PN, 0, 1.6, .5, lai - .3, .12, 2.1); l(TU, 0, 2, .2, .26, .8, .26); }
        K.g.add(q); K.lahti(q); return q; };
      const suur = paat(VA, 7.5, 2.4, true); for (const s of [-1, 1]) { const m = silt('PEIPSI PIRET', 2.2, .3, 0, 0, 0, 0, '#eeeae0', '#2a5a8a'); m.position.set(s * 1.28, .45, -1.6); m.rotation.y = s * H2; K.lahti(m); suur.add(m); }
      suur.position.set(3, vy(3, 8.8) - .08, 8.8);
      const vaike = paat(SI, 3.4, 1.3); vaike.position.set(-2.7, vy(-2.7, 8) - .08, 8); vaike.rotation.y = .1;
      const koju = () => { suur.position.set(3, vy(3, 8.8) - .08, 8.8); suur.rotation.y = 0; };
      let soit = null;
      const kaldale = () => { const g = G(), u = soit.sc.out; if (g.P.sc === soit.sc) { g.P.sc = null; g.P.p.set(u[0], u[1] + .05, u[2]); } soit = null; koju(); };
      const samm = dt => { const g = G(), s = soit; s.t += dt; const u = Math.min(1, s.t / 24), a = u * PI * 2, x = 3 + Math.sin(a) * 9, z = 8.8 + (1 - Math.cos(a)) * 11, h = Math.atan2(Math.cos(a) * 9, Math.sin(a) * 11); const y = vy(x, z); suur.position.set(x, y - .08, z); suur.rotation.y = u < .08 ? h * u / .08 : u > .92 ? h * (1 - u) / .08 : h; const r = suur.rotation.y, q = g.koht(K, x - Math.sin(r) * 2.2, z - Math.cos(r) * 2.2, r, y + .3); Object.assign(s.sc, { x: q.x, y: q.y, z: q.z, face: q.face }); };
      tegu('soit', .7, 9, 'Sõida saartele', () => { const g = G(); if (soit || g.P.sc) return; if (!g.maksa?.(5)) return utle('viis eurot. mul pole'); soit = { t: 0, sc: { x: 0, y: 0, z: 0, face: 0, cam: [PI * .7, .35, 10], out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face], pose: (m, t) => g.sit(m, t) } }; g.P.sc = soit.sc; samm(0); g.fx?.('splash'); utle('täiskäik. peaaegu'); });
      K.tegu({ id: 'tagasi', sc: 1, x: 3, z: 9, r: 40, y: D, on: () => !!soit && G().P.sc === soit.sc, label: 'Tagasi kaile', fn: () => { kaldale(); utle('saar võib oodata'); } });
      K.tick((dt, t) => { vaike.position.y = vy(-2.7, 8) - .08 + Math.sin(t * 1.5) * .03; vaike.rotation.z = Math.sin(t) * .04; if (!soit) { suur.position.y = vy(3, 8.8) - .08 + Math.sin(t * 1.2) * .02; return; } if (G().P.sc !== soit.sc) return kaldale(); samm(dt); if (soit.t >= 24) { kaldale(); utle('saar paistis. sibulad ka'); punkt('soit', 100, 'käisid jõe pealt saari vaatamas'); } });
      const kapten = K.inimene({ x: 2.2, z: 3.4, y: D, a: PI, nimi: 'kapten Arvo', pose: 'seisab', look: { top: 0x1f2f4a, hair: 0xc8c4bc, age: 66 }, jutt: ['saartel kasvab sibul', 'jõgi viib järve, järv viib saarele', 'udu korral sõidame kuulmise järgi', 'viis eurot ja oled meremees'] });
      K.inimene({ x: -7.5, z: 4.2, y: D, a: 0, nimi: 'kalamees Vassili', pose: 'istub', look: { top: 0x4a5a34, hair: 0x8a8a80, age: 58 }, jutt: ['tss. ahven mõtleb', 'eile sain nii suure. vot nii', 'ussid on külmunud, kasutan vorsti'] });
      K.mesh(K.cyl(.015, .02, 2.6, 5), M(PU2), -7.5, D + 1.3, 5.3).rotation.x = .9;
      tegu('ong', -6.3, 4.2, 'Proovi õnge', () => { const n = o.kala = (o.kala || 0) + 1; G().fx?.('splash'); utle(['vana saabas', 'särg. suur kui näpp', 'midagi tõmbas. jõgi ise', 'AHVEN. ta vaatas mind'][(n - 1) % 4]); if (n == 4) punkt('ahven', 60, 'püüdsid Võhandust ahvena'); });
      for (const x of [5, 6.1]) { K.mesh(K.cyl(.42, .42, 1, 10), M(SI), x, D + .5, .2); K.ring(x, .2, .45, D - 1, D + 1); }
      tegu('tynn', 5.5, 1.3, 'Nuusuta tünni', () => utle(K.pick(['kilu. aastakäik kaks tuhat üheksa', 'sibul ja diisel', 'ei soovita'])));
      { kast(TU, 9, D, 2, .12, 2.4, .12, true); const r = K.mesh(new T.TorusGeometry(.36, .09, 8, 18), M(PN), 8.9, D + 1.7, 2); r.rotation.y = H2; tegu('rongas', 8.2, 2, 'Katsu päästerõngast', () => utle('Kerbile oleks kaks vaja')); }
      for (const x of [-3.5, 4]) { K.asi('rongipink', x, -.4, 0, { y: D, w: 1.8 }); K.iste(x, -.4, 0, { h: .45, y: D }); }
      tegu('hyya', 0, 12.3, 'Hüüa üle jõe', () => { utle('PRAAM SIIA', 2); G().hiljem?.(1.4, () => utle(K.pick(['pole praami, on kapten', 'ta on su selja taga, Boge', 'vastaskaldal haugatas koer']), 2.4, kapten)); });
    }
  });
}
