// Rapla turg: the little market of six wooden huts round a square: salted cucumbers, smoked fish, honey, wool socks, coffee and pies, and a man who sells everything else. Frame: the middle of the square, +z south.
{
  const T = THREE, PI = Math.PI;
  // huts on the outlines of the real ones: x, z, the way the open front looks
  const P = [[-15.9, -10.1, -.14], [-1.5, -8.5, -.15], [4.8, -9.1, -.12], [-.7, 7.5, -1.72], [5.3, 11, -1.72], [13.2, 2.3, -1.69]];
  const LETID = [
    { id: 'kurk', silt: 'SOOLAKURK', v: 0x4f7a3a, nimi: 'Õie', look: { top: 0x3f6a4a, hair: 0xd8d8d8, age: 67, female: 1 }, jutt: ['kurk on oma, tünn on naabri', 'proovi enne, pärast on hilja', 'kolm eurot. eile oli kaks, aga eile oli eile', 'pohmelli vastu parim rohi'] },
    { id: 'kala', silt: 'SUITSUKALA', v: 0x35607a, nimi: 'Vello', look: { top: 0x2a3a4a, hair: 0x8a8a8a, age: 58 }, jutt: ['see kala ujus veel teisipäeval', 'lõhn on tasuta, kala mitte', 'Türi mees pakkus odavamalt. kus ta nüüd on', 'ära vaata talle silma, ta on suitsutatud'] },
    { id: 'mesi', silt: 'MESI', v: 0xc08a2a, nimi: 'Malle', look: { top: 0xd8a83a, hair: 0x6a4a2a, age: 49, female: 1 }, jutt: ['mu mesilased ei võta puhkust', 'kaheksa eurot purk, mesilane saab nulli', 'õietolm on boonus', 'mesi ei lähe kunagi halvaks. erinevalt su sõpradest'] },
    { id: 'sokid', silt: 'VILLASED SOKID', v: 0x8a3a4a, nimi: 'Leida', look: { top: 0x8a3a4a, hair: 0xe0e0e0, glasses: 1, age: 78, female: 1 }, jutt: ['kudusin terve seriaali jagu', 'paar on kümme, üks sokk on kuus', 'jalad soojad, rahakott külm', 'see triip on sinna kogemata. lisaraha ei küsi'] },
    { id: 'kohv', silt: 'KOHV JA PIRUKAS', v: 0x6a4a32, nimi: 'Raivo', look: { top: 0xd8d0c0, hair: 0x3a2a1a, age: 36 }, jutt: ['kohv on must, pirukas on eilne. hind on tänane', 'euro piruka eest, teine euro mure eest', 'liha on sees. kuskil'] },
    { id: 'kola', silt: 'KÕIK MUU', v: 0x54545c, nimi: 'onu Ülo', look: { top: 0x4a4a3a, hair: 0x9a9a9a, age: 71 }, jutt: ['kõik töötab. peaaegu', 'see pult käib kõigele, mida pole', 'opeli peeglit v, mul on kolm', 'tagasi ei võta, edasi ka mitte'] }
  ];
  // [label, price, what is said, points, the deed, eaten]
  const OST = {
    kurk: [['Proovi kurki', 0, 'krõmps', 20, 'proovisid kurki tasuta', 1], ['Osta kurgid (3 €)', 3, 'nüüd võib juua küll', 60, 'ostsid tünnikurgid', 1]],
    kala: [['Nuusuta kala', 0, 'nina on nüüd ka suitsutatud', 15, 'nuusutasid tasuta'], ['Osta suitsukala (5 €)', 5, 'luud on kingitus', 80, 'sõid suitsukala ära', 1]],
    mesi: [['Proovi mett', 0, 'näpud kleebivad', 20, 'limpsisid lusikat', 1], ['Osta purk mett (8 €)', 8, 'emale viin. võib-olla', 100, 'ostsid purgi mett']],
    sokid: [['Katsu sokke', 0, 'torgib juba vaatamisest', 10, 'katsusid sokke'], ['Osta sokid (10 €)', 10, 'kümme euri, aga varbad nutavad rõõmust', 120, 'ostsid villased sokid']],
    kohv: [['Joo kohvi (1 €)', 1, 'silmad läksid lahti', 30, 'jõid turukohvi', 1], ['Söö pirukat (2 €)', 2, 'leidsin liha. vist', 50, 'sõid turupiruka', 1]],
    kola: [['Sobra kastis', 0, '', 20, 'sobrasid kola sees'], ['Osta juhe (2 €)', 2, 'mis otsa see käib', 40, 'ostsid juhtme']]
  };
  const SOBRA = ['üks suusk', 'kellegi hambaproteesi karp', 'kassett: matkamuusika 3', 'teine suusk, vale paar', 'kuldmedal, koti jooks'];
  let PILT;
  const sildid = K => PILT ||= K.tex(512, 384, g => { LETID.forEach((l, i) => { const y = i * 64; g.fillStyle = '#f0e6cc'; g.fillRect(0, y, 512, 64); g.strokeStyle = '#4a2a18'; g.lineWidth = 6; g.strokeRect(3, y + 3, 506, 58); g.fillStyle = '#3a2010'; g.font = 'bold 40px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(l.silt, 256, y + 34, 480); }); });

  Koht({
    id: 'rapla_turg', nimi: 'Rapla turg', x: 3525, z: 47137, a: 0, r: 30, kaugus: 300, etak: [9432983, 9697979, 9697977, 9697973, 9697975, 9697976], takso: [3510, 47145, 0],
    valis(K) {
      const G = () => K.G, o = K.o, PU = 0x8a6038, TU = 0x54361f, VA = 0xe8e0cc, W = K.G?.W;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      const nael = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, typeof c == 'number' ? M(c) : c, x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
      LETID.forEach((l, i) => {
        const [cx, cz, a] = P[i], c = Math.cos(a), s = Math.sin(a), h = maa(cx, cz), at = (u, v) => [cx + u * c + v * s, cz - u * s + v * c];
        const kast = (u, v, w, d, y0, y1, m, solid = true) => K.kastR(...at(u, v), a, w / 2, d / 2, h + y0, h + y1, M(m), solid);
        const asi = (geo, m, u, v, y, rx, ry = 0, rz) => { const [x, z] = at(u, v); return nael(geo, m, x, h + y, z, rx, a + ry, rz); };
        // the hut: floor, back and sides, posts, counter, roof with a coloured valance
        kast(0, 0, 4.2, 4.2, -.5, .06, 0x6a5a48, false); kast(0, -2.05, 4.2, .14, 0, 2.5, PU); for (const q of [-1, 1]) { kast(q * 2.05, -.65, .14, 2.9, 0, 2.5, PU); kast(q * 2.05, 1.95, .16, .16, 0, 2.45, TU); }
        for (let k = -3; k <= 3; k++) kast(k * .6, -1.96, .05, .04, 0, 2.5, TU, false);
        kast(0, 1.7, 3.9, .55, 0, .95, PU); kast(0, 1.75, 4.1, .75, .95, 1.03, VA, false);
        asi(new T.BoxGeometry(4.8, .1, 2.7), 0x7a2f28, 0, -1.15, 2.95, -.32); asi(new T.BoxGeometry(4.8, .1, 2.7), 0x8a3a30, 0, 1.3, 2.95, .32);
        for (let k = 0; k < 10; k++) kast(-2.07 + k * .46, 2.45, .46, .05, 2.28, 2.56, k % 2 ? l.v : VA, false);
        { const q = new T.PlaneGeometry(3.2, .42), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (uv.getY(k) * 64 + 384 - (i + 1) * 64) / 384); asi(q, sildid(K), 0, 2.5, 2.72, 0); }
        // the goods
        for (let k = 0; k < 7; k++) {
          const u = -1.6 + k * .53, rida = k % 2;
          if (l.id == 'kurk') { asi(new T.CylinderGeometry(.11, .11, .26, 8), 0xb8c8a0, u, 1.66, 1.16); for (let j = 0; j < 3; j++) asi(new T.SphereGeometry(.05, 6, 4).scale(1, 1, 2.4), 0x4f7a2a, u - .06 + j * .06, 1.98, 1.07, 0, j * .5); }
          else if (l.id == 'kala') { asi(new T.SphereGeometry(.09, 7, 5).scale(1, .45, 3), 0xb8862e, u, 1.8, 1.08, 0, rida * .25); asi(new T.ConeGeometry(.09, .14, 4).scale(1, 1, .4), 0x8a5a1e, u, 1.47, 1.08, PI / 2, rida * .25); asi(new T.SphereGeometry(.06, 6, 4).scale(1, 3.2, .5), 0xa87428, u, 1.2, 1.9, 0, 0, PI); }
          else if (l.id == 'mesi') { for (let j = 0; j < 2; j++) { asi(new T.CylinderGeometry(.11, .11, .2, 8), 0xd89a20, u, 1.62 + j * .3, 1.13); asi(new T.CylinderGeometry(.12, .12, .05, 8), 0xf0e8d0, u, 1.62 + j * .3, 1.26); } }
          else if (l.id == 'sokid') { const v = [0xb03a3a, 0x3a5a8a, 0xd8d0c0, 0x4a6a3a, 0x7a7a80, 0xc08a2a, 0x8a3a6a][k]; asi(new T.BoxGeometry(.16, .42, .07), v, u, 2.46, 1.85, 0); asi(new T.BoxGeometry(.28, .15, .07), v, u + .06, 2.46, 1.6, 0); asi(new T.BoxGeometry(.17, .06, .08), VA, u, 2.46, 2.05, 0); asi(new T.BoxGeometry(.3, .08, .2), v, u, 1.75, 1.07, 0, rida * .4); }
          else if (l.id == 'kohv') { asi(new T.SphereGeometry(.12, 8, 5).scale(1.2, .6, .8), 0xc8903a, u * .6 + .5, 1.7 + rida * .25, 1.1, 0, k); if (k < 3) asi(new T.CylinderGeometry(.06, .05, .12, 8), VA, -1.7 + k * .22, 1.8, 1.09); }
          else { asi(new T.BoxGeometry(.3, .1 + k % 3 * .09, .24), [0x3a3a40, 0xa83a2a, 0x2a5a7a, 0xc0b090][k % 4], u, 1.72, 1.08 + k % 3 * .045, 0, k * .7); if (rida) asi(new T.TorusGeometry(.12, .025, 4, 10), 0x1c1c20, u, 1.8, 1.07, PI / 2); }
        }
        if (l.id == 'kohv') { asi(new T.CylinderGeometry(.2, .2, .55, 10), 0xc8ced2, -1.2, 1.55, 1.3); asi(new T.CylinderGeometry(.05, .05, .12, 8), 0x1c1c20, -1.2, 1.55, 1.64); }
        for (const q of [-1, 1]) { kast(q * 1.35, -1.6, .8, .6, 0, .45, 0xa8804a); kast(q * 1.45, -1.62, .7, .55, .45, .85, 0x9a7440); }
        // the seller and the deals
        const [mx, mz] = at(.1, .7), [tx, tz] = at(0, 2.8);
        const m = K.inimene({ x: mx, z: mz, y: h + .26, a, nimi: l.nimi, pose: 'seisab', jutt: l.jutt, look: l.look });
        K.pind(...[Math.min(mx, cx) - .5, Math.min(mz, cz) - .5, Math.max(mx, cx) + .5, Math.max(mz, cz) + .5], h + .26);
        OST[l.id].forEach(([label, hind, utle, p, tegi, sooks], k) => {
          const [x, z] = at(k ? .9 : -.9, 2.75);
          K.tegu({ id: l.id + k, x, z, y: h, r: 1.1, label, fn: () => {
            const g = G(), key = l.id + k, n = o[key] = (o[key] || 0) + 1;
            if (hind && !g.maksa?.(hind)) { o[key]--; return g.say(m, 'raha enne, siis ' + (l.id == 'sokid' ? 'soojad jalad' : 'kaup'), 2.4); }
            if (!hind && sooks && n > 3) return g.say(m, 'see pole enam proovimine, see on lõuna', 2.6);
            if (sooks) g.fx?.('gulp'); else g.varu?.helid?.mangi(hind ? 'klirin' : 'sammud', g.P?.p?.x, g.P?.p?.z, .8);
            g.say(g.P, key == 'kola0' ? 'leidsin: ' + SOBRA[(n - 1) % SOBRA.length] : utle, 2.4);
            if (n <= 2) g.add(p, tegi);
          } });
        });
        K.tegu({ id: l.id + 'h', x: tx, z: tz + 0, y: h, r: 1.4, taga: 1, label: 'Kauple hinda', fn: () => { const g = G(), n = o[l.id + 'h'] = (o[l.id + 'h'] || 0) + 1; g.say(g.P, ['liiga kallis', 'Tallinnas saab odavamalt', 'ma olen püsiklient', 'mul on ainult näpuotsatäis'][(n - 1) % 4], 1.8); g.hiljem?.(1.9, () => g.say(m, ['siis mine Tallinna', 'nüüd on euro kallim', 'okei, hind jääb samaks. erandkorras', 'nutt on eraldi teenus'][(n - 1) % 4], 2.4)); if (n == 4) g.add(90, 'kauplesid hinna samaks'); } });
      });
      // the middle of the square: the barrel, a bench, the price board
      { const h = maa(-8, 1); K.cyl && nael(new T.CylinderGeometry(.5, .44, 1, 12), 0x7a5430, -8, h + .5, 1); nael(new T.CylinderGeometry(.46, .46, .02, 12), 0x6a7a3a, -8, h + 1.01, 1); for (const y of [.2, .8]) nael(new T.CylinderGeometry(.52, .52, .06, 12), 0x3a3a3c, -8, h + y, 1); K.ring(-8, 1, .55, h, h + 1.1);
        K.tegu({ id: 'tynn', x: -8, z: 2.2, y: h, r: 1.3, label: 'Joo kurgivett', fn: () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 15); g.say(g.P, K.pick(['PEA ON SELGE', 'soolane nagu elu', 'see on parem kui arst']), 2.4); if (!o.vesi) { o.vesi = 1; g.add(70, 'ravisid pohmelli tünnist'); } } });
        const j = maa(-8, -2.5); K.box(-9.2, j + .4, -2.75, -6.8, j + .48, -2.3, M(PU), false); K.box(-9.2, j + .55, -2.85, -6.8, j + .95, -2.77, M(PU), false); for (const x of [-9, -7.1]) K.box(x, j, -2.75, x + .1, j + .4, -2.35, M(TU), false); K.takista(-9.2, j, -2.85, -6.8, j + .45, -2.3); K.iste(-8, -2.55, 0, { h: .48, y: j }); }
    }, tapp: []
  });
}
