// Shitbox on the map of the country: the log house at Purila. Its door leads to the yard of l4/maailmad/shitbox.js. Frame: the middle of the house, +z the front, to the road.
{
  const T = THREE, PI = Math.PI;
  Koht({
    id: 'shitbox_purila', nimi: 'Shitbox, hunting box', x: 7342, z: 39229, a: -.927, r: 14, kaugus: 420, takso: [7324, 39242, .65],
    valis(K) {
      const palk = K.mat(0x8a5a32), tume = K.mat(0x3a2a1c), aken = K.mat(0xffd98a, { emissive: 0x6a4a10 });
      K.box(-6, 0, -4.5, 6, 6, 4.5, palk);
      for (const s of [-1, 1]) { const m = K.mesh(new T.PlaneGeometry(13.4, 6.2), K.mat(0xa03024, { side: T.DoubleSide }), 0, 7.5, s * 2.5); m.rotation.order = 'YXZ'; m.rotation.set(-.92, s > 0 ? 0 : PI, 0); const k = K.silt('SHITBOX', 9, 2, { bg: '#a03024', fg: '#ffd23f' }); k.position.set(0, 7.6, s * 2.58); k.rotation.order = 'YXZ'; k.rotation.set(-.92, s > 0 ? 0 : PI, 0); }
      const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute([6, 6, 4.5, 6, 6, -4.5, 6, 9.3, 0, -6, 6, -4.5, -6, 6, 4.5, -6, 9.3, 0], 3)); q.computeVertexNormals(); K.mesh(q, palk, 0, 0, 0);
      K.mesh(new T.BoxGeometry(1, 2.6, 1), K.mat(0x7a3a2c), 3, 9.6, 0);
      K.mesh(new T.BoxGeometry(1.1, 2.1, .1), tume, -2, 1.05, 4.55);
      for (const x of [1.4, 4, -4.4]) for (const y of [1.9, 4.4]) K.mesh(new T.BoxGeometry(1.2, 1, .1), aken, x, y, 4.55);
      const s = K.silt('SHITBOX', 3.4, .8, { bg: '#f2e6c8', fg: '#7a1f14' }); s.position.set(-2, 2.75, 4.62);
      K.asi('grill', 3.6, 7.4, PI);
      K.iste(-5, 6.2, 0);
      K.tegu({ id: 'sisse', x: -2, z: 5.6, r: 1.7, on: () => !K.G.S.lugu, label: 'Astu Shitboxi', fn: () => K.G.maailm('shitbox', { p: [9, 23, PI] }).then(q => { if (!q) K.G.toast('uks kiilub, oota natuke', 'bad'); }) });
      let suits = 0; const [X, Z] = K.linna(3, 0);
      K.tick(dt => { if ((suits -= dt) > 0) return; suits = .4; K.G.puff(new T.Vector3(X, K.raam.y + 11, Z), 1, 0xd8d8d4, { sp: .3, up: 1.4, g: -.3, s: .3, life: 3, grow: 3 }); });
    }
  });
}
