// Taevaskoja raudteepeatus: a low platform beside the single track in the forest, a wooden shelter, the name board, a timetable, a lamp and hikers waiting. Frame: the middle of the platform, +x along the rail to the north-west, -z the rail.
{
  const T = THREE, PI = Math.PI, PU = 0x8a6436, PU2 = 0x6a4a2c, BET = 0xa8a49a, KOL = 0xe8c030, TU = 0x2c3036;
  Koht({
    id: 'taevaskoja_peatus', nimi: 'Taevaskoja raudteepeatus', x: 136526.8, z: 143963.1, a: 2.138, r: 30, kaugus: 300, etak: [], jata: true, takso: [136566, 144029, 2.13], tapp: [],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
      const silt = (s, w, h, x, y, z, ry = 0, bg = '#ffffff', fg = '#1a3a6a') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; };
      const punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
      const utle = (s, t = 2.4, who) => G().say(who || G().P, s, t);
      const Y = .32, tegu = (id, x, z, label, fn, r = 1.4, y = Y) => K.tegu({ id, x, z, y, r, label, fn });
      kast(BET, 0, -1, 0, 30, 1 + Y, 3); K.pind(-15, -1.5, 15, 1.5, Y); kast(KOL, 0, Y, -1.15, 30, .012, .16);
      for (const s of [-1, 1]) { kast(BET, s * 15.4, -1, 0, .8, 1 + Y / 2, 3); K.pind(s * 15.4 - .4, -1.5, s * 15.4 + .4, 1.5, Y / 2); }
      for (const x of [-1.9, 1.9]) for (const z of [1.7, 3.3]) kast(PU2, x, -.2, z, .14, 2.8, .14, true);
      kast(BET, 0, -.3, 2.5, 4.2, .62, 2.2); K.pind(-2.1, 1.4, 2.1, 3.6, Y); kast(PU, 0, Y, 3.36, 3.8, 2, .1, true); for (const s of [-1, 1]) kast(PU, s * 1.92, Y, 2.8, .1, 2, 1.2, true);
      for (const s of [-1, 1]) { const m = K.mesh(new T.BoxGeometry(2.45, .12, 2.4), M(0x8a3a2a), s * 1.12, 2.85, 2.5); m.rotation.z = -s * .3; }
      kast(PU2, 0, Y + .42, 2.95, 3, .08, .5); K.takista(-1.5, 0, 2.7, 1.5, Y + .45, 3.2); K.iste(-.7, 2.95, PI, { h: .5, y: Y }); K.iste(.7, 2.95, PI, { h: .5, y: Y });
      for (const x of [-9, 9]) { for (const s of [-.9, .9]) { kast(TU, x + s, 0, 1.3, .08, 2.6, .08); K.ring(x + s, 1.3, .08); } silt('TAEVASKOJA', 2.2, .5, x, 2.35, 1.27, PI); silt('TAEVASKOJA', 2.2, .5, x, 2.35, 1.33); }
      kast(TU, 4.2, Y, 1.2, .08, 1.7, .08, true); silt('Tartu 06:12  Koidula 18:40\nkui rong tuleb', 1.4, .7, 4.2, Y + 1.5, 1.14, PI);
      kast(TU, -4.5, Y, 1.3, .1, 3.4, .1, true); K.mesh(new T.SphereGeometry(.18, 8, 6), K.mat(0xfff2c0, { emissive: 0xa89858 }), -4.5, 3.8, 1.3);
      kast(0x2a6a4a, 6.6, Y, 1.2, .5, .8, .5, true);
      silt('Taevaskoda →\nmatkarada', 1.6, .6, -13, 1.5, 2.6, PI, '#e8d8a0', '#3a2a10'); kast(PU2, -13, maa(-13, 2.65) - .2, 2.66, .12, 1.9, .12, true);
      for (let i = 0; i < 12; i++) { const x = -20 + i * 3.6 + K.rnd(), z = 6.5 + (i % 3) * 1.6, h = maa(x, z); K.mesh(new T.CylinderGeometry(.14, .22, 3, 6), M(0x7a5030), x, h + 1.4, z); K.mesh(new T.ConeGeometry(1.4, 3.6, 8), M(0x2f5a34), x, h + 4, z); K.mesh(new T.ConeGeometry(1, 2.6, 8), M(0x3a6a3a), x, h + 5.8, z); K.ring(x, z, .25, h - 1, h + 3); }
      tegu('plaan', 4.2, .3, 'Loe sõiduplaani', () => utle(K.pick(['üks hommikul, üks õhtul', 'rong läks just. muidugi', 'peatub ainult kui lehvitad. vist']), 2.6));
      tegu('lehvita', 0, -.5, 'Lehvita rongile', () => { utle('OOT', 1.5); G().fx?.('choir'); G().hiljem?.(1.8, () => utle(K.pick(['rongi pole. lehvitasin kuusele', 'vedurijuht ei olnud tööl', 'rööpad sumisevad. või kõrvad']), 2.6)); punkt('lehv', 30, 'lehvitasid metsapeatuses'); });
      tegu('roobas', -7, -.9, 'Pane kõrv vastu maad', () => utle(K.pick(['kuulen sipelgat', 'perroon on külm', 'midagi tuleb. kõht']), 2.4));
      tegu('prygi', 6.6, .4, 'Vaata prügikasti', () => { utle(K.pick(['taara! kümme senti', 'banaanikoor ja matkakaart', 'keegi viskas ära terve saapa'])); punkt('taara', 20, 'sorteerisid peatuse prügikasti'); });
      tegu('rada', -13, 1, 'Uuri rajaviita', () => { utle('sealpool on punased müürid'); punkt('viit', 20, 'leidsid Taevaskoja viida'); });
      const t = K.inimene({ x: -2.6, z: .8, y: Y, a: PI, nimi: 'matkaja Triin', pose: 'seisab', look: { top: 0xc84a2a, hair: 0x6a4a2a, age: 31, female: 1 }, jutt: ['tulin koopaid vaatama, lahkun sääskedega', 'rong jääb hiljaks v ma vara', 'võileib on veel alles'] });
      K.inimene({ x: 1.2, z: 2.6, y: Y, a: PI, nimi: 'onu Heino', pose: 'seisab', look: { top: 0x4a5a3a, hair: 0xb8b8b0, age: 70 }, jutt: ['olen siin oodanud alates hommikust', 'korvis on seened. talvel. ära küsi', 'vanasti oli siin jaamaülem'] });
      tegu('voileib', -2.6, -.3, 'Küsi võileiba', () => { if (o.leib) return utle('see oli viimane', 2.4, t); o.leib = 1; G().fx?.('gulp'); utle('noh võta. vorstiga', 2.4, t); G().add(30, 'said matkajalt võileiva'); });
    }
  });
}
