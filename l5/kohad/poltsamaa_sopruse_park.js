// Sõpruse park of Põltsamaa beside the Tallinn-Tartu road: the song stage with its benches, the village swing, the granite pillars of "Tee Olümposele", the ploughing Kalevipoeg and young oaks. Frame: the middle of the lawn, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PUIT = 0xa8763c, TUME = 0x5a4028, VA = 0xeeeade, KIVI = 0x8a8a88, PRONKS = 0x6a5a34, ROH = 0x4f7a38, KRUUS = 0xbcae90;
  Koht({
    id: 'poltsamaa_sopruse_park', nimi: 'Põltsamaa Sõpruse park', x: 73280, z: 83680, a: 0, r: 40, kaugus: 400, etak: [], takso: [73285, 83655, 2.1],
    valis(K) {
      const G = () => K.G, o = K.o, maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s);
      const silt = (t, w, h, x, y, z, a, bg, fg) => { const q = K.silt(t, w, h, { bg, fg }); q.position.set(x, y, z); q.rotation.y = a; };
      const tegu = (id, x, z, label, fn, y = maa(x, z), r = 1.3) => K.tegu({ id, x, z, y, r, label, fn });
      const utle = (l, t = 2.5) => { const g = G(); g.say(g.P, K.pick(l), t); };
      for (let z = -12; z < 24; z += 1.5) { const y = maa(0, z); B(-1.2, y - .3, z, 1.2, y + .03, z + 1.5, KRUUS); }
      const sy = Math.max(maa(-8, 20), maa(8, 20), maa(0, 16)) + .7;
      B(-8, sy - 1.6, 17, 8, sy, 24, PUIT); K.pind(-8, 17, 8, 24, sy);
      { const y = maa(0, 15.4), n = 4, d = .4; for (let i = 0; i < n; i++) B(-2.5, y - .5, 17 - (n - i) * d, 2.5, y + (sy - y) * (i + 1) / (n + 1), 17 - (n - i - 1) * d, KIVI); K.pind(-2.5, 17 - n * d - .3, 2.5, 17, (x, z) => y + (sy - y) * Math.max(0, Math.min(1, (z - 17 + n * d + .3) / (n * d + .3)))); }
      B(-8, sy, 23.6, 8, sy + 3.6, 24, VA, true); for (const s of [-1, 1]) B(s * 8 - .2, sy, 20, s * 8 + .2, sy + 3.6, 24, VA, true);
      for (const [z0, z1, y] of [[22, 24.4, 3.6], [19.6, 22, 4.1], [17.2, 19.6, 4.6]]) B(-8.6, sy + y, z0, 8.6, sy + y + .25, z1, 0x6a3a2c);
      for (const x of [-8, 8]) B(x - .12, sy, 17.4, x + .12, sy + 4.6, 17.65, VA, true);
      silt('PÕLTSAMAA LAULULAVA', 8, .7, 0, sy + 2.8, 23.57, PI, '#eeeade', '#3a2a18');
      tegu('laula', 0, 19, 'Laula laval', () => { const g = G(), n = o.laul = (o.laul || 0) + 1; g.fx('cheer'); g.say(g.P, ['MU ISAMAA ON MINU ARM', 'teine salm läks meelest', 'LA LA LA ROOSILINN'][(n - 1) % 3], 2.8); g.cheer?.(g.P); if (n == 1) g.add(60, 'andsid laululaval kontserdi'); }, sy);
      for (const z of [8, 11, 14]) for (const x of [-4.5, 4.5]) { const y = maa(x, z); B(x - 2.4, y + .4, z - .22, x + 2.4, y + .48, z + .22, PUIT); for (const e of [-2.2, 2.1]) B(x + e, y - .3, z - .18, x + e + .12, y + .4, z + .18, TUME); K.takista(x - 2.4, y, z - .22, x + 2.4, y + .45, z + .22); K.iste(x, z, 0, { h: .48, y }); }
      const taat = K.inimene({ x: 6, z: 11, y: maa(6, 11), a: 0, pose: 'istub', nimi: 'taat Elmar', look: { age: 81, hair: 0xe0e0e0, top: 0x5a5a4a, stache: true }, jutt: ['ootan laulupidu. juunist saati', 'see tamm oli mu põlve kõrgune', 'koor oli suurem kui linn', 'aplodeeri ikka, viisakas on'] });
      tegu('elmar', 7.8, 9.8, 'Küsi laulupeost', () => G().say(taat, K.pick(['siis sadas. kõik laulsid ikka', 'mina hoidsin noote tagurpidi']), 2.6), maa(7.8, 9.8), 1.2);
      { const x = -13, z = 4, y = maa(x, z); for (const q of [-1.8, 1.8]) for (const s of [-1, 1]) { const m = K.mesh(new T.CylinderGeometry(.1, .12, 4.2, 6), K.mat(TUME), x + q, y + 1.9, z + s * .65); m.rotation.x = -s * .3; } B(x - 2, y + 3.85, z - .1, x + 2, y + 4.05, z + .1, TUME); for (const q of [-1.8, 1.8]) K.takista(x + q - .15, y, z - 1.3, x + q + .15, y + 2, z + 1.3);
        const kiik = K.lahti(new T.Group()); kiik.position.set(x, y + 3.9, z); K.g.add(kiik); for (const q of [-1.1, 1.1]) for (const s of [-.4, .4]) K.mesh(new T.BoxGeometry(.07, 3.3, .07), K.mat(PUIT), q, -1.65, s, kiik); K.mesh(new T.BoxGeometry(2.5, .1, 1), K.mat(PUIT), 0, -3.3, 0, kiik);
        let hoog = 0, f = 0; tegu('kiik', x, z + 2.2, 'Anna kiigele hoogu', () => { const g = G(); hoog = Math.min(1.1, hoog + .35); g.fx('clank'); utle(hoog > .9 ? ['ÜLE VÕLLI EI LÄHE', 'süda läks halvaks', 'EMAAA'] : ['veel hoogu', 'kiik kriuksub', 'läheb küll']); if (hoog > .9 && !o.kiik) { o.kiik = 1; g.add(50, 'kiikusid üle latva'); } });
        K.tick(dt => { if (hoog <= 0) return; f += dt * 2.2; hoog = Math.max(0, hoog - dt * .07); kiik.rotation.x = Math.sin(f) * hoog; }); }
      for (let i = 0; i < 5; i++) { const x = 11 + i * 1.3, z = -2 - i * .5, y = maa(x, z), k = 1.6 + i * .7; B(x - .35, y - .3, z - .35, x + .35, y + k, z + .35, KIVI, true); for (let j = .6; j < k - .2; j += .55) B(x - .37, y + j, z - .37, x + .37, y + j + .16, z + .37, PRONKS); }
      { const y = maa(12, 1); B(11.2, y - .2, .6, 13.8, y + .7, 1, KIVI, true); silt('TEE OLÜMPOSELE', 2.4, .4, 12.5, y + .42, 1.02, 0, '#6a5a34', '#f0e8c8'); }
      tegu('olymp', 12.5, 2.4, 'Uuri sambaid', () => { utle(['nimed lähevad ülespoole', 'minu nime pole. veel', 'õlle tõstmine pole ala']); if (!o.ol) { o.ol = 1; G().add(30, 'vaatasid teed Olümposele'); } });
      { const x = -11, z = -8, y = maa(x, z), S = K.mat(PRONKS); B(x - 2.6, y - .3, z - 1, x + 2.6, y + .35, z + 1, KIVI, true);
        const b = (w, h, d, px, py, pz, rz = 0) => { K.mesh(new T.BoxGeometry(w, h, d), S, x + px, y + py, z + pz).rotation.z = rz; };
        for (const s of [-.2, .2]) b(.3, 1.2, .3, -.6 + s, .9, s, -s); b(.7, 1.1, .5, -.5, 1.95, 0, -.3); K.mesh(K.sph(.27), S, x - .2, y + 2.75, z); for (const s of [-.35, .35]) b(.2, 1, .2, .05, 1.85, s, 1); b(1.7, .12, .14, 1, 1.15, 0, -.25); b(.5, .6, .1, 1.9, .65, 0, .6);
        silt('KALEVIPOEG KÜNNAB', 2, .3, x, y + .16, z + 1.02, 0, '#8a8a88', '#202020'); K.takista(x - 1.4, y, z - .6, x + 2.2, y + 2.4, z + .6);
        tegu('kalev', x, z + 2, 'Aita künda', () => { const g = G(); g.fx('hit'); utle(['ta ei lase sahka käest', 'künd on kõver nagu minu', 'hobune läks lõunale']); if (!o.ka) { o.ka = 1; g.add(20, 'aitasid Kalevipojal künda'); } }); }
      for (const [x, z, k] of [[-18, -4, 1], [-19, 12, 1.2], [-12, 16, .9], [17, 8, 1.1], [15, 18, 1], [8, -12, .8], [-5, -14, 1.1], [19, -10, .9], [-20, -14, 1]]) { const y = maa(x, z); K.mesh(new T.CylinderGeometry(.14 * k, .2 * k, 2.2 * k, 6), K.mat(0x5a4632), x, y + 1.1 * k, z); K.mesh(K.sph(1.5 * k), K.mat(ROH), x, y + 2.9 * k, z); K.mesh(K.sph(1 * k), K.mat(0x5f8a42), x + .7 * k, y + 3.6 * k, z + .3); K.ring(x, z, .22 * k, y - .3, y + 2); }
      tegu('tamm', -17, -4, 'Kallista tamme', () => utle(['keegi tähtis istutas', 'tamm ei kallistanud vastu', 'koor jäi põske kinni']), maa(-17, -4));
      { const y = maa(3, -10); for (const x of [2, 4]) B(x - .06, y - .3, -10.06, x + .06, y + 2, -9.94, TUME, true); silt('SÕPRUSE PARK', 2.6, .6, 3, y + 1.7, -10, PI, '#3a5a2a', '#f0ead8'); silt('SÕPRUSE PARK', 2.6, .6, 3, y + 1.7, -9.93, 0, '#3a5a2a', '#f0ead8'); }
    }
  });
}
