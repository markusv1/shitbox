// Otepää linnamägi: piiskopilinnuse telliskivivaremed mäe otsas, trepp üles, vaateplats linna poole, väljakaevamine ja vibulaskmine. Raam: mäe tipp, +z lõunasse, +x itta.
{
  const T = THREE, PI = Math.PI, X0 = 105801, Z0 = 150128;
  const TE = [0xa4573c, 0x93503a, 0xb0664a], KI = [0x8c877c, 0x9a958a, 0x7c776e], PU = 0x8a6a44, TU = 0x54381f, VA = 0xf1ead8;
  const maa = (x, z) => World.ground(X0 + x, Z0 + z) - World.ground(X0, Z0);
  Koht({
    id: 'otepaa_linnamagi', nimi: 'Otepää linnamägi', x: X0, z: Z0, a: 0, r: 85, kaugus: 420, jata: true, takso: [105745, 150053, 0.9],
    valis(K) {
      const g = () => K.G, o = K.o, b = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
      const poolt = (x, z, a, w, d, h, c, s) => { const y = maa(x, z); K.kastR(x, z, a, w / 2, d / 2, y - .8, y + h, K.mat(c), s); };
      const muur = (x0, z0, x1, z1, h0, t = 1) => {
        const L = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(L / 1.6), a = Math.atan2(-(z1 - z0), x1 - x0);
        for (let i = 0; i < n; i++) {
          const q = (i + .5) / n, x = x0 + (x1 - x0) * q, z = z0 + (z1 - z0) * q, y = maa(x, z), h = h0 * (.45 + K.rnd() * .8), k = Math.min(h, .8);
          K.kastR(x, z, a, L / n / 2 + .02, t / 2, y - .8, y + k, K.mat(K.pick(KI)));
          if (h > k) { K.kastR(x, z, a, L / n / 2, t / 2 - .08, y + k, y + h, K.mat(K.pick(TE))); K.kastR(x + (K.rnd() - .5) * .5, z, a, .25, t / 2 - .1, y + h, y + h + .14 + K.rnd() * .2, K.mat(K.pick(TE)), false); }
        }
      };
      muur(-13, -11, -5, -12, 1.8); muur(0, -12.5, 12, -13, 2.2); muur(12, -13, 14, 11, 1.6); muur(14, 11, 3, 12, 2); muur(-3, 12.5, -11, 13, 1.4); muur(-11, 13, -12, 5, 1.2); muur(-12.9, -8.6, -13, -11, 1.3);
      for (const [x0, z0, x1, z1] of [[2, -6, 9, -6.5], [9, -6.5, 9.5, 3], [2, -6, 2, 0]]) muur(x0, z0, x1, z1, .5, .8);
      { const x = 11, z = -10.5, y = maa(x, z); for (const [dx, w] of [[-1.6, 1.3], [1.6, 1.3]]) { b(x + dx - w / 2, y - 1, z - .7, x + dx + w / 2, y + 5.2 + dx * .5, z + .7, TE[0], true); b(x + dx - w / 2 - .05, y - 1, z - .75, x + dx + w / 2 + .05, y + 1.1, z + .75, KI[0]); } b(x - .95, y - 1, z - .7, x + .95, y + 2, z + .7, TE[1], true); b(x - .95, y + 3.7, z - .65, x + .95, y + 4.3, z + .65, TE[2]); for (const s of [-1, 1]) b(x + s * .95 - .3, y + 3.35, z - .66, x + s * .95 + .3, y + 3.7, z + .66, TE[1]); b(x - 2, y + 4.4, z - .5, x - 1.4, y + 4.9, z + .5, TE[2]); }
      const rada = [[-42, -73], [-31, -62], [-22, -48], [-8, -32], [-4, -20], [-3, -13]];
      for (let i = 0; i + 1 < rada.length; i++) {
        const [ax, az] = rada[i], [bx, bz] = rada[i + 1], L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L / .9), a = Math.atan2(bx - ax, bz - az);
        for (let k = 0; k < n; k++) { const q = (k + .5) / n, x = ax + (bx - ax) * q, z = az + (bz - az) * q; poolt(x, z, a, 1.7, .45, .09, i % 2 ? PU : 0x7a5c3a, false); if (k % 4 == 0) { const sx = x + Math.cos(a) * 1.05, sz = z - Math.sin(a) * 1.05, y = maa(sx, sz); b(sx - .07, y - .5, sz - .07, sx + .07, y + 1, sz + .07, TU); } }
      }
      const silt = (t, x, z, a, w = 1.5, h = .9) => { const y = maa(x, z), c = Math.cos(a), s = Math.sin(a); for (const d of [-w / 2 + .1, w / 2 - .1]) b(x + d * c - .05, y - .5, z - d * s - .05, x + d * c + .05, y + 1, z - d * s + .05, TU); const q = K.silt(t, w, h, { bg: '#f1ead8', fg: '#3a2a1c' }); q.position.set(x + s * .08, y + 1.35, z + c * .08); q.rotation.y = a; K.kastR(x, z, a, w / 2, .05, y + .9, y + 1.8, K.mat(TU)); };
      silt('OTEPÄÄ LINNAMÄGI\nlinnus 13. sajandist', -40, -76, PI, 2.2, .9); silt('PIISKOPILINNUS\ntellised 1224', -6, -8, 0, 2, .9); silt('ÄRA VII TELLIST\nKOJU', 6, 9, PI, 1.6, .8);
      { const y = maa(-2, 2); b(-2.07, y - .5, 1.93, -1.93, y + 9, 2.07, 0xd0d0d0, true); for (const [i, c] of [0x1f5fa8, 0x17181a, 0xf4f4f0].entries()) b(-1.93, y + 8.2 - i * .5, 1.98, .5, y + 8.7 - i * .5, 2.02, c); }
      const dy = Math.max(maa(-18, -5), maa(-15, -2), maa(-15, -8), maa(-18, -2), maa(-18, -8)) + .12;
      b(-18, dy - 1.6, -8.5, -14, dy, -1.5, PU); K.pind(-18, -8.5, -13.6, -1.5, dy);
      for (const [x0, z0, x1, z1] of [[-18, -8.5, -17.9, -1.5], [-18, -8.5, -14, -8.4], [-18, -1.6, -14, -1.5]]) { b(x0, dy + .95, z0, x1, dy + 1.05, z1, TU); K.takista(x0, dy - .5, z0, x1, dy + 1.1, z1); }
      for (let z = -8.45; z < -1.5; z += 1.15) b(-18, dy, z - .04, -17.9, dy + 1, z + .04, TU);
      silt('VAADE LINNALE', -16, -1.1, PI, 1.6, .4);
      K.tegu({ id: 'vaade', x: -16.6, z: -5, y: dy, r: 1.8, label: 'Vaata linna', on: () => !g().P.sc, fn: () => {
        const G = g(), [X, Z] = K.linna(-17.3, -5), [ox, oz] = K.linna(-16, -5), y = K.raam.y + dy, face = Math.atan2(-101 + 17, -273 + 5);
        const [cx, cz] = K.linna(-18.5, -6), [tx, tz] = K.linna(-101, -273), ty = World.ground(tx, tz) + 12;
        G.P.sc = { x: X, y, z: Z, face, cam: [face + PI, .1, 4], out: [ox, y, oz, face], vaade: (cam, dt, t) => { cam.position.set(cx, y + 4, cz); cam.lookAt(tx + Math.sin(t * .25) * 45, ty, tz); }, pose: m => { m.armR?.rotation.set(-2.2, 0, -.5); if (m.armR?.userData.k) m.armR.userData.k.rotation.x = -1.2; } };
        G.say(G.P, K.pick(['näe, kirikutorn', 'väike linn, suured mäed', 'sealt me tulime', 'kuskil seal on õlu']), 2.6); if (!o.vaade) { o.vaade = 1; G.add(60, 'vaatasid linna ülevalt'); }
      } });
      K.tegu({ id: 'vaade_ara', sc: 1, x: -16.6, z: -5, y: dy, r: 3, label: 'Aitab vaatamisest', on: () => !!g().P.sc?.vaade, fn: () => { const G = g(), s = G.P.sc; G.P.sc = null; G.P.p.set(...s.out.slice(0, 3)); G.P.v.set(0, 0, 0); } });
      { const y = maa(6, -2); b(4, y - .5, -4, 8.2, y + .04, .4, 0x5a4430); for (const [x, z] of [[4, -4], [8.2, -4], [4, .4], [8.2, .4]]) b(x - .05, y - .3, z - .05, x + .05, y + .5, z + .05, TU); for (const z of [-4, -1.8, .4]) b(4, y + .42, z - .01, 8.2, y + .44, z + .01, VA); for (const x of [4, 6.1, 8.2]) b(x - .01, y + .42, -4, x + .01, y + .44, .4, VA); for (let i = 0; i < 9; i++) { const x = 4.4 + K.rnd() * 3.4, z = -3.6 + K.rnd() * 3.6; b(x - .14, y, z - .07, x + .14, y + .12, z + .07, K.pick(TE)); } }
      const k = K.inimene({ x: 7.6, z: 1.3, y: maa(7.6, 1.3), a: PI, nimi: 'kaevaja Mikk', jutt: ['iga kild on vana uudis', 'siit on leitud isegi vibu otsi', 'kaeva õrnalt, mitte nagu kartulit', 'mina olen siin lõunast saadik', 'tellis on vanem kui su opel. vist'], look: { top: 0xb0883a, hair: 0x5a4028, age: 31 } });
      K.tegu({ id: 'kaeva', x: 5.5, z: 1.4, y: maa(5.5, 1.4), r: 1.6, label: 'Kaeva õrnalt', fn: () => { const n = o.kaeva = (o.kaeva || 0) + 1; const L = ['leidsid killu', 'leidsid vana naela', 'leidsid pudelikorgi', 'leidsid luu. kana oma', 'leidsid hõbemündi']; g().toast(L[(n - 1) % 5]); g().say(k, n % 5 == 0 ? 'OHO, see läheb muuseumi' : K.pick(['hm, pane kirja', 'normaalne', 'kaeva edasi']), 2.4); if (n == 5) g().add(150, 'leidsid linnamäelt mündi'); else if (n == 1) g().add(30, 'said arheoloogiks'); } });
      const mx = -8, mz = 6, sy = maa(-8, 6);
      { const tx = 8, tz = 6.5, y = maa(tx, tz); b(tx - .1, y - .4, tz - .6, tx + .1, y + .8, tz - .4, TU); b(tx - .1, y - .4, tz + .4, tx + .1, y + .8, tz + .6, TU); for (const [r, c, d] of [[.75, 0xd8c070, 0], [.55, 0xf4f4f0, .02], [.36, 0xc0392b, .04], [.16, 0xf0c830, .06]]) { const q = K.mesh(new T.CylinderGeometry(r, r, .2, 14), K.mat(c), tx - d, y + 1.3, tz); q.rotation.z = PI / 2; } K.takista(tx - .2, y - .4, tz - .75, tx + .2, y + 2, tz + .75); }
      const nool = new T.Group(); K.mesh(new T.BoxGeometry(.75, .04, .04), K.mat(TU), 0, 0, 0, nool); K.mesh(new T.BoxGeometry(.12, .12, .02), K.mat(0xc0392b), -.34, 0, 0, nool); K.g.add(nool); K.lahti(nool); nool.visible = false;
      let lend = null;
      K.tick(dt => { if (!lend) return; lend.t = Math.min(1, lend.t + dt * 1.6); const t = lend.t; nool.position.set(mx + .5 + (lend.x - mx - .5) * t, sy + 1.4 + (lend.y - sy - 1.4) * t + Math.sin(t * PI) * .5, mz + (lend.z - mz) * t); nool.rotation.z = (1 - 2 * t) * .12; if (t == 1) { const l = lend; lend = null; g().say(g().P, l.s, 2.2); if (l.p && !o.vibu) { o.vibu = 1; g().add(100, 'lasid vibuga kümnesse'); } } });
      b(mx - .2, sy - .4, mz - 1, mx, sy + .9, mz - .9, TU); b(mx - .2, sy - .4, mz + .9, mx, sy + .9, mz + 1, TU); b(mx - .2, sy + .8, mz - 1, mx, sy + .9, mz + 1, PU);
      const ty = maa(8, 6.5);
      K.tegu({ id: 'vibu', x: mx - .9, z: mz, y: maa(mx - .9, mz), r: 1.5, label: 'Lase vibuga', fn: () => { if (lend) return; const r = K.rnd(), p = r < .22; nool.visible = true; lend = { t: 0, x: 7.6, y: ty + (p ? 1.3 : r < .75 ? 1.3 + (K.rnd() - .5) : .05), z: 6.5 + (p ? 0 : r < .75 ? (K.rnd() - .5) : 2 + K.rnd()), p, s: p ? 'KÜMNESSE' : r < .75 ? K.pick(['märklauas sees', 'peaaegu keskel']) : 'mööda. tuul oli' }; } });
      const r = K.inimene({ x: -6, z: -14.5, y: maa(-6, -14.5), a: PI, nimi: 'rüütel Ülo', jutt: ['SEIS. kes tuleb', 'olgu, tule, mul on lõuna', 'see kiiver on pott, ära räägi kellelegi', 'linnust piirati mitu korda, mina pidasin vastu', 'suvel on siin etendused, talvel külm'], look: { top: 0x8a9098, hair: 0x4a3a2a, age: 45 } });
      { const y = maa(-6, -14.5); b(-5.35, y - .4, -14.55, -5.27, y + 2.6, -14.47, TU); b(-5.45, y + 2.6, -14.54, -5.17, y + 2.95, -14.48, 0xc4ccd2); }
      for (const [x, z, a] of [[4, 8, PI], [-7, -6, PI / 2], [-13, 2.5, -PI / 2]]) { const y = maa(x, z); K.asi('pink', x, z, a, { y }); K.iste(x, z, a, { h: .45, y }); }
      K.tegu({ id: 'huua', x: 1, z: -11, y: maa(1, -11), r: 1.6, label: 'Hüüa müürilt', fn: () => { g().say(g().P, K.pick(['SEE LINNUS ON NÜÜD MINU', 'VAENLANE, TOO ÕLUT', 'MA OLEN PIISKOP']), 2.4); g().hiljem?.(1.8, () => g().say(r, K.pick(['ei ole', 'seisa järjekorda', 'piiskop ei karju nii']), 2.4)); if (!o.huua) { o.huua = 1; g().add(40, 'vallutasid linnuse'); } } });
      K.tegu({ id: 'vorst', x: 3, z: 8, y: maa(3, 8), r: 1.4, label: 'Osta võileib (2 €)', fn: () => { if (!g().maksa?.(2)) return g().say(g().P, 'raha on otsas', 2); g().say(g().P, K.pick(['kiluvõileib, rüütli moodi', 'muna peal, mõnus']), 2.4); g().fx?.('gulp'); } });
      { const y = maa(3, 9.4); b(2.4, y - .3, 9.1, 3.8, y + .75, 9.8, PU, true); for (let i = 0; i < 5; i++) { b(2.55 + i * .25, y + .75, 9.3, 2.73 + i * .25, y + .8, 9.55, 0x4a3020); b(2.59 + i * .25, y + .8, 9.34, 2.69 + i * .25, y + .84, 9.5, 0xc9a870); } }
    }
  });
}
