// Viljandi Pauluse kirik (1866): the red brick Tudor Gothic cross church on a granite plinth, the west tower with corner turrets and a tall spire; inside a high nave with galleries on three sides, the altar, the organ and a big chandelier. Frame: the middle of the church, +x the altar end, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const KIVI = 0x8a8078, VALGE = 0xf2eee0, KATUS = 0x55504e, SPIIR = 0x4a5458, RAAM = 0xe4d8c4, KLAAS = 0x2e3a52, PUIT = 0x5a3a24, KULD = 0xd8b040, Z = 1.3;
  const tellis = K => { let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647; const m = K.tex(256, 256, g => { g.fillStyle = '#b08878'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 20; j++) for (let i = -1; i < 8; i++) { const v = r() * 30 | 0; g.fillStyle = `rgb(${140 + v},${56 + v / 2 | 0},${42 + v / 3 | 0})`; g.fillRect(i * 32 + j % 2 * 16 + 1, j * 12.8 + 1, 30, 11.2); } }); m.emissive?.setHex(0); m.emissiveMap = null; m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.needsUpdate = true; return m; };
  const kuju = (K, V) => {
    const m = tellis(K), p = [], u = [];
    const quad = (a, b, c, d) => { for (const v of [a, b, c, a, c, d]) { p.push(...v); u.push((v[0] + v[2]) / 3, v[1] / 3); } };
    const plokk = (x0, y0, z0, x1, y1, z1) => { quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); };
    const otsad = (list, sees) => { for (const [a, b, c] of list) { const e = b.map((v, i) => v - a[i]), f = c.map((v, i) => v - a[i]), n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], out = a.reduce((s, v, i) => s + n[i] * (v - sees[i]), 0) > 0; for (const v of out ? [a, b, c] : [a, c, b]) { p.push(...v); u.push((v[0] + v[2]) / 3, v[1] / 3); } } };
    plokk(-24.7, -1.6, -7.3, 2, 11, 9.8); plokk(2, -1.6, -11.4, 19.4, 11, 14.6); plokk(19.4, -1.6, -7, 23.6, 10, 10.7); plokk(23.6, -1.6, -2.4, 27.5, 8, 6); plokk(-29.2, -1.6, -2, -24.7, 4.6, 3.9);
    V.viil(-24.7, -7.3, 2, 9.8, 11, 7, KATUS, null, 'x', .3); V.viil(2, -7, 23.6, 10.7, 11, 7, KATUS, null, 'x', .3); V.viil(2, -11.4, 19.4, 14.6, 11, 8, KATUS, null, 'z', .3);
    otsad([[[-24.7, 11, -7.3], [-24.7, 11, 9.8], [-24.7, 18, 1.25]], [[23.6, 11, -7], [23.6, 11, 10.7], [23.6, 18, 1.85]]], [0, 11, Z]);
    for (const z of [-11.4, 14.6]) otsad([[[2, 11, z], [19.4, 11, z], [10.7, 19, z]]], [10.7, 11, Z]);
    V.kelp(23.6, -2.4, 27.5, 6, 8, 2.6, KATUS, .2); V.viil(-29.2, -2, -24.7, 3.9, 4.6, 2.4, KATUS, null, 'x', .2); otsad([[[-29.2, 4.6, -2], [-29.2, 4.6, 3.9], [-29.2, 7, .95]]], [0, 4.6, .95]);
    plokk(-24.9, 0, Z - 3.6, -17.7, 27, Z + 3.6);
    for (const [x, z] of [[-24.9, Z - 3.6], [-24.9, Z + 3.6], [-17.7, Z - 3.6], [-17.7, Z + 3.6]]) { plokk(x - .6, 0, z - .6, x + .6, 29.5, z + .6); K.mesh(new T.ConeGeometry(.95, 4, 4), V.c(SPIIR), x, 31.5, z).rotation.y = PI / 4; }
    for (const [x, z, h] of [[2, -11.4, 14], [19.4, -11.4, 14], [2, 14.6, 14], [19.4, 14.6, 14]]) { plokk(x - .5, 0, z - .5, x + .5, h, z + .5); K.mesh(new T.ConeGeometry(.75, 2.2, 4), V.c(SPIIR), x, h + 1.1, z).rotation.y = PI / 4; }
    for (const x of [-15, -9.5, -4]) for (const z of [-7.6, 10.1]) plokk(x - .45, 0, z - .35, x + .45, 9.5, z + .35);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); K.mesh(g, m);
    K.mesh(new T.ConeGeometry(4.6, 19, 8), V.c(SPIIR), -21.3, 36.5, Z); K.mesh(K.sph(.4), V.c(KULD), -21.3, 46.2, Z); V.B(-21.36, 46, Z - .06, -21.24, 48, Z + .06, KULD); V.B(-21.9, 47.4, Z - .05, -20.9, 47.9, Z + .05, KULD);
  };
  const lantsett = (K, V, x, z, y, w, h, a) => {
    const kaar = (w, h) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.quadraticCurveTo(w * .42, h + w * .55, 0, h + w * .85); s.quadraticCurveTo(-w * .42, h + w * .55, -w / 2, h); return new T.ShapeGeometry(s, 4); };
    const s = Math.sin(a), q = Math.cos(a);
    K.mesh(kaar(w + .34, h), V.c(RAAM), x + s * .03, y - .12, z + q * .03).rotation.y = a; K.mesh(kaar(w, h), V.c(KLAAS), x + s * .06, y, z + q * .06).rotation.y = a;
    for (const [u, y0, y1, hw] of [[0, y, y + h + w * .7, .05], [0, y + h * .62, y + h * .62 + .1, w / 2]]) K.kastR(x + s * .09, z + q * .09, a, hw, .02, y0, y1, V.c(RAAM), false);
  };
  Koht({
    id: 'viljandi_pauluse', nimi: 'Viljandi Pauluse kirik', x: 51152, z: 117607, a: .267, r: 40, kaugus: 700, etak: [227363], takso: [51128, 117578, 1.75],
    kauge(K) { const V = Vil2(K), c = V.c(0x9a4636); K.mesh(new T.BoxGeometry(50, 13, 18), c, 0, 5, Z); K.mesh(new T.BoxGeometry(7, 27, 7), c, -21.3, 13.5, Z); K.mesh(new T.ConeGeometry(4.6, 19, 6), V.c(SPIIR), -21.3, 36.5, Z); V.viil(-24, -7, 23, 10, 11.5, 7, KATUS, null); },
    valis(K) {
      const V = Vil2(K), { B, G } = V, o = K.o;
      kuju(K, V);
      for (const [x0, z0, x1, z1] of [[-24.7, -7.3, 2, 9.8], [2, -11.4, 19.4, 14.6], [19.4, -7, 23.6, 10.7], [23.6, -2.4, 27.5, 6]]) B(x0 - .2, -1.6, z0 - .2, x1 + .2, 1.1, z1 + .2, KIVI, true);
      B(-29.4, -1.6, -2.2, -24.7, .05, 4.1, KIVI); K.takista(-28.9, 0, -2, -24.7, 4.6, 3.7); K.takista(-24.9, 0, -2.9, -24.7, 6, 5.5);
      for (const x of [-12, -6.5, -1]) { lantsett(K, V, x, -7.3, 2.6, 1.6, 5.2, PI); lantsett(K, V, x, 9.8, 2.6, 1.6, 5.2, 0); }
      for (const [z, a] of [[-11.4, PI], [14.6, 0]]) { lantsett(K, V, 10.7, z, 2.4, 3.2, 7, a); for (const x of [5.4, 16]) lantsett(K, V, x, z, 2.8, 1.4, 4.6, a); }
      lantsett(K, V, 27.5, 1.8, 2.2, 1.3, 3.4, H2); for (const z of [-4.7, 8.3]) lantsett(K, V, 23.6, z, 2.6, 1.3, 4.4, H2);
      for (const [x, z, a] of [[-24.9, Z, -H2], [-21.3, Z - 3.6, PI], [-21.3, Z + 3.6, 0], [-17.7, Z, H2]]) { lantsett(K, V, x, z, 20.5, 1.7, 3.6, a); K.mesh(new T.CircleGeometry(1, 14), V.c(RAAM), x + Math.sin(a) * .04, 17.8, z + Math.cos(a) * .04).rotation.y = a; K.mesh(new T.CircleGeometry(.82, 14), V.c(0x22262c), x + Math.sin(a) * .07, 17.8, z + Math.cos(a) * .07).rotation.y = a; K.kastR(x + Math.sin(a) * .1, z + Math.cos(a) * .1, a, .04, .02, 17.8, 18.5, V.c(KULD), false); }
      lantsett(K, V, -24.9, Z, 8.5, 2.4, 4.6, -H2);
      B(-29.26, .05, .1, -29.2, 2.5, 2.5, PUIT); B(-29.29, .05, 1.27, -29.26, 2.5, 1.33, KIVI);
      K.uks(-29.3, 1.3, -H2, { to: 'kirik', label: 'Mine kirikusse', w: 2.2 });
      V.tegu('tornike', -33, 4, 'Vaata torni', () => { V.ytle(null, 'kukk vaatab vastu', 'sealt näeks, kuhu auto jäi', 'kael jäi kangeks'); if (!o.torn) { o.torn = 1; G().add(30, 'vaatasid Pauluse torni'); } }, { y: V.maa(-33, 4), r: 2 });
    },
    sees: {
      kirik: {
        h: 12, tee(K) {
          const V = Vil2(K), { B, G } = V, o = K.o;
          V.tuba(-22, -6.4, 20, 9, 12, 0xeae2d0, 0x8a6a4a, 0x8a6236);
          for (let x = -18; x <= 14; x += 6.4) B(x - .12, 11.6, -6.4, x + .12, 12, 9, PUIT);
          B(-3, 0, Z - .9, 13.5, .02, Z + .9, 0x8a2a2a);
          const pk = []; for (let i = 0; i < 9; i++) for (const s of [-1, 1]) pk.push([-12 + i * 2.1, Z + s * 3.1, H2]); K.kobar('kirikupink', pk, { w: 4, col: 0x8a6238 });
          for (const [x0, z0, x1, z1] of [[-19, -6.4, 9, -3.9], [-19, 6.5, 9, 9], [-22, -6.4, -19, 9]]) B(x0, 4.3, z0, x1, 4.55, z1, PUIT);
          for (const [x0, z0, x1, z1] of [[-19, -3.98, 9, -3.9], [-19, 6.5, 9, 6.58], [-19.08, -3.9, -19, 6.5]]) { B(x0, 4.55, z0, x1, 5.5, z1, 0xe4dac4); B(x0 - .03, 5.5, z0 - .03, x1 + .03, 5.62, z1 + .03, KULD); }
          for (const x of [-19, -12, -5, 2, 8.8]) for (const z of [-4.1, 6.7]) B(x - .13, 0, z - .13, x + .13, 4.3, z + .13, 0xe4dac4, true);
          B(-21.8, 4.55, Z - 2.6, -20.4, 7, Z + 2.6, 0x5a3a24); for (let i = -9; i <= 9; i++) K.mesh(new T.CylinderGeometry(.09, .09, 2 + (i % 3 ? 0 : .8) - Math.abs(i) * .1, 6), V.c(0xc8ced4), -20.3, 7.6, Z + i * .26);
          B(14, 0, -3, 20, .3, 5.6, 0x9a8a70); K.pind(14, -3, 20, 5.6, .3);
          K.asi('altar', 18.8, Z, -H2, { y: .3, vana: true });
          B(19.9, 4, Z - 1.7, 19.98, 8.6, Z + 1.7, KULD); B(19.85, 4.2, Z - 1.5, 19.9, 8.4, Z + 1.5, 0x3a3a5a); B(19.82, 4.6, Z - .09, 19.85, 7.8, Z + .09, 0xe8dcc0); B(19.82, 6.8, Z - .8, 19.85, 7, Z + .8, 0xe8dcc0);
          for (const z of [-6.38, 8.98]) for (const x of [-15, -8.5, -2, 4.5, 14]) B(x - .8, 6.2, z - .02, x + .8, 10.4, z + .02, 0xb8d0e0);
          K.asi('kroonlyhter', 0, Z, 0, { y: 7.2, n: 12, w: 2.4, d: 2.4, h: 2.6, kova: false }); B(-.02, 9.6, Z - .02, .02, 12, Z + .02, 0x3a3630); K.valgus(0, 7.4, Z, 0xffe0b0, 9, 22); K.valgus(-14, 4, Z, 0xffe0b0, 6, 16); K.valgus(15, 6, Z, 0xffe0b0, 7, 16);
          const opet = K.inimene({ x: 15, z: 3.6, y: .3, a: -H2, nimi: 'õpetaja Kalev', pose: 'seisab', look: { age: 58, hair: 0x9a9288, top: 0x16161a }, jutt: ['tere tulemast. müts maha', 'uksed on lahti ka neile, kes autot otsivad', 'lühter toodi Nürnbergist, ära puutu', 'kogudus on vaikne, teie ka, palun'] });
          const org = K.inimene({ x: -15, z: -1.6, a: H2, nimi: 'organist Liisi', pose: 'seisab', look: { age: 34, woman: true, hair: 0x6a3a1a, top: 0x2f3a58, glasses: 1 }, jutt: ['orel on suur ja vana, nagu mõni sõber', 'mängin, kui ilusti palud', 'pedaalidega sõidaks ma Tartusse'] });
          V.tegu('orel', -13.8, -.4, 'Palu orelit mängida', () => { for (let i = 0; i < 5; i++) G().hiljem(i * .8, () => G().fx('clank')); G().say(org, K.pick(['kuula. ja ole vait', 'see oli koraal, mitte äratus', 'viimane noot on sinu jaoks'])); if (!o.orel) { o.orel = 1; G().add(60, 'kuulasid Pauluse orelit'); } });
          V.tegu('kuunal', 12.6, -2, 'Süüta küünal', () => { G().fx('clank'); o.kuunal = 1; G().say(G().P, K.pick(['vanaema jaoks', 'et Opel vastu peaks', 'lihtsalt nii'])); G().varu.elu?.lahe(10); });
          B(12.2, 0, -3.4, 13, .95, -2.8, PUIT, true); for (let i = 0; i < 4; i++) B(12.3 + i * .18, .95, -3.15, 12.34 + i * .18, 1.2, -3.11, VALGE);
          V.tegu('maal', 13.2, Z, 'Vaata altarimaali', () => V.ytle(null, 'rist ja tume taevas', 'jääd kauemaks vaatama, kui plaanis', 'vaikne koht. hea'));
          V.tegu('luhter', 0, Z, 'Vaata lühtrit', () => V.ytle(null, 'raske vist', 'ära seisa otse all', 'sädeleb paremini kui laupäevane pea'));
          V.tegu('karp', -17, 3, 'Pane euro karpi', () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'tasku on tühi'); g.fx('clank'); g.say(opet, 'aitäh. katus tänab'); if (!o.euro) { o.euro = 1; g.add(60, 'toetasid kirikut'); } });
          B(-17.3, 0, 3.7, -16.7, 1, 4.1, PUIT, true);
          K.uks(-21.92, Z, H2, { to: null, label: 'Mine õue', w: 2.2 }); B(-22, 0, Z - 1.1, -21.96, 2.8, Z + 1.1, PUIT);
        }
      }
    }
  });
}
