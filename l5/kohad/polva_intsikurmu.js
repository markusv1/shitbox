// Intsikurmu: the song stage in the forest park: wooden shell, choir steps, benches up the slope, a campfire and a lemonade stall. Frame: the middle of the stage front, +z out to the audience (west), +x south.
{
  const T = THREE, PI = Math.PI;
  let MA;
  const pildid = K => MA ||= K.tex(512, 192, g => {
    g.fillStyle = '#e8dcb8'; g.fillRect(0, 0, 512, 96); g.fillStyle = '#2a4a2a'; g.font = 'bold 64px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('INTSIKURMU', 256, 52, 480);
    g.fillStyle = '#4a3020'; g.fillRect(0, 96, 512, 96); g.fillStyle = '#f0e0b0'; g.font = '30px Georgia,serif'; g.fillText('siin lauldi juba 1855. aastal', 256, 126, 490); g.fillText('sina ära alusta liiga kõrgelt', 256, 166, 490);
  });
  Koht({
    id: 'polva_intsikurmu', nimi: 'Intsikurmu', x: 138374, z: 150250, a: -PI / 2, r: 40, kaugus: 250, etak: [], takso: [138274.2, 150188.0, -1.57],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      const nael = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, typeof c == 'number' ? M(c) : c, x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
      const nelik = (c, a, b, d, e) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([...a, ...b, ...d, ...a, ...d, ...e, ...a, ...d, ...b, ...a, ...e, ...d], 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(24).fill(0), 2)); g.computeVertexNormals(); K.mesh(g, M(c)); };
      const silt = (v0, v1, w, h, x, y, z, ry) => { const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, v0 + (v1 - v0) * uv.getY(k)); nael(q, pildid(K), x, y, z, 0, ry); };
      const tegu = (id, x, z, label, fn, r = 1.6, y = maa(x, z)) => K.tegu({ id, x, z, y, r, label, fn });
      let ees = -1e9, taga = 1e9; for (let x = -13; x <= 13; x += 2) { ees = Math.max(ees, maa(x, 0), maa(x, 1)); for (let z = -10; z <= 0; z += 2) taga = Math.min(taga, maa(x, z)); }
      const D = ees + .9, P = 0x9a7448, TU = 0x5a3c22, H = 0xd8c8a0;
      K.box(-13, taga - 1, -10, 13, D - .12, -.02, M(0x6a6258), true); K.box(-13.2, D - .12, -10.2, 13.2, D, 0, M(P), false); K.pind(-13, -10, 13, 0, D);
      const jalg = x => maa(x, 3);
      K.pind(-13, 0, 13, 3, (x, z) => D - (D - jalg(x)) * Math.min(1, z / 3));
      for (let i = 0; i < 6; i++) for (let x = -13; x < 13; x += 6.5) { const y = D - (D - jalg(x + 3.25)) * (i + .5) / 6; K.box(x, Math.min(y - .4, maa(x + 3.25, i * .5)), i * .5, x + 6.5, y, i * .5 + .5, M(i % 2 ? 0x8a8478 : 0x989284), false); }
      for (let i = 0; i < 4; i++) { const z = -5 - i * 1.1, y = D + .32 * (i + 1); K.box(-10 + i * .3, D - .2, z - 1.1, 10 - i * .3, y, z, M(i % 2 ? 0x8a6840 : P), false); K.pind(-10 + i * .3, z - 1.1, 10 - i * .3, z, y); }
      K.box(-13.2, D - .2, -10.6, 13.2, D + 5, -10, M(0x7a5a36));
      for (let i = 0; i < 27; i++) K.box(-13 + i, D, -9.98, -12.7 + i, D + 5, -9.9, M(TU), false);
      for (const s of [-1, 1]) { K.box(s * 13 - .2, D - .2, -10.4, s * 13 + .2, D + 4.6, -6, M(0x7a5a36)); K.box(s * 13 - .25, D, -.6, s * 13 + .25, D + 8, -.1, M(TU)); }
      const N = 8, kaar = x => 2.2 * (1 - (x / 14.5) ** 2);
      for (let i = 0; i < N; i++) { const x0 = -14.5 + i * 29 / N, x1 = x0 + 29 / N, k0 = kaar(x0), k1 = kaar(x1); nelik(i % 2 ? 0xc8a870 : 0xb89860, [x0, D + 7 + k0, 1], [x1, D + 7 + k1, 1], [x1, D + 4.8 + k1 * .5, -10.8], [x0, D + 4.8 + k0 * .5, -10.8]); nelik(0x4a5a46, [x0, D + 7.2 + k0, 1], [x1, D + 7.2 + k1, 1], [x1, D + 5 + k1 * .5, -10.8], [x0, D + 5 + k0 * .5, -10.8]); nelik(TU, [x0, D + 7 + k0, 1.02], [x1, D + 7 + k1, 1.02], [x1, D + 7.5 + k1, 1.02], [x0, D + 7.5 + k0, 1.02]); }
      silt(.5, 1, 7, 1.3, 0, D + 8.4, 1.1, 0);
      { const y = maa(0, 5.2); K.box(-.8, y - .2, 5.2, .8, y + .4, 6.6, M(TU)); K.pind(-.8, 5.2, .8, 6.6, y + .4); tegu('juhata', 0, 7.2, 'Juhata koori', () => { const g = G(), n = o.koor = (o.koor || 0) + 1; g.cheer?.(g.P); g.fx?.('choir'); g.say(g.P, ['KOLM NELI JA', 'valjemini, tagumine rida', 'aitäh, te olite enam-vähem'][(n - 1) % 3], 2.4); if (n == 1) g.add(100, 'juhatasid tühja koori'); }, 1.4, y); }
      { const x = -16, y = maa(x, 4); K.box(x - .1, y, 3.9, x + .1, y + 2, 4.1, M(TU)); K.box(x - 1.6, y + 1.2, 4.05, x + 1.6, y + 2.45, 4.12, M(TU)); silt(0, .5, 3, 1.1, x, y + 1.82, 4.14, 0); tegu('tahvel', x, 5.4, 'Loe tahvlit', () => { const g = G(); g.say(g.P, K.pick(['1855. su vanaisa polnud sündinud', 'ja nad jõid siis ka', 'laulupidu enne laulupidu']), 2.6); if (!o.t) { o.t = 1; g.add(40, 'harisid end laululava juures'); } }); }
      tegu('laul', -4, -3, 'Laula laval', () => { const g = G(), n = o.laul = (o.laul || 0) + 1; g.fx?.('choir'); g.say(g.P, ['MU ISAMAA ON MINU ARM... edasi ei tea', 'LAA LAA LAAAA', 'üks orav lahkus'][(n - 1) % 3], 2.6); g.hiljem?.(2.6, () => g.say(dir, K.pick(['südant on, nooti mitte', 'veel kord, nüüd koos meloodiaga', 'mets kuulis. mets ei unusta']), 2.6)); if (n == 1) g.add(120, 'laulsid Intsikurmu laval'); }, 1.8, D);
      const dir = K.inimene({ x: 3.5, z: -2.5, y: D, a: .2, nimi: 'dirigent Sirje', pose: 'seisab', jutt: ['lava on sinu, kuni proov algab', 'kolm tuhat lauljat mahub. sina üksi ka', 'käed üles, nagu tahaksid taksot', 'ära söö enne laulmist sütt'], look: { top: 0x1c2a44, hair: 0xb8b0a8, age: 57, female: 1, glasses: 1 } });
      tegu('kaja', 9, -2, 'Hüüa metsa', () => { const g = G(), t = K.pick(['EI', 'TERE', 'ÕLUT']); g.say(g.P, t + '!', 1.4); g.hiljem?.(1.3, () => g.toast(t.toLowerCase() + '... ' + t.toLowerCase() + '...')); g.hiljem?.(3, () => { if (!o.kaja) { o.kaja = 1; g.add(30, 'rääkisid metsaga'); } }); }, 1.6, D);
      for (let r = 0; r < 6; r++) for (const x of [-10, -3.6, 3.6, 10]) { const z = 9.5 + r * 3.6, y = Math.min(maa(x - 2.6, z), maa(x, z), maa(x + 2.6, z)), u = Math.max(maa(x - 2.6, z), maa(x, z), maa(x + 2.6, z)); K.box(x - 2.7, u + .36, z - .2, x + 2.7, u + .46, z + .2, M(P), false); for (const q of [-2.4, 0, 2.4]) K.box(x + q - .12, y - .2, z - .15, x + q + .12, u + .36, z + .15, M(0x8a8478), false); K.takista(x - 2.7, y - .2, z - .2, x + 2.7, u + .44, z + .2); if (r < 2) K.iste(x, z, PI, { h: .46, y: u }); }
      K.inimene({ x: -3.8, z: 13.1, y: maa(-3.8, 13.1), a: PI, nimi: 'taat Elmar', pose: 'istub', jutt: ['ootan laulupidu. juunist saati', 'pink on märg, mina olen harjunud', 'metsas on kuus kraadi soojem kui mujal. vist', 'kui koor tuleb, ärata'], look: { top: 0x4a5a3a, hair: 0xe0e0e0, age: 79 } });
      { const x = 17, z = 9, y = maa(x, z); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; nael(new T.DodecahedronGeometry(.18), 0x7a7a78, x + Math.sin(a) * .7, y + .1, z + Math.cos(a) * .7); } for (let i = 0; i < 4; i++) nael(new T.CylinderGeometry(.08, .08, .9, 6), 0x4a2a18, x, y + .2, z, PI / 2.2, i * .8); K.ring(x, z, .8, y, y + .6);
        for (const s of [-1, 1]) { nael(new T.CylinderGeometry(.24, .24, 2, 8), 0x7a5a3a, x + s * 1.9, y + .24, z, PI / 2); K.takista(x + s * 1.9 - .24, y - .2, z - 1, x + s * 1.9 + .24, y + .46, z + 1); K.iste(x + s * 1.9, z, s > 0 ? -PI / 2 : PI / 2, { h: .48, y }); }
        const leek = new T.Mesh(new T.ConeGeometry(.32, .8, 7), new T.MeshBasicMaterial({ color: 0xff9020 })); leek.position.set(x, y + .6, z); K.g.add(leek); K.lahti(leek); K.tick((dt, t) => { leek.scale.set(1 + Math.sin(t * 3.1) * .08, 1 + Math.sin(t * 4.3) * .18, 1); leek.rotation.y = t; });
        tegu('vorst', x, z + 1.6, 'Grilli vorsti', () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['väljast süsi, seest külm', 'PARIM VORST ILMAS', 'kukkus tulle. sõin ikka']), 2.4); if (!o.vorst) { o.vorst = 1; g.add(60, 'grillisid metsas vorsti'); } }, 1.4); }
      { const x = -18, z = 12, y = maa(x, z); K.box(x - 1.2, y - .3, z - .5, x + 1.2, y + .95, z + .5, M(0x3a6a4a)); for (const q of [-1.1, 1.1]) K.box(x + q - .05, y, z - .5, x + q + .05, y + 2.4, z - .4, M(TU), false); K.box(x - 1.5, y + 2.4, z - 1.2, x + 1.5, y + 2.55, z + .8, M(0xc8a02a), false); for (let i = 0; i < 5; i++) nael(new T.CylinderGeometry(.09, .09, .3, 7), [0x8a4a10, 0xc89020, 0x6a2a10][i % 3], x - .8 + i * .4, y + 1.1, z);
        const mu = K.inimene({ x, z: z - 1, y: maa(x, z - 1), a: 0, nimi: 'Kaja', pose: 'seisab', jutt: ['kali on oma, tops on laenatud', 'sääsed on tasuta', 'festivalil on siin järjekord metsani', 'õlut müün ainult täiskasvanule. näita habet'], look: { top: 0xc8a02a, hair: 0x6a3a20, age: 34, female: 1 } });
        tegu('kali', x, z + 1.3, 'Joo kali (2 €)', () => { const g = G(); if (!g.maksa?.(2)) return g.say(mu, 'võlgu ei anna, mets mäletab', 2.4); g.fx?.('gulp'); g.say(g.P, K.pick(['kali lööb nina', 'leib vedelal kujul', 'peaaegu nagu õlu']), 2.2); if (!o.kali) { o.kali = 1; g.add(40, 'jõid metsas kalja'); } }, 1.4); }
      for (const [x, z] of [[-16, -6], [16, -6], [-19, 2], [19, 1], [-17, -12], [17, -12]]) { const y = maa(x, z); nael(new T.CylinderGeometry(.18, .26, 7, 6), 0x8a5a38, x, y + 3.3, z); for (let i = 0; i < 3; i++) nael(new T.ConeGeometry(2 - i * .5, 2.4, 7), 0x2f4a30, x, y + 5.5 + i * 1.5, z); K.ring(x, z, .3, y, y + 6); }
    }, tapp: []
  });
}
