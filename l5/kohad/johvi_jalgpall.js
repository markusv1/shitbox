// The football museum of Jõhvi on Jaama street: banner, scarves and a big ball outside; inside shirts, scarves, cups and balls, and next door a little turf hall with a goal and a keeper for penalties. Frame: the middle of the door in the west wall, +z out.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PUN = 0xc0262e, SIN = 0x1f5fb0, VALGE = 0xf1efe8, TUME = 0x23262c, KULD = 0xe8b830, ROH = 0x3f8a44, KOL = 0xf2c230, PUIT = 0x8a5c34;
  const VARV = [PUN, SIN, KOL, ROH, VALGE, 0x6a2a7a];
  const pall = (K, x, y, z, r, c = VALGE) => { K.mesh(new T.IcosahedronGeometry(r, 1), K.mat(c), x, y, z); for (const [a, b, d] of [[0, 0, 1], [0, 1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, -1]]) K.mesh(new T.IcosahedronGeometry(r * .3, 0), K.mat(TUME), x + a * r * .82, y + b * r * .82, z + d * r * .82); };
  const sall = (K, x, y, z, a, c, d, w = 1.5) => { for (let i = 0; i < 6; i++) K.kastR(x + Math.cos(a) * (i - 2.5) * w / 6, z - Math.sin(a) * (i - 2.5) * w / 6, a, w / 12, .015, y, y + .24, K.mat(i % 2 ? d : c), false); for (const s of [-1, 1]) K.kastR(x + Math.cos(a) * s * (w / 2 + .05), z - Math.sin(a) * s * (w / 2 + .05), a, .05, .012, y + .03, y + .21, K.mat(VALGE), false); };
  const silt = (K, t, w, h, x, y, z, a, bg, fg = '#ffffff') => { const m = K.silt(t, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = a; return m; };
  Koht({
    id: 'johvi_jalgpall', nimi: 'Jõhvi jalgpallimuuseum', x: 151558.6, z: 3135.9, a: -1.588, r: 26, kaugus: 300, etak: [298508], jata: true, takso: [151537, 3136, 0],
    valis(K) {
      const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
      B(-6.5, 2.95, .05, 6.5, 4.35, .14, SIN); silt(K, 'JALGPALLIMUUSEUM', 11, .8, 0, 3.85, .16, 0, '#1f5fb0'); silt(K, 'МУЗЕЙ ФУТБОЛА', 4, .4, 0, 3.22, .16, 0, '#f1efe8', '#1f5fb0');
      for (let i = 0; i < 6; i++) sall(K, -9.5 + i * 3.8, 4.5, .12, 0, VARV[i], VARV[(i + 2) % 6], 2.6);
      B(-1.2, -.2, .02, 1.2, 2.55, .1, TUME); for (const e of [-.56, .56]) B(e - .5, .1, .1, e + .5, 2.4, .13, 0x9fc4d8);
      B(-3.6, 0, .6, -2.8, .6, 1.4, 0x8a867e, true); pall(K, -3.2, 1.2, 1, .6);
      K.uks(0, .15, 0, { to: 'muuseum', label: 'Mine muuseumi', w: 2.2 });
      const v = K.inimene({ x: 2.8, z: 1.4, a: -.3, pose: 'seisab', nimi: 'fänn Dima', look: { age: 27, hair: 0x2a1c14, top: SIN }, jutt: ['täna võidame', 'sisse, sissepääs on peaaegu tasuta', 'penaltit saab ka lüüa', 'sall on püha asi'] });
      pall(K, 3.6, .2, 2.4, .18);
      K.tegu({ id: 'kks', x: 3.6, z: 3.1, r: 1.3, label: 'Mängi kõksi', fn() { const g = K.G, n = Math.floor(K.rnd() * K.rnd() * 14); g.fx('hit'); g.say(g.P, n < 2 ? 'üks... ja maas' : `${n} puudet, peaaegu rekord`, 2.4); if (n > 6) g.say(v, 'oi, profi', 2); if (!K.o.kks) { K.o.kks = 1; g.add(10, 'kõksisid muuseumi ees'); } } });
    },
    sees: {
      muuseum: {
        h: 3.6, valgus: { taevas: 0xffffff, maa: 0x8a8478 }, tee(K) {
          const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s), o = K.o, x0 = -6.5, x1 = 6.5, z0 = -10.5, utle = t => K.G.say(K.G.P, t, 2.6), punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; K.G.add(p, t); } };
          K.pind(x0, z0, x1, -.1, 0); B(x0, -.2, z0, x1, 0, -.1, 0xa89878); B(x0, 3.6, z0, x1, 3.75, -.1, VALGE);
          for (const [a, b, c, d] of [[x0 - .2, z0, x0, -.1], [x1, z0, x1 + .2, -.1], [x0, z0 - .2, x1, z0], [x0, -.1, x1, .1]]) B(a, 0, b, c, 3.6, d, 0xdfe6ee, true);
          for (let i = 0; i < 7; i++) { sall(K, -5.6 + i * 1.87, 3.05, z0 + .03, 0, VARV[i % 6], VARV[(i + 3) % 6]); if (i < 5) { sall(K, x0 + .03, 3.05, -9.4 + i * 2, H2, VARV[(i + 1) % 6], VARV[(i + 4) % 6]); } }
          const sark = (x, y, z, a, c, nr) => { const p = (dx, w, y0, y1) => K.kastR(x + Math.cos(a) * dx, z - Math.sin(a) * dx, a, w, .02, y + y0, y + y1, K.mat(c), false); p(0, .34, 0, .9); p(-.46, .14, .55, .9); p(.46, .14, .55, .9); silt(K, nr, .4, .34, x + Math.sin(a) * .03, y + .45, z + Math.cos(a) * .03, a, '#' + c.toString(16).padStart(6, '0'), c == VALGE || c == KOL ? '#23262c' : '#ffffff'); };
          ['10', '7', '9', '1', '11', '4'].forEach((n, i) => sark(-5.2 + i * 1.5, 1.5, z0 + .05, 0, VARV[i], n)); silt(K, 'SÄRGID', 1.6, .3, -1.5, 2.65, z0 + .04, 0, '#23262c');
          B(x0, 0, -9, x0 + .7, 1, -3, PUIT, true); for (let i = 0; i < 6; i++) { const z = -8.6 + i * 1.05, h = .25 + (i % 3) * .14; K.mesh(K.cyl(.04, .09, .14, 8), K.mat(KULD), x0 + .4, 1.07, z); K.mesh(K.cyl(.19, .06, h, 10), K.mat(i % 2 ? 0xc8ccd0 : KULD), x0 + .4, 1.14 + h / 2, z); }
          silt(K, 'KARIKAD', 1.8, .35, x0 + .05, 2.3, -6, H2, '#23262c');
          for (const y of [.75, 1.45, 2.15]) { B(1.8, y, z0, 6.3, y + .05, z0 + .4, PUIT); for (let i = 0; i < 9; i++) pall(K, 2.05 + i * .5, y + .24, z0 + .22, .18, [VALGE, KOL, 0xd07030, VALGE][(i + y * 4 | 0) % 4]); } K.takista(1.8, 0, z0, 6.3, 2.4, z0 + .45);
          B(-1.8, 0, -6.3, -.6, .9, -5.1, TUME, true); B(-1.75, .9, -6.25, -.65, .93, -5.15, PUN); pall(K, -1.2, 1.14, -5.7, .2, 0x8a5a34); silt(K, 'VANA NAHKPALL', 1.1, .2, -1.2, .75, -5.08, 0, '#f1efe8', '#23262c');
          B(.8, 0, -6.2, 2.4, .9, -5.2, TUME, true); for (const x of [1.2, 2]) { B(x - .15, .9, -5.95, x + .15, 1.05, -5.45, TUME); B(x - .16, 1.05, -5.95, x + .16, 1.2, -5.75, TUME); B(x - .1, .9, -5.45, x + .1, .93, -5.4, VALGE); }
          const giid = K.inimene({ x: -3.8, z: -3, a: .9, pose: 'seisab', nimi: 'giid Vlad', look: { age: 45, hair: 0x5a4a3a, top: PUN }, jutt: ['iga sall on kingitud', 'see pall on vanem kui sina', 'penaltisaal on paremal', 'kohtunik sai meilt ka sallid', 'särk number kümme, muidugi'] });
          const vaata = (id, x, z, label, read, p, t) => K.tegu({ id, x, z, label, fn() { utle(K.pick(read)); punkt(id, p, t); } });
          vaata('karikad', x0 + 1.6, -6, 'Vaata karikaid', ['see on suurem kui mina', 'sellest saaks hästi juua', 'kolmas koht, ikka karikas'], 15, 'vaatasid karikaid');
          vaata('nahkpall', -1.2, -4.2, 'Katsu nahkpalli', ['kõva nagu telliskivi', 'selle peaga löömine, au', 'lõhnab nagu vana king'], 20, 'katsusid vana nahkpalli');
          vaata('sargid', -2, -9.3, 'Uuri särke', ['kümme on alati parim', 'see on pesemata', 'kas seljas proovida saab v'], 15, 'uurisid särke');
          K.tegu({ id: 'sall', x: -4.5, z: -1.6, label: 'Pane sall kaela', fn() { utle(K.pick(['SISSE! SISSE!', 'nüüd olen päris fänn', 'palav aga uhke'])); K.G.fx('cheer'); K.G.say(giid, 'pärast paned tagasi', 2.4); punkt('sall', 15, 'kandsid salli'); } });
          B(x0, 0, -1.7, x0 + .5, 1.3, -1, PUIT, true); sall(K, x0 + .53, .9, -1.35, H2, PUN, VALGE, .6);
          K.asi('pink', 3.8, -1.4, PI); K.iste(3.8, -1.4, PI, { h: .45 });
          B(-1.2, 0, -.14, 1.2, 2.5, -.1, TUME); K.uks(0, -.25, PI, { to: null, label: 'Mine välja', w: 2.2 });
          B(x1 - .04, 0, -8.9, x1, 2.5, -7.3, ROH); silt(K, 'PENALTI →', 1.8, .4, x1 - .05, 2.8, -8.1, -H2, '#3f8a44'); K.uks(x1 - .15, -8.1, -H2, { to: 'penalti', label: 'Mine penaltisaali', w: 1.6 });
          K.valgus(-3, 3.2, -5, 0xfff4e0, 8, 13); K.valgus(3, 3.2, -5, 0xfff4e0, 8, 13);
        }
      },
      penalti: {
        h: 4.2, valgus: { taevas: 0xffffff, maa: 0x6a8a5a }, tee(K) {
          const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s), o = K.o, x0 = 6.7, x1 = 14.7, z0 = -11, cx = 10.7, utle = t => K.G.say(K.G.P, t, 2.6);
          K.pind(x0, z0, x1, -.1, 0); B(x0, -.2, z0, x1, 0, -.1, ROH); for (let i = 0; i < 6; i += 2) B(x0, 0, z0 + i * 1.8, x1, .004, z0 + i * 1.8 + 1.8, 0x4a9a50); B(x0, 4.2, z0, x1, 4.35, -.1, 0xc8d8e8);
          for (const [a, b, c, d] of [[x0 - .2, z0, x0, -.1], [x1, z0, x1 + .2, -.1], [x0, z0 - .2, x1, z0], [x0, -.1, x1, .1]]) B(a, 0, b, c, 4.2, d, 0x7a8a9a, true);
          B(cx - 3, .005, z0 + 2.4, cx + 3, .01, z0 + 2.5, VALGE); K.mesh(K.cyl(.12, .12, .012, 10), K.mat(VALGE), cx, .008, -5.2);
          for (const e of [-2.4, 2.4]) B(cx + e - .06, 0, z0 + .7, cx + e + .06, 2.4, z0 + .82, VALGE, true); B(cx - 2.46, 2.34, z0 + .7, cx + 2.46, 2.46, z0 + .82, VALGE);
          for (let i = -2.4; i <= 2.4; i += .4) B(cx + i - .008, 0, z0 + .05, cx + i + .008, 2.4, z0 + .07, 0xd8dce0); for (let y = .4; y < 2.5; y += .4) B(cx - 2.4, y, z0 + .05, cx + 2.4, y + .016, z0 + .07, 0xd8dce0); K.takista(cx - 2.5, 0, z0, cx + 2.5, 2.5, z0 + .65);
          const vaht = new T.Group(), osa = (w, h, d, c, x, y) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), K.mat(c)); m.position.set(x, y, 0); vaht.add(m); };
          osa(.56, .7, .3, KOL, 0, 1.12); osa(.3, .32, .3, 0xd8a880, 0, 1.66); osa(.18, .78, .22, TUME, -.16, .39); osa(.18, .78, .22, TUME, .16, .39); for (const s of [-1, 1]) { osa(.6, .14, .16, KOL, s * .56, 1.36); osa(.2, .2, .2, VALGE, s * .9, 1.36); }
          vaht.position.set(cx, 0, z0 + 1.05); K.g.add(vaht); K.lahti(vaht);
          const lk = new T.Mesh(new T.IcosahedronGeometry(.18, 1), K.mat(VALGE)); lk.position.set(cx, .18, -5.2); K.g.add(lk); K.lahti(lk);
          silt(K, 'PENALTI', 3, .6, cx, 3.3, z0 + .03, 0, '#c0262e');
          let lend = null, puhka = 0;
          K.tick((dt, t) => {
            if (lend) { const q = lend; q.t += dt; const k = Math.min(1, q.t / .7), kk = Math.min(1, q.t / .6); lk.position.set(cx + (q.tx - cx) * k, .18 + (q.ty - .18) * k + Math.sin(k * PI) * .4, -5.2 + (q.tz + 5.2) * k); lk.rotation.x -= dt * 14; vaht.position.x = cx + q.vx * kk; vaht.rotation.z = -Math.sign(q.vx) * kk * .9; vaht.position.y = Math.sin(kk * PI) * .25; if (k >= 1) { lend = null; puhka = 1.6; q.done(); } }
            else if (puhka > 0) { puhka -= dt; if (puhka <= 0) { lk.position.set(cx, .18, -5.2); vaht.position.set(cx, 0, z0 + 1.05); vaht.rotation.z = 0; } }
            else vaht.position.x = cx + Math.sin(t * 2.2) * .35;
          });
          const loo = s => { if (lend || puhka > 0) return; const g = K.G, mis = [-1, 0, 1][Math.floor(K.rnd() * 3)], mooda = K.rnd() < .12, kinni = !mooda && mis == s; g.fx('hit'); o.lood = (o.lood || 0) + 1;
            lend = { t: 0, tx: cx + (mooda ? (s || 1) * 3.1 : s * 1.75), ty: mooda ? 2.9 : .5 + K.rnd() * 1.3, tz: kinni ? z0 + 1.2 : mooda ? z0 + .15 : z0 + .3, vx: mis * 1.5,
              done() { if (mooda) { utle(K.pick(['üle värava, muidugi', 'aknad jäid terveks', 'see oli sööt taevasse'])); g.fx('clank'); } else if (kinni) { g.say(treener, K.pick(['PÜÜDIS KINNI', 'vaht luges mõtteid', 'nõrk, proovi veel']), 2.4); g.fx('clank'); } else { g.fx('cheer'); o.varav = (o.varav || 0) + 1; g.toast('VÄRAV!'); if (o.varav == 1) g.add(60, 'lõid penalti sisse'); if (o.varav == 5) g.add(100, 'viis väravat, koondisse'); } } }; };
          K.tegu({ id: 'penalti', x: cx, z: -4.4, r: 2, on: () => !lend && puhka <= 0, label: 'Löö penalti', fn() { K.G.vali('Kuhu lööd', [['vasakule', -1], ['keskele', 0], ['paremale', 1]].map(([label, s]) => ({ label, fn: () => loo(s) }))); } });
          const treener = K.inimene({ x: 7.5, z: -4.5, a: 1.9, pose: 'seisab', nimi: 'treener Oleg', look: { age: 56, hair: 0x9a968e, top: TUME }, jutt: ['vaata väravavahti', 'jalg lahti, pea püsti', 'ära nurka näita', 'mina lõin kunagi posti'] });
          for (let i = 0; i < 4; i++) pall(K, x1 - .5, .18, -2.4 + i * .4, .18);
          B(x0, 0, -8.9, x0 + .04, 2.5, -7.3, TUME); K.uks(x0 + .15, -8.1, H2, { to: 'muuseum', label: 'Mine muuseumisse', w: 1.6 });
          K.valgus(cx, 3.8, -8, 0xffffff, 9, 14); K.valgus(cx, 3.8, -3, 0xffffff, 8, 12);
        }
      }
    }
  });
}
