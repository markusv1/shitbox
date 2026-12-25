// Kiidjärve vesiveski (1914): four floors of red brick on a high fieldstone foot beside the Ahja river, a small annex on the water side. Frame: the middle of the mill, +z downstream, -x the river.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xe6e0cc, TU = 0x4a3524, PU = 0x8a6440, KV = 0x6a645c, SI = 0x4a4e52, RAUD = 0x26282a, KLA = 0x2c3c48;
  const Pliiats = K => {
    const W = K.G?.W, M = c => typeof c == 'number' ? K.mat(c) : c;
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const tex = (mw, mh, draw) => { const m = K.tex(128, 128, draw); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.map.repeat.set(1 / mw, 1 / mh); m.map.needsUpdate = true; return m; };
    const tellis = () => tex(2, 2, g => { g.fillStyle = '#b8a894'; g.fillRect(0, 0, 128, 128); for (let j = 0; j < 16; j++) for (let i = -1; i < 4; i++) { g.fillStyle = ['#9c3e2c', '#8a3426', '#a84a32', '#923a2a'][(i * 7 + j * 3 + 28) % 4]; g.fillRect(i * 32 + (j % 2) * 16, j * 8, 30, 6.6); } });
    const kivi = () => tex(2.4, 2.4, g => { g.fillStyle = '#c0b8a8'; g.fillRect(0, 0, 128, 128); for (let j = 0; j < 6; j++) for (let i = -1; i < 4; i++) { g.fillStyle = ['#77726a', '#8a8070', '#6c6a66', '#8c7a6c'][(i * 3 + j + 4) % 4]; g.beginPath(); g.ellipse(i * 34 + (j % 2) * 17 + 16, j * 21.3 + 11, 16, 9.5, 0, 0, 7); g.fill(); } });
    const laud = () => tex(1.6, 1.6, g => { g.fillStyle = '#a87a48'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 10; i++) { g.fillStyle = i % 3 ? '#987040' : '#b88a54'; g.fillRect(i * 12.8, 0, 11, 128); g.fillStyle = '#4a3018'; g.fillRect(i * 12.8 + 11, 0, 1.8, 128); } });
    const kast = (m, x0, y0, z0, x1, y1, z1, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(m), s);
    const geo = (m, p) => { const u = []; for (let i = 0; i < p.length; i += 3) u.push(p[i] + p[i + 2], p[i + 1]); const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(p, 3)); q.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); q.computeVertexNormals(); return K.mesh(q, typeof m == 'number' ? K.mat(m, { side: 2 }) : m, 0, 0, 0); };
    const aken = (x, z, a, y, w = 1, h = 1.4, r = VA) => { const s = Math.sin(a), c = Math.cos(a), t = (d, m, ww, hh, yy, dd) => K.kastR(x + s * d, z + c * d, a, ww / 2, dd, yy, yy + hh, M(m), false); t(.03, r, w, h, y, .03); t(.05, KLA, w - .18, h - .18, y + .09, .025); t(.07, r, .06, h - .1, y + .05, .015); t(.07, r, w - .1, .06, y + h * .62, .015); };
    return { maa, tex, tellis, kivi, laud, kast, geo, aken, M };
  };

  Koht({
    id: 'kiidjarve_veski', nimi: 'Kiidjärve vesiveski', x: 135697, z: 139612, a: 54 * PI / 180, r: 34, kaugus: 450, etak: [685846], takso: [135721, 139609, -0.6],
    valis(K) {
      const G = () => K.G, o = K.o, P = Pliiats(K), { maa, kast, geo, aken, M } = P, h = maa(11, 0), tellis = P.tellis(), kivi = P.kivi();
      const kord = (key, p, tegi) => { if (!o[key]) { o[key] = 1; G().add(p, tegi); } };
      kast(kivi, -11.5, h - 3, -6.8, 10, h + 2.6, 7.5, true); kast(tellis, -11.4, h + 2.6, -6.7, 9.9, h + 12.4, 7.4, true);
      for (const [y, m] of [[2.6, VA], [12.2, 0x7a2e22]]) kast(m, -11.55, h + y, -6.85, 10.05, h + y + .22, 7.55);
      const zm = .35, hy = h + 16.2;
      geo(SI, [-12, h + 12.3, -7.3, 10.5, h + 12.3, -7.3, 10.5, hy, zm, -12, h + 12.3, -7.3, 10.5, hy, zm, -12, hy, zm, -12, h + 12.3, 8, -12, hy, zm, 10.5, hy, zm, -12, h + 12.3, 8, 10.5, hy, zm, 10.5, h + 12.3, 8]);
      for (const x of [-11.4, 9.9]) geo(tellis, [x, h + 12.4, -6.7, x, h + 12.4, 7.4, x, hy - .15, zm]);
      for (const [y, hh] of [[3.3, 1.7], [6.3, 1.7], [9.3, 1.7]]) {
        for (let x = -9; x <= 8; x += 3.3) { aken(x, -6.7, PI, h + y, 1.1, hh); aken(x, 7.4, 0, h + y, 1.1, hh); }
        for (const z of [-4.2, 4.9]) { aken(9.9, z, H2, h + y, 1.1, hh); aken(-11.4, z, -H2, h + y, 1.1, hh); }
        if (y > 4) aken(9.9, zm, H2, h + y, 1.1, hh);
      }
      aken(9.9, zm, H2, h + 13, 1, 1.2);
      kast(M(0x7a3a2a), 9.9, h + 11.8, -.6, 11.2, h + 13.2, 1.3); kast(SI, 9.8, h + 13.2, -.8, 11.4, h + 13.4, 1.5); kast(TU, 10, h + 13, .25, 12, h + 13.18, .45);
      const tross = new T.Group(), noor = new T.Mesh(new T.CylinderGeometry(.025, .025, 1, 5), K.mat(0xc8b184)), kott = new T.Mesh(new T.SphereGeometry(.4, 8, 6).scale(1, 1.3, 1), K.mat(0xd8cca8)); tross.add(noor, kott); tross.position.set(11.8, h + 13, .35); K.g.add(tross); K.lahti(tross);
      let k = 2, siht = 2; const sea = () => { noor.scale.y = k; noor.position.y = -k / 2; kott.position.y = -k - .4; }; sea(); K.tick(dt => { if (Math.abs(siht - k) < .05) return; k += Math.sign(siht - k) * dt * 3; sea(); });
      const ha = maa(-13.4, -4.4); kast(M(0x9a9c98), -15.4, ha - 2.5, -6.7, -11.5, ha + 5.2, -2); kast(SI, -15.6, ha + 5.2, -6.9, -11.4, ha + 5.45, -1.8); K.takista(-15.4, ha - 2.5, -6.7, -11.5, ha + 5.2, -2);
      for (const y of [1, 3.3]) { aken(-15.4, -4.4, -H2, ha + y, .9, 1.1, 0x5a5e60); aken(-13.4, -2, 0, ha + y, .9, 1.1, 0x5a5e60); }
      kast(VA, 9.95, h, -1.05, 10.1, h + 2.55, 1.05); kast(0x5a3a24, 10.05, h, -.85, 10.14, h + 2.35, .85); kast(TU, 10.1, h, -.03, 10.16, h + 2.35, .03);
      K.pind(10, -1.4, 11.6, 1.4, h + .04); kast(KV, 10, h - .5, -1.4, 11.6, h + .04, 1.4);
      K.uks(10.15, 0, H2, { to: 'veski', label: 'Astu veskisse', w: 1.5, y: h });
      const s = K.silt('KIIDJÄRVE VESKI 1914', 4.4, .55, { bg: '#f0e8d0', fg: '#4a1c14' }); s.position.set(10.02, h + 2.95, 0); s.rotation.y = H2;
      const hk = maa(12, 5.5); const q = K.mesh(new T.CylinderGeometry(.9, .9, .28, 16), M(0x8a847a), 11.6, hk + .9, 5.5); q.rotation.x = H2 - .25; q.rotation.z = H2; K.takista(11.3, hk, 4.6, 11.9, hk + 1.7, 6.4);
      const hp = maa(12.5, -5); kast(PU, 11.8, hp + .4, -6, 12.3, hp + .48, -3.6); for (const z of [-5.8, -3.9]) kast(TU, 11.9, hp - .1, z, 12.2, hp + .4, z + .1); K.takista(11.8, hp, -6, 12.3, hp + .45, -3.6); K.iste(12.05, -4.8, H2, { h: .48, y: hp });
      K.tegu({ id: 'tross', x: 12.6, z: .8, y: maa(12.6, .8), r: 1.6, label: 'Tõmba köit', fn: () => { const g = G(); siht = siht > 3 ? 2 : 10; g.fx?.('click'); g.say(g.P, siht > 3 ? 'kott tuleb, pea eest' : 'üles tagasi, ma ei jaksa kanda', 2.4); kord('tross', 50, 'tõmbasid veski köit'); } });
      K.tegu({ id: 'kivi', x: 12.6, z: 5.5, y: hk, r: 1.5, label: 'Veereta veskikivi', fn: () => { const g = G(); g.say(g.P, K.pick(['ei liigu. sada aastat ei liigu', 'selg käis naks', 'see on kivi, mitte Boge']), 2.4); kord('veereta', 30, 'proovisid veskikivi veeretada'); } });
      const rx = -13.2, rz = 9.5, hr = maa(rx, rz);
      const mees = K.inimene({ x: rx, z: rz, y: hr, a: -H2, nimi: 'kalamees Priit', jutt: ['Ahja jõgi, haug teab mind', 'veski on 1914, õng sama vana', 'ära räägi, kala loeb huultelt', 'punased liivakivid on ülesvoolu', 'eile sain saapa. paremale jalale'], look: { top: 0x4a5a3a, hair: 0x9a9088, age: 57 } });
      const ritv = K.mesh(new T.CylinderGeometry(.015, .03, 3, 5), M(TU), rx - 1.3, hr + 1.6, rz); ritv.rotation.z = 1.1;
      K.tegu({ id: 'ong', x: rx + .2, z: rz + 1.5, y: hr, r: 1.6, label: 'Viska õng sisse', fn: () => { const g = G(); g.fx?.('click'); g.say(g.P, 'ootame', 1.5); g.hiljem?.(1.7, () => g.say(mees, K.pick(['särg. väike, aga oma', 'jälle saabas', 'midagi suurt. läks minema', 'jõgi võttis landi']), 2.6)); kord('ong', 40, 'viskasid õnge Ahja jõkke'); } });
    },
    sees: {
      veski: { h: 3.6, valgus: { taevas: 0xf0e0c0, maa: 0x6a5640, jou: .95 }, tee(K) {
        const G = () => K.G, o = K.o, P = Pliiats(K), { maa, kast, aken, M } = P, y = maa(11, 0), sein = P.tellis(), x0 = -9, x1 = 9.6, z0 = -6.2, z1 = 6.9;
        const kord = (key, p, tegi) => { if (!o[key]) { o[key] = 1; G().add(p, tegi); } };
        kast(P.laud(), x0, y - .2, z0, x1, y, z1); K.pind(x0, z0, x1, z1, y); kast(M(0x6a4a2c), x0, y + 3.6, z0, x1, y + 3.7, z1);
        kast(sein, x0 - .2, y, z0, x0, y + 3.6, z1, true); kast(sein, x1, y, z0, x1 + .2, y + 3.6, z1, true); kast(sein, x0, y, z0 - .2, x1, y + 3.6, z0, true); kast(sein, x0, y, z1, x1, y + 3.6, z1 + .2, true);
        for (const x of [-6, -2, 2, 6]) { kast(TU, x - .12, y + 3.35, z0, x + .12, y + 3.6, z1); aken(x, z0, 0, y + 1.3, 1, 1.4); aken(x, z1, PI, y + 1.3, 1, 1.4); }
        for (const x of [-4, 4]) for (const z of [-2.4, 3]) kast(TU, x - .14, y, z - .14, x + .14, y + 3.4, z + .14, true);
        kast(TU, x1 - .07, y, -.85, x1, y + 2.35, .85); K.uks(x1, 0, -H2, { to: null, label: 'Mine õue', w: 1.5, y });
        const rattad = [];
        for (const z of [-3.6, 4]) { K.mesh(new T.CylinderGeometry(1, 1.1, .8, 12), M(PU), -1, y + .4, z); K.mesh(new T.CylinderGeometry(.8, .8, .3, 14), M(0x8a847a), -1, y + .95, z); K.mesh(new T.ConeGeometry(.55, .8, 4).rotateX(PI).rotateY(PI / 4), M(0xa88048), -1, y + 1.75, z); K.ring(-1, z, 1.1, y, y + 2.2); }
        kast(RAUD, -8.6, y + 2.75, z0 + .5, -8.4, y + 2.95, z1 - .5);
        for (const z of [-4, 0, 4]) { const r = new T.Group(); r.add(new T.Mesh(new T.TorusGeometry(.6, .07, 6, 16), K.mat(RAUD))); for (let i = 0; i < 3; i++) { const q = new T.Mesh(new T.BoxGeometry(1.2, .07, .07), K.mat(RAUD)); q.rotation.z = i * PI / 3; r.add(q); } r.position.set(-8.5, y + 2.85, z); r.rotation.y = H2; K.g.add(r); K.lahti(r); rattad.push(r); kast(0x3a2a1a, -8.55, y + .8, z + .55, -8.5, y + 2.85, z + .62); }
        let kaib = 0; K.tick(dt => { kaib = Math.max(0, kaib - dt); if (kaib) for (const r of rattad) r.rotation.z += dt * 5; });
        kast(PU, -8.2, y + .5, -2.6, -6.6, y + 1.9, 2.2, true); for (const z of [-2.4, 2]) kast(TU, -8.1, y, z, -6.7, y + .5, z + .2);
        for (const [x, z] of [[5.8, -5.4], [6.6, -5.5], [7.4, -5.4], [6.2, -4.7], [8.6, 5.9], [7.8, 6], [8.7, 5.1]]) { K.mesh(new T.SphereGeometry(.42, 8, 6).scale(1, 1.35, 1), M(0xd8cca8), x, y + .5, z); K.ring(x, z, .4, y, y + 1.1); }
        kast(TU, 2.2, y, -5.4, 4, y + .08, -3.6); kast(0x102830, 2.4, y + .08, -5.2, 3.8, y + .09, -3.8); for (const x of [2.2, 3.95]) kast(RAUD, x, y, -3.6, x + .05, y + 1, -3.55); kast(RAUD, 2.2, y + .95, -3.6, 4, y + 1, -3.55); K.takista(2.2, y, -5.4, 4, y + 1, -3.55);
        kast(RAUD, 4.6, y, 5.6, 5.8, y + .12, 6.6); kast(RAUD, 4.6, y, 6.5, 4.7, y + 1.3, 6.6, true); kast(VA, 4.6, y + 1.1, 6.4, 5.2, y + 1.4, 6.6);
        K.asi('laud', 6.6, 2.8, -H2, { y }); K.asi('pink', 7.9, 2.8, -H2, { y }); K.iste(7.9, 2.8, -H2, { h: .45, y });
        const mölder = K.inimene({ x: 1.6, z: 1.2, y, a: H2, nimi: 'mölder Arvo', jutt: ['jõgi teeb töö, mina arve', 'tellised tehti mõisa enda löövis', 'neli korrust jahu ja üks trepp katki', 'köha on jahust. vähemalt ma ütlen nii', 'kruubid on vaese mehe pärlid'], look: { top: 0xd0c8b8, hair: 0x8a8a86, age: 59 } });
        K.tegu({ id: 'kaima', x: -6, z: -3.6, y, r: 1.7, label: 'Tõmba kangi', fn: () => { const g = G(); kaib = 8; g.fx?.('click'); g.say(g.P, 'RIHMAD KÄIVAD', 2); g.hiljem?.(1.5, () => g.say(mölder, 'lips eemale, muidu jahvatan su ka', 2.6)); kord('kaima', 70, 'panid veski rihmad käima'); } });
        K.tegu({ id: 'maitse', x: .8, z: -3.4, y, label: 'Maitse jahu', fn: () => { const g = G(); g.say(g.P, K.pick(['kuiv', 'aevastasin pool kotti laiali', 'leib tuleb sellest, ma usun']), 2.4); kord('maitse', 30, 'maitsesid toorest jahu'); } });
        K.tegu({ id: 'turbiin', x: 3.1, z: -2.6, y, label: 'Vaata turbiiniauku', fn: () => { const g = G(); g.say(g.P, K.pick(['vesi mühiseb, põis mäletab', 'kukutasin võtme. oli teise inimese oma', 'seal all on pime ja märg']), 2.6); kord('turbiin', 40, 'piilusid turbiini'); } });
        K.tegu({ id: 'kaal', x: 5.2, z: 5.4, y, label: 'Astu viljakaalule', fn: () => { const g = G(); g.say(g.P, K.pick(['kaheksa puuda puhast rõõmu', 'mölder võtab kümnise ka minust', 'kaal ägises']), 2.4); kord('kaal', 30, 'käisid veski kaalul'); } });
        K.valgus(0, y + 3, 0, 0xffe0b0, 11, 15); K.valgus(-6, y + 2.6, 2, 0xffd090, 6, 9); K.valgus(6, y + 2.6, -2, 0xffd090, 6, 9);
      } }
    }, tapp: []
  });
}
