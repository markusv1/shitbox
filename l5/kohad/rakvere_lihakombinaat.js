// The sausage works of Rakvere at Näpi, under the made-up name Rakvorst: the low L-shaped front house before the big plant, with a giant frankfurter on the roof; a tasting shop, the sausage hall and the smoking room. Outline from the map. Frame: the middle of the front wall, +z out to the yard.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SE = 0xe4e0d6, PU = 0xb02a24, HA = 0x8a9096, TU = 0x3a3c40, KL = 0x9ab4c4, VI = 0xa8482e, H = 6.3;
  const kast = (K, c, x0, y0, z0, x1, y1, z1, kova = false) => K.box(x0, y0, z0, x1, y1, z1, typeof c == 'number' ? K.mat(c) : c, kova);
  // a sausage from its middle, lying along x, y or z
  const vorst = (K, x, y, z, L, r, telg = 'x', c = VI, kuhu) => { const g = new T.CapsuleGeometry(r, L, 2, 6); if (telg == 'x') g.rotateZ(H2); else if (telg == 'z') g.rotateX(H2); const m = K.mesh(g, K.mat(c), x, y, z); kuhu?.add(m); return m; };
  const rida = (K, x, z, y, n, dx, dz) => { for (let i = 0; i < n; i++) { const X = x + i * dx, Z = z + i * dz; vorst(K, X - .07, y - .22, Z, .34, .055, 'y'); vorst(K, X + .07, y - .22, Z, .34, .055, 'y', 0x8a3420); } };

  Koht({
    id: 'rakvere_lihakombinaat', nimi: 'Rakvere vorstivabrik', x: 94196.3, z: 4424.4, a: -.806, r: 45, kaugus: 600, etak: [279818], takso: [94161, 4440, 2.31],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const y0 = Math.min(maa(-33, 0), maa(12, 0), maa(-21, 11)) - .6;
      // walls with a red band and a grey roof edge
      for (const [x0, z0, x1, z1] of [[-33.5, -20, 12, 0], [-31, 0, -12, 11.5]]) {
        kast(K, SE, x0, y0, z0, x1, H, z1, false); K.takista(x0, y0 - 1, z0, x1, H, z1);
        kast(K, PU, x0 - .06, 4.4, z0 - .06, x1 + .06, 5.4, z1 + (z1 ? .06 : .05)); kast(K, TU, x0 - .15, H, z0 - .15, x1 + .15, H + .25, z1 + .15); kast(K, HA, x0 - .05, y0, z0 - .05, x1 + .05, .25, z1 + .04);
      }
      for (const x of [-9.5, -6.5, -3.5, 3.5, 6.5, 9.5]) { kast(K, TU, x - 1.15, .7, -.02, x + 1.15, 3, .08); kast(K, KL, x - 1.05, .8, 0, x + 1.05, 2.9, .11); kast(K, TU, x - .03, .8, 0, x + .03, 2.9, .13); }
      for (let x = -29; x < -13; x += 3) { kast(K, TU, x - .9, 1.3, 11.48, x + .9, 3.1, 11.58); kast(K, KL, x - .8, 1.4, 11.5, x + .8, 3, 11.61); }
      // the door of the shop under its awning
      kast(K, TU, -1.4, 0, -.02, 1.4, 2.85, .09); for (const q of [-1, 1]) kast(K, KL, q * .66 - .56, .1, 0, q * .66 + .56, 2.65, .12);
      for (let i = 0; i < 7; i++) kast(K, i % 2 ? 0xf0ece0 : PU, -2.45 + i * .7, 3.05, 0, -1.75 + i * .7, 3.2, 1.6);
      K.uks(0, .3, 0, { to: 'pood', label: 'Astu vorstipoodi', w: 2.4, y: maa(0, .8) });
      const silt = (t, w, h, x, y, z, a = 0) => { const s = K.silt(t, w, h, { bg: '#b02a24', fg: '#fff4d8' }); s.position.set(x, y, z); s.rotation.y = a; };
      silt('RAKVORST', 9, 1.1, 0, 4.9, .12); silt('VABRIKUPOOD', 3.4, .5, 0, 3.55, .14);
      // the giant frankfurter on two forks
      for (const x of [-3, 3]) { kast(K, 0xc8ced2, x - .1, H, -4.1, x + .1, H + 1.6, -3.9); for (const q of [-.35, 0, .35]) kast(K, 0xc8ced2, x + q - .06, H + 1.4, -4.06, x + q + .06, H + 2.3, -3.94); }
      vorst(K, 0, H + 2.5, -4, 8.4, .85); for (let i = -3; i <= 3; i++) { const m = vorst(K, i * 1.15, H + 3.33, -3.85, .7, .09, 'x', 0xf0c020); m.rotation.y = i % 2 ? .6 : -.6; }
      // chimney of the smoking room
      K.mesh(new T.CylinderGeometry(.6, .75, 6, 10), K.mat(0x9a5a44), -27, H + 3, 4); K.mesh(new T.CylinderGeometry(.68, .68, .3, 10), K.mat(TU), -27, H + 6, 4);
      const suits = []; for (let i = 0; i < 4; i++) { const m = K.mesh(new T.SphereGeometry(.6, 8, 6), K.mat(0xd8d8d4), -27, H + 7, 4); K.lahti(m); suits.push(m); }
      K.tick((dt, t) => { suits.forEach((m, i) => { const q = (t * .12 + i * .25) % 1; m.position.set(-27 + q * 3, H + 6.4 + q * 6, 4 + q); m.scale.setScalar(.3 + Math.sin(q * PI) * 1.1); }); });
      // by the door: a man dressed as a sausage and a bench
      const mees = K.inimene({ x: 4.2, z: 3, y: maa(4.2, 3), a: -.4, nimi: 'viinerimees Toomas', pose: 'seisab', look: { age: 27, top: VI, hair: 0x6a4a20 }, jutt: ['ma olen viiner. palk on viinerites', 'sees on tasuta proovimine', 'ära hammusta, ma olen inimene', 'suvel on selles kostüümis keedetud tunne'] });
      vorst(K, 4.2, maa(4.2, 3) + 1.25, 2.78, .9, .26, 'y');
      { const x = -6, z = 2.2, g = maa(x, z); kast(K, 0x8a5a2f, x - 1.1, g + .42, z - .25, x + 1.1, g + .5, z + .25); for (const q of [-.95, .85]) kast(K, TU, x + q, g - .2, z - .2, x + q + .1, g + .42, z + .2); K.takista(x - 1.1, g - 1, z - .25, x + 1.1, g + .5, z + .25); K.iste(x, z, 0, { h: .5, y: g }); }
      K.tegu({ id: 'nuusuta', x: -16, z: 14, y: maa(-16, 14), r: 3, label: 'Nuusuta õhku', fn: () => { G().say(G().P, G().pick(['lõhnab nagu jaanituli', 'kõht korises üle parkla', 'ma tahan sinepit']), 2.4); if (!o.nina) { o.nina = 1; G().add(30, 'nuusutasid vabrikut'); } } });
    },
    sees: {
      pood: { h: 4.4, valgus: { taevas: 0xfff6e8, maa: 0x9a8a7a }, tee(K) {
        const G = () => K.G, o = K.o, A = ruum(K, -11.6, -19.6, 11.7, -.3, 4.4, 0xd8d2c4, 0xf0ead8), { tegu, ytle, heli, kord } = A;
        kast(K, PU, -11.55, 2.9, -19.55, 11.65, 3.3, -19.5);
        for (let i = 0; i < 22; i++) for (let j = 0; j < 18; j++) if ((i + j) % 2) kast(K, 0xb8483a, -11.6 + i * 1.059, 0, -19.6 + j * 1.072, -10.54 + i * 1.059, .008, -18.53 + j * 1.072);
        K.uks(0, -.5, PI, { to: null, label: 'Mine välja', w: 2.4 }); kast(K, TU, -1.3, 0, -.34, 1.3, 2.7, -.3); kast(K, KL, -1.2, .1, -.36, 1.2, 2.6, -.34);
        kast(K, TU, -11.58, 0, -10.9, -11.52, 2.6, -9.1); K.uks(-11.4, -10, H2, { to: 'tsehh', label: 'Mine vorstitsehhi', w: 1.6 }); const s = K.silt('TSEHH', 1.6, .4, { bg: '#2e5a34', fg: '#ffffff' }); s.position.set(-11.5, 2.9, -10); s.rotation.y = H2;
        // the long cold counter and the wall of sausages behind it
        kast(K, SE, -7, 0, -15.6, 7, .95, -14.6, true); kast(K, PU, -7.02, .35, -14.62, 7.02, .6, -14.57); kast(K, TU, -7, .95, -15.6, 7, 1.02, -14.6);
        for (let i = 0; i < 26; i++) { const x = -6.6 + i * .52; vorst(K, x, 1.1, -15.05, .5, .07, 'z', i % 3 ? VI : 0x6a2418); }
        kast(K, TU, -8, 2.55, -19.3, 8, 2.62, -19.2); rida(K, -7.6, -19.15, 2.55, 30, .52, 0);
        const muuja = K.inimene({ x: 2, z: -16.6, a: 0, nimi: 'müüja Riina', pose: 'seisab', look: { female: 1, age: 46, top: 0xf4f4f0, hair: 0x7a2a20 }, jutt: ['viiner on värske, ma olen vana', 'sinep on tasuta, julgus mitte', 'küsi mida tahad, vastan vorst', 'keegi sõi eile 14 proovitükki. kena härrasmees'] });
        tegu('osta', -2, -13.6, 'Osta vorstikimp (3 €)', () => { const g = G(); if (!g.maksa(3)) return ytle(muuja, 'ilma rahata ainult lõhn', 2.2); g.fx('gulp'); g.varu?.elu?.soo?.(12); ytle(g.P, g.pick(['sõin kimbu kohapeal ära', 'nöör jäi ka suhu'])); kord('kimp', 60, 'ostsid Rakvorsti vorsti'); }, 1.5);
        // tasting tables with little pieces on sticks
        const MAITSED = [['Maitse viinerit', 'klassika. krõmps', 'maitses viinerit'], ['Maitse juustuviinerit', 'juust purskas silma', 'maitses juustuviinerit'], ['Maitse tšilliviinerit', 'VESI, KUS VESI ON', 'maitses tšilliviinerit']];
        MAITSED.forEach(([l, u, mis], i) => { const x = -6 + i * 6, z = -8; kast(K, 0x8a5a2f, x - .9, .85, z - .5, x + .9, .93, z + .5); kast(K, TU, x - .07, 0, z - .07, x + .07, .85, z + .07); K.takista(x - .9, 0, z - .5, x + .9, .95, z + .5); kast(K, 0xf4f4f0, x - .6, .93, z - .3, x + .6, .96, z + .3); for (let k = 0; k < 8; k++) { vorst(K, x - .42 + (k % 4) * .28, 1, z - .14 + (k > 3 ? .28 : 0), .07, .05, 'x', [VI, 0xc8903a, 0xc82818][i]); kast(K, 0xd8c090, x - .43 + (k % 4) * .28, 1, z - .15 + (k > 3 ? .28 : 0), x - .415 + (k % 4) * .28, 1.14, z - .135 + (k > 3 ? .28 : 0)); }
          tegu('maitse' + i, x, z + 1.2, l, () => { const g = G(), n = o['m' + i] = (o['m' + i] || 0) + 1; if (n > 4) return ytle(muuja, 'see pole proovimine, see on õhtusöök', 2.6); g.fx('gulp'); g.varu?.elu?.soo?.(4); ytle(g.P, u, 2); kord('p' + i, 30, mis); if (o.p0 && o.p1 && o.p2) kord('koik', 120, 'maitsesid kõik kolm läbi'); }, 1.3); });
        const memm = K.inimene({ x: 7.6, z: -7.4, a: -1.8, nimi: 'memm Aino', pose: 'seisab', look: { female: 1, age: 79, top: 0x4a6a8a, hair: 0xe0e0e0, glasses: 1 }, jutt: ['ma käin siin iga päev proovimas', 'ostnud pole ma veel midagi', 'tšilli oma ära võta, ma hoiatan', 'kodus on kass, võtan talle ka'] });
        // a corner with a tall table
        kast(K, 0x8a5a2f, 7.4, .42, -3.4, 9.4, .5, -2.9); kast(K, TU, 7.5, 0, -3.35, 7.6, .42, -2.95); kast(K, TU, 9.2, 0, -3.35, 9.3, .42, -2.95); K.takista(7.4, 0, -3.4, 9.4, .5, -2.9); K.iste(8.4, -3.15, -H2 * 2, { h: .5 });
        K.valgus(-5, 3.8, -11, 0xfff0d8, 9, 14); K.valgus(5, 3.8, -11, 0xfff0d8, 9, 14); K.valgus(0, 3, -17, 0xffe0c0, 6, 9);
      } },
      tsehh: { h: 4.6, valgus: { taevas: 0xf0f6ff, maa: 0x8a9096 }, tee(K) {
        const G = () => K.G, o = K.o, A = ruum(K, -33.2, -19.7, -11.9, -.2, 4.6, 0xdce4e6, 0x9aa0a4), { tegu, ytle, heli, kord } = A;
        kast(K, TU, -11.98, 0, -10.9, -11.92, 2.6, -9.1); K.uks(-12.1, -10, -H2, { to: 'pood', label: 'Mine poodi', w: 1.6 });
        kast(K, TU, -22.4, 0, -.26, -20.6, 2.6, -.22); K.uks(-21.5, -.4, PI, { to: 'suits', label: 'Mine suitsuruumi', w: 1.6 });
        // the machine: hopper, funnel and the sausage that comes out of it
        kast(K, 0xb8c0c6, -31.5, 0, -16, -28.5, 1.4, -13.5, true); K.mesh(new T.CylinderGeometry(1.2, .45, 1.4, 12), K.mat(HA), -30, 2.1, -14.75); K.mesh(new T.CylinderGeometry(.18, .18, 1.2, 8), K.mat(HA), -28.2, 1.1, -14.75).rotation.z = H2;
        for (const [c, x] of [[0x30a040, -31], [0xd03030, -30.5]]) K.mesh(new T.SphereGeometry(.12, 8, 6), K.mat(c, { emissive: c }), x, 1.15, -13.45);
        // the belt
        kast(K, TU, -28, .75, -15.3, -14.5, .9, -14.2, true); for (let x = -27.6; x < -14.6; x += 2.2) kast(K, HA, x, 0, -15.25, x + .15, .75, -14.25);
        const lint = []; for (let i = 0; i < 14; i++) { const m = vorst(K, -28 + i, 1, -14.75, .42, .09, 'z'); K.lahti(m); lint.push(m); }
        let kiirus = .6, s = 0, hoog = 0; K.tick(dt => { hoog = Math.max(0, hoog - dt); s += dt * kiirus * (hoog ? 4 : 1); lint.forEach((m, i) => { m.position.x = -28 + (i + s) % 13.5; }); });
        // the string that grows from the nozzle
        const ahel = []; for (let i = 0; i < 9; i++) { const m = vorst(K, -28 + (i % 3) * .5, .99, -13.9 + (i / 3 | 0) * .24, .3, .1, 'x'); m.visible = false; K.lahti(m); ahel.push(m); }
        kast(K, HA, -28.2, .75, -14.1, -26.6, .88, -13.2, true);
        const meister = K.inimene({ x: -25.4, z: -12.6, a: .4, nimi: 'vorstimeister Ülo', pose: 'tootab', look: { age: 61, top: 0xf4f4f0, hair: 0xb8b8b8, hat: 1 }, jutt: ['liha sisse, viiner välja', 'retsept on saladus. ma ei mäleta', 'kolmkümmend aastat, ikka tahan viinerit', 'juuksevõrk pähe. jah, ka kiilakale', 'lint ei oota, mina ka mitte'] });
        tegu('vanta', -28.6, -12.4, 'Keera vorstimasinat', () => { const g = G(), n = o.vant = (o.vant || 0) + 1, k = (n - 1) % 10; heli('kolks'); hoog = 2; if (k == 9) { ahel.forEach(m => m.visible = false); ytle(meister, 'üheksa. pakime ära'); kord('ahel', 150, 'tegid üheksa viinerit'); } else { ahel[k].visible = true; ytle(g.P, ['plõks', 'plörts', 'viiner sündis', 'see on kõver', 'ilus poiss'][k % 5], 1.4); } }, 1.5);
        tegu('kontroll', -20, -12.8, 'Võta lindilt proov', () => { const g = G(), n = o.proov = (o.proov || 0) + 1; g.fx('gulp'); ytle(g.P, g.pick(['toores. ikka hea', 'veel soe'])); g.hiljem(1.8, () => ytle(meister, ['üks kontroll võib', 'kaks kontrolli, olgu', 'sa oled nüüd palgal v'][Math.min(2, n - 1)])); kord('kontroll', 50, 'olid kvaliteedikontroll'); }, 1.6);
        tegu('nupp', -30.8, -12.4, 'Vajuta punast nuppu', () => { const g = G(); kiirus = kiirus > 1 ? .6 : 3; heli('piiks'); g.toast(kiirus > 1 ? 'LINT KIIREKS' : 'lint rahuneb'); ytle(meister, kiirus > 1 ? 'KES PUUTUS' : 'aitäh'); kord('nupp', 40, 'vajutasid punast nuppu'); }, 1.2);
        for (let i = 0; i < 4; i++) { const x = -31 + i * 2; kast(K, 0x3a70b0, x, 0, -3, x + 1.4, .8, -1.8, true); for (let k = 0; k < 5; k++) vorst(K, x + .2 + k * .25, .86, -2.4, .7, .09, 'z', k % 2 ? VI : 0xc87a5a); }
        const pakk = K.inimene({ x: -15.6, z: -12.8, a: -.2, nimi: 'pakkija Kätlin', pose: 'tootab', look: { female: 1, age: 29, top: 0xf4f4f0, hair: 0x2a1a10 }, jutt: ['kaks pakki minutis, unes kolm', 'ma olen taimetoitlane. ära küsi', 'etikett läks viltu, nii jääb'] });
        for (let i = 0; i < 6; i++) kast(K, 0xc8a870, -14 + (i % 2) * .8, (i / 2 | 0) * .5, -18.8, -13.3 + (i % 2) * .8, (i / 2 | 0) * .5 + .45, -17.9); K.takista(-14.1, 0, -18.9, -12.4, 1.5, -17.8);
        K.valgus(-28, 4, -11, 0xf0f8ff, 9, 13); K.valgus(-17, 4, -11, 0xf0f8ff, 9, 13); K.valgus(-23, 3.5, -4, 0xf0f8ff, 6, 10);
      } },
      suits: { h: 4, valgus: { taevas: 0xffd8a8, maa: 0x5a3a28 }, tee(K) {
        const G = () => K.G, o = K.o, A = ruum(K, -30.6, 0, -12.2, 11.2, 4, 0x9a6a50, 0x5a5250), { tegu, ytle, heli, kord } = A;
        kast(K, TU, -22.4, 0, .02, -20.6, 2.6, .06); K.uks(-21.5, .25, 0, { to: 'tsehh', label: 'Mine tsehhi', w: 1.6 });
        // two smoke ovens with glowing doors
        const tuli = new T.MeshBasicMaterial({ color: 0xff7a20 });
        for (const x of [-29, -25.6]) { kast(K, 0x55585c, x - 1.4, 0, 8.4, x + 1.4, 3, 11.1, true); kast(K, TU, x - .8, .4, 8.34, x + .8, 1.6, 8.4); kast(K, tuli, x - .6, .5, 8.3, x + .6, .8, 8.34); K.mesh(new T.CylinderGeometry(.2, .2, 1, 8), K.mat(TU), x, 3.5, 9.8); }
        // poles full of hanging sausages
        for (const z of [3.6, 6]) { kast(K, TU, -19.6, 2.9, z - .04, -13, 2.98, z + .04); rida(K, -19.3, z, 2.9, 13, .5, 0); }
        const suits = []; for (let i = 0; i < 5; i++) { const m = K.mesh(new T.SphereGeometry(.3, 7, 5), new T.MeshBasicMaterial({ color: 0xd8d4cc, transparent: true, opacity: .22, depthWrite: false }), -27, 1, 8); K.lahti(m); suits.push(m); }
        K.tick((dt, t) => { suits.forEach((m, i) => { const q = (t * .15 + i * .2) % 1; m.position.set(-28.5 + i * .8 + Math.sin(t + i) * .3, 1.4 + q * 2.4, 7.8 - q * 1.2); m.scale.setScalar(.5 + q * 1.6); }); });
        const suitsu = K.inimene({ x: -24, z: 6.8, a: 2.4, nimi: 'suitsutaja Peeter', pose: 'seisab', look: { age: 53, top: 0x5a3a2a, hair: 0x3a2a1a }, jutt: ['lepp annab maitse, mina annan aja', 'mul endal on ka suitsune lõhn. naine ütles', 'kolm tundi, mitte minut vähem', 'kuivatatud vorst elab kauem kui mina'] });
        tegu('rong', -16, 2.4, 'Haara ripp-viiner', () => { const g = G(), n = o.rong = (o.rong || 0) + 1; g.fx('gulp'); g.varu?.elu?.soo?.(8); ytle(g.P, ['otse lati pealt. kuum', 'veel üks, keegi ei näe', 'kõik näevad'][(n - 1) % 3]); if (n == 3) { ytle(suitsu, 'ma loen neid, tead v'); g.add(70, 'näppasid kolm viinerit'); } }, 1.8);
        tegu('puu', -27.3, 7, 'Viska halg ahju', () => { const g = G(); heli('haamer'); ytle(suitsu, g.pick(['nii. nüüd läheb', 'see oli mu tool', 'ära rohkem, majal on juba kuum'])); kord('halg', 40, 'kütsid suitsuahju'); }, 1.8);
        kast(K, 0x8a5a2f, -15.6, .42, 9.4, -13.4, .5, 9.9); for (const x of [-15.5, -13.6]) kast(K, TU, x, 0, 9.45, x + .1, .42, 9.85); K.takista(-15.6, 0, 9.4, -13.4, .5, 9.9); K.iste(-14.5, 9.65, PI, { h: .5 });
        kast(K, 0x8a5a2f, -17.4, .7, 9, -16.2, .76, 10.2); kast(K, TU, -16.85, 0, 9.55, -16.75, .7, 9.65); K.takista(-17.4, 0, 9, -16.2, .8, 10.2); K.mesh(new T.CylinderGeometry(.09, .08, .24, 8), K.mat(0xe0b020), -16.8, .88, 9.6);
        tegu('sinep', -16.8, 8.2, 'Söö lusikas sinepit', () => { const g = G(); g.fx('gulp'); ytle(g.P, 'NINA PÕLEB', 2); g.hiljem(1.6, () => ytle(suitsu, 'see oli terve maja sinep', 2.2)); kord('sinep', 50, 'sõid lusikatäie sinepit'); }, 1.3);
        K.valgus(-27, 2.2, 7, 0xff8030, 10, 10); K.valgus(-16, 3.4, 4, 0xffd8a8, 8, 11);
      } }
    }, tapp: []
  });
  // the bare room: walls, floor, ceiling and their collisions, and the small helpers of a room
  function ruum(K, x0, z0, x1, z1, h, sein, porand) {
    const o = K.o, G = () => K.G;
    K.pind(x0, z0, x1, z1, 0); kast(K, porand, x0, -.2, z0, x1, 0, z1); kast(K, 0xf0eee8, x0, h, z0, x1, h + .15, z1);
    for (const [a, b, c, d] of [[x0 - .2, z0 - .2, x0, z1 + .2], [x1, z0 - .2, x1 + .2, z1 + .2], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) kast(K, sein, a, 0, b, c, h, d, true);
    for (let x = x0 + 3; x < x1 - 1; x += 5) kast(K, K.mat(0xffffff, { emissive: 0xbbbbaa }), x, h - .06, (z0 + z1) / 2 - .2, x + 1.6, h - .02, (z0 + z1) / 2 + .2);
    return { tegu: (id, x, z, label, fn, r = 1.4) => K.tegu({ id, x, z, r, label, fn }), ytle: (kes, q, s = 2.4) => G().say(kes, q, s), heli: n => G()?.varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8), kord: (k, p, mis) => { if (!o[k]) { o[k] = 1; G().add(p, mis); } } };
  }
}
