// Pärnu ranna nädalalõpufestival LIIVAKAST: lava, ekraan, aed väravaga, baarid, kemmergud, telk, vetelpäästja torn. Frame: +z merele.
// Keskpunkt x -13064, z 117479, a -.405. LINNA KOORDINAADID (x, z), lugudele:
//  värav -13051.4,117449.6  väljas -13050.4,117447.3  sees -13052.6,117452.3  valvurid -13055.1,117449.3 ja -13048.6,117452.1  piletiputka -13042.9,117447.5
//  lava ees (tõkke ees rahva pool) -13085.1,117469.9  lava põrand (y = maa lava keskel + 1.3, umbes 2.4) -13089.7,117468  lava serv -13088.6,117468.4  DJ -13091.5,117466.1  ekraan -13095.2,117465.6
//  rahva keskel -13075,117474.3  baar A -13069.3,117448.2  baar B -13039.4,117496.6  saiavanker -13037.1,117462.4  esmaabi -13079.7,117444.5 (suu -13077.1,117446.2)
//  kemmergute uksed 1-6: -13028.7,117470.9  -13029.6,117472.9  -13030.5,117474.9  -13031.4,117476.9  -13032.2,117479  -13033.1,117481; järjekorra algus -13033.1,117470.5
//  vetelpäästja torn -13060.9,117507.2  veepiir keskel -13076.9,117503.9  aia nurgad: maa pool -13084.5,117435.4 ja -13018.3,117463.8, mere pool (vees) -13109.5,117493.8 ja -13043.3,117522.1
// Meri on aiata: sealt saab sõudes või kahlates sisse. Väravast saab alati läbi, käepaela (K.o.pael) puudumisel ainult kommenteeritakse.
// G.varu.festival (l5/osad/parnu_festival_rahvas.js, olemas algusest peale): punkt(nimi) -> [x, y, z] (nimed: varav varav_v varav_s valv0 valv1 pilet lava_ees lava lava_serv dj ekraan rahvas baar_a baar_b sai telk telk_suu jarjekord torn vesi a_vl a_pl a_vm a_pm uks1..uks6),
//  ekraan(draw(ctx, 512, 288) | null) joonistatakse 2 x sekundis; rahvas(x, z) tihedus 0..1; lykka(x, z, r) rahvas astub kõrvale (kehtib .6 s, kutsu igal kaadril); hyppa(sek) rahvas hüppab, käed üleval;
//  valvurid(false) peidab värava valvurid; vetelpaastja(false) peidab päästja; djKuju(false) peidab DJ; uks(i 0..5, 0..1) kemmergu uks lahti; kemmergud(false) võtab "Kasuta kemmergut" nupud ära;
//  muusika(0..1.5) helitugevus; lugu(n) vahetab biidi. Kõik valvurid/uksed/kemmergud/muusika tuleb loo lopp()-is tagasi panna.
{
  const PI = Math.PI, H2 = PI / 2, X = -13064, Z = 117479, A = -.405;
  Koht({
    id: 'parnu_festival', nimi: 'Festival LIIVAKAST', x: X, z: Z, a: A, r: 46, kaugus: 350, takso: [-13054, 117302, -.46],
    valis(K) {
      const T = K.T, G = () => K.G, F = () => K.G.varu.festival || {}, o = () => K.o, P = () => K.G.P;
      const gy = (x, z) => { const [u, v] = K.linna(x, z); return K.G.W.ground(u, v) - K.raam.y; };
      let VZ = 14; while (VZ < 60 && K.G?.W.vesi(...K.linna(0, VZ)) == null) VZ += .5; if (VZ >= 60) VZ = 24;
      const M = c => K.mat(c), must = M(0x222228), hall = M(0x8a9098), teras = M(0x5c646e), puit = M(0x9a6a3a), valge = M(0xf2efe6), punane = M(0xc8463c), sinine = M(0x2f7fb0), kollane = M(0xe0b02a), roheline = M(0x3f8a5a), lilla = M(0x6a3a8a), roosa = M(0xd85a8a);
      const box = (x0, z0, x1, z1, y0, y1, m, solid = false) => { const g = gy((x0 + x1) / 2, (z0 + z1) / 2); return K.box(x0, g + y0, z0, x1, g + y1, z1, m, solid); };
      const tegu = (id, x, z, r, label, fn, on) => K.tegu({ id, x, z, r, y: gy(x, z), label, fn, on: () => !P().sc && (!on || on()) });
      const utle = (kes, t, s = 2.6) => G().say(kes, t, s), mina = (t, s) => utle(P(), K.pick(t), s || 2.4), kord = (k, p, t) => { if (!o()[k]) { o()[k] = 1; G().add(p, t); } };
      const inimene = (x, z, a, nimi, look, jutt, pose = 'seisab', y) => K.inimene({ x, z, a, y: y ?? gy(x, z), nimi, look, pose, jutt });
      const silt = (text, w, h, x, y, z, ry, bg, fg) => { const s = K.silt(text, w, h, { bg, fg }); s.position.set(x, y, z); s.rotation.y = ry; return s; };
      const osta = (hind, ese, kes, jutt, key) => { const g = G(); if (g.S.hand) return g.toast('Käed on täis', 'bad'); if (!g.maksa(hind)) return utle(kes, K.pick(['tasku tühi, kraan kinni', 'võlgu ei müü', 'sul on ainult liiv taskus'])); g.take(ese); utle(kes, K.pick(jutt)); kord(key, 40, 'ostsid festivalilt kraami'); };

      // ---------- aed: tagakülg väravaga, küljed vette; meri on lahti
      const posti = (x, z) => box(x - .05, z - .05, x + .05, z + .05, -.2, 2.1, teras);
      const aed = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(L / 3), ax = Math.abs(x1 - x0) > Math.abs(z1 - z0); posti(x0, z0); for (let i = 0; i < n; i++) { const a = [x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n], b = [x0 + (x1 - x0) * (i + 1) / n, z0 + (z1 - z0) * (i + 1) / n]; posti(...b); const g0 = gy(...a), g1 = gy(...b), g = (g0 + g1) / 2, cx = (a[0] + b[0]) / 2, cz = (a[1] + b[1]) / 2, l = L / n; for (const h of [.25, 1.1, 1.9]) K.box(cx - (ax ? l / 2 : .02), g + h, cz - (ax ? .02 : l / 2), cx + (ax ? l / 2 : .02), g + h + .06, cz + (ax ? .02 : l / 2), hall, false); for (let k = 1; k < 5; k++) { const x = a[0] + (b[0] - a[0]) * k / 5, z = a[1] + (b[1] - a[1]) * k / 5; K.box(x - .012, g + .25, z - .012, x + .012, g + 1.9, z + .012, hall, false); } K.takista(cx - (ax ? l / 2 : .1), Math.min(g0, g1) - .5, cz - (ax ? .1 : l / 2), cx + (ax ? l / 2 : .1), g + 2.2, cz + (ax ? .1 : l / 2)); } };
      aed(-36, -32, -2.6, -32); aed(2.6, -32, 36, -32); aed(-36, -32, -36, VZ + 4); aed(36, -32, 36, VZ + 4);
      // värav
      for (const x of [-2.75, 2.75]) box(x - .18, -32.18, x + .18, -31.82, -.2, 3.9, lilla, true);
      box(-2.9, -32.1, 2.9, -31.9, 3.1, 4, lilla); const gv = gy(0, -32);
      silt('LIIVAKAST', 5.2, .8, 0, gv + 3.55, -32.13, PI, '#6a3a8a', '#ffe27a'); silt('mine koju puhanuna', 5.2, .8, 0, gv + 3.55, -31.87, 0, '#6a3a8a', '#ffffff');
      const valv = [[-3.5, -30.8, 'turvamees Tümps', { top: 0x1c1c20, pants: 0x1c1c20, belly: 1.4, muscle: 1, hairStyle: 'bald', beard: 1, height: 1.08 }, ['ma heegeldan õhtuti. küsi midagi', 'pudelit sisse ei too, kõhus toob küll', 'su nägu on nimekirjas. mis nimekirjas, ei ütle', 'olen dieedil, ära söö siin', 'eile viskasin ühe välja, pärast tuli välja et ta oli aed']],
        [3.5, -30.8, 'turvamees Aili', { top: 0x1c1c20, pants: 0x1c1c20, woman: 1, female: 1, age: 57, glasses: 1, hairStyle: 'bun' }, ['käed puhtad v. näita', 'ma olin 30 aastat lasteaias, teid ma ei karda', 'kes pissib vastu aeda, läheb nurka', 'võta müts peast kui minuga räägid', 'taskud tühjaks. kommid ka']]].map(([x, z, nimi, look, jutt]) => { const i = inimene(x, z, PI, nimi, look); let n = 0; tegu('valv' + (x > 0 ? 1 : 0), x, z, 1.8, 'Räägi: ' + nimi, () => utle(i, jutt[n++ % jutt.length]), () => F().valveta !== false); return i; });
      // piletiputka väljas
      box(5.4, -36.6, 8.6, -36.45, -.2, 1.05, kollane, true); box(5.4, -36.6, 5.55, -34.2, -.2, 2.6, kollane, true); box(8.45, -36.6, 8.6, -34.2, -.2, 2.6, kollane, true); box(5.4, -34.35, 8.6, -34.2, -.2, 2.6, kollane, true); box(5.2, -36.95, 8.8, -34, 2.6, 2.75, punane); box(5.5, -36.75, 8.5, -36.45, 1.05, 1.12, puit);
      silt('PILETID 15 €\nvõlgu ei anna', 2.8, .75, 7, gy(7, -36.6) + 2.2, -36.62, PI, '#e0b02a', '#241a12');
      const nora = inimene(7, -35.4, PI, 'piletimüüja Nora', { top: 0x8a3ab0, female: 1, age: 23, hair: 0xd85a8a }, ['meres ujudes pilet ei kehti', 'raha tagasi ei saa, mälu ka mitte', 'käepael on veekindel, sina ei ole']);
      tegu('pilet', 7, -37.3, 1.5, 'Osta käepael, 15 €', () => { const g = G(); if (!g.maksa(15)) return utle(nora, 'viisteist. mitte viis ja teine'); g.fx('cash'); o().pael = 1; utle(nora, 'anna käsi. liiga karvane, aga käib'); kord('pilet', 60, 'ostsid ausalt pileti. imelik'); }, () => !o().pael);

      // ---------- lava
      const sg = gy(-30, 0), LY = sg + 1.3;
      K.box(-34, sg - .5, -10, -26.5, LY - .08, 10, must, true); K.box(-34.05, LY - .08, -10.05, -26.45, LY, 10.05, puit, false); K.pind(-34, -10, -26.5, 10, LY);
      K.box(-34.4, sg - .5, -10, -34, LY + 6.4, 10, must, true);
      for (const z of [-10.3, 10.3]) for (const x of [-33.8, -26.7]) { K.box(x - .15, sg - .5, z - .15, x + .15, sg + 8, z + .15, hall, true); for (let y = 1; y < 8; y += 1) K.box(x - .17, sg + y, z - .17, x + .17, sg + y + .06, z + .17, teras, false); }
      for (const x of [-33.8, -26.7]) K.box(x - .12, sg + 7.8, -10.3, x + .12, sg + 8.05, 10.3, hall, false); for (const z of [-10.3, 0, 10.3]) K.box(-33.8, sg + 7.8, z - .1, -26.7, sg + 8, z + .1, hall, false);
      for (const z of [-11.6, 11.6]) { box(-28, z - .8, -26.4, z + .8, -.2, 3.2, must, true); for (const y of [.6, 1.6, 2.6]) K.mesh(K.cyl(.45, .45, .06, 12), teras, -26.37, gy(-27, z) + y, z).rotation.z = H2; }
      silt('LIIVAKAST', 9, 1.1, -26.55, sg + 8.55, 0, H2, '#d85a8a', '#ffffff');
      // DJ laud
      K.box(-29.6, LY, -2.2, -28.8, LY + 1.02, .2, lilla, true); for (const z of [-1.7, -.3]) { K.mesh(K.cyl(.3, .3, .05, 14), must, -29.2, LY + 1.05, z); K.mesh(K.cyl(.05, .05, .07, 8), kollane, -29.2, LY + 1.06, z); } K.box(-29.4, LY + 1.02, -1.15, -29, LY + 1.08, -.85, hall, false);
      const dj = inimene(-30.3, -1, H2, 'DJ Liivakott', { top: 0x2a7f8a, age: 41, belly: .9, hair: 0x2a2a2e }, undefined, 'tootab', LY);
      // tõke lava ees
      for (let z = -8; z < 8; z += 1.6) { const g = gy(-23.5, z + .8), g0 = gy(-23.5, z); K.box(-23.55, g0 - .2, z - .04, -23.45, g0 + 1.1, z + .04, hall, false); for (const h of [.55, 1.05]) K.box(-23.57, g + h, z, -23.43, g + h + .08, z + 1.6, hall, false); K.takista(-23.6, g - .5, z, -23.4, g + 1.13, z + 1.6); }
      // ekraan
      const eg = { art: 0 }, ARTISTID = ['DJ Liivakott', 'Kajakas Karl ja Kastid', 'MC Saiapuru', 'Märjad Sokid', 'onu Volli modulaar'];
      const vaike = (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#2a1248'); gr.addColorStop(1, '#0c3a52'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.fillStyle = '#ffe27a'; g.font = '80px "Lilita One","Arial Black",sans-serif'; g.fillText('LIIVAKAST', w / 2, 100, w - 30); g.fillStyle = '#fff'; g.font = '48px "Lilita One","Arial Black",sans-serif'; g.fillText(ARTISTID[eg.art % ARTISTID.length], w / 2, 180, w - 30); g.fillStyle = '#9fd0e0'; g.font = '28px "Lilita One","Arial Black",sans-serif'; g.fillText('järgmisena: ' + ARTISTID[(eg.art + 1) % ARTISTID.length], w / 2, 250, w - 30); };
      const em = K.tex(512, 288, vaike); em.color.set(0x111111); em.emissiveIntensity = .95; const ek = K.mesh(new T.PlaneGeometry(9, 5.06), em, -33.9, LY + 3.5, 0); ek.rotation.y = H2; K.lahti(ek); let et = 0, enr = -1;
      const joonistaEkraan = () => { const c = em.map.image, g = c.getContext('2d'), f = F(); g.save(); g.textAlign = 'center'; try { (f.joonis || vaike)(g, c.width, c.height); } catch (e) { G().viga?.('festivali ekraan', e); f.joonis = null; } g.restore(); em.map.needsUpdate = true; };
      // valgustid: värv muutub aeglaselt, ei vilgu
      const lm = new T.InstancedMesh(new T.BoxGeometry(.4, .35, .4), new T.MeshBasicMaterial({ color: 0xffffff }), 14), vm = new T.InstancedMesh(new T.ConeGeometry(1.1, 6.4, 8, 1, true).translate(0, -3.2, 0), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .09, depthWrite: false, side: T.DoubleSide }), 6), dm = new T.Object3D(), vc = new T.Color();
      for (const m of [lm, vm]) { m.material.userData.oma = 1; K.lahti(m); K.g.add(m); }
      for (let i = 0; i < 14; i++) { dm.position.set(-26.7, sg + 7.6, -9.4 + i * 1.45); dm.updateMatrix(); lm.setMatrixAt(i, dm.matrix); lm.setColorAt(i, vc.setHSL(i / 14, .8, .6)); }
      const valgus = t => { for (let i = 0; i < 14; i++) lm.setColorAt(i, vc.setHSL((i / 14 + t * .05) % 1, .8, .6)); lm.instanceColor.needsUpdate = true; for (let i = 0; i < 6; i++) { dm.position.set(-26.7, sg + 7.5, -8 + i * 3.2); dm.rotation.set(Math.sin(t * .5 + i) * .35, 0, .45 + Math.sin(t * .37 + i * 1.7) * .25); dm.updateMatrix(); vm.setMatrixAt(i, dm.matrix); vm.setColorAt(i, vc.setHSL((i / 6 + t * .05) % 1, .8, .55)); } vm.instanceMatrix.needsUpdate = true; vm.instanceColor.needsUpdate = true; dm.rotation.set(0, 0, 0); };
      valgus(0); vm.computeBoundingSphere(); vm.frustumCulled = false;

      // ---------- baarid
      const katus = (x0, z0, x1, z1, m) => { const g = gy((x0 + x1) / 2, (z0 + z1) / 2); for (const x of [x0 + .1, x1 - .1]) for (const z of [z0 + .1, z1 - .1]) K.box(x - .07, g - .2, z - .07, x + .07, g + 2.7, z + .07, teras, false); K.box(x0 - .2, g + 2.7, z0 - .2, x1 + .2, g + 2.88, z1 + .2, m, false); };
      box(-20.5, -28, -13.5, -27.2, -.2, 1.05, puit, true); box(-20.6, -28.1, -13.4, -27.1, 1.05, 1.12, must); katus(-20.5, -30.8, -13.5, -27.2, punane); box(-20, -30.9, -14, -30.4, -.2, 1.6, hall, true);
      for (let x = -19.6; x < -14; x += .5) { box(x, -30.75, x + .16, -30.55, 1.6, 2, [roheline, kollane, valge][Math.abs(x * 2 | 0) % 3]); }
      for (const x of [-18, -16]) { box(x, -27.7, x + .12, -27.5, 1.12, 1.5, hall); box(x - .05, -27.45, x + .17, -27.4, 1.4, 1.48, must); }
      silt('KRAAN JA KAHETSUS\nõlu 6  pits 4  longero 6', 6, 1.05, -17, gy(-17, -27) + 2.3, -27.05, 0, '#c8463c', '#ffffff');
      const kustas = inimene(-17, -29, 0, 'baarmen Kustas', { top: 0x1c1c20, age: 34, stache: 1, hairStyle: 'mullet' }, ['õlu on soe, hind on külm', 'jootraha või ma mäletan su nägu', 'klaasi tagasi ei taha, seda ei ole', 'viimane kord nutsid siin leti ääres']);
      const joogid = (id, x, z, kes) => { tegu(id + 'olu', x - 1.6, z, 1.3, 'Osta õlu, 6 €', () => osta(6, 'beer', kes, ['ära vala', 'vaht on hinna sees', 'topsi pant on su uhkus'], 'jook'), () => G().who != 'habe'); tegu(id + 'pits', x, z, 1.2, 'Osta pits, 4 €', () => osta(4, 'festival_pits', kes, ['silmad kinni ja alla', 'see on puhas, peaaegu', 'kurk tänab hiljem'], 'jook')); tegu(id + 'longa', x + 1.6, z, 1.3, 'Osta longero, 6 €', () => osta(6, 'longero', kes, ['daamidele ja Kerbile', 'sidrunit seal pole käinud', 'külm, võrreldes õlle omaga'], 'jook'), () => G().who != 'habe'); };
      joogid('a', -17, -26.2, kustas);
      box(30.4, 3, 31.2, 10, -.2, 1.05, sinine, true); box(30.3, 2.9, 31.3, 10.1, 1.05, 1.12, must); katus(30.4, 3, 33.6, 10, sinine); box(33.7, 3.4, 34.2, 9.6, -.2, 1.6, hall, true);
      for (let z = 3.6; z < 9.4; z += .5) box(33.8, z, 34, z + .16, 1.6, 2, [kollane, roheline, valge][Math.abs(z * 2 | 0) % 3]);
      silt('MERE POOLNE LETT\nmärja püksiga ka', 5, 1, 30.3, gy(30.5, 6.5) + 2.3, 6.5, -H2, '#2f7fb0', '#ffffff');
      const tiina = inimene(32.2, 6.5, -H2, 'baarmen Tiina', { top: 0x2f7fb0, female: 1, age: 46, hair: 0xc9a24a }, ['ütle kiiresti, mul on jalad surnud', 'liiv klaasis on tasuta', 'su sõber küsis siit teed koju. vales riigis', 'ma olen näinud hullemaid, mitte palju']);
      { const b = (z, id, label, fn, on) => tegu('b' + id, 29.6, z, 1.2, label, fn, on); b(4.6, 'olu', 'Osta õlu, 6 €', () => osta(6, 'beer', tiina, ['palun', 'joo varjus'], 'jook'), () => G().who != 'habe'); b(6.5, 'pits', 'Osta pits, 4 €', () => osta(4, 'festival_pits', tiina, ['üks ravim', 'ära hingata peale'], 'jook')); b(8.4, 'longa', 'Osta longero, 6 €', () => osta(6, 'longero', tiina, ['külm nagu eks', 'topsi ei tagasta'], 'jook'), () => G().who != 'habe'); }
      // toiduauto
      box(15.5, -30.6, 21, -28.2, .55, 2.8, roheline, true); box(21, -30.5, 22.6, -28.3, .55, 2.2, valge, true); box(21.9, -30.4, 22.62, -28.4, 1.5, 2.1, must); for (const [x, z] of [[16.4, -30.5], [16.4, -28.3], [21.6, -30.4], [21.6, -28.4]]) K.mesh(K.cyl(.42, .42, .3, 12), must, x, gy(x, z) + .42, z).rotation.x = H2;
      box(16.6, -28.22, 19.8, -28.17, 1.35, 2.35, must); box(16.5, -28.2, 19.9, -27.8, 1.25, 1.32, puit); box(16.4, -28.2, 20, -27.3, 2.4, 2.5, kollane);
      silt('SAIAVANKER\nkõik on sai', 4.2, .9, 18.2, gy(18, -28) + 3.25, -28.18, 0, '#3f8a5a', '#ffffff');
      const uku = inimene(18.2, -27.2, 0, 'grillija Uku', { top: 0xf2efe6, age: 51, belly: 1.3, hairStyle: 'bald' }, ['liha on kuskil saia sees', 'ketšup on, küsimusi ei ole', 'see vorst on eilsest festivalist, küps', 'käsi pesin laupäeval']);
      tegu('sai', 18.2, -25.9, 1.6, 'Osta saia, 5 €', () => osta(5, 'festival_saia', uku, ['palun, ära uuri sisse', 'kuum, puhu peale', 'sai saiaga ja saia vahel'], 'sai'));

      // ---------- kemmergud: kuus ust -x poole
      const uksG = new T.BoxGeometry(.06, 2, 1.24).translate(0, 1.08, .66), um = new T.InstancedMesh(uksG, new T.MeshLambertMaterial({ color: 0x2f9a9a }), 6); um.material.userData.oma = 1; K.lahti(um); K.g.add(um);
      const ug = [], lahti = [0, 0, 0, 0, 0, 0];
      for (let i = 0; i < 6; i++) { const z = -22 + i * 2.2, g = gy(30.7, z + .65); ug.push(g); K.box(31.32, g - .2, z, 31.4, g + 2.3, z + 1.3, sinine, false); K.box(30, g - .2, z - .06, 31.4, g + 2.3, z, sinine, false); K.box(30, g - .2, z + 1.3, 31.4, g + 2.3, z + 1.36, sinine, false); K.box(29.95, g + 2.3, z - .08, 31.45, g + 2.4, z + 1.38, valge, false); K.box(30, g + .02, z, 31.4, g + .1, z + 1.3, hall, false); K.takista(30, g - .5, z - .06, 31.4, g + 2.4, z + 1.36); silt('' + (i + 1), .35, .35, 29.94, g + 2.33, z + .65, -H2, '#222228', '#ffffff'); }
      const uksed = dt => { for (let i = 0; i < 6; i++) { const q = F().uksed?.[i] || 0, w = Math.max(q, lahti[i]); dm.position.set(30, ug[i], -22 + i * 2.2); dm.rotation.set(0, -1.7 * w, 0); dm.updateMatrix(); um.setMatrixAt(i, dm.matrix); lahti[i] = Math.max(0, lahti[i] - dt * 1.2); } um.instanceMatrix.needsUpdate = true; dm.rotation.set(0, 0, 0); };
      uksed(0); um.computeBoundingSphere(); um.frustumCulled = false;
      const kempsus = i => { const g0 = G(), z = -22 + i * 2.2 + .65, c = g0.koht(K, 30.7, z, -H2, ug[i] + .1), v = g0.koht(K, 28.9, z, -H2, gy(28.9, z)), cam = g0.koht(K, 24.5, z - 2.5, 0, ug[i] + 2.6), at = g0.koht(K, 30, z, 0, ug[i] + 1.2);
        const sc = g0.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, eye: 1.4, out: [v.x, v.y, v.z, v.face], kemps: i, pose: () => { }, vaade: k => { k.position.set(cam.x, cam.y, cam.z); k.lookAt(at.x, at.y, at.z); } };
        mina(['ei hinga', 'siin on keegi elanud', 'paber on ajalugu', 'see auk vaatab mind'], 2.4); if (g0.varu.nupud) g0.varu.nupud.kusi = 0; kord('kemps', 40, 'käisid festivali kemmergus ja jäid ellu');
        g0.hiljem(4.5, () => { if (g0.P.sc === sc) valja(); }); };
      const valja = () => { const g0 = G(), q = g0.P.sc; if (q?.kemps === undefined) return; lahti[q.kemps] = 1.6; g0.P.sc = null; g0.P.p.set(q.out[0], q.out[1], q.out[2]); g0.P.v.set(0, 0, 0); };
      for (let i = 0; i < 6; i++) tegu('kemps' + i, 29.2, -22 + i * 2.2 + .65, .95, 'Kasuta kemmergut ' + (i + 1), () => kempsus(i), () => !F().kinniUksed);
      K.tegu({ id: 'kempsust', sc: 1, x: 0, z: 0, label: 'Tule kemmergust', on: () => P().sc?.kemps !== undefined, fn: valja });
      silt('JÄRJEKORD SIIT\nkes trügib, see peseb', 2.6, .8, 25.5, gy(25.5, -23.2) + 1.6, -23.2, 0, '#222228', '#ffffff'); box(24.4, -23.25, 24.5, -23.21, -.2, 1.9, teras);

      // ---------- esmaabitelk
      const tk = gy(-28.5, -25.5); for (const [x, z] of [[-31.5, -28], [-31.5, -23], [-26, -28], [-26, -23]]) K.box(x - .06, tk - .2, z - .06, x + .06, tk + 2.4, z + .06, teras, false);
      K.box(-31.8, tk + 2.4, -28.3, -25.7, tk + 2.55, -22.7, valge, false); K.box(-31.4, tk + 2.55, -27.8, -26.1, tk + 2.9, -23.2, valge, false); box(-31.65, -28, -31.5, -23, -.2, 2.4, valge, true); box(-31.5, -28.15, -26, -28, -.2, 2.4, valge, true);
      box(-31.2, -27.6, -29.2, -26.7, -.1, .5, sinine, true); box(-31.2, -27.6, -30.7, -26.7, .5, .62, valge);
      box(-25.75, -26.0, -25.68, -25, 2.42, 3.1, valge); box(-25.66, -25.62, -25.62, -25.38, 2.5, 3.02, punane); box(-25.66, -25.78, -25.62, -25.22, 2.64, 2.88, punane);
      const maris = inimene(-28, -24.8, H2, 'õde Maris', { top: 0xf2efe6, female: 1, age: 39, hairStyle: 'pony' }, ['kus valus on. ära näita', 'vett joo, mitte seda', 'eile õmblesin ühe mehe püksi tagasi', 'kui näed kahte mind, ole tänulik']);
      let plaastrid = ['plaaster laubale, igaks juhuks', 'panin plaastri suu peale. jäta sinna', 'plaaster on laste oma, dinosaurusega'], pn = 0;
      tegu('plaaster', -26.6, -25.8, 1.4, 'Küsi plaastrit', () => { utle(maris, plaastrid[pn++ % 3]); G().varu.elu?.ravi?.(10); kord('plaaster', 30, 'said plaastri, haava pole'); });
      tegu('vesi', -26.6, -24.2, 1.4, 'Joo tasuta vett', () => { const g = G(); g.fx('gulp'); g.S.drunk = Math.max(0, g.S.drunk - 8); mina(['vesi. vastik', 'maitseb nagu teisipäev', 'pea selgineb, ei meeldi']); kord('vesi', 30, 'jõid vabatahtlikult vett'); });

      // ---------- vetelpäästja torn
      const vz = VZ - 2.8, vg = gy(14, vz);
      for (const x of [13, 15]) for (const z of [vz - 1, vz + 1]) { K.box(x - .08, vg - .5, z - .08, x + .08, vg + 2.6, z + .08, valge, false); K.ring(x, z, .12, vg - 1, vg + 2.6); }
      K.box(12.8, vg + 2.45, vz - 1.2, 15.2, vg + 2.6, vz + 1.2, punane, false); for (const [x0, z0, x1, z1] of [[12.8, vz - 1.2, 12.9, vz + 1.2], [15.1, vz - 1.2, 15.2, vz + 1.2], [12.8, vz - 1.2, 15.2, vz - 1.1]]) K.box(x0, vg + 3.3, z0, x1, vg + 3.4, z1, valge, false);
      K.box(13.6, vg + 2.6, vz - .6, 14.4, vg + 3.05, vz - .1, puit, false); for (let y = .35; y < 2.5; y += .4) K.box(13.55, vg + y, vz - 1.35, 14.45, vg + y + .06, vz - 1.2, puit, false);
      silt('VETELPÄÄSTE\nuppumine järjekorras', 2.4, .7, 14, vg + 2.05, vz - 1.22, PI, '#c8463c', '#ffffff');
      const priit = inimene(14, vz - .3, 0, 'vetelpäästja Priit', { top: 0xd8582e, age: 24, muscle: 1, hair: 0xe8d080 }, undefined, 'istub', vg + 2.6);
      { const jutt = ['ma päästan ainult neid kel käepael on', 'ujuda ei oska, aga binokkel on hea', 'see poi vaatab mind juba tund aega', 'kes sõudes tuleb, see ma näen. vist', 'vesi on põlvini kuni Ruhnuni']; let n = 0; tegu('priit', 14, vz - 2.2, 1.9, 'Räägi: vetelpäästja Priit', () => utle(priit, jutt[n++ % jutt.length], 2.8), () => F().paastja !== false); }

      // ---------- lipud, prügikastid, praht
      const lk = [[-35, -31.5], [-4.2, -32.6], [4.2, -32.6], [35, -31.5], [-35.5, VZ - 1], [35.5, VZ - 1], [-35.5, -10], [35.5, -3], [-22, 13.5], [-22, -13.5]];
      const lipp = new T.InstancedMesh(new T.PlaneGeometry(1.3, .75, 1, 1).translate(.68, 0, 0), new T.MeshLambertMaterial({ color: 0xffffff, side: T.DoubleSide }), lk.length); lipp.material.userData.oma = 1; K.lahti(lipp); K.g.add(lipp);
      lk.forEach(([x, z], i) => { const g = gy(x, z); K.box(x - .05, g - .3, z - .05, x + .05, g + 4.6, z + .05, valge, false); K.ring(x, z, .08, g - 1, g + 4.6); lipp.setColorAt(i, vc.setHex([0xd85a8a, 0xe0b02a, 0x2a9a9a, 0x8a3ab0, 0xc8463c][i % 5])); });
      const lehvi = t => { lk.forEach(([x, z], i) => { dm.position.set(x, gy0[i] + 4.15, z); dm.rotation.set(0, .5 + Math.sin(t * 1.7 + i) * .35, Math.sin(t * 2.3 + i * 2) * .07); dm.updateMatrix(); lipp.setMatrixAt(i, dm.matrix); }); lipp.instanceMatrix.needsUpdate = true; dm.rotation.set(0, 0, 0); };
      const gy0 = lk.map(([x, z]) => gy(x, z)); lehvi(0); lipp.computeBoundingSphere(); lipp.frustumCulled = false;
      for (const [x, z] of [[-11, -26.5], [23.5, -27], [28, 12], [3.5, -30], [-24, 15]]) { box(x - .35, z - .35, x + .35, z + .35, -.2, .95, roheline, true); box(x - .4, z - .4, x + .4, z + .4, .95, 1.03, must); box(x + .4, z + .1, x + .55, z + .25, 0, .12, punane); box(x - .1, z + .4, x + .15, z + .52, 0, .06, valge); }
      { let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 90; i++) { const x = -34 + r() * 68, z = -31 + r() * (VZ + 28), g = gy(x, z), w = .05 + r() * .12; K.box(x, g - .01, z, x + w, g + .02 + r() * .04, z + .06 + r() * .1, [valge, punane, hall, kollane, sinine, roosa][i % 6], false); } }
      // istumisplats ja käterätid
      for (const [x, z, m] of [[2, VZ - 5, roosa], [6, VZ - 4, kollane], [-7, VZ - 4.5, sinine], [23, VZ - 6, punane]]) { const g = gy(x, z); K.box(x - .5, g + .01, z - .9, x + .5, g + .05, z + .9, m, false); }
      const istu = (x, z, a, key) => { const g0 = G(), g = gy(x, z), c = g0.koht(K, x, z, a, g + .2), v = g0.koht(K, x, z - 1, a, gy(x, z - 1)); g0.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, eye: .8, cam: [c.face + .5, .3, 4], out: [v.x, v.y, v.z, v.face], liivas: 1, pose: g0.sitLow }; mina(['liiv läks püksi', 'meri on seal kus jätsin', 'ma istun kuni keegi tassib', 'bass teeb kõhus segaduse'], 2.6); kord(key, 30, 'istusid liivas'); };
      tegu('istu1', 2, VZ - 4.6, 1.5, 'Istu liiva', () => istu(2, VZ - 4.6, 0, 'liiv')); tegu('istu2', -7, VZ - 4, 1.5, 'Istu liiva', () => istu(-7, VZ - 4, 0, 'liiv'));
      K.tegu({ id: 'liivast', sc: 1, x: 0, z: 0, label: 'Tõuse püsti', on: () => !!P().sc?.liivas, fn: () => { const q = P().sc; G().P.sc = null; P().p.set(q.out[0], q.out[1], q.out[2]); } });
      tegu('varbad', -2, VZ + .3, 2.6, 'Kasta varbad vette', () => { const g0 = G(); g0.puff?.(P().p.clone(), 12, 0xcfe4ee, { sp: 2, up: 2, s: .08 }); window.Sound?.fx?.('splash'); mina(['AI KÜLM', 'keegi on siia pissinud, soe koht', 'varbad surid ära, rahu', 'kala vaatas ja lahkus']); kord('varbad', 40, 'kastsid varbad Pärnu lahte'); });

      // ---------- tants, käed, karjumine
      const tantsi = () => { const g0 = G(), p = P(), t0 = g0.t || 0; let v = 0; p.sc = { x: p.p.x, y: p.p.y, z: p.p.z, face: p.face, eye: 1.5, out: [p.p.x, p.p.y, p.p.z, p.face], tants: 1, cam: [p.face + PI, .35, 5], pose: (m, t) => { const s = Math.sin(t * 6.5), c = Math.sin(t * 3.25); m.body.position.y += Math.abs(s) * .07; m.torso.rotation.z = c * .18; m.head.rotation.x = s * .12; m.armL.rotation.set(-2.2 + s * .5, 0, .5 + c * .3); m.armR.rotation.set(-2.2 - s * .5, 0, -.5 + c * .3); m.legL.rotation.x = Math.max(0, c) * -.4; m.legR.rotation.x = Math.max(0, -c) * -.4; } };
        mina(['puusad ei kuula mind', 'see on minu lugu, vist', 'keegi astus varbale. mina', 'tantsin nagu maksuamet'], 2.6); g0.varu.elu?.lahe?.(10); kord('tants', 50, 'tantsisid LIIVAKASTIS. tunnistajad on'); };
      tegu('tants', -10, 0, 8, 'Tantsi rahvaga', tantsi);
      K.tegu({ id: 'tantsstop', sc: 1, x: 0, z: 0, label: 'Lõpeta tants', on: () => !!P().sc?.tants, fn: () => { G().P.sc = null; mina(['põlved ütlesid aitab']); } });
      let kh = 0; tegu('kaed', -17, 0, 5, 'Tõsta käed', () => { F().hyppa?.(5); G().cheer(P()); utle(dj, ['KÕIK KÄED ÜLES', 'ma näen sind seal. kahjuks', 'LIIVAKAST TE OLETE HAIGED'][kh++ % 3]); kord('kaed', 40, 'rahvas tegi sinu järgi'); });
      let tl = 0; tegu('telli', -22.6, 0, 2.2, 'Telli DJ-lt lugu', () => { F().lugu?.(); eg.art++; utle(dj, ['seda lugu pole, on see', 'tellimused maksavad õlle. jäid võlgu', 'panen aeglase, nuta kuskil mujal', 'ok aga viimane kord'][tl++ % 4]); kord('telli', 40, 'DJ kuulas sind, ainus kord'); });
      let kr = 0; tegu('karju', -22.6, 5, 2.4, 'Karju lavale', () => { utle(P(), ['MÄNGI MIDAGI HEAD', 'MA ARMASTAN SIND LIIVAKOTT', 'KUS VETS ON', 'ALASTI'][kr % 4]); G().hiljem(1.6, () => utle(dj, ['see ongi hea', 'ma tean', 'sinu selja taga', 'ei'][kr++ % 4])); });
      // rahva serval
      inimene(1.5, -8, -H2, 'tantsija Kaisa', { top: 0xe0b02a, female: 1, age: 27 }, ['ma olen siin neljapäevast', 'mu kingad on kellegi teise jalas', 'sa oled ilus kui ma prille ei pane', 'hoia mu kohta, ma ei tule tagasi'], 'tantsib');
      inimene(2, 9, -H2, 'koorimees Raul', { top: 0x5c9a4a, age: 48, belly: 1.2, beard: 1 }, ['ärkasin kemmergu järjekorras ja jäin', 'naine arvab et olen seenel', 'kui lava liigub, siis ära torgi', 'see DJ on mu hambaarst'], 'tantsib');
      inimene(-4, -17, .4, 'peaaegu kaine Kert', { top: 0x2a2a2e, age: 31, glasses: 1 }, ['ma olen autojuht. auto on kadunud', 'kas sa nägid mu sõpra. mina ka mitte', 'ärge andke mulle mikrit', 'sealt väravast välja saab, tagasi on saatus']);

      // ---------- purk, rannapall, taara
      const purk = K.mesh(K.cyl(.06, .06, .17, 9), M(0xc8d0d8), 4, gy(4, -20) + .09, -20); K.lahti(purk); purk.rotation.z = H2; const pv = { x: 4, z: -20, vx: 0, vz: 0 };
      const suund = () => { const a = P().face - A; return [Math.sin(a), Math.cos(a)]; }, kohal = () => { const [dx, dz] = [P().p.x - K.raam.x, P().p.z - K.raam.z]; return [dx * Math.cos(A) - dz * Math.sin(A), dx * Math.sin(A) + dz * Math.cos(A)]; };
      let pn2 = 0; const purgT = K.tegu({ id: 'purk', x: 4, z: -20, y: gy(4, -20), r: 1.4, label: 'Löö purki', on: () => !P().sc, fn: () => { const [sx, sz] = suund(); pv.vx = sx * 8; pv.vz = sz * 8; window.Sound?.fx?.('hit'); if (++pn2 % 3 == 1) mina(['GOOL', 'see oli peaaegu Aili pähe', 'purk läks, väärikus jäi']); kord('purk', 20, 'lõid purki'); } });
      const pall = new T.Group(); [[0xf2efe6, 0, 2 * PI / 3], [0xc8463c, 2 * PI / 3, 2 * PI / 3], [0x2f7fb0, 4 * PI / 3, 2 * PI / 3]].forEach(([c, a, l]) => K.mesh(new T.SphereGeometry(.36, 6, 8, a, l), M(c), 0, 0, 0, pall)); K.g.add(pall); K.lahti(pall);
      const b = { x: 8, z: 6, y: gy(8, 6) + .36, vx: 0, vz: 0, vy: 0 }; let bn = 0;
      const palliT = K.tegu({ id: 'rannapall', x: 8, z: 6, y: gy(8, 6), r: 1.9, label: 'Viska rannapalli', on: () => !P().sc && b.y < gy(b.x, b.z) + 2.5, fn: () => { const [sx, sz] = suund(); b.vx = sx * 7; b.vz = sz * 7; b.vy = 6; b.y = Math.max(b.y, gy(b.x, b.z) + 1.5); G().fx('swing'); if (bn++ % 3 == 0) mina(['PALL TULEB', 'keegi saab näkku', 'see on täispuhutud kahetsus']); kord('pall', 40, 'viskasid rannapalli'); } });
      const palli = dt => { const rahvas = b.x > -21.6 && b.x < -1 && Math.abs(b.z) < 13, maa = gy(b.x, b.z), pohi = maa + (rahvas ? 2.2 : .36); b.vy -= 6 * dt; b.x += b.vx * dt; b.z += b.vz * dt; b.y += b.vy * dt; if (b.y < pohi) { b.y = pohi; if (rahvas) { b.vy = 3 + Math.random() * 2; b.vx = (Math.random() - .35) * 6; b.vz = (Math.random() - .5) * 7; } else { b.vy = Math.abs(b.vy) > 1.5 ? -b.vy * .55 : 0; b.vx *= .9; b.vz *= .9; } }
        if (b.x < -23 || b.x > 29 || b.z < -30 || b.z > VZ + 1) { b.x = Math.max(-22.5, Math.min(28.5, b.x)); b.z = Math.max(-29.5, Math.min(VZ + .5, b.z)); b.vx *= -.5; b.vz *= -.5; }
        const d = Math.pow(rahvas ? .9 : .4, dt); b.vx *= d; b.vz *= d; pall.position.set(b.x, b.y, b.z); pall.rotation.x += b.vz * dt * 2; pall.rotation.z -= b.vx * dt * 2; palliT.x = b.x; palliT.z = b.z; palliT.y = maa; };
      const TAARA = [[-12, -18], [1, -24], [11, -12], [24, 2], [16, 8], [-3, 16], [9, -30], [-24, -18], [27, -29], [-31, 14]];
      const tm = new T.InstancedMesh(new T.CylinderGeometry(.055, .065, .24, 8), new T.MeshLambertMaterial({ color: 0x4aa050, emissive: 0x143818 }), TAARA.length); tm.material.userData.oma = 1; K.lahti(tm); K.g.add(tm);
      const korjatud = () => o().taara ||= [], taarad = () => { TAARA.forEach(([x, z], i) => { dm.position.set(x, gy(x, z) + .07, z); dm.rotation.set(0, i, H2); dm.scale.setScalar(korjatud().includes(i) ? 0 : 1); dm.updateMatrix(); tm.setMatrixAt(i, dm.matrix); }); tm.instanceMatrix.needsUpdate = true; dm.scale.setScalar(1); dm.rotation.set(0, 0, 0); };
      taarad(); tm.computeBoundingSphere(); tm.frustumCulled = false;
      TAARA.forEach(([x, z], i) => tegu('taara' + i, x, z, 1.2, 'Korja taara', () => { const g = G(); korjatud().push(i); g.eur = g.eur + .1; g.fx('pick'); g.toast('+0,10 € taara'); taarad(); if (korjatud().length >= TAARA.length) g.add(100, 'korjasid kogu ranna taara. elukutse olemas'); else if (korjatud().length == 1) mina(['pension algab', 'keegi on sinna sülitanud']); }, () => !korjatud().includes(i)));

      // ---------- iga kaader
      let sisse = null;
      K.tick((dt, t) => {
        const f = F(), g = G(); uksed(dt); valgus(t); lehvi(t); palli(dt);
        if ((et -= dt) < 0 || enr !== f.joonisNr) { et = .5; enr = f.joonisNr; eg.t = (eg.t || 0) + .5; if (eg.t > 90) { eg.t = 0; eg.art++; } joonistaEkraan(); }
        if (Math.abs(pv.vx) + Math.abs(pv.vz) > .05) { pv.x = Math.max(-22, Math.min(29, pv.x + pv.vx * dt)); pv.z = Math.max(-31, Math.min(VZ - .3, pv.z + pv.vz * dt)); const d = Math.pow(.15, dt); pv.vx *= d; pv.vz *= d; purk.position.set(pv.x, gy(pv.x, pv.z) + .09, pv.z); purk.rotation.x += (Math.abs(pv.vx) + Math.abs(pv.vz)) * dt * 3; purgT.x = pv.x; purgT.z = pv.z; purgT.y = gy(pv.x, pv.z); }
        const on = f.valveta !== false; for (const v of valv) v.g.visible = on; priit.g.visible = f.paastja !== false; dj.g.visible = f.dj !== false;
        // väravast sisse käepaelata: ainult suuline märkus
        const [x, z] = kohal(), sees = z > -32; if (sisse === false && sees && Math.abs(x) < 3 && on && !o().pael && !g.lugu1) utle(valv[K.rnd() < .5 ? 0 : 1], K.pick(['PILET. kus on', 'käepaela ei näe. ma jätan meelde', 'ma ei näinud midagi. 15 € eest']), 3); sisse = sees;
      });
    }
  });
}
