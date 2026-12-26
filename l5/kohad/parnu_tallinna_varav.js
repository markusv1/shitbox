// Pärnu Tallinna värav, the last Swedish rampart gate (17th c.): vaulted passage one walks through, the pilastered front with the arms towards the moat, the plain house towards the old town, grass rampart on both sides. Frame: the middle of the gate house, +z into the old town.
{
  const T = THREE, PI = Math.PI, LAI = 2.2, VOLV = 2.7, Z1 = -9.4, Z2 = 9.1, B = 4.35, F = 6.75, H1 = 6.8, H2 = 6.2;
  const RO = 0xd8b4a2, KR = 0xe2cdb6, HALL = 0xc6c0b2, TUM = 0x9a958a, KATUS = 0x9a4a34, PUIT = 0x4a3222, MURU = 0x70883e, KIVI = 0x8d877a;
  const sm = q => q < 0 ? 0 : q > 1 ? 1 : q;
  const vall = (x, z) => { const u = Math.abs(x), ots = x > 0 ? 19 : 14.5; if (u < F || u > ots || z < -13 || z > 2.5) return 0; return 4.4 * Math.min(sm((z + 13) / 5), sm((2.5 - z) / 4), sm((ots - u) / 5)); };
  let PILT;
  const pilt = K => PILT ||= K.tex(512, 256, g => {
    g.fillStyle = '#c6c0b2'; g.fillRect(0, 0, 512, 256); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#2f5a86'; g.beginPath(); g.moveTo(68, 70); g.lineTo(188, 70); g.lineTo(188, 160); g.quadraticCurveTo(180, 225, 128, 244); g.quadraticCurveTo(76, 225, 68, 160); g.fill(); g.strokeStyle = '#e0bc50'; g.lineWidth = 8; g.stroke();
    g.fillStyle = '#e8e4da'; for (const [x, y, r] of [[82, 150, 16], [90, 168, 18], [80, 186, 13]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.fillStyle = '#e8c0a0'; g.fillRect(92, 158, 44, 18); g.fillStyle = '#e0bc50'; g.fillRect(134, 100, 12, 110); g.fillRect(114, 128, 52, 12);
    g.beginPath(); g.moveTo(84, 62); for (const [x, y] of [[80, 20], [104, 40], [128, 8], [152, 40], [176, 20], [172, 62]]) g.lineTo(x, y); g.fill();
    g.fillStyle = '#3a3228'; g.font = 'bold 34px Georgia,serif'; g.fillText('TALLINNA VÄRAV', 384, 60, 250); g.font = '26px Georgia,serif'; g.fillText('Rootsi aja vallivärav', 384, 110, 250); g.fillStyle = '#7a3a2a'; g.font = 'bold 30px Georgia,serif'; g.fillText('VÄRAVAMAKS 1 €', 384, 180, 240); g.strokeStyle = '#3a3228'; g.lineWidth = 3; g.strokeRect(262, 30, 244, 108); g.strokeRect(262, 156, 244, 50);
  });
  Koht({
    id: 'parnu_tallinna_varav', nimi: 'Tallinna värav', x: -13054, z: 116432.2, a: 2.465, r: 34, kaugus: 350, etak: [87930], takso: [-13036, 116420.5, -1.55],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const ott = new Map(), tri = (c, a, b, d) => { let l = ott.get(c); if (!l) ott.set(c, l = []); l.push(...a, ...b, ...d); }, nel = (c, a, b, d, e) => { tri(c, a, b, d); tri(c, a, d, e); };
      const kast = (c, x0, y0, z0, x1, y1, z1) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), false);
      const esi = (c, z, W2, H, s) => {
        for (const q of [-1, 1]) nel(c, [q * LAI, -1, z], [q * W2, -1, z], [q * W2, H, z], [q * LAI, H, z]);
        const p = i => [-Math.cos(i / 10 * PI) * LAI, VOLV + Math.sin(i / 10 * PI) * LAI];
        for (let i = 0; i < 10; i++) { const [ax, ay] = p(i), [bx, by] = p(i + 1); nel(c, [ax, ay, z], [bx, by, z], [bx, H, z], [ax, H, z]); const k = 1.17, k2 = y => VOLV + (y - VOLV) * k; nel(i % 2 ? HALL : TUM, [ax, ay, z + s * .1], [bx, by, z + s * .1], [bx * k, k2(by), z + s * .1], [ax * k, k2(ay), z + s * .1]); }
        for (const q of [-1, 1]) for (let j = 0; j < 6; j++) kast(j % 2 ? HALL : TUM, q < 0 ? -LAI - .4 : LAI, j * .45, z - .1, q < 0 ? -LAI : LAI + .4, j * .45 + .44, z + .1);
        kast(TUM, -.25, VOLV + LAI - .05, z - .16, .25, VOLV + LAI + .55, z + .16);
      };
      esi(RO, Z1, F, H1, -1); esi(KR, Z2, B, H2, 1);
      for (const q of [-1, 1]) nel(KIVI, [q * LAI, -1, Z1], [q * LAI, -1, Z2], [q * LAI, VOLV, Z2], [q * LAI, VOLV, Z1]);
      for (let i = 0; i < 10; i++) { const p = i => [-Math.cos(i / 10 * PI) * LAI, VOLV + Math.sin(i / 10 * PI) * LAI], [ax, ay] = p(i), [bx, by] = p(i + 1); nel(0xa8a090, [ax, ay, Z1], [bx, by, Z1], [bx, by, Z2], [ax, ay, Z2]); }
      for (let j = 0; j < 14; j++) { const z0 = Z1 + j * (Z2 - Z1) / 14, z1 = z0 + (Z2 - Z1) / 14; for (let i = 0; i < 4; i++) { const x0 = -LAI + i * LAI / 2, x1 = x0 + LAI / 2, p = (x, z) => [x, maa(x, z) + .06, z]; nel((i + j) % 2 ? 0x77726a : 0x8a847a, p(x0, z0), p(x1, z0), p(x1, z1), p(x0, z1)); } }
      for (const [z, s] of [[Z1 + .3, 1], [Z2 - .3, -1]]) for (const q of [-1, 1]) { const x = q * (LAI - .08); kast(PUIT, x - .06, maa(x, z) + .08, Math.min(z, z + s * 1.9), x + .06, 3.0, Math.max(z, z + s * 1.9)); for (const y of [.6, 1.7, 2.7]) kast(0x26262a, x - .08, y, Math.min(z, z + s * 1.9), x + .08, y + .09, Math.max(z, z + s * 1.9)); }
      for (const q of [-1, 1]) { nel(RO, [q * F, -1, Z1], [q * F, -1, 0], [q * F, H1, 0], [q * F, H1, Z1]); nel(KR, [q * B, -1, 0], [q * B, -1, Z2], [q * B, H2, Z2], [q * B, H2, 0]); nel(RO, [q * B, -1, 0], [q * F, -1, 0], [q * F, H1, 0], [q * B, H1, 0]); nel(RO, [q * B, H2, 0], [0, H2, 0], [0, H1, 0], [q * B, H1, 0]); }
      for (const x of [-6.45, -3.45, 3.45, 6.45]) { kast(HALL, x - .38, .5, Z1 - .22, x + .38, H1 - .6, Z1); kast(TUM, x - .5, -.6, Z1 - .3, x + .5, .5, Z1); kast(TUM, x - .5, H1 - .6, Z1 - .3, x + .5, H1 - .3, Z1); }
      for (const q of [-1, 1]) { kast(TUM, q < 0 ? -F : LAI + .4, -.6, Z1 - .1, q < 0 ? -LAI - .4 : F, .45, Z1); for (const y of [1.2, 3.6]) { kast(HALL, q * 4.95 - .55, y - .12, Z1 - .08, q * 4.95 + .55, y + 1.42, Z1); kast(0x2e2a26, q * 4.95 - .38, y, Z1 - .11, q * 4.95 + .38, y + 1.25, Z1); } }
      kast(HALL, -F - .15, H1 - .3, Z1 - .35, F + .15, H1 + .25, Z1 + .1); kast(TUM, -F - .25, H1 + .25, Z1 - .45, F + .25, H1 + .42, Z1 + .15);
      { const y = H1 + .42, z = Z1 - .15; tri(RO, [-4.4, y, z], [4.4, y, z], [0, y + 2.3, z]); for (const s of [-1, 1]) { nel(HALL, [s * 4.6, y, z - .15], [0, y + 2.42, z - .15], [0, y + 2.75, z - .15], [s * 4.9, y + .12, z - .15]); nel(TUM, [s * 4.9, y + .12, z - .15], [0, y + 2.75, z - .15], [0, y + 2.75, z + .3], [s * 4.9, y + .12, z + .3]); } tri(RO, [-4.4, y, z + .3], [4.4, y, z + .3], [0, y + 2.3, z + .3]); }
      const tahvel = (u0, u1, v0, v1, w, h, x, y, z, a) => { const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, (u0 + (u1 - u0) * uv.getX(k)) / 512, 1 - (v1 - (v1 - v0) * uv.getY(k)) / 256); const m = K.mesh(q, pilt(K), x, y, z); m.rotation.y = a; };
      tahvel(58, 198, 4, 250, .95, 1.65, 0, H1 + 1.38, Z1 - .2, PI); tahvel(262, 506, 30, 138, 2.4, 1.05, 0, H1 - .9, Z1 - .02, PI);
      for (const q of [-1, 1]) for (const [y, x] of [[1.1, 3.35], [4.1, 3.35], [4.5, 1.2]]) { kast(0xf2eee2, q * x - .48, y - .08, Z2, q * x + .48, y + 1.18, Z2 + .08); kast(0x3a4650, q * x - .38, y, Z2, q * x + .38, y + 1.08, Z2 + .1); kast(0xf2eee2, q * x - .03, y, Z2, q * x + .03, y + 1.08, Z2 + .12); }
      for (const q of [-1, 1]) for (const z of [2.2, 5, 7.6]) for (const y of [1.2, 3.9]) { kast(0xf2eee2, q * B - .06, y - .08, z - .48, q * B + .06, y + 1.18, z + .48); kast(0x3a4650, q * B - .09, y, z - .38, q * B + .09, y + 1.08, z + .38); }
      kast(HALL, -B - .15, H2 - .2, Z2 - .1, B + .15, H2 + .1, Z2 + .2); tahvel(262, 506, 30, 138, 2, .9, 0, 5.55, Z2 + .12, 0);
      { const e = H2 + .1, h = 8.6, x = B + .35, z = Z2 + .25; for (const q of [-1, 1]) nel(KATUS, [q * x, e, 0], [q * x, e, z], [0, h, z], [0, h, 0]); tri(KR, [-B, e, Z2], [B, e, Z2], [0, h - .1, Z2]); }
      { const e = H1 + .4, h = 8.9, zm = (Z1 + .1) / 2, x = F + .3; nel(KATUS, [-x, e, .3], [x, e, .3], [x - 3, h, zm], [-x + 3, h, zm]); nel(KATUS, [-x, e, Z1 + .15], [x, e, Z1 + .15], [x - 3, h, zm], [-x + 3, h, zm]); for (const q of [-1, 1]) tri(KATUS, [q * x, e, Z1 + .15], [q * x, e, .3], [q * (x - 3), h, zm]); }
      for (const [a, b] of [[F, 19], [-14.5, -F]]) {
        const nx = 9, nz = 12, p = (i, j) => { const x = a + (b - a) * i / nx, z = -13 + 15.5 * j / nz; return [x, maa(x, z) + vall(Math.abs(x) < F + .01 ? Math.sign(x) * (F + .01) : x, z) - .02, z]; };
        for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) nel((i * 3 + j * 5) % 4 ? MURU : 0x687f38, p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1));
        K.pind(Math.min(a, b), -13, Math.max(a, b), 2.5, (x, z) => maa(x, z) + vall(x, z));
      }
      for (const [c, l] of ott) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(l, 3)); g.computeVertexNormals(); K.mesh(g, K.mat(c, { side: T.DoubleSide })); }
      for (const q of [-1, 1]) { K.takista(Math.min(q * LAI, q * F), -2, Z1 - .1, Math.max(q * LAI, q * F), 9, 0); K.takista(Math.min(q * LAI, q * B), -2, 0, Math.max(q * LAI, q * B), 9, Z2 + .1); for (const x of [3.45, 6.45]) K.takista(q * x - .5, -1, Z1 - .32, q * x + .5, 5, Z1); }
      K.takista(-LAI, 4.7, Z1, LAI, 9, Z2); K.valgus(0, 3.8, -1, 0xffd8a0, 5, 11);
      { const x = -3.4, z = 10.2, h = maa(x, z); kast(0x8a6038, x - .8, h + .4, z - .2, x + .8, h + .47, z + .25); kast(0x26262a, x - .75, h, z - .15, x - .65, h + .4, z + .2); kast(0x26262a, x + .65, h, z - .15, x + .75, h + .4, z + .2); K.takista(x - .8, h, z - .2, x + .8, h + .45, z + .25); K.iste(x, z + .02, 0, { h: .47, y: h }); }
      const vaht = K.inimene({ x: 3.2, z: 10.3, y: maa(3.2, 10.3), a: -.35, nimi: 'väravavaht Uudo', pose: 'seisab', jutt: ['värav on lahti juba paarsada aastat', 'enne oli neid mitu, mina valvan viimast', 'Tallinna poole otse, aga kauge', 'vallikraavis ujuvad pardid, mitte vaenlased', 'opel läbi ei mahu. proovitud'], look: { top: 0x6a3a2a, hair: 0x9a9288, age: 66 } });
      const tegu = (id, x, z, label, fn, r = 1.8, y = maa(x, z)) => K.tegu({ id, x, z, y, r, label, fn });
      tegu('maks', 2.1, 11, 'Maksa väravamaks (1 €)', () => { const g = G(), n = o.maks = (o.maks || 0) + 1; if (!g.maksa?.(1)) { o.maks--; return g.say(vaht, 'siis mine tasuta, aga häbiga', 2.6); } g.say(vaht, ['aitäh. kviitung on suusõnaline', 'teist korda v. rikas mees', 'ma ostan selle eest saia'][(n - 1) % 3], 2.6); if (n == 1) g.add(60, 'maksid väravamaksu'); });
      tegu('kaja', 0, -1, 'Karju võlvi all', () => { const g = G(), s = K.pick(['HALLOOO', 'TORJAAA', 'ÕLUUUT', 'KUS OPEL ON']); g.say(g.P, s, 1.6); g.hiljem?.(1.2, () => g.say(vaht, s.toLowerCase() + '... ooo... oo', 2.2)); if (!o.kaja) { o.kaja = 1; g.add(40, 'kuulasid võlvi kaja'); } }, 2.2);
      tegu('vapp', 0, -13, 'Vaata vappi', () => { const g = G(); g.say(g.P, K.pick(['käsi pilvest, rist käes', 'sambad on neli, lugesin', 'siit tulid sisse tähtsad mehed. ja nüüd meie']), 2.6); if (!o.vapp) { o.vapp = 1; g.add(50, 'uurisid Tallinna väravat'); } }, 2.2);
      tegu('valllt', 10, -5, 'Vaata vallikraavi', () => { const g = G(); g.say(g.P, K.pick(['pardid valvavad', 'siit oleks hea kahurit lasta. või kive visata', 'kõrge. ära kuku']), 2.6); if (!o.vall) { o.vall = 1; g.add(70, 'ronisid vallile'); } }, 3, maa(10, -5) + 4.4);
    }, tapp: []
  });
}
