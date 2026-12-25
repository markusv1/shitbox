// Pärnu vasak muul: kivimuuli ots merel, majakatuli, pink ja armastuse proov. Muul ise (kaldast otsani) tuleb failist l5/osad/laas_muul.js. Frame: origin muuli otsas, +z merele.
{
  const PI = Math.PI;
  Koht({
    id: 'parnu_muulid', nimi: 'Pärnu muulid', x: -14824, z: 118361, a: -.571, r: 30, kaugus: 420, takso: [-13264, 117136, 0],
    valis(K) {
      const G = () => K.G, H = 1.2 - K.raam.y, o = () => K.o;
      const kivi = K.mat(0x97928a), tume = K.mat(0x6f6c66), valge = K.mat(0xf2efe6), punane = K.mat(0xc8362c), must = K.mat(0x2a2a2e);
      // ümmargune ots
      K.mesh(K.cyl(6, 7.4, 3.4, 16), tume, 0, H - 1.7, 3); K.mesh(K.cyl(6, 6, .06, 16), kivi, 0, H + .02, 3);
      K.pind(-4.3, -1.3, 4.3, 7.3, H); K.pind(-5.7, .2, 5.7, 5.8, H); K.pind(-2.6, -4, 2.6, 8.4, H);
      for (let i = 0; i < 40; i++) { const a = i / 40 * PI * 2, r = 6.6 + K.rnd() * 1.4, x = Math.sin(a) * r, z = 3 + Math.cos(a) * r; if (z < -2 && Math.abs(x) < 3.5) continue; const q = .5 + K.rnd() * .7; K.mesh(new K.T.DodecahedronGeometry(q, 0), i % 3 ? kivi : tume, x, H - 1 - K.rnd() * .5, z); }
      // tulepaak
      K.mesh(K.cyl(.55, .75, 3.2, 10), valge, 2.6, H + 1.6, 6); K.mesh(K.cyl(.58, .62, .9, 10), punane, 2.6, H + 2.1, 6); K.mesh(K.cyl(.85, .85, .12, 10), must, 2.6, H + 3.25, 6); K.mesh(K.cyl(0, .55, .5, 10), punane, 2.6, H + 4.1, 6); K.ring(2.6, 6, .8, H - 1, H + 4);
      const tuli = new K.T.Mesh(new K.T.CylinderGeometry(.35, .35, .55, 10), new K.T.MeshBasicMaterial({ color: 0xffe08a })); tuli.position.set(2.6, H + 3.6, 6); K.g.add(tuli); K.lahti(tuli);
      K.tick((dt, t) => { tuli.material.color.setHex((t % 3) < 1.5 ? 0xffe08a : 0x6a5a30); });
      K.asi('pink', -3.2, 4.6, PI * .75, { y: H });
      K.iste(-3.2, 4.6, PI * .75, { h: .45, y: H });
      const s = K.silt('kes jõuab otsani,\nsee armastus peab', 2.4, .9, { bg: '#e8dfc8', fg: '#3a2a1c' }); s.position.set(-1.2, H + 1.4, 8.2); s.rotation.y = PI;
      for (const x of [-2.2, -.2]) K.mesh(K.cyl(.05, .05, 1.2, 6), must, x, H + .6, 8.26);
      const vanapaar = K.inimene({ x: 3.6, z: .8, y: H, a: -1.8, nimi: 'onu Juhan', pose: 'seisab', jutt: ['käisime siia 1974, ta on veel alles', 'tee tagasi on sama pikk, mõtle enne', 'armastus kindel, põlved mitte', 'kalu pole, aga vaade on'], look: { top: 0x3a4a5a, hair: 0xd0d0d0, age: 74 } });
      K.inimene({ x: 4.6, z: 1.6, y: H, a: -2.2, nimi: 'tädi Linda', pose: 'seisab', jutt: ['ta lubas mind siit alla lükata. 50 aastat lubab', 'kas sa üksi tulid v', 'kivid on libedad, ära hüppa'], look: { top: 0x8a3a5a, hair: 0xe4e4e4, female: 1, age: 72 } });
      K.tegu({ id: 'arm', x: -.6, z: 6, y: H, r: 3, label: 'Kinnita armastus', on: () => !G().P.sc, fn: () => { const g = G(), n = o().arm = (o().arm || 0) + 1; if (n == 1) { g.toast('ARMASTUS ON KINDEL', 'huge'); g.add(300, 'kõndisid Pärnu muuli otsa'); window.Sound?.fx?.('win'); g.say(vanapaar, 'nii, nüüd pole enam tagasiteed', 2.8); } g.say(g.P, ['aga kelle vastu v', 'Opel, see on sulle', 'külm, aga kindel', 'kaks korda kindel on veel kindlam'][(n - 1) % 4], 2.4); } });
      K.tegu({ id: 'vaata', x: 0, z: 7.6, y: H, r: 2, label: 'Vaata merd', on: () => !G().P.sc, fn: () => G().say(G().P, K.pick(['vett on palju', 'Ruhnu on seal kuskil', 'tagasi ma ei kõnni. kõnnin küll', 'tuul viis mütsi mõtted']), 2.4) });
    }
  });
}
