// Sillapää mõis Räpinas: kahekorruseline hele härrastemaja sammastega järve poole, roosiaed pargis, sees koduloo- ja aiandusmuuseum. Frame: +z looks east to the dam lake.
{
  const T = THREE, PI = Math.PI;
  const SEIN = 0xe8d9a8, VALGE = 0xf4f0e2, KATUS = 0x8a4634, KLAAS = 0x35495a, KIVI = 0x8d877c, PUU = 0x7a5432, TUME = 0x3a2c20, ROH = 0x4f7a3a;
  const P = [[17, 6], [11, 6], [11, 7.3], [5.9, 7.2], [5.5, 11.1], [-7, 11.1], [-7.1, 7.2], [-11.7, 7.3], [-11.6, 5.7], [-17.8, 5.7], [-17.9, 9.8], [-30.7, 9.5], [-30.6, -11.4], [-9.7, -11.3], [-9.8, -9], [-4.2, -8.9], [-4, -13.7], [2.5, -13.5], [2.5, -8.7], [9, -8.5], [9, -10.8], [29.4, -10.6], [29.3, 10.3], [17, 10.2]];
  function kelp(x0, z0, x1, z1, y, h) {
    const w = x1 - x0, d = z1 - z0, k = Math.min(w, d) / 2, A = [x0, y, z0], B = [x1, y, z0], C = [x1, y, z1], D = [x0, y, z1];
    const E = w >= d ? [x0 + k, y + h, z0 + d / 2] : [x0 + w / 2, y + h, z0 + k], F = w >= d ? [x1 - k, y + h, z0 + d / 2] : [x0 + w / 2, y + h, z1 - k];
    const t = w >= d ? [D, C, F, D, F, E, B, A, E, B, E, F, A, D, E, C, B, F] : [A, D, F, A, F, E, C, B, E, C, E, F, B, A, E, D, C, F], g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(t.flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(t.length * 2), 2)); g.computeVertexNormals(); return g;
  }
  let SILT;
  const silt = K => SILT ||= K.tex(512, 128, g => { g.fillStyle = '#f4f0e2'; g.fillRect(0, 0, 512, 128); g.strokeStyle = '#5a3a20'; g.lineWidth = 8; g.strokeRect(4, 4, 504, 120); g.fillStyle = '#3a2414'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 56px Georgia,serif'; g.fillText('SILLAPÄÄ', 256, 46); g.font = '34px Georgia,serif'; g.fillText('koduloo- ja aiandusmuuseum', 256, 96, 490); });
  const tahvel = (K, x, y, z, a, w) => { const m = K.mesh(new T.PlaneGeometry(w, w / 4), silt(K), x, y, z); m.rotation.y = a; };

  Koht({
    id: 'rapina_sillapaa', nimi: 'Sillapää mõis', x: 161406, z: 143197, a: 1.828, r: 48, kaugus: 450, etak: [694092], takso: [161385, 143179, 0.0],
    valis(K) {
      const o = K.o, G = () => K.G, M = c => K.mat(c), box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      const maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const nurk = (x, y, z, geo, c, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz); return m; };
      P.forEach((p, i) => {
        const q = P[(i + 1) % P.length], dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), mx = (p[0] + q[0]) / 2, mz = (p[1] + q[1]) / 2;
        let nx = -dz / L, nz = dx / L; const sees = (x, z) => { let s = 0; P.forEach((u, j) => { const v = P[(j + 1) % P.length]; if ((u[1] > z) != (v[1] > z) && x < u[0] + (z - u[1]) / (v[1] - u[1]) * (v[0] - u[0])) s ^= 1; }); return s; }; if (sees(mx + nx * .4, mz + nz * .4)) { nx = -nx; nz = -nz; }
        const ry = Math.atan2(nx, nz), at = (s, o) => [p[0] + dx * s / L + nx * o, p[1] + dz * s / L + nz * o], riba = (y0, y1, o, c, solid) => K.kastR(mx + nx * o, mz + nz * o, a, L / 2 + .04, .16, y0, y1, M(c), solid);
        riba(-1.5, 8.6, -.16, SEIN, true); riba(-1.5, .75, -.11, KIVI, false); riba(4.3, 4.55, -.08, VALGE, false); riba(8.2, 8.75, -.04, VALGE, false);
        const n = Math.floor((L - .5) / 2.6);
        for (let k = 0; k < n; k++) {
          const s = L / 2 + (k - (n - 1) / 2) * 2.6, front = mz > 11 && Math.abs(at(s, 0)[0] + .75) < 1.4;
          for (const y of [2.3, 6.4]) {
            if (front && y < 4) continue;
            const b = (w, h, t, o, c, yy = y, dsx = 0) => { const [x, z] = at(s + dsx, o); nurk(x, yy, z, new T.BoxGeometry(w, h, t), c, 0, ry); };
            b(1.35, 2.25, .06, .03, VALGE); b(1.1, 2, .06, .05, KLAAS); b(.07, 2, .05, .08, VALGE); b(1.1, .07, .05, .08, VALGE, y + .4); b(1.55, .14, .2, .08, VALGE, y + 1.22);
          }
        }
        for (const s of [.12, L - .12]) { const [x, z] = at(s, .02); nurk(x, 4.3, z, new T.BoxGeometry(.3, 8.6, .1), VALGE, 0, ry); }
      });
      for (const [x0, z0, x1, z1, h] of [[-31.3, -12, -9.2, 10.3, 4.4], [-12, -9.5, 11.4, 7.7, 3.8], [8.5, -11.4, 30, 10.9, 4.4], [-18.2, -8, -11, 6.3, 2.4], [8, -8, 17.5, 6.6, 2.4], [-4.5, -14.2, 3, -5, 2.6]]) K.mesh(kelp(x0, z0, x1, z1, 8.75, h), M(KATUS));
      for (const [x, z] of [[-24, -1], [-15, -1], [-7, -1], [6, -1], [14, -1], [23, -1]]) { box(x - .4, 9, z - .4, x + .4, 13.6, z + .4, 0xa86a50); box(x - .5, 13.6, z - .5, x + .5, 13.85, z + .5, TUME); }
      box(-7.4, -1, 11.1, 5.9, .14, 14.6, KIVI); K.pind(-7.4, 11.1, 5.9, 14.6, .14);
      for (let k = 1; k <= 3; k++) { box(-6.6, -2, 14.2 + k * .4, 5.1, .14 - k * .2, 14.6 + k * .4, KIVI); K.pind(-6.6, 14.2 + k * .4, 5.1, 14.6 + k * .4, .14 - k * .2); }
      for (const x of [-6, -2.65, 1.15, 4.5]) {
        box(x - .48, .14, 13.2, x + .48, .45, 14.16, VALGE); nurk(x, 3.95, 13.68, new T.CylinderGeometry(.3, .37, 7, 14), VALGE);
        box(x - .5, 7.45, 13.3, x + .5, 7.75, 14.06, VALGE); for (const s of [-1, 1]) nurk(x + s * .38, 7.4, 13.68, new T.CylinderGeometry(.17, .17, .8, 8), 0xe0dccb, PI / 2);
        K.ring(x, 13.68, .42, -1, 7.7);
      }
      box(-6.8, 7.75, 11, 5.3, 8.75, 14.2, VALGE);
      { const s = new T.Shape(); s.moveTo(-6.3, 0); s.lineTo(6.3, 0); s.lineTo(0, 2.7); const g = new T.ExtrudeGeometry(s, { depth: 3.2, bevelEnabled: false }); K.mesh(g, M(VALGE), -.75, 8.75, 10.9); for (const q of [-1, 1]) nurk(-.75 + q * 3.2, 10.22, 12.5, new T.BoxGeometry(7.1, .16, 3.6), KATUS, 0, 0, -q * Math.atan2(2.7, 6.3)); nurk(-.75, 9.75, 14.13, new T.CylinderGeometry(.5, .5, .08, 14), SEIN, PI / 2); }
      box(-1.75, .14, 11.1, .25, 3.3, 11.2, VALGE); for (const q of [-1, 1]) box(-.75 + q * .46 - .4, .14, 11.2, -.75 + q * .46 + .4, 2.9, 11.26, 0x5a3a24); box(-1.55, 2.95, 11.2, .05, 3.22, 11.25, KLAAS);
      for (const x of [-.9, -.6]) nurk(x, 1.35, 11.3, new T.SphereGeometry(.05, 8, 6), 0xc8a040);
      tahvel(K, -.75, 3.95, 11.18, 0, 3.4);
      K.uks(-.75, 11.3, 0, { to: 'muuseum', label: 'Astu muuseumi', w: 1.8, y: .14 });
      for (const [cx, cz] of [[-13, 17.5], [11.5, 17.5], [-23, 17], [21.5, 17]]) {
        const h = maa(cx, cz); box(cx - 3, h - .6, cz - 1.3, cx + 3, h + .22, cz + 1.3, 0x6a5038); K.takista(cx - 3, h - 1, cz - 1.3, cx + 3, h + .5, cz + 1.3);
        for (let i = 0; i < 18; i++) { const x = cx - 2.5 + (i % 6) + K.rnd() * .3, z = cz - .8 + (i / 6 | 0) * .8; nurk(x, h + .45, z, new T.SphereGeometry(.28, 6, 4), ROH); nurk(x + .05, h + .75, z, new T.SphereGeometry(.13, 6, 4), [0xc0303a, 0xe88aa0, 0xf4e0c0, 0xd8506a][(i + (cx > 0)) % 4]); }
      }
      for (const x of [-7.5, 6]) { const h = maa(x, 21); box(x - .9, h + .42, 20.8, x + .9, h + .5, 21.3, PUU); box(x - .9, h + .6, 21.3, x + .9, h + 1, 21.38, PUU); for (const q of [-.75, .65]) box(x + q, h - .3, 20.85, x + q + .1, h + .42, 21.3, TUME); K.takista(x - .9, h - 1, 20.8, x + .9, h + .45, 21.38); K.iste(x, 21.05, 0, { h: .48, y: h }); }
      const aednik = K.inimene({ x: 8.6, z: 20.2, y: maa(8.6, 20.2), a: -.6, nimi: 'aednik Silvi', pose: 'seisab', jutt: ['roose ei nopi', 'park on vanem kui su opel', 'siin kasvab ligi kaheksasada sorti puud-põõsast', 'jõgi teeb majale kaela ümber', 'aianduskool on siit kiviga visata, ära viska'], look: { top: 0x4f7a3a, hair: 0xb8b0a0, age: 61, female: 1 } });
      K.tegu({ id: 'roos', x: -10, z: 19.4, y: maa(-10, 19.4), r: 1.8, label: 'Nuusuta roosi', fn: () => { const g = G(), n = o.roos = (o.roos || 0) + 1; g.say(g.P, ['nagu mõisaproua', 'mesilane oli enne ees', 'see lõhnab paremini kui Kak'][(n - 1) % 3], 2.4); if (n == 1) g.add(40, 'nuusutasid mõisa roosi'); if (n == 4) g.say(aednik, 'aitab, lõhn saab otsa', 2.4); } });
      K.tegu({ id: 'sambad', x: 4.5, z: 15.8, y: maa(4.5, 15.8), r: 1.6, label: 'Loe sambad üle', fn: () => { const g = G(); g.say(g.P, 'üks kaks kolm neli. kõik alles', 2.6); if (!o.sambad) { o.sambad = 1; g.add(30, 'lugesid sambad üle'); } } });
    },
    kauge(K) { const M = c => K.mat(c); K.box(-30.7, -1, -11, 29.4, 8.7, 10, M(SEIN), false); K.mesh(kelp(-31, -11.5, 30, 10.5, 8.7, 4.4), M(KATUS)); K.box(-7, -1, 10, 5.5, 9, 14, M(VALGE), false); },
    sees: {
      muuseum: { tee(K) {
        const o = K.o, G = () => K.G, M = c => K.mat(c), box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
        const nurk = (x, y, z, geo, c, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz); return m; };
        const X0 = -10, X1 = 9, Z0 = -6.6, Z1 = 10.9, H = 4;
        K.pind(X0, Z0, X1, Z1, .14); box(X0, -.1, Z0, X1, .14, Z1, 0x9a7248);
        for (let i = 0; i < 16; i += 2) box(X0 + i * 1.19, .14, Z0, X0 + i * 1.19 + 1.19, .146, Z1, 0x8a6440);
        const sein = { h: H, t: .2, m: M(0xd8c9a0), y: .14 };
        K.sein(X0, Z0, X1, Z0, sein); K.sein(X0, Z1, X1, Z1, sein); K.sein(X0, Z0, X0, Z1, sein); K.sein(X1, Z0, X1, Z1, sein); box(X0, H + .14, Z0, X1, H + .3, Z1, 0xf0ead8);
        for (const [x, z] of [[X0 + .11, -2], [X0 + .11, 5], [X1 - .11, -2], [X1 - .11, 5]]) { box(x - .02, 1.1, z - .8, x + .02, 3.4, z + .8, VALGE); box(x - .04, 1.22, z - .68, x + .04, 3.28, z + .68, 0xbfd8e8); box(x - .06, 1.22, z - .04, x + .06, 3.28, z + .04, VALGE); }
        box(-1.75, .14, Z1 - .16, .25, 3, Z1 - .1, 0x5a3a24);
        K.uks(-.75, Z1 - .2, PI, { to: null, label: 'Mine välja', w: 1.8, y: .14 });
        tahvel(K, -.75, 3.4, Z1 - .18, PI, 2.8);
        for (const [x, z, sisu] of [[-6, 6.5, 0], [4.8, 6.5, 1], [-6, .5, 2]]) {
          box(x - 1, .14, z - .5, x + 1, 1, z + .5, TUME, true); box(x - .95, 1, z - .45, x + .95, 1.04, z + .45, 0x2e5a44);
          for (const [a, b] of [[-1, -.5], [.96, -.5], [-1, .46], [.96, .46]]) box(x + a, 1, z + b, x + a + .04, 1.35, z + b + .04, 0xc8a040);
          for (let i = 0; i < 4; i++) { const u = x - .65 + i * .43; if (sisu == 0) { box(u - .14, 1.04, z - .2, u + .14, 1.055, z + .2, 0xf0e8d0); nurk(u, 1.07, z, new T.SphereGeometry(.07, 6, 4).scale(1, .2, 2), ROH, 0, i * .5); } else if (sisu == 1) nurk(u, 1.16, z, new T.CylinderGeometry(.09, .12, .24, 8), [0xb86a3a, 0x8a4a2a, 0xd8c8a0, 0x6a7a8a][i]); else { box(u - .03, 1.04, z - .3, u + .03, 1.08, z + .3, PUU); box(u - .1, 1.04, z + .2, u + .1, 1.09, z + .3, 0x6a6a70); } }
        }
        box(-9.8, .14, -6.4, -5.6, 2.6, -5.9, PUU, true); for (let r = 0; r < 3; r++) { box(-9.7, .8 + r * .6, -5.95, -5.7, .84 + r * .6, -5.82, TUME); for (let i = 0; i < 9; i++) nurk(-9.45 + i * .44, 1 + r * .6, -5.82, new T.CylinderGeometry(.11, .11, .28, 8), [0xc8a860, 0x8a9a5a, 0xb06a4a, 0xd8d0b0][(i + r) % 4]); }
        for (const x of [2.4, 4.4]) for (const z of [-5.6, -4]) box(x, .14, z, x + .14, 2, z + .14, PUU, true); box(2.4, 1.9, -5.6, 4.54, 2.05, -5.46, PUU); box(2.4, 1.9, -4, 4.54, 2.05, -3.86, PUU); box(2.55, .9, -5.3, 4.4, .96, -4.2, 0xe8e0cc); for (let i = 0; i < 14; i++) box(2.6 + i * .13, .965, -5.3, 2.66 + i * .13, .97, -4.2, [0x8a3a3a, 0x3a5a7a, 0xc8a040][i % 3]); K.takista(2.4, 0, -5.6, 4.54, 1.2, -3.86);
        box(6.3, .14, -5.9, 7.7, .62, -4.7, 0x7a2f38, true); box(6.3, .62, -5.9, 7.7, 1.9, -5.65, 0x7a2f38); for (const x of [6.2, 7.6]) box(x, .62, -5.7, x + .2, .9, -4.75, TUME); K.iste(7, -5.1, 0, { h: .5, y: .14 });
        nurk(-9, 2.1, 9.4, new T.CylinderGeometry(.6, .6, 3.9, 16), 0xe8e4da); for (const y of [.3, 1.4, 2.6, 3.9]) nurk(-9, y, 9.4, new T.CylinderGeometry(.66, .66, .14, 16), 0xc8c4b8); K.ring(-9, 9.4, .66, 0, H);
        for (let i = 0; i < 5; i++) { const x = -3.6 + i * 1.3; box(x - .5, 1.5, Z0 + .1, x + .5, 2.8, Z0 + .13, 0x5a3a24); box(x - .43, 1.57, Z0 + .13, x + .43, 2.73, Z0 + .14, 0xf0e8d0); nurk(x, 2.15, Z0 + .15, new T.BoxGeometry(.03, .9, .01), 0x4a6a2a, 0, 0, i * .1 - .2); for (let j = 0; j < 5; j++) nurk(x + (j % 2 ? .13 : -.13), 1.85 + j * .17, Z0 + .16, new T.SphereGeometry(.07, 6, 4).scale(1.8, .7, .2), [ROH, 0x7a8a3a, 0x8a6a2a][i % 3], 0, 0, j % 2 ? .6 : -.6); }
        const giid = K.inimene({ x: -2.8, z: 3, y: .14, a: .6, nimi: 'giid Maimu', pose: 'seisab', jutt: ['mõisa ehitati ligi kümme aastat', 'teine korrus tuli peale alles 1938', 'näpud klaasist eemale', 'sisustus pole säilinud, mina olen', 'külalisraamat on laua peal', 'härra tool on härra jaoks. härrat pole, istu siis'], look: { top: 0x5a2a3a, hair: 0x9a8a7a, glasses: 1, age: 64, female: 1 } });
        K.inimene({ x: 5.8, z: 2, y: .14, a: -2.2, nimi: 'külastaja Arvo', pose: 'seisab', jutt: ['meil oli kodus sama vikat', 'see purk on minust vanem', 'ma tulin vihma pärast', 'kus siin puhvet on v'], look: { top: 0x3a4a5a, hair: 0x6a6a6a, age: 57 } });
        box(.9, .14, 7.6, 1.9, .9, 8.4, PUU, true); box(1.1, .9, 7.8, 1.7, .94, 8.2, 0xf4eede);
        const tegu = (id, x, z, label, fn) => K.tegu({ id, x, z, y: .14, r: 1.5, label, fn });
        tegu('raamat', 1.4, 7, 'Kirjuta külalisraamatusse', () => { const g = G(), n = o.raamat = (o.raamat || 0) + 1; g.say(g.P, ['käisime siin. opel ootab', 'väga ilus, puhvetit pole', 'Kerb oli ka'][(n - 1) % 3], 2.6); if (n == 1) g.add(60, 'jätsid jälje mõisa raamatusse'); });
        tegu('herbaarium', -1, -5.6, 'Uuri herbaariumi', () => { const g = G(), n = o.herb = (o.herb || 0) + 1; g.say(g.P, K.pick(['see on naat. aias sama', 'kuivanud nagu mu suu hommikul', 'ladina keeles on ta targem']), 2.6); if (n == 1) g.add(40, 'uurisid herbaariumi'); });
        tegu('purk', -7.6, -5, 'Raputa seemnepurki', () => { const g = G(); g.varu?.helid?.mangi('klirin', g.P?.p?.x, g.P?.p?.z, .6); g.say(g.P, 'krõbin krõbin', 1.6); g.hiljem?.(1.5, () => g.say(giid, K.pick(['need on eksponaadid', 'kui maha ajad, külvad ise', 'pane tagasi']), 2.2)); });
        tegu('kangas', 3.4, -3.2, 'Proovi kangastelgi', () => { const g = G(), n = o.kangas = (o.kangas || 0) + 1; g.say(g.P, ['klõks. lõng läks sõlme', 'klõks klõks. triip tuli kõver', 'üks sentimeeter valmis'][Math.min(n, 3) - 1], 2.4); if (n == 3) g.add(90, 'kudusid sentimeetri vaipa'); });
        K.valgus(0, 3.4, 4, 0xfff0d4, 9, 16); K.valgus(-4, 3.4, -3, 0xfff0d4, 7, 12); K.valgus(5, 3.4, -2, 0xfff0d4, 6, 12);
        for (const [x, z] of [[0, 4], [-4, -3], [5, -2]]) { nurk(x, 3.8, z, new T.CylinderGeometry(.02, .02, .5, 5), 0x8a6a2a); K.mesh(new T.SphereGeometry(.2, 8, 6), new T.MeshBasicMaterial({ color: 0xfff2c0 }), x, 3.45, z); }
      } }
    }, tapp: []
  });
}
