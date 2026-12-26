// Tapa museum in its square two-storey house on 1. Mai puiestee: the railway town and its sausage; a stationmaster's cap to try, a signal lamp, levers, a ticket window. Frame: the front door, +z out to the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xd8c49c, VA = 0xf4f0e4, PRUUN = 0x6a4228, MUST = 0x222224;
  const abi = K => { const c = K.mat, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s);
    const aken = (x, z, a, y, w = 1.1, h = 1.5) => { const s = Math.round(Math.sin(a)), k = Math.round(Math.cos(a)), kast = (u, v0, v1, d0, d1, col) => { const X = [x - u * k + d0 * s, x + u * k + d1 * s], Z = [z + u * s + d0 * k, z - u * s + d1 * k]; B(Math.min(...X), v0, Math.min(...Z), Math.max(...X), v1, Math.max(...Z), col); }; kast(w / 2 + .1, y - .1, y + h + .12, 0, .03, VA); kast(w / 2, y, y + h, .03, .05, 0x3a5266); kast(.03, y, y + h, .05, .07, VA); kast(w / 2 + .16, y - .14, y - .06, 0, .1, VA); };
    return { c, B, aken }; };
  const silt = K => K.tex(512, 256, g => { ['TAPA MUUSEUM', 'RAUDTEELINN', 'PILETIKASSA', 'VORSTILINN TAPA'].forEach((t, i) => { g.fillStyle = ['#e8e0c8', '#20366a', '#3a2418', '#7a2a24'][i]; g.fillRect(0, i * 64, 512, 64); g.fillStyle = i ? '#f4f0e2' : '#20262c'; g.font = 'bold 40px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, i * 64 + 34, 490); }); });
  const pilt = (K, m, i, x, y, z, w, h, a = 0) => { const g = new T.PlaneGeometry(w, h), uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (3 - i + uv.getY(k)) / 4); K.mesh(g, m, x, y, z).rotation.y = a; };
  Koht({
    id: 'tapa_muuseum', nimi: 'Tapa muuseum', x: 69512.2, z: 17270.9, a: .227, r: 20, kaugus: 250, etak: [532723], takso: [69516, 17280, 1.8],
    valis(K) {
      const { c, B, aken } = abi(K), M = silt(K);
      B(-4.75, -1.5, -10.1, 4.95, 6.6, 0, SEIN); K.takista(-4.75, -2, -10.1, 4.95, 8, 0); B(-4.83, -1.5, -10.18, 5.03, .4, .06, 0x8a877e); B(-4.83, 3.3, -10.18, 5.03, 3.5, .06, VA);
      // hipped roof
      { const y = 6.6, x0 = -5.2, x1 = 5.4, z0 = -10.55, z1 = .45, a = [-1, y + 2.4, -5.05], b = [1.2, y + 2.4, -5.05], p = []; for (const q of [[x0, y, z1], [x1, y, z1], b, [x0, y, z1], b, a, [x1, y, z0], [x0, y, z0], a, [x1, y, z0], a, b, [x1, y, z1], [x1, y, z0], b, [x0, y, z0], [x0, y, z1], a]) p.push(...q);
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(p.length / 3 * 2, 2)); g.computeVertexNormals(); K.mesh(g, c(0x6a6e74)); B(x0, y - .12, z0, x1, y, z1, VA); }
      B(1.6, 7, -7.6, 2.3, 9.6, -6.9, 0x9a5a44);
      for (const x of [-3.4, 3.4]) aken(x, 0, 0, 1.1); for (const x of [-3.4, -1.1, 1.1, 3.4]) { aken(x, 0, 0, 4.3); aken(x, -10.1, PI, 4.3); aken(x, -10.1, PI, 1.1); }
      for (const z of [-2, -5, -8]) for (const y of [1.1, 4.3]) { aken(-4.75, z, -H2, y); aken(4.95, z, H2, y); }
      B(-.95, 0, 0, .95, 2.65, .04, VA); B(-.75, 0, .04, .75, 2.45, .07, PRUUN); B(.45, 1.05, .07, .52, 1.2, .12, 0xc8a23c); B(-1.2, 2.8, 0, 1.2, 2.92, .9, 0x6a6e74);
      pilt(K, M, 0, 0, 3.05, .1, 3.4, .42);
      const W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, ay = maa(0, 2.4);
      B(-1.2, -.8, 0, 1.2, .02, 1, 0x8a877e); K.pind(-1.2, -.1, 1.2, 1, .02); K.pind(-1.2, 1, 1.2, 2.2, (x, z) => ay + (.02 - ay) * Math.max(0, Math.min(1, (2.2 - z) / 1.2)));
      K.uks(0, .1, 0, { to: 'tuba', label: 'Mine muuseumi', w: 1.5 });
    },
    sees: {
      tuba: {
        h: 3.2, tee(K) {
          const { c, B, aken } = abi(K), M = silt(K), o = K.o, G = () => K.G, X0 = -4.5, X1 = 4.7, Z0 = -9.85, Z1 = -.2, heli = n => G().varu?.helid?.mangi(n, G().P.p.x, G().P.p.z, .8);
          K.pind(X0, Z0, X1, Z1, 0);
          B(X0, -.2, Z0, X1, 0, Z1, 0x8a6440); for (let x = X0 + .6; x < X1; x += .6) B(x, 0, Z0, x + .025, .006, Z1, 0x5a3e28); B(X0, 3.2, Z0, X1, 3.35, Z1, 0xf2eedc);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) { B(x0, 0, z0, x1, 1.1, z1, 0x4a5a6a, true); B(x0, 1.1, z0, x1, 3.2, z1, 0xe4dcc0, true); }
          B(-.75, 0, Z1 - .04, .75, 2.45, Z1, PRUUN); for (const z of [-2.6, -6.6]) { aken(X0, z, H2, 1.1); aken(X1, z, -H2, 1.1); }
          K.uks(0, Z1 - .08, PI, { to: null, label: 'Mine välja', w: 1.5 });
          B(-.3, 3.1, -5.3, .3, 3.2, -4.7, c(0xfff6e0, { emissive: 0xfff0d0 })); K.valgus(0, 2.7, -5, 0xffe8c0, 8, 12);
          pilt(K, M, 1, 0, 2.8, Z0 + .05, 2.8, .35);
          // the cap on its hook and a mirror
          B(-2.9, 1.2, Z0, -2.3, 1.26, Z0 + .4, PRUUN); const myts = [K.mesh(new T.CylinderGeometry(.22, .19, .13, 12), c(0x20366a), -2.6, 1.37, Z0 + .22), K.mesh(new T.CylinderGeometry(.195, .195, .04, 12), c(0xb8302a), -2.6, 1.32, Z0 + .22), K.mesh(new T.BoxGeometry(.24, .025, .14), c(MUST), -2.6, 1.3, Z0 + .42)]; for (const m of myts) K.lahti(m);
          B(-3.9, .8, Z0, -3.2, 2.2, Z0 + .05, 0xc8a23c); B(-3.83, .87, Z0 + .05, -3.27, 2.13, Z0 + .06, 0xaac4d4);
          K.tegu({ id: 'myts', x: -2.8, z: Z0 + 1.2, r: 1.2, label: 'Proovi jaamaülema mütsi', fn() { const g = G(), n = o.myts = (o.myts || 0) + 1; heli('sammud'); g.say(g.P, K.pick(['RONG NUMBER KOLM, VÄLJU', 'peegel ütleb: ülemus', 'müts on suur, mina suurem', 'keegi ei kuula ikka']), 2.8); if (n == 1) g.add(50, 'olid minuti jaamaülem'); } });
          // signal lamp that changes colour
          B(1.9, 0, Z0 + .1, 2.1, 1.3, Z0 + .3, MUST, true); B(1.75, 1.3, Z0 + .05, 2.25, 1.9, Z0 + .4, MUST);
          const tuli = [0x30c050, 0xe0c030, 0xd83028].map(v => { const m = K.lahti(K.mesh(new T.CircleGeometry(.14, 12), c(v, { emissive: v }), 2, 1.6, Z0 + .41)); m.visible = false; return m; }); let n = o.tuli || 0; tuli[n % 3].visible = true;
          K.tegu({ id: 'latern', x: 2, z: Z0 + 1.2, r: 1.1, label: 'Keera signaallaternat', fn() { const g = G(); tuli[n % 3].visible = false; o.tuli = ++n; tuli[n % 3].visible = true; heli('klirin'); g.say(g.P, ['roheline, anna minna', 'kollane, mõtle järele', 'punane. STOI'][n % 3], 2.4); if (n == 3) g.add(30, 'keerasid signaali ringi'); } });
          // ticket window
          B(2.6, 0, -3.6, 4.7, 1.05, -3.3, PRUUN, true); B(2.55, 1.05, -3.65, 4.7, 1.12, -3.25, 0x8a6440); for (const x of [2.6, 3.6, 4.6]) B(x, 1.1, -3.5, x + .08, 2.2, -3.4, PRUUN); B(2.6, 2.2, -3.55, 4.7, 2.3, -3.35, PRUUN); K.takista(2.6, 0, -3.6, 4.7, 2, -3.3);
          pilt(K, M, 2, 3.65, 2.5, -3.33, 1.6, .2);
          const muuja = K.inimene({ x: 3.7, z: -4.4, a: 0, pose: 'seisab', nimi: 'Helju', look: { age: 66, female: 1, hair: 0xc8c8c8, glasses: 1, top: 0x7a2a3a }, jutt: ['pilet muuseumi on naeratus', 'Tapa: rööpad neljas suunas', 'mütsi tohib proovida', 'vorst on näitus, ära söö'] });
          K.tegu({ id: 'pilet', x: 3.7, z: -2.4, r: 1.1, label: 'Küsi vana piletit', fn() { const g = G(); g.say(muuja, K.pick(['papist pilet, auk sees', 'Narva poole, kolmas klass', 'see aegus enne sind']), 2.8); if (!o.pilet) { o.pilet = 1; g.add(20, 'said papist pileti'); } } });
          // the sausage case
          B(-4.4, 0, -5.6, -3.5, .9, -3.6, PRUUN, true); for (let i = 0; i < 4; i++) K.mesh(new T.CylinderGeometry(.08, .08, .55, 8), c(0xa84a32), -3.95, .99, -5.2 + i * .45).rotation.z = H2;
          pilt(K, M, 3, X0 + .05, 2.6, -4.6, 2.2, .28, H2);
          K.tegu({ id: 'vorst', x: -2.6, z: -4.6, r: 1.2, label: 'Nuusuta näitusevorsti', fn() { const g = G(); g.say(g.P, K.pick(['vaha. kahju', 'silt: MITTE SÜÜA', 'kõht koriseb ikka']), 2.4); } });
          // the little lever frame and a suitcase bench
          for (let i = 0; i < 3; i++) { const x = .9 + i * .45; B(x - .15, 0, -8, x + .15, .15, -7.6, 0x4a4c50, true); const h = K.lahti(K.mesh(new T.BoxGeometry(.07, 1.1, .07), c([0xb8302a, 0x20366a, MUST][i]), x, .65, -7.8)); h.rotation.x = .3; if (!i) K.tegu({ id: 'hoob', x: 1.35, z: -6.8, r: 1.1, label: 'Tõmba pöörangut', fn() { const g = G(); h.rotation.x = -h.rotation.x; heli('klirin'); g.say(g.P, K.pick(['KLÕNKS', 'kuskil muutis rong meelt', 'käed said õliseks']), 2.4); } }); }
          B(4, 0, -8, 4.6, .46, -6.4, 0x7a5430, true); B(4.55, .46, -8, 4.7, 1, -6.4, 0x6a4228); K.iste(4.3, -7.2, -H2, { h: .48 });
        }
      }
    }
  });
}
