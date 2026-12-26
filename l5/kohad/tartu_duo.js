// Duo loft gym, Lai 29 in Tartu: an old telephone exchange made into lofts, a too clean little gym for the residents, open day and night. The house stays, the door is its own. Frame: the door, +z out; the rooms are behind it at -z.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  // what the story needs to know, all in the metres of the frame: squeaky boards [x0, z0, x1, z1], cabinets [x, z, facing], phones [x, z, facing, y]
  const LAUAD = [[-2.3, -3.6, 1.7, -2.6], [.4, -6.4, 4.2, -5.4], [-4.8, -5.4, -1.1, -4.5]];
  const KAPID = [[5.45, -2.2, -H2], [5.45, -4, -H2], [5.45, -7.4, -H2], [-5.45, -2.4, H2]];
  const TEL = [[3.2, -9.7, 0, 1.15], [-5.7, -6.3, H2, 1.15], [3.9, -.3, PI, 1.15]];
  const D = () => World.G?.varu;
  const tume = 0x5a3d28, messing = 0xc8a050, must = 0x17181a, valge = 0xece8de;
  // the switchboard panel: rows of jacks and little lamps
  const paneel = K => K.tex(256, 256, g => { g.fillStyle = '#3b2a1c'; g.fillRect(0, 0, 256, 256); let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let j = 0; j < 9; j++) for (let i = 0; i < 10; i++) { const x = 16 + i * 25, y = 20 + j * 25; g.fillStyle = '#c8a050'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); g.fillStyle = '#0c0806'; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); if (r() < .22) { g.fillStyle = r() < .5 ? '#f07a30' : '#e8e2c8'; g.fillRect(x - 3, y - 14, 6, 4); } } g.strokeStyle = '#8a2a20'; g.lineWidth = 4; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(16 + r() * 225, 20 + r() * 200); g.quadraticCurveTo(128, 250 + r() * 30, 16 + r() * 225, 20 + r() * 200); g.stroke(); } });
  // an old black telephone on a shelf; returns the handset so that it can be shaken or lifted
  const telefon = (K, x, z, a, y) => {
    const g = K.lahti(new T.Group()), m = (geo, col, X, Y, Z, o = g) => K.mesh(geo, K.mat(col), X, Y, Z, o);
    m(new T.BoxGeometry(.4, .03, .28), tume, 0, -.02, .02); m(new T.BoxGeometry(.24, .1, .2), must, 0, .05, 0); m(new T.CylinderGeometry(.065, .065, .02, 10).rotateX(H2 * .55), 0xd8d4c8, 0, .09, .09); for (const u of [-.07, .07]) m(new T.BoxGeometry(.03, .05, .04), must, u, .12, -.01);
    const h = new T.Group(); h.position.set(0, .16, -.01); g.add(h); m(new T.BoxGeometry(.22, .035, .045), must, 0, 0, 0, h); for (const u of [-.12, .12]) m(new T.CylinderGeometry(.045, .045, .05, 8), must, u, -.01, 0, h);
    g.position.set(x, y, z); g.rotation.y = a; g.scale.setScalar(1.4); K.g.add(g); return { g, h };
  };
  // one old cabinet with two doors, the front towards a
  const kapp = (K, x, z, a, pm) => {
    const c = Math.cos(a), s = Math.sin(a), at = (u, v) => [x + u * c + v * s, z - u * s + v * c];
    const kast = (u, v, hw, hd, y0, y1, m, solid) => { const [X, Z] = at(u, v); K.kastR(X, Z, a, hw, hd, y0, y1, m, solid); };
    kast(0, -.32, .6, .04, 0, 2.3, K.mat(tume), false); for (const u of [-.58, .58]) kast(u, 0, .04, .34, 0, 2.3, K.mat(tume), false); kast(0, 0, .62, .36, 2.3, 2.4, K.mat(0x4a3020), false);
    for (const u of [-.28, .28]) { kast(u, .33, .26, .025, .06, 1.05, K.mat(0x6a4830), false); const q = K.mesh(new T.PlaneGeometry(.48, 1.1), pm, ...((p => [p[0], 1.65, p[1]])(at(u, .34)))); q.rotation.y = a; kast(u - Math.sign(u) * .2, .37, .015, .015, .8, .9, K.mat(messing), false); }
    K.takista(...(Math.abs(s) > .5 ? [x - .36, 0, z - .62, x + .36, 2.3, z + .62] : [x - .62, 0, z - .36, x + .62, 2.3, z + .36]));
  };
  const ruum = (K, x0, z0, x1, z1, seinad, porand) => {
    K.pind(x0, z0, x1, z1, 0); K.box(x0 - .2, -.1, z0 - .2, x1 + .2, 0, z1 + .2, K.mat(porand), false);
    for (const [a, b, c, d] of seinad) K.box(a, 0, b, c, 3.3, d, K.mat(0xdedbd2), true);
    K.box(x0 - .2, 3.3, z0 - .2, x1 + .2, 3.4, z1 + .2, K.mat(0xd8d4cc), false);
    for (let x = x0 + .25; x < x1; x += .5) K.box(x, .001, z0, x + .012, .006, z1, K.mat(0x8c6c48), false);
  };
  // the door between the gym and the old exchange, shut: one goes through by its button
  const vaheuks = K => { K.box(-6.2, 2.35, -8.7, -6, 3.3, -7.3, K.mat(0xdedbd2), false); K.box(-6.13, 0, -8.7, -6.07, 2.35, -7.3, K.mat(tume), false); for (const x of [-6.06, -6.16]) K.box(x, 1, -7.55, x + .02, 1.14, -7.45, K.mat(messing), false); K.takista(-6.19, 0, -8.7, -6.01, 2.4, -7.3); };
  const lamp = (K, x, z) => { K.box(x - .5, 3.24, z - .06, x + .5, 3.29, z + .06, K.mat(0xfff6dc, { emissive: 0xd8cca8 }), false); };
  const silt = (K, t, w, h, x, y, z, a, o) => { const q = K.silt(t, w, h, o || { bg: '#22252a', fg: '#f0ece0' }); q.position.set(x, y, z); q.rotation.y = a; return q; };
  const ytle = (K, id, l, who) => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; K.G.say(who || K.G.P, l[(n - 1) % l.length], 2.6); return n; };
  const punkt = (K, id, p, t) => { if (!K.o['p_' + id]) { K.o['p_' + id] = 1; K.G.add(p, t); } };
  const lugu = () => World.G?.S?.lugu?.ules == 'tartu_duo';
  // a short pose with its own way out
  const poos = (K, id, x, z, a, y, pose, sec, lopp) => { const G = K.G, q = G.koht(K, x, z, a), out = [G.P.p.x, G.P.p.y, G.P.p.z, G.P.face]; const sc = G.P.sc = { x: q.x, y: q.y + y, z: q.z, face: q.face, pose, eye: 1, out, duo: id }; const ara = () => { if (G.P.sc !== sc) return false; G.pysti(); lopp?.(); return true; }; G.hiljem(sec, ara); return ara; };

  Koht({
    id: 'tartu_duo', nimi: 'Duo loft gym', x: 117064.5, z: 113371.1, a: .436, r: 25, kaugus: 300, etak: [715131], jata: true, takso: [117072.4, 113402.8, -1.31], tapp: [],
    valis(K) {
      const W = K.G?.W, y = W?.ground ? W.ground(...K.linna(0, .8)) - K.g.position.y : 0;
      K.box(-.62, y, .02, .62, y + 2.35, .07, K.mat(0x2a2e33), false); K.box(-.04, y + .15, .07, .04, y + 2.2, .08, K.mat(0x8a9298), false); K.box(.3, y + 1, .07, .36, y + 1.3, .12, K.mat(0xc4ccd2), false);
      K.box(-1.1, y + 2.55, .02, 1.1, y + 2.6, .7, K.mat(0x2a2e33), false);
      silt(K, 'DUO LOFT', 2.5, .56, 0, y + 2.82, .24, 0); silt(K, 'jõusaal 24 h\nelanikele', .5, .42, 1.05, y + 1.55, .1, 0, { bg: '#e8e4d8', fg: '#222' });
      K.uks(0, .2, 0, { to: 'trenn', label: 'Mine Duo jõusaali', y });
    },
    sees: {
      trenn: { h: 3.3, valgus: { taevas: 0xfff4e2, maa: 0x8a7a64 }, tee(K) {
        const G = () => K.G, V = D(); if (!V) return;
        const d = V.tartu_duo ||= {}; d.K = K; d.LAUAD = LAUAD; d.KAPID = KAPID; d.TEL = TEL; d.linn = (x, z) => d.K.linna(x, z);
        ruum(K, -6, -10, 6, 0, [[-6.2, -10, -6, -8.7], [-6.2, -7.3, -6, 0], [6, -10, 6.2, 0], [-6.2, -10.2, 6.2, -10], [-6.2, 0, -.75, .2], [.75, 0, 6.2, .2]], 0xb08a5c);
        K.box(-.75, 2.35, 0, .75, 3.3, .2, K.mat(0xdedbd2), false); K.box(-.7, 0, .02, .7, 2.35, .06, K.mat(0x2a2e33), false); K.takista(-.75, 0, .01, .75, 2.4, .2);
        vaheuks(K); K.uks(0, 0, PI, { to: null, label: 'Mine välja', w: 1.4 }); K.uks(-6, -8, H2, { to: 'keskjaam', label: 'Mine keskjaama' });
        for (const x of [-3, 0, 3]) for (const z of [-2.5, -7]) lamp(K, x, z);
        K.valgus(0, 3, -2.5, 0xfff0d8, 7, 12); K.valgus(0, 3, -7.5, 0xfff0d8, 8, 12);
        // the squeaky boards: old floor, left in "for character"
        for (const [a, b, c, e] of LAUAD) { for (const [x0, z0, x1, z1] of [[a - .08, b - .08, c + .08, b], [a - .08, e, c + .08, e + .08], [a - .08, b, a, e], [c, b, c + .08, e]]) K.box(x0, .012, z0, x1, .024, z1, K.mat(0xffd23f, { emissive: 0x806000 }), false); const kr = silt(K, 'KRIIKS', 1.1, .36, (a + c) / 2, .03, (b + e) / 2, 0, { bg: '#ffd23f', fg: '#1a1408' }); kr.rotation.x = -H2; K.box(a, .002, b, c, .012, e, K.mat(0x6e4e32), false); for (let z = b + .17; z < e; z += .24) { K.box(a, .012, z, c, .015, z + .02, K.mat(0x3e2a1a), false); for (const x of [a + .08, c - .1]) K.box(x, .012, z + .08, x + .03, .02, z + .11, K.mat(0x9aa0a4), false); } }
        // the barbell on its bench, the mission moves the bar
        K.asi('pink_joud', -1, -8.2, 0, {});
        for (const u of [-.55, .55]) { K.box(-1 + u - .04, 0, -8.85, -1 + u + .04, 1.12, -8.77, K.mat(0x3a3d44), false); K.box(-1 + u - .04, 1.04, -8.85, -1 + u + .04, 1.1, -8.68, K.mat(0x3a3d44), false); }
        const kang = K.lahti(new T.Group()); { const m = (geo, col, x) => K.mesh(geo.rotateZ(H2), K.mat(col), x, 0, 0, kang); m(new T.CylinderGeometry(.022, .022, 1.9, 8), 0xb9bec4, 0); for (const s of [-1, 1]) { m(new T.CylinderGeometry(.21, .21, .06, 14), 0x2356b5, s * .74); m(new T.CylinderGeometry(.17, .17, .05, 14), 0xc42828, s * .81); m(new T.CylinderGeometry(.04, .04, .06, 8), 0x8a9298, s * .87); } }
        const kangKodu = () => { kang.position.set(-1, 1.12, -8.72); kang.rotation.set(0, 0, 0); }; kangKodu(); K.g.add(kang); d.kang = kang; d.kangKodu = kangKodu;
        K.asi('peeglisein', 0, -9.93, 0, { w: 4 }); K.asi('hantliriiul', 1.7, -9.55, 0, {}); K.asi('jooksulint', -4.4, -9, 0, {}); K.asi('kott', 3.9, -8.4, 0, {}); K.asi('matt', -3.6, -6.9, 0, {}); K.asi('soudeergo', -3.8, -3.6, H2, {});
        const pm = paneel(K); for (const [x, z, a] of KAPID) kapp(K, x, z, a, pm);
        const tel = TEL.map(([x, z, a, y]) => telefon(K, x, z, a, y)); d.tel = tel;
        // the smart speaker on its pillar
        K.box(-3.45, 0, -1.55, -2.95, .9, -1.05, K.mat(valge), true); K.mesh(new T.CylinderGeometry(.13, .15, .3, 12), K.mat(0x2c2f34), -3.2, 1.06, -1.3);
        const rm = new T.MeshBasicMaterial({ color: 0x30586a }), ring = K.lahti(K.mesh(new T.TorusGeometry(.125, .016, 6, 20).rotateX(H2), rm, -3.2, 1.22, -1.3)); d.ring = ring;
        d.kolar = [-3.2, -1.3]; d.pink = [-1, -8.2];
        silt(K, 'PALUN VAIKUST\nelanikud magavad 22–09', 1.9, .5, 1.9, 2.1, -.02, PI); silt(K, 'kettad tagasi\nka sina', 1, .46, -2.8, 2.2, -9.96, 0); silt(K, 'HOIA TOA\nHING', 1, .5, 5.98, 2.6, -5.7, -H2, { bg: '#e8e4d8', fg: '#8a2a20' });
        // the residents: invented, by day somebody is on the mat
        const eg = K.lahti(K.G.kuju({ look: { woman: true, age: 34, hair: 0x2a2018, hairStyle: 'bun', top: 0xb8c4b0, skin: 0xe0b090 }, pose: 'seisab' }, Math.random)), ec = K.linna(-3.6, -6.9), eva = { g: eg, p: new T.Vector3(ec[0], K.g.position.y, ec[1]), jutt: 1, sy: 0 }; eg.position.set(-3.6, 0, -6.9); eg.rotation.y = .6; K.g.add(eg);
        const eT = () => { const h = K.G.kell; eg.visible = !lugu() && h > 7 && h < 22; }; K.tick(eT); eT();
        let ei = 0; K.tegu({ id: 'loore', x: -3.6, z: -6.9, r: 1.7, label: 'Räägi: elanik Loore', on: () => eg.visible, fn: () => K.G.say(eva, ['siin ei higistata, siin hingatakse', 'telefonid on disain. ära näpi', 'korter on 19 ruutu, aga lagi on kõrge', 'öösel kostab siit kõik üles. KÕIK'][ei++ % 4], 2.6) });
        // loose things to do; none of them while the mission runs
        const tegu = (id, x, z, label, fn, r = 1.15) => K.tegu({ id, x, z, r, label, on: () => !lugu(), fn });
        tegu('tel', 3.2, -9, 'Tõsta toru', () => { const g = G(); g.fx('clank'); ytle(K, 'tel', ['keskjaam kuuleb. v ei kuule', 'toru teisel pool on 1983 aasta', 'keegi hingab. olen see mina', 'soovin Tallinna. kaks tundi ootamist']); punkt(K, 'tel', 20, 'võtsid vana telefoni vastu'); });
        tegu('ketas', -5, -6.3, 'Vali number', () => { const g = G(); g.fx('pick'); g.say(g.P, 'null... üks... sõrm jäi kinni', 2.4); g.hiljem(2.2, () => g.say(g.P, K.pick(['ema number. ei vasta', 'taksot siit ei saa', 'helistasin iseendale, kinni']), 2.4)); punkt(K, 'ketas', 20, 'valisid numbri kettalt'); });
        tegu('hantel', 1.7, -8.7, 'Tõsta hantlit', () => { const g = G(); poos(K, 'hantel', 1.7, -8.6, PI, 0, (m, t) => { m.armR.rotation.x = -.5 - Math.abs(Math.sin(t * 2.4)) * 1.1; m.armR.userData.k.rotation.x = -.5 - Math.abs(Math.sin(t * 2.4)) * .9; }, 3.4, () => punkt(K, 'hantel', 25, 'tõstsid disainhantlit')); ytle(K, 'hantel', ['see hantel on kergem kui ta hind', 'kroomitud. ma näen ennast, kahjuks', 'üks, kaks, palju']); });
        tegu('lint', -4.4, -7.9, 'Jookse lindil', () => { const g = G(); poos(K, 'lint', -4.4, -9, 0, .2, (m, t) => g.pose(m, t, 4.5), 3.6, () => { g.S.stress = Math.max(0, g.S.stress - 5); punkt(K, 'lint', 25, 'jooksid kuhugi mitte jõudes'); }); ytle(K, 'lint', ['paigal joosta on mu lemmik', 'lint teab mu kaalu. vaikib', 'veel natuke ja ma ketin siia peale']); });
        tegu('kott', 3.3, -7.9, 'Löö poksikotti', () => { const g = G(); g.fx('hit'); ytle(K, 'kott', ['SEE ON ÜÜRI EEST', 'kott ei andnud vastu. hea kott', 'ranne läks ära', 'see on maakleri nägu']); punkt(K, 'kott', 25, 'peksid üürikotti'); });
        tegu('matt', -3.6, -6.2, 'Viska matile pikali', () => { const g = G(); poos(K, 'matt', -3.6, -6.9, 0, .06, m => { m.body.rotation.x = -H2; m.body.position.set(0, .16, .85); m.armL.rotation.z = .9; m.armR.rotation.z = -.9; }, 5, () => punkt(K, 'matt', 20, 'tegid puhkeasendi ära')); ytle(K, 'matt', ['lagi on väga kallis lagi', 'see on jooga. kõige pikem', 'ärata mind kui üür langeb']); });
        tegu('peegel', 0, -9.3, 'Poseeri peegli ees', () => { const g = G(); poos(K, 'peegel', .2, -9.2, PI, 0, (m, t) => { for (const [a, s] of [[m.armL, 1], [m.armR, -1]]) { a.rotation.set(0, 0, s * 1.6); a.userData.k.rotation.z = s * (1.6 + Math.sin(t * 2) * .15); } }, 3, () => punkt(K, 'peegel', 20, 'vaatasid ennast liiga kaua')); ytle(K, 'peegel', ['peeglis on keegi vormis', 'valgus valetab minu kasuks', 'see biitseps on uus. eilne burger']); });
        tegu('kolar', -2.5, -1.3, 'Küsi kõlarilt', () => { const g = G(); g.fx('pick'); rm.color.setHex(0x40d0ff); g.hiljem(2.5, () => rm.color.setHex(0x30586a)); g.toast(K.pick(['KÕLAR: ma ei saanud aru, panen mantra', 'KÕLAR: kell on. rohkem ei ütle', 'KÕLAR: lisasin ostukorvi 40 kg valku', 'KÕLAR: helistan su emale']), ''); punkt(K, 'kolar', 15, 'vaidlesid kõlariga'); });
        tegu('silt', 1.9, -.9, 'Loe kodukorda', () => { ytle(K, 'silt', ['"higi pühi ära. pisarad ka"', '"telefoninurk on muinsus, ära istu"', '"koer ei ole trenažöör"']); });
        tegu('kapp', 4.5, -4, 'Piilu kappi', () => { const g = G(); g.fx('clank'); ytle(K, 'kapp', ['juhtmed, tolm ja üks vana sai', 'siia mahub täpselt üks inimene. või kaks sõpra', 'keegi on siia kirjutanud: ÄRA ÜHENDA', 'haiseb nagu 1975']); punkt(K, 'kapp', 20, 'nuhkisid vanas kapis'); });
        tegu('soude', -3.8, -2.8, 'Sõua veidi', () => { const g = G(); poos(K, 'soude', -3.8, -3.6, H2, .3, (m, t) => { g.sit(m, t); const s = Math.sin(t * 3); m.torso.rotation.x = .15 - s * .3; for (const a of [m.armL, m.armR]) { a.rotation.x = -1.2 + s * .4; a.userData.k.rotation.x = -.4 - Math.max(0, s); } }, 4, () => punkt(K, 'soude', 25, 'sõudsid Emajõkke, mõtteliselt')); ytle(K, 'soude', ['Prismani on veel kolm kilomeetrit', 'aer puudub, hing ka']); });
      } },
      keskjaam: { h: 3.3, valgus: { taevas: 0xffe8c8, maa: 0x6a5040 }, tee(K) {
        const G = () => K.G;
        ruum(K, -11, -10, -6, -4, [[-6.2, -10, -6, -8.7], [-6.2, -7.3, -6, -4], [-11.2, -10, -11, -4], [-11.2, -10.2, -6, -10], [-11.2, -4, -6, -3.8]], 0x8a5a3a);
        vaheuks(K); K.uks(-6, -8, -H2, { to: 'trenn', label: 'Mine jõusaali' });
        lamp(K, -8.5, -7); K.valgus(-8.5, 2.8, -7, 0xffdca8, 8, 10);
        const pm = paneel(K); for (let i = 0; i < 4; i++) { const x = -10.3 + i * 1.15; K.box(x - .55, 0, -10, x + .55, .9, -9.45, K.mat(tume), true); K.box(x - .55, .9, -9.95, x + .55, 2.5, -9.7, K.mat(0x4a3020), false); K.mesh(new T.PlaneGeometry(1, 1.4), pm, x, 1.7, -9.69); K.box(x - .55, .9, -9.7, x + .55, .96, -9.35, K.mat(0x6a4830), false); for (let j = 0; j < 5; j++) K.box(x - .4 + j * .2, .96, -9.55, x - .36 + j * .2, 1.06, -9.5, K.mat(j % 2 ? 0x8a2a20 : messing), false); }
        K.asi('diivan', -10.5, -6.4, H2, {}); K.iste(-10.4, -6.4, H2, { h: .45 }); K.asi('laud_ymar', -8.9, -6.4, 0, { w: .8 });
        telefon(K, -8.9, -6.4, H2, .8); telefon(K, -10.85, -8.4, H2, 1.3); silt(K, 'TARTU KESKJAAM\nära lahuta kõnet', 1.8, .5, -10.97, 2.3, -7, H2, { bg: '#e8dcc0', fg: '#3a2a1c' });
        const tegu = (id, x, z, label, fn, r = 1.2) => K.tegu({ id, x, z, r, label, fn });
        tegu('juhe', -9.2, -8.9, 'Torka juhe pessa', () => { const g = G(); g.fx('clank'); ytle(K, 'juhe', ['ühendasin kaks korterit. nad ei salli üksteist', 'kuskil helises. jookse v', 'särts käis, kulm on püsti', 'see pesa oli juba hõivatud. ämblik']); punkt(K, 'juhe', 25, 'mängisid keskjaama preilit'); });
        tegu('vana', -9.7, -7.2, 'Uuri vana telefoni', () => { ytle(K, 'vana', ['kettaga. nagu mu vanaema viha', 'raske nagu sangpomm, sama kasutu', 'maakler kutsub seda "karakteriks"']); });
        tegu('diiv', -9.6, -5.6, 'Küsi diivanilt', () => { ytle(K, 'diiv', ['diivan vaikib. kallis diivan', 'padja all on kellegi võti. ei võta']); });
      } }
    }
  });
}
