// Rakvere Keskväljak (2004, AB Kosmos): the open paved square with its big yellow lamp domes on thin legs, cobblestone mounds, the fountain of jets and the bronze boy on a bicycle listening to music; a pie cart with tables. Places from the map. Frame: the middle of the square, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KOLL = 0xf2c230, PR = 0x6a5232;
  const KUPLID = [[0, -4, 5.2], [-32, 5, 4.4], [-11, 4, 3.8], [13, -19, 4.8], [38, 9, 4.2]];
  const KUNKAD = [[-27, -1, 2.6], [6, 1, 3], [18, -13, 2.2], [32, 13, 2.4]];
  let KUPU;
  const kuppel = (K, x, z, g, h, n) => {
    KUPU ||= new T.MeshLambertMaterial({ color: KOLL, emissive: 0xf0b020, emissiveIntensity: .25, side: T.DoubleSide });
    for (const [dx, dz] of [[-.5, -.3], [.5, -.3], [0, .55]]) { const q = K.mesh(new T.CylinderGeometry(.05, .07, h, 6), K.mat(0x55585c), x + dx * .7, g + h / 2, z + dz * .7); q.rotation.set(dz * .1, 0, -dx * .1); }
    K.mesh(new T.SphereGeometry(1.7, n, 5, 0, PI * 2, 0, H2).scale(1, .6, 1), KUPU, x, g + h - .15, z);
  };

  Koht({
    id: 'rakvere_keskvaljak', nimi: 'Rakvere keskväljak', x: 92340, z: 6718, a: 0, r: 45, kaugus: 450, takso: [92307, 6753, .55],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      const ytle = (kes, q, s = 2.4) => G().say(kes, q, s), heli = n => G()?.varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8), kord = (k, p, mis) => { if (!o[k]) { o[k] = 1; G().add(p, mis); } };
      const tegu = (id, x, z, label, fn, r = 1.6, e = {}) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn, ...e });
      for (const [x, z, h] of KUPLID) { const g = maa(x, z); kuppel(K, x, z, g, h, 16); K.ring(x, z, .55, g - 1, g + h - .5); }
      // the mounds of cobbles one can walk up
      for (const [x, z, r] of KUNKAD) {
        const g = maa(x, z), H = r * .28;
        K.mesh(new T.SphereGeometry(r, 16, 4, 0, PI * 2, 0, H2).scale(1, H / r, 1), M(0x77736c), x, g - .03, z);
        for (let i = 0; i < 26; i++) { const a = i * 2.4, q = r * Math.sqrt((i + .5) / 27) * .93, y = H * Math.sqrt(1 - (q / r) ** 2); K.mesh(new T.SphereGeometry(.17, 5, 3).scale(1, .5, 1), M([0x8d877c, 0x5f5b56, 0x9a8a7a][i % 3]), x + Math.cos(a) * q, g + y - .04, z + Math.sin(a) * q); }
        K.pind(x - r, z - r, x + r, z + r, (u, v) => g + H * Math.sqrt(Math.max(0, 1 - ((u - x) ** 2 + (v - z) ** 2) / (r * r))));
      }
      tegu('kungas', 6, 1, 'Ole mäe kuningas', () => { G().cheer?.(G().P); ytle(G().P, G().pick(['MINA OLEN RAKVERE KUNINGAS', 'siit paistab apteek', 'pool meetrit kõrgemal kui teised'])); kord('kungas', 40, 'vallutasid munakivimäe'); }, 1.4);
      // the fountain: jets out of the shallow pool that is on the map
      { const fx = 26, fz = 11, g = maa(fx, fz), jaad = [];
        const vesi = new T.MeshLambertMaterial({ color: 0xbfe6f4, transparent: true, opacity: .75, emissive: 0x224450 });
        for (let i = 0; i < 9; i++) { const a = i / 8 * PI * 2, q = i == 8 ? 0 : 2.3, j = K.mesh(new T.ConeGeometry(.14, 1, 7).translate(0, .5, 0), vesi, fx + Math.cos(a) * q, g + .06, fz + Math.sin(a) * q); K.lahti(j); jaad.push(j); }
        K.tick((dt, t) => { for (let i = 0; i < 9; i++) jaad[i].scale.y = i == 8 ? 2.6 + Math.sin(t * .9) * .9 : 1 + Math.max(0, Math.sin(t * 1.4 + i * .8)) * 1.3; });
        tegu('jugad', fx, fz + 8.3, 'Lase end märjaks', () => { const g2 = G(), n = o.vesi = (o.vesi || 0) + 1; g2.fx('splash'); g2.puff(g2.P.p, 16, 0xd8f2f6, { sp: 1.6, up: 2, s: .05 }); if (g2.S) g2.S.drunk = Math.max(0, (g2.S.drunk || 0) - 8); ytle(g2.P, ['KÜLM KÜLM KÜLM', 'püksid näevad kahtlased välja', 'nüüd olen kaine. natuke'][(n - 1) % 3]); kord('vesi', 60, 'käisid linna duši all'); }, 2.2); }
      // the boy on his bicycle
      { const bx = -15.6, bz = 11.5, g = maa(bx, bz), br = M(PR), tume = M(0x3a2c1a);
        const jupp = (p, q, r, m = br) => { const a = new T.Vector3(p[0] + bx, p[1] + g, p[2] + bz), d = new T.Vector3(q[0] + bx, q[1] + g, q[2] + bz).sub(a), L = d.length(), c = K.mesh(new T.CylinderGeometry(r, r, L, 6), m, 0, 0, 0); c.position.copy(a).addScaledVector(d, .5); c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); };
        for (const x of [-.55, .55]) { K.mesh(new T.TorusGeometry(.36, .035, 5, 18), tume, bx + x, g + .39, bz); for (let i = 0; i < 4; i++) { const a = i * PI / 4; jupp([x - Math.cos(a) * .34, .39 - Math.sin(a) * .34, 0], [x + Math.cos(a) * .34, .39 + Math.sin(a) * .34, 0], .01, tume); } }
        for (const [p, q] of [[[-.55, .39, 0], [-.22, .86, 0]], [[-.22, .86, 0], [.38, .86, 0]], [[.38, .86, 0], [.05, .36, 0]], [[.05, .36, 0], [-.55, .39, 0]], [[.05, .36, 0], [-.22, .86, 0]], [[.55, .39, 0], [.36, 1.02, 0]], [[.36, 1.02, -.25], [.36, 1.02, .25]]]) jupp(p, q, .028, tume);
        jupp([-.2, .92, 0], [.02, 1.55, 0], .15); K.mesh(new T.SphereGeometry(.15, 10, 8), br, bx + .07, g + 1.82, bz); K.mesh(new T.TorusGeometry(.17, .025, 5, 12, PI), tume, bx + .07, g + 1.84, bz).rotation.y = H2; for (const s of [-1, 1]) { K.mesh(new T.SphereGeometry(.065, 7, 5), tume, bx + .07, g + 1.82, bz + s * .17); jupp([-.02, 1.45, s * .14], [.36, 1.04, s * .2], .05); jupp([-.2, .92, s * .1], [.12, .72, s * .14], .075); jupp([.12, .72, s * .14], [.05 + s * .08, .28, s * .14], .06); }
        K.takista(bx - .95, g - 1, bz - .3, bx + .95, g + 1.9, bz + .3);
        tegu('noormees', bx, bz + 1.4, 'Kuula ka raadiot', () => { const g2 = G(); heli('orel'); ytle(g2.P, g2.pick(['midagi ilusat ja aeglast', 'ma ei kuule midagi. tal on klapid', 'ilmateade: õlu']), 2.6); kord('raadio', 50, 'kuulasid koos pronkspoisiga'); }); }
      // the pie cart, two tables and their chairs
      { const x = 9, z = 9, g = maa(x, z);
        K.box(x - 1.3, g + .35, z - .7, x + 1.3, g + 1.1, z + .7, M(0xb0382a), false); K.box(x - 1.4, g + 1.1, z - .8, x + 1.4, g + 1.18, z + .8, M(0xe8e0cc), false);
        for (const a of [-1, 1]) { for (const b of [-1, 1]) { K.box(x + a * 1.25 - .04, g + 1.18, z + b * .65 - .04, x + a * 1.25 + .04, g + 2.3, z + b * .65 + .04, M(0x55585c), false); K.mesh(new T.CylinderGeometry(.3, .3, .1, 10), M(0x202024), x + a * .9, g + .3, z + b * .74).rotation.x = H2; } }
        for (let i = 0; i < 6; i++) K.box(x - 1.5 + i * .5, g + 2.3, z - .95, x - 1 + i * .5, g + 2.42, z + .95, M(i % 2 ? 0xe8e0cc : 0x2a6a4a), false);
        for (let i = 0; i < 9; i++) K.mesh(new T.SphereGeometry(.12, 7, 4).scale(1.4, .6, .8), M(0xc8903a), x - 1 + (i % 5) * .48, g + 1.26, z + (i > 4 ? .35 : .05));
        const s = K.silt('PIRUKAD JA JÄÄTIS', 2.4, .42, { bg: '#f0e6cc', fg: '#4a2010' }); s.position.set(x, g + 2.68, z + .9);
        K.takista(x - 1.4, g - 1, z - .8, x + 1.4, g + 2.4, z + .8);
        const myyja = K.inimene({ x, z: z - 1.25, y: maa(x, z - 1.25), a: 0, nimi: 'pirukatädi Sirje', pose: 'seisab', look: { female: 1, age: 55, top: 0xe8e0cc, hair: 0x8a5a2a }, jutt: ['soe pirukas, külm jäätis', 'istu enne, siis söö', 'kuplid on kollased, moos on punane', 'purskkaev on tasuta, salvrätt mitte'] });
        const osta = (h, p, mis, utle) => () => { const g2 = G(); if (!g2.maksa(h)) return ytle(myyja, 'raha enne, kallis', 2); g2.fx('gulp'); g2.varu?.elu?.soo?.(10); ytle(g2.P, utle(g2)); kord(mis, p, mis); };
        tegu('pirukas', x - .7, z + 1.5, 'Osta pirukas (2 €)', osta(2, 40, 'sõid väljaku piruka', g2 => g2.pick(['liha on täitsa olemas', 'kõrvetas suulae', 'kapsas. ma küsisin liha'])), 1.2);
        tegu('jaatis', x + .9, z + 1.5, 'Osta jäätis (1 €)', osta(1, 30, 'limpsisid jäätist', g2 => g2.pick(['ajukülmetus', 'vanilje, nagu lapsena', 'tilgub juba särgile'])), 1.2);
        for (const [tx, tz] of [[5, 13.5], [12.5, 13]]) {
          const h = maa(tx, tz); K.mesh(new T.CylinderGeometry(.55, .55, .05, 14), M(0x8a8d90), tx, h + .75, tz); K.mesh(new T.CylinderGeometry(.06, .2, .75, 8), M(0x55585c), tx, h + .37, tz); K.ring(tx, tz, .55, h - 1, h + .8);
          for (const q of [-1, 1]) { const sx = tx + q; K.box(sx - .22, h + .42, tz - .22, sx + .22, h + .48, tz + .22, M(0xf2c230), false); K.box(sx + q * .18 - .03, h + .48, tz - .22, sx + q * .18 + .03, h + .95, tz + .22, M(0xf2c230), false); K.box(sx - .04, h, tz - .04, sx + .04, h + .42, tz + .04, M(0x55585c), false); K.iste(sx, tz, -q * H2, { h: .48, y: h }); }
          tegu('soo' + tx, tx, tz, 'Söö rahulikult', () => { const g2 = G(), n = o.soo = (o.soo || 0) + 1; g2.fx('gulp'); ytle(g2.P, ['nii hea on istuda', 'keegi vaatab mu pirukat', 'tuvi tahab pool'][(n - 1) % 3]); kord('istus', 40, 'sõid istudes nagu inimene'); }, 1.6, { sc: 1, on: () => !!G().P.sc?.iste });
        } }
      // stone seats round the middle dome
      for (const [x, z, a] of [[-3.4, -4, H2], [3.4, -4, -H2], [0, -7.4, 0]]) { const g = maa(x, z), c = Math.abs(Math.sin(a)) > .5; K.box(x - (c ? .3 : 1.2), g - .3, z - (c ? 1.2 : .3), x + (c ? .3 : 1.2), g + .46, z + (c ? 1.2 : .3), M(0xb8b4aa)); K.iste(x, z, a, { h: .48, y: g }); }
      tegu('kuppel', 1.6, -2.4, 'Vaata kuplit', () => { ytle(G().P, G().pick(['nagu hiiglase lamp', 'kollane. väga kollane', 'vihma eest ei päästa', 'UFO pargib'])); kord('kuppel', 20, 'uurisid kollast kuplit'); }, 1.3);
      K.inimene({ x: -13.4, z: 13.2, y: maa(-13.4, 13.2), a: -2.4, nimi: 'Margus', pose: 'seisab', look: { age: 34, top: 0x3a5a8a, hair: 0x5a4020 }, jutt: ['poiss kuulab, ära sega', 'ma ootan bussi aastast 2004', 'kollased kuplid. siin ei eksi ära', 'lossi juurde on sinnapoole, härg ka'] });
      K.valgus(0, 4.4, -4, 0xffd060, 6, 12);
    }, tapp: []
  });
}
