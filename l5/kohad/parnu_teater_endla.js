// Pärnu Endla teater (1967): big pale square theatre house with a glass front behind slim columns and a grey stage tower; inside a foyer with cloakroom and buffet and the hall with a stage one can get on. Frame: the house, +x east, the main doors on the east side.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const M = (K, c) => typeof c == 'number' ? K.mat(c) : c;
  // one flat polygon, corners counter-clockwise as seen from its front
  const nurk = (K, c, p) => { const P = []; for (let i = 1; i < p.length - 1; i++) P.push(...p[0], ...p[i], ...p[i + 1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, M(K, c)); };
  // shape in (right, up) laid on a wall that looks at a, d out of it
  const plaat = (K, c, x, y, z, a, d, l) => nurk(K, c, l.map(([u, v]) => [x + u * Math.cos(a) + d * Math.sin(a), y + v, z - u * Math.sin(a) + d * Math.cos(a)]));
  const ruut = (w, h) => [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]];
  const kaar = (w, h) => { const l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) l.push([Math.cos(i / 8 * PI) * w / 2, h - w / 2 + Math.sin(i / 8 * PI) * w / 2]); return l; };
  const klaas = K => K.mat(0x36505e, { emissive: 0x14222c });
  // window: surround, glass, glazing bars
  const aken = (K, x, y, z, a, w, h, o = {}) => { const s = o.kaar ? kaar : ruut; plaat(K, o.raam ?? 0xf8f5ec, x, y - .14, z, a, .03, s(w + .32, h + .3)); plaat(K, o.klaas ?? klaas(K), x, y, z, a, .06, s(w, h)); for (const [u, v, q, r] of [[0, 0, .07, h - .05], [0, h * .42, w, .07], [0, h * .72, w, .07]]) plaat(K, o.raam ?? 0xf8f5ec, x + u * Math.cos(a), y + v, z - u * Math.sin(a), a, .08, ruut(q, r)); };
  const kast = (K, c, x0, y0, z0, x1, y1, z1, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(K, c), s);
  // hip roof over a rectangle, ridge along the longer side; in = how far the ridge ends stand in
  const kelp = (K, c, x0, z0, x1, z1, y, h, sees) => { const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, pikk = x1 - x0 >= z1 - z0, s = sees ?? Math.min(x1 - x0, z1 - z0) / 2, r0 = pikk ? [x0 + s, y + h, mz] : [mx, y + h, z0 + s], r1 = pikk ? [x1 - s, y + h, mz] : [mx, y + h, z1 - s], A = [x0, y, z1], B = [x1, y, z1], C = [x1, y, z0], D = [x0, y, z0];
    if (pikk) { nurk(K, c, [A, B, r1, r0]); nurk(K, c, [C, D, r0, r1]); nurk(K, c, [B, C, r1]); nurk(K, c, [D, A, r0]); } else { nurk(K, c, [A, B, r1]); nurk(K, c, [C, D, r0]); nurk(K, c, [B, C, r0, r1]); nurk(K, c, [D, A, r1, r0]); } };
  const keha = (K, c, x0, z0, x1, z1, h, s) => K.box(x0, -.6, z0, x1, h, z1, M(K, c), s);
  const sibul = (K, c, x, y, z, l, n = 12) => K.mesh(new T.LatheGeometry(l.map(([r, h]) => new T.Vector2(r, h)), n), M(K, c), x, y, z);
  const silt = (K, s, w, h, x, y, z, a, o) => { const m = K.silt(s, w, h, o); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); };
  const VA = 0xe4e3dc, HL = 0xc9c8c0, TU = 0x8e9296, KV = 0x55585c, KU = 0xd4a83c, PU = 0x8c2430;
  const OSAD = [[16, -35.7, 28.5, 6.3, 10], [-30.8, -34, 16, 6, 9], [-24, -24, -4, 4, 22], [-16.4, 6, 12, 25, 12], [-24.2, 9.4, -16.4, 24.8, 7], [-15.3, 25, 12, 33.3, 6], [12, 9.6, 20.4, 24.4, 7]];
  const kere = (K, lahe) => {
    for (const [x0, z0, x1, z1, h] of OSAD) { keha(K, h > 15 ? TU : VA, x0, z0, x1, z1, h, false); kast(K, h > 15 ? KV : HL, x0 - .2, h - .5, z0 - .2, x1 + .2, h + .15, z1 + .2); kast(K, KV, x0 - .08, -.5, z0 - .08, x1 + .08, .5, z1 + .08); }
    if (!lahe) return kast(K, K.mat(0x36505e), 28.5, .5, -32, 28.6, 7, 3);
    for (let z = -23; z < 4; z += 2) { kast(K, KV, -24.12, 9.4, z, -24, 21.2, z + .3); kast(K, KV, -4, 10.4, z, -3.88, 21.2, z + .3); }
    // glass front with its columns, canopy and posters
    const g = klaas(K); for (let z = -32; z < 3; z += 2.5) { kast(K, g, 28.5, .5, z + .08, 28.56, 3.5, z + 2.42); kast(K, g, 28.5, 4.3, z + .08, 28.56, 8, z + 2.42); }
    kast(K, KV, 28.5, 3.5, -32.2, 29.2, 4.3, 3.2); kast(K, VA, 28.4, 8, -33, 31.3, 8.8, 4);
    for (let z = -31; z < 4; z += 4.25) { if (Math.abs(z + 15) < 1.6) continue; kast(K, VA, 30.6, -.3, z - .17, 30.94, 8, z + .17, true); }
    silt(K, 'TEATER ENDLA', 14, 1.5, 31.34, 8.95, -14.5, H2, { bg: '#1c1c20', fg: '#f4d060' });
    for (const [z, c, s] of [[-33.8, '#8c2430', 'SUVE\nPULM'], [4.9, '#24507a', 'KOLM\nÕDE']]) { kast(K, KV, 28.5, .7, z - 1, 28.62, 3.4, z + 1); silt(K, s.split('\n')[0], 1.7, .8, 28.66, 2.4, z, H2, { bg: c, fg: '#ffffff' }); silt(K, s.split('\n')[1], 1.7, .8, 28.66, 1.5, z, H2, { bg: c, fg: '#ffffff' }); }
    for (const z of [-16.2, -13.8]) { kast(K, KU, 28.56, 0, z - 1.05, 28.62, 2.8, z + 1.05); kast(K, g, 28.62, .1, z - .9, 28.66, 2.65, z + .9); }
    // rows of windows on the other sides
    const aknad = (ax, az, bx, bz, ys, a) => { const L = Math.hypot(bx - ax, bz - az), n = Math.floor(L / 3.2); for (let i = 0; i < n; i++) for (const y of ys) { const t = (i + .5) / n; aken(K, ax + (bx - ax) * t, y, az + (bz - az) * t, a, 1.8, 1.9, { raam: HL }); } };
    aknad(-30.8, -34, 16, -34, [1.4, 5.2], PI); aknad(-30.8, 6, -30.8, -34, [1.4, 5.2], -H2); aknad(-16.4, 25, -16.4, 9.6, [8.2], -H2); aknad(12, 9.6, 12, 25, [8.2], H2); aknad(-15.3, 33.3, 12, 33.3, [1.6], 0); aknad(20.4, 9.6, 20.4, 24.4, [1.4, 4.2], H2); aknad(20.4, 6.3, 28.5, 6.3, [4.6], 0);
    silt(K, 'KÜÜN', 3, .8, -2, 4.3, 33.4, 0, { bg: '#5a3020', fg: '#f4e8c8' });
  };
  const hiljem = (K, s, f) => K.G?.hiljem?.(s, f), heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  Koht({
    id: 'parnu_teater_endla', nimi: 'Endla teater', x: -12947, z: 116249, a: .087, r: 48, kaugus: 600, etak: [91366], takso: [-12909.5, 116233, 0],
    valis(K) {
      kere(K, 1);
      for (const [x0, z0, x1, z1] of OSAD) K.takista(x0, -2, z0, x1, 12, z1);
      K.pind(28.5, -18, 31, -12, .02);
      K.uks(28.75, -15, H2, { to: 'fuajee', label: 'Mine teatrisse', w: 3.6 });
      K.tegu({ id: 'kuulutus', x: 30, z: 5, r: 1.8, label: 'Loe afišši', fn: () => { const n = K.o.afis = (K.o.afis || 0) + 1; K.G.say(K.G.P, ['täna: suvepulm. jälle pulm', 'kolm õde. meil oleks viis venda', 'pilet odavam kui kokteil'][(n - 1) % 3], 2.6); } });
    },
    kauge(K) { kere(K, 0); },
    sees: {
      fuajee: { h: 4.4, valgus: { taevas: 0xfff4e4, maa: 0x7a6a58 }, tee(K) {
        const G = () => K.G, o = K.o, ytle = (w, s) => G().say(w, s, 2.6), sein = K.mat(0xe8e2d4, { emissive: 0x1e1c18 }), tk = (x0, z0, x1, z1, h = 1.1) => K.takista(x0, 0, z0, x1, h, z1);
        K.pind(16.2, -30, 28.4, 0, 0);
        for (let i = 0; i < 12; i++) for (let j = 0; j < 30; j++) kast(K, (i + j) % 2 ? 0x8a2a34 : 0x7c222c, 16 + i * 1.04, -.1, -30 + j, 17.04 + i * 1.04, 0, -29 + j);
        for (const [a, b, c, d] of [[16, -30, 28.5, -30], [16, 0, 28.5, 0], [16, -30, 16, 0], [28.5, -30, 28.5, 0]]) K.sein(a, b, c, d, { h: 4.4, m: sein, t: .2 });
        kast(K, 0xf2efe6, 16, 4.4, -30, 28.5, 4.5, 0);
        for (let z = -28; z < -1; z += 4.5) { if (Math.abs(z + 15) > 2.5) kast(K, K.mat(0xbfe0f4, { emissive: 0x6a8a9c }), 28.36, .7, z - 1.4, 28.39, 3.6, z + 1.4); kast(K, K.mat(0xfff8e8, { emissive: 0xd8d0b8 }), 21.4, 4.34, z - .25, 23, 4.4, z + .25); }
        K.uks(28.35, -15, -H2, { to: null, label: 'Mine välja', w: 3 });
        kast(K, 0x3a241a, 16.1, 0, -16.3, 16.25, 3.1, -13.7); K.uks(16.3, -15, H2, { to: 'saal', label: 'Mine saali', w: 2.4 }); silt(K, 'SUUR SAAL', 2.4, .4, 16.27, 3.5, -15, H2, { bg: '#1c1c20', fg: '#f4d060' });
        // cloakroom
        kast(K, 0x6a4028, 17.6, 0, -6, 18.3, 1.05, -.2, true); for (let i = 0; i < 9; i++) { const z = -5.6 + i * .6; kast(K, 0x26262a, 16.3, 1.75, z, 17, 1.8, z + .04); if (i % 3 != 1) kast(K, [0x2a3a5a, 0x5a2a2a, 0x3a4a34, 0x222226][i % 4], 16.35, .7, z - .14, 16.75, 1.74, z + .22); }
        silt(K, 'GARDEROOB', 2.6, .4, 16.2, 2.7, -3, H2, { bg: '#1c1c20', fg: '#ffffff' });
        const aino = K.inimene({ x: 17, z: -3, a: H2, nimi: 'garderoobitädi Aino', pose: 'seisab', jutt: ['mantel siia, mure koju', 'number seitseteist. ära kaota', 'eile jäi siia üks king'], look: { top: 0x2a2a44, hair: 0xc8c8c8, age: 66, female: 1 } });
        K.tegu({ id: 'jope', x: 19.2, z: -3, r: 1.3, label: 'Anna jope hoiule', fn: () => { o.jope = !o.jope; heli(K, 'sammud'); ytle(aino, o.jope ? 'seitseteist. jäta meelde' : 'sinu oma. vist'); if (o.jope && !o.jope1) { o.jope1 = 1; G().add(20, 'andsid jope hoiule'); } } });
        // buffet
        kast(K, 0x3a241a, 18, 0, -26.6, 25, 1.05, -26, true); kast(K, 0xd8b878, 17.9, 1.05, -26.7, 25.1, 1.12, -25.9); kast(K, 0x5a3a24, 18.5, 0, -29.9, 24.5, 2.4, -29.5);
        for (let i = 0; i < 16; i++) K.mesh(new T.CylinderGeometry(.06, .07, .34, 7), K.mat([0x2f6a3a, 0x8a5a2a, 0x9ac0c8][i % 3]), 18.9 + i * .35, 2.57, -29.7);
        silt(K, 'PUHVET', 2.2, .45, 21.5, 3.3, -29.85, 0, { bg: '#f4c430', fg: '#2a1c0c' });
        const kati = K.inimene({ x: 21.5, z: -27.8, a: 0, nimi: 'puhvetipidaja Kati', pose: 'seisab', jutt: ['vaheaeg on lühike', 'kohukesed on otsas', 'klaasi saali ei võta'], look: { top: 0x1c1c20, hair: 0x9a5a28, age: 33, female: 1 } });
        K.tegu({ id: 'sampus', x: 21.5, z: -24.9, r: 1.5, label: 'Osta šampus (4 €)', fn: () => { if (G().S.hand) return ytle(G().P, 'käed on täis'); if (!G().maksa(4)) return ytle(kati, 'vaata rahakotti'); G().item.teatrisampus ||= { n: 'pokaal teatrišampust', joob: 7, make: () => { const g = new T.Group(); World.mesh(new T.CylinderGeometry(.045, .012, .14, 8), K.mat(0xf0dc8a), 0, .08, 0, g); World.mesh(new T.CylinderGeometry(.008, .03, .08, 6), K.mat(0xd8e4e8), 0, -.03, 0, g); return g; } }; G().take('teatrisampus'); ytle(kati, 'kultuurne jook'); } });
        for (const [x, z] of [[20, -20], [24.5, -20], [24.5, -8]]) K.asi('laud_ymar', x, z, 0);
        for (const z of [-21, -9]) { K.asi('diivan', 27.6, z, -H2, { col: PU }); }
        K.asi('lill', 27.6, -1.2, 0); K.asi('lill', 27.6, -28.8, 0);
        for (const [z, s] of [[-11, 'SUVEPULM'], [-19, 'KOLM ÕDE'], [-23, 'KOIDULA']]) silt(K, s, 1.6, 1, 16.12, 1.9, z, H2, { bg: '#24507a', fg: '#ffffff' });
        K.inimene({ x: 23, z: -13, a: -H2, nimi: 'piletikontrolör Uno', pose: 'seisab', jutt: ['pilet v', 'kolmas kell on kohe', 'lavale ei tohi. aga ma ei vaata'], look: { top: 0x2a2a30, hair: 0x6a5a4a, age: 52 } });
        K.inimene({ x: 20, z: -18.8, a: PI, nimi: 'proua Helbe', pose: 'seisab', jutt: ['ma käin siin 1967. aastast', 'esimeses vaatuses magasin', 'teine oli parem'], look: { top: 0x6a2a5a, hair: 0xe0d8c8, age: 72, female: 1 } });
        K.tegu({ id: 'afis', x: 17.4, z: -21, r: 1.6, label: 'Vaata afišše', fn: () => ytle(G().P, K.pick(['koidula oli kõva naine', 'mina mängiks seal puud', 'kõik piletid välja müüdud'])) });
        K.valgus(22, 3.8, -5, 0xfff0d8, 8, 14); K.valgus(22, 3.8, -15, 0xfff0d8, 8, 14); K.valgus(22, 3.8, -25, 0xfff0d8, 8, 14);
      } },
      saal: { h: 9, valgus: { taevas: 0xfff0e0, maa: 0x8a7468 }, tee(K) {
        const G = () => K.G, o = K.o, ytle = (w, s) => G().say(w, s, 2.6), sein = K.mat(0x5a2c2c, { emissive: 0x140808 }), tk = (x0, z0, x1, z1, y0 = 0, y1 = 1) => K.takista(x0, y0, z0, x1, y1, z1), LY = 1;
        K.pind(-13.9, -28, 16, 3.8, 0); K.pind(-27.8, -28, -14, 3.8, LY);
        for (const [z0, z1] of [[-27.9, -25.4], [1.2, 3.7]]) { K.pind(-14, z0, -11.6, z1, x => Math.max(0, Math.min(LY, (-11.6 - x) / 2.4 * LY))); for (let i = 0; i < 4; i++) kast(K, 0x3a2418, -14 + i * .6, 0, z0, -13.4 + i * .6, LY - i * .25 - .02, z1); const s = z0 < -5 ? z1 : z0; for (let i = 0; i < 2; i++) tk(-14 + i * .6, s - .06, -13.4 + i * .6, s + .06, -1, LY - (i + 1) * .25); }
        for (let i = 0; i < 30; i++) kast(K, i % 2 ? 0x6a4a30 : 0x5c3e28, -14, -.1, -28 + i * 1.06, 16, 0, -26.94 + i * 1.06);
        for (let i = 0; i < 16; i++) kast(K, i % 2 ? 0xa07850 : 0x946c46, -28, LY - .1, -28 + i * 2, -14, LY, -26 + i * 2);
        kast(K, 0x1c1210, -14.15, 0, -25.4, -14, LY - .02, 1.2); tk(-14.15, -25.4, -14, 1.2, -1, LY - .1);
        for (const [a, b, c, d] of [[-28, -28, 16.1, -28], [-28, 3.9, 16.1, 3.9], [-28, -28, -28, 3.9], [16.1, -28, 16.1, 3.9]]) K.sein(a, b, c, d, { h: 9, m: sein, t: .2 });
        kast(K, 0x1a1214, -28, 9, -28, 16.1, 9.1, 3.9);
        // portal and curtains
        const eesriie = K.mat(PU, { emissive: 0x2a0408 });
        for (const [z0, z1] of [[-28, -22], [-2, 3.9]]) { for (let z = z0; z < z1 - .1; z += .75) K.mesh(new T.CylinderGeometry(.45, .5, 6.6, 7), eesriie, -17, LY + 3.3, z + .4); tk(-17.5, z0 + (z0 < -5 ? 2.6 : 0), -16.5, z1 - (z0 < -5 ? 0 : 3.2), LY, LY + 6); }
        kast(K, eesriie, -17.6, 6.9, -28, -16.6, 9, 3.9); kast(K, KU, -16.6, 6.8, -28, -16.45, 7, 3.9); silt(K, 'ENDLA', 4, .9, -16.55, 7.9, -12, H2, { bg: '#1c1214', fg: '#f4d060' });
        // backdrop: a painted summer evening
        kast(K, K.mat(0x2a3c6a, { emissive: 0x1a2848 }), -27.85, LY, -22, -27.75, 7, -2); plaat(K, K.mat(0xf4a050, { emissive: 0x8a4a18 }), -27.73, 3, -16, H2, 0, kaar(3, 3)); plaat(K, K.mat(0x1c3a30), -27.73, LY, -12, H2, .01, [[-10, 0], [10, 0], [10, 1.4], [5, 2.6], [0, 1.2], [-5, 2], [-10, 1]]);
        for (const z of [-20, -4]) { K.mesh(new T.ConeGeometry(1, 3, 7), K.mat(0x24503a), -25, LY + 2.1, z); kast(K, 0x5a3a24, -25.15, LY, z - .15, -24.85, LY + .7, z + .15, true); }
        kast(K, PU, -23.4, LY + .35, -9, -22.4, LY + .5, -6.5, true); kast(K, KU, -23.6, LY + .35, -9, -23.4, LY + 1.4, -6.5, true); K.iste(-22.8, -7.7, H2, { h: .5, y: LY });
        const valgus = K.mesh(new T.CircleGeometry(1.4, 20), new T.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: .3, depthWrite: false }), -19, LY + .02, -12); valgus.rotation.x = -H2; K.lahti(valgus);
        // seats: two blocks of rows
        for (let i = 0; i < 9; i++) { const x = -7.5 + i * 2; for (const [z0, z1] of [[-23.5, -13.4], [-10.6, -.5]]) { kast(K, PU, x - .25, .38, z0, x + .28, .5, z1); kast(K, 0x741c28, x + .28, .5, z0, x + .42, 1.1, z1); for (let z = z0; z <= z1 + .01; z += (z1 - z0) / 9) kast(K, 0x26181a, x - .25, 0, z - .04, x + .42, .68, z + .04); tk(x - .25, z0 - .05, x + .42, z1 + .05, 0, 1); } }
        for (const [x, z] of [[-7.5, -13.9], [-7.5, -10.1], [4.5, -13.9], [8.5, -10.1]]) K.iste(x, z, -H2, { h: .5 });
        kast(K, 0x3a241a, 15.9, 0, -13.3, 16, 3.1, -10.7); K.uks(15.85, -12, -H2, { to: 'fuajee', label: 'Mine fuajeesse', w: 2.4 });
        const naitleja = K.inimene({ x: -20.5, z: -16, y: LY, a: H2 - .4, nimi: 'näitleja Ott', pose: 'seisab', jutt: ['olla või... mis see teine oli', 'proov kestab hommikuni', 'sa seisad minu valguses', 'rohkem tunnet, vähem õlut'], look: { top: 0xf0ead8, hair: 0x3a2414, age: 29 } });
        const rezh = K.inimene({ x: -10, z: -12, a: -H2, nimi: 'lavastaja Vaike', pose: 'seisab', jutt: ['veel kord, algusest', 'kes need inimesed laval on', 'mul on kohvi otsas ja närv ka'], look: { top: 0x141416, hair: 0xb0b0b0, glasses: 1, age: 61, female: 1 } });
        const laval = () => G().P.p.y - K.g.position.y > .5;
        const plaks = n => { for (let i = 0; i < n; i++) hiljem(K, i * .25, () => heli(K, 'sammud')); };
        K.tegu({ id: 'kummarda', x: -19, z: -12, y: LY, r: 2.2, label: 'Kummarda publikule', fn: () => { const n = o.kummardus = (o.kummardus || 0) + 1; G().cheer?.(G().P); plaks(8); G().toast(['BRAVO!', 'saal on tühi, aga BRAVO', 'keegi viskas kohukese'][(n - 1) % 3], n == 1 ? 'huge' : ''); if (n == 1) G().add(150, 'käisid Endla laval'); } });
        K.tegu({ id: 'monoloog', x: -21, z: -12, y: LY, r: 1.8, label: 'Loe monoloogi', fn: () => { ytle(G().P, K.pick(['kus on minu opel', 'ma olen kajakas. ei ole', 'õlu... miks sa nii vara lõppesid'])); hiljem(K, 2.6, () => ytle(rezh, K.pick(['võetud. homme kell kümme', 'halb. aga aus', 'ära enam kunagi']))); if (!o.mono) { o.mono = 1; hiljem(K, 3, () => G().add(80, 'lugesid monoloogi')); } } });
        K.tegu({ id: 'prozektor', x: -19, z: -19, y: LY, r: 1.6, label: 'Keera prožektorit', fn: () => { o.koht = ((o.koht || 0) + 1) % 3; heli(K, 'piiks'); ytle(naitleja, 'valgus on mujal'); } });
        K.tick((dt, t) => { valgus.position.z += ((-12 + [0, -5, 5][o.koht || 0]) - valgus.position.z) * Math.min(1, dt * 3); });
        K.tegu({ id: 'plaksuta', x: 12.5, z: -12, r: 2.2, label: 'Plaksuta kõvasti', fn: () => { plaks(6); ytle(naitleja, 'aitäh. proov alles käib'); } });
        K.valgus(-20, 6, -12, 0xfff0d0, 22, 26); K.valgus(-4, 7, -12, 0xffe4c0, 16, 28); K.valgus(10, 6, -12, 0xffe4c0, 14, 24);
      } }
    }, tapp: []
  });
}
