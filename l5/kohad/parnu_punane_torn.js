// Pärnu Punane torn (15th c.), the oldest building of the town: a round tower, white in spite of its name, red tile cone; a handicraft room, and under it the medieval cellar as a joke place. Frame: the middle of the tower, +z out of the door.
{
  const T = THREE, PI = Math.PI, R = 5, SR = 4.7;
  const VA = 0xece8dc, TEL = 0xa4503a, PUIT = 0x4a3020;
  let PILT;
  const pilt = K => PILT ||= K.tex(512, 128, g => { g.textAlign = 'center'; g.textBaseline = 'middle'; ['PUNANE TORN', 'KÄSITÖÖ JA KELDER'].forEach((s, i) => { g.fillStyle = i ? '#3a2a1c' : '#f0e6cc'; g.fillRect(0, i * 64, 512, 64); g.fillStyle = i ? '#f0dca0' : '#7a2a20'; g.font = 'bold 40px Georgia,serif'; g.fillText(s, 256, i * 64 + 34, 480); }); });
  const tahvel = (K, i, w, h, x, y, z, a) => { const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (uv.getY(k) + 1 - i) / 2); const m = K.mesh(q, pilt(K), x, y, z); m.rotation.y = a; };
  const tuba = (K, h, sein, porand, lagi) => {
    const L = 2 * SR * Math.tan(PI / 16) + .06;
    for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; K.kastR(Math.sin(a) * (SR + .12), Math.cos(a) * (SR + .12), a, L / 2, .12, 0, h, K.mat(sein[i % sein.length]), true); }
    const f = K.mesh(new T.CircleGeometry(SR + .15, 16), K.mat(porand), 0, 0, 0); f.rotation.x = -PI / 2; const c = K.mesh(new T.CircleGeometry(SR + .15, 16), K.mat(lagi, { emissive: 0x141210 }), 0, h, 0); c.rotation.x = PI / 2;
    for (let i = -3; i <= 3; i++) { const x = i * 1.3, l = Math.sqrt(SR * SR - x * x); K.box(x - .1, h - .22, -l, x + .1, h, l, K.mat(PUIT), false); }
    K.pind(-SR, -SR, SR, SR, 0);
  };
  const uksLeht = (K, x, z, a, c = PUIT) => { const s = Math.sin(a), q = Math.cos(a); K.kastR(x, z, a, .65, .04, 0, 2.15, K.mat(c), false); K.kastR(x + s * .06, z + q * .06, a, .65, .02, .5, .6, K.mat(0x26262a), false); K.kastR(x + s * .06, z + q * .06, a, .65, .02, 1.6, 1.7, K.mat(0x26262a), false); };
  Koht({
    id: 'parnu_punane_torn', nimi: 'Punane torn', x: -12591, z: 116269, a: -1.379, r: 14, kaugus: 350, etak: [92340], takso: [-12620, 116272, 0],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      K.mesh(new T.CylinderGeometry(R, R + .12, 11.4, 20, 1, true), M(VA), 0, 4.7, 0); K.mesh(new T.CylinderGeometry(R + .2, R + .2, .25, 20), M(TEL), 0, 10.4, 0); K.mesh(new T.CylinderGeometry(R + .16, R + .24, 1.1, 20), M(0xb8b0a0), 0, -.05, 0);
      K.mesh(new T.ConeGeometry(R + .65, 4.2, 20), M(0x9c4632), 0, 12.6, 0); K.mesh(new T.CylinderGeometry(.06, .06, 1.2, 6), M(0x26262a), 0, 15.2, 0); K.mesh(new T.BoxGeometry(.6, .25, .04), M(0x26262a), .3, 15.6, 0);
      const ava = (a, y, w, h) => { const s = Math.sin(a), c = Math.cos(a), at = (d, yy, ww, hh, col) => K.kastR(s * d, c * d, a, ww / 2, .06, yy, yy + hh, M(col), false); at(R, y - .14, w + .28, h + .28, TEL); at(R + .06, y, w, h, 0x26221e); };
      for (const [a, y] of [[-.9, 3.4], [.9, 3.4], [2.3, 3.6], [-2.3, 3.6], [PI, 3.4]]) ava(a, y, .5, .8);
      for (let i = 0; i < 6; i++) ava(i / 6 * PI * 2, 6.8, .55, 1.0);
      for (let i = 0; i < 8; i++) ava((i + .5) / 8 * PI * 2, 9.2, .35, .55);
      for (let i = 0; i < 14; i++) { const a = i * 2.39, y = 1 + (i * 1.7) % 4.2; if (Math.abs(Math.sin(a / 2)) < .25) continue; K.kastR(Math.sin(a) * (R + .03), Math.cos(a) * (R + .03), a, .16, .03, y, y + .1, M(TEL), false); }
      K.kastR(0, R + .02, 0, .95, .12, 0, 2.45, M(TEL), false); const kaar = K.mesh(new T.CylinderGeometry(.95, .95, .24, 16, 1, false, PI / 2, PI), M(TEL), 0, 2.45, R + .02); kaar.rotation.x = PI / 2;
      uksLeht(K, 0, R + .14, 0); tahvel(K, 0, 2.2, .34, 0, 3.75, R + .1, 0); tahvel(K, 1, 1.7, .27, 2.0, 1.9, Math.sqrt(R * R - 4) + .22, .41);
      K.box(-1, -.6, R, 1, .06, R + .9, M(0x8d877a), false);
      K.ring(0, 0, R + .1, -2, 12);
      for (const x of [-2.6, 2.6]) { const z = R + 1.2, h = maa(x, z); K.box(x - .25, h, z - .25, x + .25, h + .5, z + .25, M(0x54361f), false); K.mesh(new T.SphereGeometry(.28, 8, 6), M(0x4a7a3a), x, h + .68, z); K.takista(x - .25, h, z - .25, x + .25, h + .9, z + .25); }
      K.uks(0, R + .25, 0, { to: 'tuba', label: 'Astu torni', w: 1.6 });
      K.tegu({ id: 'silt', x: 2.4, z: 6.4, y: maa(2.4, 6.4), r: 1.3, label: 'Uuri nime', fn: () => { const g = G(), n = o.nimi = (o.nimi || 0) + 1; g.say(g.P, ['punane torn. täiesti valge', 'vanasti oli tellistest, siis võõbati üle', 'nagu Kak: nimi üks, nägu teine'][(n - 1) % 3], 2.6); if (n == 1) g.add(50, 'leidsid valge Punase torni'); } });
    },
    sees: {
      tuba: { h: 3.6, valgus: { taevas: 0xfff0dc, maa: 0x7a6650 }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), kast = (x0, y0, z0, x1, y1, z1, c) => K.box(x0, y0, z0, x1, y1, z1, M(c), false);
        tuba(K, 3.6, [0xe4ddcc, 0xe4ddcc, 0xd8d0bc], 0x8a6844, 0xc8b898); K.valgus(0, 3, 0, 0xffe0b0, 9, 13);
        uksLeht(K, 0, SR - .04, PI); K.uks(0, SR - .1, PI, { to: null, label: 'Mine välja', w: 1.4 });
        uksLeht(K, -SR + .06, 0, PI / 2, 0x2e2018); K.uks(-SR + .15, 0, PI / 2, { to: 'kelder', label: 'Mine keldrisse', w: 1.4 });
        { const x = 2.5, z = -1.4; for (const dx of [-.8, .8]) for (const dz of [-.55, .55]) kast(x + dx - .06, 0, z + dz - .06, x + dx + .06, 1.5, z + dz + .06, 0x8a6038); for (const dz of [-.55, .55]) kast(x - .85, 1.45, z + dz - .06, x + .85, 1.57, z + dz + .06, 0x8a6038); for (let i = 0; i < 9; i++) kast(x - .65, .78, z - .5 + i * .09, x + .65, .81, z - .44 + i * .09, [0xa03c32, 0xe0d8c0, 0x3a5a8a, 0xc08a2a, 0x4a6a3a][i % 5]); for (let i = 0; i < 13; i++) kast(x - .6 + i * .1, .79, z + .3, x - .59 + i * .1, .8, z + .55, 0xf0ead8); K.takista(x - .9, 0, z - .65, x + .9, 1.6, z + .65); }
        const ratas = new T.Group(); K.g.add(ratas); K.lahti(ratas); ratas.position.set(-1.6, .66, -2.4);
        for (const [geo, c, y] of [[new T.CylinderGeometry(.34, .34, .07, 14), 0x6a5a48, 0], [new T.CylinderGeometry(.09, .15, .3, 10), 0xa8603a, .18], [new T.BoxGeometry(.5, .02, .05), 0x3a3028, .045]]) { const m = K.mesh(geo, M(c), 0, y, 0); ratas.add(m); }
        kast(-1.68, 0, -2.48, -1.52, .63, -2.32, 0x54361f); K.ring(-1.6, -2.4, .36, 0, 1);
        let keerab = 0; K.tick(dt => { keerab = Math.max(0, keerab - dt); ratas.rotation.y += dt * (keerab ? 9 : 1.2); });
        for (const y of [.9, 1.5, 2.1]) { kast(-1.6, y, -SR + .02, 1.6, y + .06, -SR + .55, 0x8a6038); for (let i = 0; i < 8; i++) { const x = -1.4 + i * .4; K.mesh(new T.CylinderGeometry(.08 + (i % 3) * .02, .1, .2 + (i % 2) * .1, 8), M([0xa8603a, 0x8a4a30, 0x3a5a6a, 0xc8b890][(i + y * 2 | 0) % 4]), x, y + .17 + (i % 2) * .05, -SR + .35); } }
        K.takista(-1.6, 0, -SR, 1.6, 2.4, -SR + .55);
        for (let i = 0; i < 6; i++) kast(3.95 - i * .05, 1.0, .5 + i * .28, 4.02 - i * .05, 2.2 - (i % 2) * .3, .72 + i * .28, [0xa03c32, 0x2a4a6a, 0xe0d8c0][i % 3]);
        const kuduja = K.inimene({ x: 1.0, z: -1.2, a: .3, nimi: 'kuduja Helmi', pose: 'seisab', jutt: ['üks kaltsuvaip, kolm vana särki', 'torn on viissada aastat vana, mu selg tundub sama', 'kelder on all, ära sinna elama jää', 'vöö peab püksid üleval, proovitud'], look: { top: 0x7a3a3a, hair: 0xd8d8d8, glasses: 1, age: 68, female: 1 } });
        const potsepp = K.inimene({ x: -2.6, z: -1.9, a: .9, nimi: 'pottsepp Arvo', pose: 'tootab', jutt: ['savi ei valeta', 'iga kolmas kruus tuleb tuhatoos', 'käed on märjad, kätt ei anna'], look: { top: 0x6a6258, hair: 0x5a4a3a, age: 47 } });
        const tegu = (id, x, z, label, fn, r = 1.4) => K.tegu({ id, x, z, r, label, fn });
        tegu('keera', -1.6, -1.4, 'Keera potti', () => { const g = G(), n = o.pott = (o.pott || 0) + 1; keerab = 4; g.say(g.P, ['see tuleb vaas', 'see tuli kauss', 'see tuli pannkook'][(n - 1) % 3], 2.4); g.hiljem?.(2.6, () => g.say(potsepp, ['päris hea, viltune', 'ma panen selle riiulisse peitu', 'savi nutab'][(n - 1) % 3], 2.4)); if (n == 1) g.add(90, 'treisid savipotti'); });
        tegu('koo', 2.4, -.3, 'Koo vaipa', () => { const g = G(), n = o.vaip = (o.vaip || 0) + 1; g.varu?.helid?.mangi('sammud', g.P?.p?.x, g.P?.p?.z, .8); g.say(g.P, ['klõps klõps', 'üks triip valmis', 'see triip on minu oma'][(n - 1) % 3], 2); if (n == 3) { g.say(kuduja, 'sul on käed. imelik', 2.4); g.add(80, 'kudusid triibu vaipa'); } });
        const ost = (id, x, z, label, hind, utle, tegi) => tegu(id, x, z, label, () => { const g = G(); if (!g.maksa?.(hind)) return g.say(kuduja, 'raha enne', 2); o[id] = (o[id] || 0) + 1; g.varu?.helid?.mangi('klirin', g.P?.p?.x, g.P?.p?.z, .8); g.say(g.P, utle, 2.4); if (o[id] == 1) g.add(60, tegi); }, 1.2);
        ost('kruus', .2, -3.5, 'Osta savikruus (4 €)', 4, 'õlu maitseb sellest vanem', 'ostsid savikruusi'); ost('voo', 3.4, 1.2, 'Osta kirivöö (6 €)', 6, 'nüüd olen rahvariides. vöö osas', 'ostsid kirivöö');
        K.asi('taburet', 2.5, -.35, 0, {}); K.iste(2.5, -.35, PI, { h: .45 });
      } },
      kelder: { h: 2.9, valgus: { taevas: 0x8a8078, maa: 0x3a302a }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), kast = (x0, y0, z0, x1, y1, z1, c) => K.box(x0, y0, z0, x1, y1, z1, M(c), false);
        tuba(K, 2.9, [0x8a8074, 0x7c7268, 0x948a7c, 0x746a60], 0x5a5048, 0x6a5a4c); K.valgus(0, 2.5, 0, 0xffb060, 7, 11); K.valgus(-2.5, 1.8, -2.5, 0xff9040, 4, 6);
        uksLeht(K, -SR + .06, 0, PI / 2); K.uks(-SR + .15, 0, PI / 2, { to: 'tuba', label: 'Mine üles', w: 1.4 });
        for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; if (Math.abs(a - PI * 1.5) < .5) continue; for (let j = 0; j < 3; j++) K.kastR(Math.sin(a) * (SR - .02), Math.cos(a) * (SR - .02), a, .35 + (i + j) % 3 * .1, .02, .4 + j * .85 + (i % 2) * .2, .52 + j * .85 + (i % 2) * .2, M(0x8a4a38), false); }
        const leegid = []; for (const a of [.8, 2.4, -2.4, -.8]) { const x = Math.sin(a) * (SR - .2), z = Math.cos(a) * (SR - .2); K.kastR(x, z, a, .04, .1, 1.5, 1.9, M(PUIT), false); const f = new T.Mesh(new T.ConeGeometry(.08, .26, 6), new T.MeshBasicMaterial({ color: 0xffa030 })); f.position.set(x, 2.02, z); K.g.add(f); K.lahti(f); leegid.push(f); }
        { const z = -2.3; kast(-1.2, 0, z - .06, -1.05, .9, z + .06, PUIT); kast(1.05, 0, z - .06, 1.2, .9, z + .06, PUIT); kast(-1.2, .28, z - .05, 1.2, .46, z + .05, 0x7a5430); kast(-1.2, .48, z - .05, 1.2, .68, z + .05, 0x6a4628); for (const x of [-.55, -.3, .3, .55]) kast(x - .07, .4, z - .06, x + .07, .54, z + .06, 0x1a1410); kast(-1, 0, z - 1.0, 1, .32, z - .55, 0x54361f); K.iste(0, z - .72, 0, { h: .32, low: 1 }); K.takista(-1.2, 0, z - 1.0, -.45, .9, z + .08); K.takista(.45, 0, z - 1.0, 1.2, .9, z + .08); }
        for (let i = 0; i < 60; i++) { const a = i * 2.39, r = (i % 7) * .15; K.kastR(2.7 + Math.sin(a) * r, -1.8 + Math.cos(a) * r, a * 3, .22, .015, .01 + (i % 5) * .012, .03 + (i % 5) * .012, M(i % 3 ? 0xc0a050 : 0xa88a40), false); }
        for (let i = 0; i < 9; i++) kast(1.75 + i * .26, 0, -.72, 1.8 + i * .26, 2.3, -.67, 0x26262a); for (const y of [.2, 1.2, 2.2]) kast(1.75, y, -.73, 3.95, y + .06, -.66, 0x26262a); K.takista(1.7, 0, -.75, 4.6, 2.4, -.65); K.takista(1.7, 0, -3.4, 1.8, 2.4, -.65); for (let i = 0; i < 10; i++) kast(1.73, 0, -3.3 + i * .28, 1.78, 2.3, -3.25 + i * .28, 0x26262a);
        K.mesh(new T.CylinderGeometry(.42, .36, .85, 12), M(0x6a4628), 1.2, .43, 3.2); K.ring(1.2, 3.2, .44, 0, 1);
        for (const x of [-2.2, -1.6]) for (let i = 0; i < 7; i++) { const m = K.mesh(new T.TorusGeometry(.06, .015, 5, 8), M(0x3a3a40), x, 1.9 - i * .1, -SR + .5); m.rotation.y = i % 2 * PI / 2; }
        const rott = new T.Group(); K.g.add(rott); K.lahti(rott); for (const [geo, c, x, y, z] of [[new T.SphereGeometry(.1, 8, 6).scale(1, .8, 1.7), 0x4a4038, 0, .08, 0], [new T.SphereGeometry(.06, 6, 4), 0x4a4038, 0, .1, .18], [new T.BoxGeometry(.015, .015, .26), 0xc89088, 0, .05, -.28]]) rott.add(K.mesh(geo, M(c), x, y, z));
        K.tick((dt, t) => { const a = t * .7; rott.position.set(Math.sin(a) * 2.6, 0, Math.cos(a) * 2.6 + .4); rott.rotation.y = a + PI / 2; leegid.forEach((f, i) => f.scale.y = 1 + Math.sin(t * 2.3 + i * 2) * .15); });
        const vang = K.inimene({ x: 2.9, z: -2.2, a: -.5, nimi: 'keskaegne vang (näitleja)', pose: 'istub', jutt: ['ma varastasin aastal 1500 ühe vorsti', 'vahetus lõpeb kell viis, siis lähen koju', 'viska leiba, ma etendan nälga', 'torn oli kuus meetrit sügav. praegu on soodsam'], look: { top: 0x8a7a5a, hair: 0x6a5a40, age: 38 } });
        const vaht = K.inimene({ x: -1.6, z: 2.4, a: 2.4, nimi: 'giid Mart', pose: 'seisab', jutt: ['siin hoiti vange kuussada aastat tagasi', 'pakk on tammest, proovi julgelt', 'rott on palgal', 'kriipse ära juurde tõmba'], look: { top: 0x3a3228, hair: 0x2a2018, age: 29 } });
        const tegu = (id, x, z, label, fn, r = 1.4, x2 = {}) => K.tegu({ id, x, z, r, label, fn, ...x2 });
        tegu('pakk', 0, -1.6, 'Proovi jalapakku', () => { const g = G(); g.say(vaht, 'mine paku taha ja istu', 2.4); g.say(g.P, 'vabatahtlikult v', 1.8); }, 1.2);
        tegu('armu', 0, -3, 'Anu armu', () => { const g = G(), n = o.armu = (o.armu || 0) + 1; g.say(g.P, 'MA EI TEINUD SEDA', 2); g.hiljem?.(2, () => g.say(vaht, ['kõik räägivad nii', 'mida sa ei teinud, räägi', 'olgu, armu antud. pilet kehtib'][(n - 1) % 3], 2.4)); if (n == 1) g.add(90, 'istusid jalapakus'); }, 2, { sc: 1, on: () => !!G().P.sc?.iste });
        tegu('leib', 2.0, .1, 'Anna leiba (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(vang, 'vaene nagu mina', 2.2); g.varu?.helid?.mangi('klirin', g.P?.p?.x, g.P?.p?.z, .8); g.say(vang, K.pick(['aitäh, härra raehärra', 'võid ka. ei ole v', 'see läheb mu pensionisambasse']), 2.6); if (!o.leib) { o.leib = 1; g.add(50, 'toitsid vangi'); } }, 1.3);
        tegu('kriips', 3, 2.6, 'Loe seinakriipse', () => { const g = G(), n = o.kriips = (o.kriips || 0) + 1; g.say(g.P, ['neliteist... viisteist... sassis', 'keegi on siia joonistanud kitse', 'viimane kriips on markeriga'][(n - 1) % 3], 2.6); if (n == 1) g.add(30, 'lugesid seina'); });
      } }
    }, tapp: []
  });
}
