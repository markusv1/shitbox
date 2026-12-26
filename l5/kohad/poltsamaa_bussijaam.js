// Põltsamaa bus station: the platform beside Jõgeva road with a waiting shelter, timetable, kiosk hatch and the bus that stands there. Frame: the platform, +z to the road.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const HALL = 0x9aa0a6, TUME = 0x2e3236, KOLL = 0xf2c12e, PUIT = 0xa8763c, VA = 0xeeeee8, SIN = 0x1f5ea8, PUN = 0xb8362c;
  Koht({
    id: 'poltsamaa_bussijaam', nimi: 'Põltsamaa bussijaam', x: 73000, z: 84632, a: -2.28, r: 24, kaugus: 350, etak: [], takso: [72991, 84624, -0.71],
    valis(K) {
      const G = () => K.G, o = K.o, maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s);
      const silt = (t, w, h, x, y, z, a, bg, fg) => { const q = K.silt(t, w, h, { bg, fg }); q.position.set(x, y, z); q.rotation.y = a; };
      const h = Math.max(maa(-10, 0), maa(10, 0), maa(0, 5)) + .06;
      B(-11, h - .8, -4, 11, h, 5.5, 0x97948c); K.pind(-11, -4, 11, 5.5, h); B(-11, h, 5.2, 11, h + .012, 5.45, KOLL); for (let x = -10; x < 11; x += 2) B(x, h, -4, x + .03, h + .006, 5.2, 0x7d7a74);
      for (const x of [-7.6, -5, -2.4]) B(x - .06, h, -2.6, x + .06, h + 2.6, -2.48, HALL, true);
      B(-7.9, h + 2.6, -2.9, -2.1, h + 2.78, -.2, TUME); K.mesh(new T.BoxGeometry(5.2, 1.6, .05), K.mat(0x9fc4d8, { transparent: true, opacity: .35 }), -5, h + 1.35, -2.54); K.takista(-7.6, h, -2.6, -2.4, h + 2.2, -2.5);
      silt('PÕLTSAMAA', 4.4, .55, -5, h + 3.05, -.22, 0, '#1f5ea8', '#ffffff');
      for (const x of [-6.4, -3.6]) { B(x - 1, h + .4, -2.2, x + 1, h + .48, -1.7, PUIT); for (const e of [-.9, .8]) B(x + e, h, -2.15, x + e + .1, h + .4, -1.75, TUME); K.takista(x - 1, h, -2.2, x + 1, h + .46, -1.7); K.iste(x - .5, -1.95, 0, { h: .48, y: h }); }
      const mamm = K.inimene({ x: -3.1, z: -1.95, y: h, pose: 'istub', nimi: 'mamma Virve', look: { age: 74, female: 1, hair: 0xd8d4cc, top: 0x5a6a8a }, jutt: ['buss on kohe. ütlesid hommikul', 'kurgid on kotis, ära istu', 'poolel teel on kõige pikem ootus', 'Tartus on kõik kallim'] });
      K.tegu({ id: 'mamm', x: -3.1, z: -.6, y: h, r: 1.1, label: 'Küsi küpsist', fn() { const g = G(); if (o.kups) return g.say(mamm, 'üks nägu, üks küpsis', 2.2); o.kups = 1; g.fx('gulp'); g.say(mamm, 'võta. eelmisest jõulust', 2.4); g.add(20, 'said bussijaamas küpsise'); } });
      B(.5, h, -2.6, .7, h + 2.5, -2.4, TUME, true); B(-.2, h + 1.05, -2.45, 1.4, h + 2.45, -2.38, VA); silt('VÄLJUB\nTARTU  varsti\nTALLINN  kunagi\nJÕGEVA  just läks', 1.5, 1.3, .6, h + 1.75, -2.36, 0, '#f4f4ee', '#17181a');
      K.tegu({ id: 'plaan', x: .6, z: -1.3, y: h, r: 1.1, label: 'Uuri sõiduplaani', fn() { G().say(G().P, K.pick(['tärn tähendab ainult reedel', 'viimane buss läks enne esimest', 'siia on nätsuga auk tehtud', 'kõik bussid lähevad ära']), 2.6); } });
      B(3.6, h, -3.6, 6.6, h + 2.7, -1.6, 0xd8d0bc, true); B(3.4, h + 2.7, -3.8, 6.8, h + 2.9, -1.2, PUN); B(4.2, h + 1, -1.62, 6, h + 2, -1.54, 0x35424e); B(4.1, h + .92, -1.6, 6.1, h + 1, -1.3, PUIT); silt('PIRUKAD PILETID', 2.8, .4, 5.1, h + 2.35, -1.56, 0, '#f2c12e', '#202020');
      K.tegu({ id: 'pirukas', x: 5.1, z: -.5, y: h, r: 1.2, label: 'Osta pirukas luugist, 2 €', fn() { const g = G(); if (!g.maksa(2)) return g.say(g.P, 'raha pole, lõhn tasuta', 2.2); g.fx('gulp'); g.say(g.P, K.pick(['kapsas. alati kapsas', 'soe kohast, kus päike paistis', 'liha oli nimes']), 2.4); o.pir = (o.pir || 0) + 1; if (o.pir == 1) g.add(30, 'sõid jaamapiruka'); } });
      B(9.2, h, 3.9, 9.3, h + 2.6, 4, HALL, true); silt('BUSS', .8, .8, 9.25, h + 2.5, 4.04, 0, '#1f5ea8', '#ffffff'); silt('BUSS', .8, .8, 9.25, h + 2.5, 3.86, PI, '#1f5ea8', '#ffffff');
      K.tegu({ id: 'vehi', x: 9.2, z: 3, y: h, r: 1.2, label: 'Lehvita bussile', fn() { const g = G(), n = o.lv = (o.lv || 0) + 1; g.fx(n % 3 ? 'clank' : 'cheer'); g.say(g.P, ['ei näinud mind', 'see oli piimaauto', 'juht lehvitas. ja sõitis edasi'][(n - 1) % 3], 2.6); if (n == 3) g.add(30, 'lehvitasid kolm bussi ära'); } });
      const z0 = 7.4, z1 = 9.9, y = maa(0, 8.6);
      B(-5.5, y + .55, z0, 5.5, y + 3.1, z1, VA); B(-5.52, y + .55, z0 - .02, 5.52, y + 1.25, z1 + .02, SIN); B(-5.2, y + 1.6, z0 - .03, 4.3, y + 2.55, z1 + .03, 0x2c3a46); for (let x = -5.2; x < 4.4; x += 1.35) B(x, y + 1.6, z0 - .05, x + .08, y + 2.55, z1 + .05, VA);
      B(5.5, y + 1.4, z0 + .15, 5.55, y + 2.6, z1 - .15, 0x2c3a46); for (const x of [-3.8, 3.8]) for (const z of [z0 + .1, z1 - .1]) K.mesh(new T.CylinderGeometry(.55, .55, .35, 12), K.mat(0x151517), x, y + .55, z).rotation.x = H2;
      silt('TARTU v', 1.8, .38, 0, y + 2.85, z0 - .04, PI, '#101418', '#ffd23f'); K.takista(-5.5, y - .5, z0, 5.5, y + 3.1, z1);
      K.tegu({ id: 'bussilt', x: 1, z: 6.4, y: h - .06, r: 1.6, label: 'Koputa bussile', fn() { const g = G(); g.fx('hit'); g.say(g.P, K.pick(['juht magab', 'tal on lõuna. kell üheksa', 'mootor käib, juhti pole', 'seest näidati näpuga kella']), 2.6); if (!o.kop) { o.kop = 1; g.add(20, 'äratasid bussijuhi'); } } });
      K.inimene({ x: 7.4, z: 1.2, y: h, a: -.6, pose: 'seisab', nimi: 'Priit', look: { age: 33, hair: 0x6a4a2a, beard: 1, top: 0x46503a }, jutt: ['olen teel. juba kolmandat päeva', 'poolel teel on hea seista', 'Tallinn või Tartu, vahet pole'] });
      B(-9.8, h, -1.4, -9.2, h + .9, -.8, 0x3a5a3a, true); K.tegu({ id: 'urn', x: -9.5, z: .2, y: h, r: 1, label: 'Sobra prügikastis', fn() { const g = G(); g.fx('clank'); g.say(g.P, K.pick(['pilet. kehtis eile', 'tühi limpsipudel', 'keegi jättis poole piruka']), 2.4); } });
    }
  });
}
