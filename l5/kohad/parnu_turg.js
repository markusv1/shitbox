// Pärnu turg: the market hall on its real outline with a row of stalls before it (strawberries, smoked fish, cucumbers, potatoes), haggling, and a hall inside with fish and meat counters. Frame: the middle of the door side, +z out to the stalls.
{
  const T = THREE, PI = Math.PI, H = 8.4, TE = 0xb4553a, VA = 0xe8e2d4, KL = 0x35566a, PU = 0x8a6038, TU = 0x54361f;
  const silt = (K, s, w, h, x, y, z, a = 0, o) => { const m = K.silt(s, w, h, o); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); };
  const kere = (K, lahe) => {
    const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
    B(-19.1, -.5, -74.3, 19.1, H, -.05, TE, lahe);
    B(-19.6, H, -74.8, 19.6, H + .4, .4, VA); B(-10, H + .4, -70, 10, H + 2, -5, 0x6c7076);
    if (!lahe) return;
    B(-19.2, -.5, -74.4, 19.2, .5, .02, 0x6a6660); B(-19.25, 4.1, -74.45, 19.25, 4.5, .06, VA);
    const klaas = K.mat(KL, { emissive: 0x18262f });
    for (let x = -17; x <= 17; x += 3.4) { if (Math.abs(x) > 2.6) K.box(x - 1.2, .9, -.05, x + 1.2, 3.2, .02, klaas, false); K.box(x - 1.2, 5, -.05, x + 1.2, 7.3, .03, klaas, false); K.box(x - 1.2, 5, -74.35, x + 1.2, 7.3, -74.25, klaas, false); }
    for (let z = -71; z < -2; z += 4.2) for (const s of [-1, 1]) for (const y of [1, 5]) K.box(s * 19.1 - .04, y, z - 1.4, s * 19.1 + .04, y + 2.2, z + 1.4, klaas, false);
  };
  // [id, sign, awning, name, look, talk, goods, price, what one says, the deed]
  const LETID = [
    ['maasikas', 'MAASIKAD', 0xc03030, 'maasikaneiu Liis', { top: 0xc04040, hair: 0xd8b060, age: 24, female: 1 }, ['oma peenralt. peenar on suur', 'kõige magusam on all. ära sobra', 'eile olid veel rohelised', 'päike maksab eraldi'], 'maasikad', 5, 'maasikas kahel põsel', 'sõid karbi maasikaid'],
    ['kala', 'SUITSUKALA', 0x35607a, 'kalamees Uno', { top: 0x2a3a4a, hair: 0x9a9a9a, age: 62, hat: 1 }, ['lest tuli täna Kihnust', 'suits on lepast, mees männist', 'räim on väike aga neid on palju', 'ära nuusuta liiga kaua, küsin raha'], 'suitsulest', 6, 'rasv tilgub lõuale', 'sõid Pärnu suitsukala'],
    ['kurk', 'KURGID · MESI', 0x4f7a3a, 'tädi Salme', { top: 0x3f6a4a, hair: 0xd8d8d8, age: 71, female: 1 }, ['mesi on oma mesilaselt', 'kurk krõmpsub iseenesest', 'tallinlased maksavad topelt. kust sa oled', 'proovi enne, nuta pärast'], 'kurgid', 3, 'krõmps kostis Sindi', 'ostsid tünnikurki'],
    ['porgand', 'KARTUL · PORGAND', 0x8a6a2a, 'taluperemees Aivar', { top: 0x5a5a3a, hair: 0x4a3a2a, age: 48 }, ['muld on hinna sees', 'see kartul on näinud asju', 'viis kilo v viiskümmend', 'sibul ajab nutma, hind ka'], 'porgand', 1, 'porgand otse mullast', 'närisid porgandit']
  ];
  const X = [-13.5, -6.5, 6.5, 13.5];
  Koht({
    id: 'parnu_turg', nimi: 'Pärnu turg', x: -12151.35, z: 116636.9, a: .913, r: 80, kaugus: 350, etak: [83400], takso: [-12140, 116645, .913],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      kere(K, 1);
      for (const x of [-1.25, .1]) K.box(x, 0, -.1, x + 1.15, 2.8, .04, K.mat(0x1d2a34), false);
      K.box(-2.4, 3.1, 0, 2.4, 3.3, 1.4, K.mat(TU), false);
      silt(K, 'PÄRNU TURG', 12, 1.5, 0, H - .65, .45, 0, { bg: '#2f5a34', fg: '#fff2cc' }); silt(K, 'SISSE', 2.2, .45, 0, 3.6, .08, 0, { bg: '#2f5a34', fg: '#ffffff' });
      K.uks(0, .1, 0, { to: 'hall', label: 'Mine turuhalli', w: 2.3 });
      LETID.forEach(([id, sn, v, nimi, look, jutt, asi, hind, utle, tegi], i) => {
        const x = X[i], h = maa(x, 1.4), B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x + x0, h + y0, z0, x + x1, h + y1, z1, K.mat(c), s);
        const geo = (g, c, dx, y, z) => K.mesh(g, K.mat(c), x + dx, h + y, z);
        B(-2.2, 0, 1.9, 2.2, .92, 2.6, PU, true); B(-2.3, .92, 1.85, 2.3, 1, 2.7, VA);
        for (const q of [-2.15, 2.15]) { B(q - .06, 0, 2.5, q + .06, 2.55, 2.62, TU, true); B(q - .06, 0, .3, q + .06, 2.9, .42, TU, true); }
        for (let k = 0; k < 8; k++) { B(-2.4 + k * .6, 2.55, 1.6, -1.8 + k * .6, 2.65, 3, k % 2 ? v : VA); B(-2.4 + k * .6, 2.68, .2, -1.8 + k * .6, 2.8, 1.6, k % 2 ? v : VA); }
        silt(K, sn, 3.4, .48, x, h + 3.08, 2.95, 0, { bg: '#f0e6cc', fg: '#3a2010' });
        for (let k = 0; k < 8; k++) {
          const u = -1.85 + k * .53, z = 2.1 + (k % 2) * .28;
          if (id == 'maasikas') { B(u - .2, 1, z - .14, u + .2, 1.1, z + .14, 0xa8804a); for (let j = 0; j < 5; j++) geo(new T.SphereGeometry(.055, 5, 4), j % 3 ? 0xd82838 : 0xf04050, u - .12 + j * .06, 1.13 + (j % 2) * .03, z + (j % 3 - 1) * .07); }
          else if (id == 'kala') { geo(new T.SphereGeometry(.1, 7, 4).scale(1, .4, 2), 0xb8862e, u, 1.05, z); geo(new T.ConeGeometry(.08, .12, 4).scale(1, .4, 1).rotateX(PI / 2), 0x8a5a1e, u, 1.05, z - .24); }
          else if (id == 'kurk') { if (k % 2) { geo(new T.CylinderGeometry(.11, .11, .2, 8), 0xd89a20, u, 1.1, z); geo(new T.CylinderGeometry(.12, .12, .05, 8), VA, u, 1.22, z); } else for (let j = 0; j < 4; j++) geo(new T.SphereGeometry(.05, 6, 4).scale(1, 1, 2.6), 0x4f7a2a, u - .1 + j * .07, 1.05, z + (j % 2) * .06); }
          else for (let j = 0; j < 4; j++) geo(new T.SphereGeometry(.08, 6, 4), k % 3 == 2 ? 0xc07a30 : k % 3 ? 0xb89a60 : 0xe07020, u - .1 + (j % 2) * .16, 1.06 + (j > 1) * .06, z - .08 + (j >> 1) * .14);
        }
        for (const q of [-1.3, .4, 1.5]) B(q - .35, 0, .5, q + .35, .42, 1, 0xa8804a, true);
        const m = K.inimene({ x, z: 1.35, y: h, a: 0, nimi, pose: 'seisab', jutt, look });
        const praegu = () => hind - (o['odav_' + id] || 0);
        K.tegu({ id: 'osta_' + id, x: x - 1.1, z: 3.3, y: h, r: 1.3, label: () => `Osta ${asi} (${praegu()} €)`, fn: () => {
          const g = G(); if (!g.maksa(praegu())) return g.say(m, 'raha enne, siis kaup', 2.4);
          g.fx?.('gulp'); g.say(g.P, utle, 2.4); delete o['odav_' + id]; o['kaup_' + id] = 0; if (!o['ost_' + id]) { o['ost_' + id] = 1; g.add(60, tegi); }
        } });
        K.tegu({ id: 'kauple_' + id, x: x + 1.1, z: 3.3, y: h, r: 1.3, label: 'Kauple hinda', fn: () => {
          const g = G(), n = o['kaup_' + id] = (o['kaup_' + id] || 0) + 1, max = Math.floor(hind / 3);
          g.say(g.P, ['liiga kallis', 'Tallinnas saab odavamalt', 'ma olen püsiklient', 'mul on ainult näpuotsatäis'][(n - 1) % 4], 1.8);
          const luba = n % 2 == 1 && (o['odav_' + id] || 0) < max; if (luba) { o['odav_' + id] = (o['odav_' + id] || 0) + 1; if (!o.kauples) { o.kauples = 1; g.add(90, 'kauplesid hinna alla'); } }
          g.hiljem?.(1.9, () => g.say(m, luba ? K.pick(['olgu, euro maha', 'sinule teen soodukat', 'võta, enne kui mõtlen ümber']) : K.pick(['siis mine Tallinna', 'rohkem ei lase. lapsed tahavad süüa', 'veel üks sõna ja hind tõuseb']), 2.4));
        } });
      });
      const h = maa(-17.5, 4);
      K.asi('pink', -17.6, 4.6, PI / 2, { y: h }); K.asi('prygikast', 18, 1, 0, { y: maa(18, 1) }); K.asi('kaubaalus', 17.5, 2.4, .3, { y: maa(17.5, 2.4) });
      const ost = K.inimene({ x: 9.8, z: 4.6, y: maa(9.8, 4.6), a: PI, nimi: 'proua korviga', pose: 'seisab', jutt: ['maasikad olid eile odavamad', 'mina ostan ainult tuttava käest', 'kala lõhnab läbi koti', 'sa seisad mu järjekorras'], look: { top: 0x7a5a8a, hair: 0xc8c8c8, age: 69, female: 1 } });
      K.tegu({ id: 'vahele', x: 9.8, z: 5.5, y: maa(9.8, 5.5), r: 1.2, label: 'Trügi järjekorda', fn: () => G().say(ost, 'NOOR MEES. SABA ON SEAL', 2.4) });
    },
    kauge(K) { kere(K, 0); },
    sees: {
      hall: { h: 4.6, valgus: { taevas: 0xfff6e4, maa: 0x7a7066 }, tee(K) {
        const G = () => K.G, o = K.o, B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof c == 'number' ? K.mat(c) : c, s), ytle = (w, s) => G().say(w, s, 2.6);
        K.pind(-11, -18, 11, 0, 0); for (let i = 0; i < 11; i++) for (let j = 0; j < 9; j++) B(-11 + i * 2, -.1, -18 + j * 2, -9 + i * 2, 0, -16 + j * 2, (i + j) % 2 ? 0x8a8478 : 0x9a948a);
        const m = K.mat(0xded6c4, { emissive: 0x17150f });
        for (const [a, b, c, d] of [[-11, -18, 11, -18], [-11, 0, 11, 0], [-11, -18, -11, 0], [11, -18, 11, 0]]) K.sein(a, b, c, d, { m, h: 4.6 });
        B(-11, 4.6, -18, 11, 4.7, 0, 0xcfc8b8); for (let x = -7; x <= 7; x += 7) for (const z of [-13, -5]) B(x - .8, 4.52, z - .2, x + .8, 4.6, z + .2, K.mat(0xffffff, { emissive: 0xd8d0c0 }));
        B(-1.2, 0, -.09, 1.2, 2.8, -.07, 0x1d2a34); K.uks(0, -.1, PI, { to: null, label: 'Mine turule', w: 2.3 });
        const lett = (x0, x1, z, c, sn, kaup) => { B(x0, 0, z, x1, .95, z + .8, c, true); B(x0, .95, z, x1, 1.02, z + .85, 0xeef2f4); for (let x = x0 + .35; x < x1 - .2; x += .45) kaup(x, z + .4); silt(K, sn, 3, .5, (x0 + x1) / 2, 3, -17.88, 0, { bg: '#2f5a34', fg: '#fff2cc' }); };
        lett(-9.5, -3.5, -15.5, 0x35607a, 'KALA', (x, z) => K.mesh(new T.SphereGeometry(.12, 7, 4).scale(1, .5, 2.4), K.mat(x % 1 > 0 ? 0xc0c8d0 : 0xb8862e), x, 1.08, z));
        lett(3.5, 9.5, -15.5, 0x8a3030, 'LIHA JA VORST', (x, z) => K.mesh(new T.CylinderGeometry(.09, .09, .5, 8).rotateX(PI / 2), K.mat(0x9a4a3a), x, 1.11, z));
        const kalur = K.inimene({ x: -6.5, z: -16.6, a: 0, nimi: 'kalamüüja Õnne', pose: 'seisab', jutt: ['värske kala ei lõhna. see siin natuke', 'ahven vaatab sind', 'jää sulab, otsusta kiiremini'], look: { top: 0xe8e8e0, hair: 0x8a4a2a, age: 45, female: 1 } });
        const lihunik = K.inimene({ x: 6.5, z: -16.6, a: 0, nimi: 'lihunik Priit', pose: 'seisab', jutt: ['verivorst on hooajakaup', 'mees ei ela salatist', 'kaalun käega, kaal on puhkusel'], look: { top: 0xd8d8d0, hair: 0x3a2a1a, age: 39 } });
        const ost = (id, x, label, hind, kes, utle, ei, p, tegi) => K.tegu({ id, x, z: -13.8, r: 1.4, label, fn: () => { const g = G(); if (!g.maksa(hind)) return ytle(kes, ei); g.fx?.('gulp'); ytle(g.P, utle); if (!o[id]) { o[id] = 1; g.add(p, tegi); } } });
        ost('raim', -6.5, 'Söö räimevõileib (2 €)', 2, kalur, 'räim leival, elu korras', 'võileib pole tasuta', 40, 'sõid räimevõileiva');
        ost('vorst', 6.5, 'Proovi vorsti (3 €)', 3, lihunik, 'küüslauk lööb pähe', 'vorst ootab raha', 40, 'sõid turuvorsti');
        for (const z of [-9, -5]) { K.asi('laud_ymar', -7, z, 0); K.asi('tool', -8.1, z, PI / 2); K.iste(-8.1, z, PI / 2, { h: .46 }); }
        K.asi('puuviljalett', 9.9, -9, -PI / 2); K.asi('puuviljalett', 9.9, -5.5, -PI / 2); B(9.8, 0, -2.6, 11, 1, -1.4, PU, true); K.asi('kohvimasin', 10.3, -2, -PI / 2, { y: 1 });
        const kohv = K.inimene({ x: -5.7, z: -7.6, a: -PI / 2, nimi: 'onu Harri', pose: 'seisab', jutt: ['käin siin igal hommikul. ei osta midagi', 'vanasti oli kilo odavam kui õhk', 'suvel on siin rohkem lätlasi kui kartuleid'], look: { top: 0x44546a, hair: 0xd8d8d8, age: 76 } });
        K.tegu({ id: 'kohv', x: 8.8, z: -2, r: 1.3, label: 'Joo turukohvi (1 €)', fn: () => { if (!G().maksa(1)) return ytle(kohv, 'mina ei laena'); G().fx?.('gulp'); ytle(G().P, 'must nagu lihuniku huumor'); } });
        K.valgus(-6, 3.8, -11, 0xfff0d0, 9, 14); K.valgus(6, 3.8, -11, 0xfff0d0, 9, 14); K.valgus(0, 3.8, -4, 0xfff6e8, 7, 12);
      } }
    }, tapp: []
  });
}
