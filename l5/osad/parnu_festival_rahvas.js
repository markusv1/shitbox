// Festivali LIIVAKAST elav pool (l5/kohad/parnu_festival.js): paarsada tantsijat (viis InstancedMeshi), vaikne süntmuusika ja G.varu.festival, millega lood ekraani, rahvast, valvureid ja heli juhivad.
{
  const PUNKT = { varav: [0, -32], varav_v: [0, -34.5], varav_s: [0, -29], valv0: [-3.5, -30.8], valv1: [3.5, -30.8], pilet: [7, -37.3], lava_ees: [-23, 0], lava: [-28, 0], lava_serv: [-26.8, 0], dj: [-30.3, -1], ekraan: [-33.9, 0], rahvas: [-12, 0], baar_a: [-17, -26.2], baar_b: [29.6, 6.5], sai: [18.2, -25.9], telk: [-28, -25.5], telk_suu: [-25, -25], jarjekord: [25, -20], torn: [14, 24.7], vesi: [-2, 28], a_vl: [-36, -32], a_pl: [36, -32], a_vm: [-36, 31.5], a_pm: [36, 31.5], uks1: [29.2, -21.35], uks2: [29.2, -19.15], uks3: [29.2, -16.95], uks4: [29.2, -14.75], uks5: [29.2, -12.55], uks6: [29.2, -10.35] };
  const PI = Math.PI, X = -13064, Z = 117479, A = -.405, C = Math.cos(A), S = Math.sin(A), ARV = 320;
  Osa(G => {
    const T = G.T, V = G.V, clamp = G.clamp, linna = (x, z) => [X + x * C + z * S, Z - x * S + z * C], kohalik = (x, z) => { const dx = x - X, dz = z - Z; return [dx * C - dz * S, dx * S + dz * C]; };
    // tihedus kohalikes meetrites: lava ees tihe, serva poole hõre
    const tihe = (x, z) => x < -21.6 || x > -1 || Math.abs(z) > 13 ? 0 : clamp(1.05 - (x + 21.6) / 24 - Math.max(0, Math.abs(z) - 8) / 8, 0, 1);
    const luk = []; let grupp = null, osad = null, inim = null, hyp = 0, T0 = 0, heli = 1, ac = null, master = null, jargmine = 0, samm = 0, lugu = 0;
    const api = G.varu.festival = {
      x: X, z: Z, a: A, linna, kohalik, joonis: null, joonisNr: 0, valveta: true, heliTase: 1,
      punkt(n) { const q = PUNKT[n]; if (!q) return null; const [u, v] = linna(...q), lava = n == 'lava' || n == 'lava_serv' || n == 'dj'; return [u, G.W.ground(...(lava ? linna(-30, 0) : [u, v])) + (lava ? 1.3 : 0), v]; },
      ekraan(draw) { api.joonis = typeof draw == 'function' ? draw : null; api.joonisNr++; },
      rahvas(x, z) { return tihe(...kohalik(x, z)); },
      lykka(x, z, r = 1.5) { const [u, v] = kohalik(x, z), q = luk.find(q => Math.hypot(q.x - u, q.z - v) < 1); if (q) Object.assign(q, { x: u, z: v, r, t: .6 }); else luk.push({ x: u, z: v, r, t: .6 }); },
      valvurid(on) { api.valveta = on !== false; },
      muusika(v) { api.heliTase = clamp(+v || 0, 0, 1.5); },
      lugu(n) { lugu = n === undefined ? lugu + 1 : n | 0; samm = 0; return lugu; },
      hyppa(sek = 4) { hyp = Math.max(hyp, sek); },
      uksed: [0, 0, 0, 0, 0, 0], uks(i, k = 1) { api.uksed[i] = clamp(+k || 0, 0, 1); },
      kinniUksed: false, kemmergud(on) { api.kinniUksed = on === false; },
      paastja: true, vetelpaastja(on) { api.paastja = on !== false; },
      dj: true, djKuju(on) { api.dj = on !== false; }
    };
    // viin ja saia: oma asjad kätte
    G.item.festival_pits ||= { n: 'pits viina', yks: 1, joob: 10, make: () => { const g = new T.Group(); G.mesh(G.cyl(.035, .025, .09, 8), G.mat(0xdfeef4), 0, .02, 0, g); return g; } };
    G.item.festival_saia ||= { n: 'saia', sook: 1, make: () => { const g = new T.Group(); G.mesh(G.cyl(.05, .05, .2, 7), G.mat(0xd8a45a), 0, .02, 0, g).rotation.z = PI / 2; G.mesh(G.cyl(.028, .028, .25, 6), G.mat(0x8a3a2a), 0, .06, 0, g).rotation.z = PI / 2; return g; } };

    // ---------- rahvas
    function ehita(y0) {
      grupp = new T.Group(); grupp.position.set(X, y0, Z); grupp.rotation.y = A; const gy = (x, z) => G.W.ground(...linna(x, z)) - y0;
      const liida = l => { const q = l.map(([w, h, d, x, y, z]) => new T.BoxGeometry(w, h, d).translate(x, y, z).toNonIndexed()), g = new T.BufferGeometry(); for (const k of ['position', 'normal']) { const n = q.reduce((s, c) => s + c.attributes[k].array.length, 0), a = new Float32Array(n); let i = 0; for (const c of q) { a.set(c.attributes[k].array, i); i += c.attributes[k].array.length; } g.setAttribute(k, new T.BufferAttribute(a, 3)); } return g; };
      const mk = (geo) => { const m = new T.InstancedMesh(geo, new T.MeshLambertMaterial({ color: 0xffffff }), ARV); m.castShadow = false; m.receiveShadow = false; m.frustumCulled = false; grupp.add(m); return m; };
      const kere = mk(liida([[.44, .62, .24, 0, 1.15, 0]])), jalad = mk(liida([[.15, .86, .17, -.11, .43, 0], [.15, .86, .17, .11, .43, 0]])), pea = mk(new T.IcosahedronGeometry(.14, 0).translate(0, 1.64, 0)), juus = mk(new T.BoxGeometry(.25, .12, .25).translate(0, 1.76, -.02)), kaed = mk(liida([[.09, .6, .09, -.29, -.3, 0], [.09, .6, .09, .29, -.3, 0]]));
      const R = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })(), col = new T.Color(), vali = l => l[R() * l.length | 0];
      inim = [];
      for (let i = 0, proov = 0; i < ARV && proov < 40000; proov++) {
        const x = -21.6 + R() * 20.6, z = -13 + R() * 26; if (R() > tihe(x, z) + .05 || inim.some(q => Math.hypot(q.x - x, q.z - z) < .5)) continue;
        const p = { x, z, y: gy(x, z), dx: 0, dz: 0, ph: R() * 6.3, k: .7 + R() * .6, s: .9 + R() * .17, f: -PI / 2 + Math.atan2(z, x + 34) * .4 + (R() - .5) * .5, kasi: R() };
        inim.push(p); kere.setColorAt(i, col.setHex(vali([0xd8582e, 0x2a7f8a, 0xe0b02a, 0xd85a8a, 0x5a6e90, 0xf2efe6, 0x2a2a2e, 0x5c9a4a, 0x8a3ab0, 0xc8463c]))); jalad.setColorAt(i, col.setHex(vali([0x2c3440, 0x3a4658, 0x4a4238, 0xb9ab92, 0x26282f]))); const nahk = vali([0xe8b898, 0xdca481, 0xf0c4a8, 0xc98f6c, 0xe39a86]); pea.setColorAt(i, col.setHex(nahk)); kaed.setColorAt(i, col.setHex(nahk)); juus.setColorAt(i, col.setHex(vali([0x3a2a1a, 0xc9a24a, 0x6a4a2a, 0x1a1a1c, 0xd8d4cc, 0x8a3a1a, 0xd85a8a]))); i++;
      }
      for (const m of [kere, jalad, pea, juus, kaed]) m.count = inim.length;
      jalad.instanceMatrix = pea.instanceMatrix = juus.instanceMatrix = kere.instanceMatrix;
      osad = { kere, kaed }; G.scene.add(grupp); liiguta(0, 0);
    }
    const o = new T.Object3D();
    function liiguta(dt, t) {
      const [pu, pv] = kohalik(G.P.p.x, G.P.p.z), eest = [[pu, pv, 1]]; for (const g of G.crew || []) if (g.m?.g.visible) { const [u, v] = kohalik(g.p.x, g.p.z); eest.push([u, v, .7]); } for (const q of luk) eest.push([q.x, q.z, q.r]);
      const takt = t * 2.07 * 2 * PI, k = api.heliTase ? 1 : .15, k2 = Math.min(1, dt * 6);
      inim.forEach((p, i) => {
        let tx = 0, tz = 0; for (const [u, v, r] of eest) { const dx = p.x - u, dz = p.z - v; if (Math.abs(dx) < r && Math.abs(dz) < r) { const d = Math.hypot(dx, dz) || .01; if (d < r) { tx += dx / d * (r - d); tz += dz / d * (r - d); } } }
        p.dx += (tx - p.dx) * k2; p.dz += (tz - p.dz) * k2;
        const hop = Math.abs(Math.sin(takt * .5 + (hyp > 0 ? 0 : p.ph))) * (hyp > 0 ? .28 : .08 * p.k) * k;
        o.position.set(p.x + p.dx + Math.sin(t * .9 + p.ph) * .06 * k, p.y + hop, p.z + p.dz); o.rotation.set(0, p.f, Math.sin(t * 2.1 + p.ph) * .05 * k); o.scale.setScalar(p.s); o.updateMatrix(); osad.kere.setMatrixAt(i, o.matrix);
        const yles = hyp > 0 || p.kasi + Math.sin(t * .35 + p.ph) * .35 > .75; o.position.y += 1.4 * p.s; o.rotation.set(yles ? -2.75 + Math.sin(takt * .5 + p.ph) * .3 : -.12 + Math.sin(takt * .5 + p.ph) * .15, p.f, 0, 'YXZ'); o.updateMatrix(); osad.kaed.setMatrixAt(i, o.matrix); o.rotation.order = 'XYZ';
      });
      osad.kere.instanceMatrix.needsUpdate = true; osad.kaed.instanceMatrix.needsUpdate = true;
    }

    // ---------- heli: trumm, kõrvits, bass. Vaikne, kauguse järgi, kurdil pole midagi
    const kurt = () => /kuulda/.test(document.getElementById('mute')?.textContent || '');
    const noot = (at, f, f1, dur, vol, type) => { const q = ac.createOscillator(), g = ac.createGain(); q.type = type; q.frequency.setValueAtTime(f, at); if (f1 != f) q.frequency.exponentialRampToValueAtTime(f1, at + dur); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .008); g.gain.exponentialRampToValueAtTime(.0006, at + dur); q.connect(g); g.connect(master); q.start(at); q.stop(at + dur + .02); };
    const LOOD = [[36, 36, 43, 36, 39, 39, 41, 34], [33, 33, 33, 40, 36, 36, 38, 31], [38, 45, 38, 45, 34, 41, 36, 43]], mnoot = n => 440 * 2 ** ((n - 69) / 12);
    function muusika(kaugus) {
      const v = clamp(1 - (kaugus - 15) / 120, 0, 1) ** 1.6 * api.heliTase;
      if (!v || kurt()) { if (master) master.gain.value = 0; jargmine = 0; return; }
      try {
        if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.connect(ac.destination); }
        if (ac.state != 'running') { ac.resume(); return; }
        master.gain.value = v * .5; const beat = 60 / 124 / 2; if (!jargmine || jargmine < ac.currentTime) jargmine = ac.currentTime + .05;
        while (jargmine < ac.currentTime + .3) { const s = samm % 16, b = LOOD[lugu % 3], at = jargmine; if (s % 2 == 0) noot(at, 125, 42, .22, .3, 'sine'); else noot(at, 5200, 3800, .035, .018, 'square'); if (s % 4 != 0) noot(at, mnoot(b[(samm >> 1) % 8]), mnoot(b[(samm >> 1) % 8]), .18, .07, 'triangle'); if ((samm >> 5) % 2 && s % 3 == 0) noot(at, mnoot(b[s % 8] + 36), mnoot(b[s % 8] + 36), .14, .025, 'sawtooth'); samm++; jargmine += beat; }
      } catch { }
    }
    return {
      id: 'parnu_festival_rahvas',
      tick(dt, t) {
        T0 = t; const d = Math.hypot(G.P.p.x - X, G.P.p.z - Z);
        muusika(G.W.tuba || G.kus?.maailm ? 999 : d);
        for (let i = luk.length - 1; i >= 0; i--) if ((luk[i].t -= dt) <= 0) luk.splice(i, 1);
        hyp = Math.max(0, hyp - dt);
        const nahtav = d < 240 && !G.W.tuba && !G.kus?.maailm;
        if (nahtav && !grupp && G.W.on(X, Z)) ehita(G.W.ground(X, Z));
        if (grupp) { grupp.visible = nahtav; if (nahtav && d < 170) liiguta(dt, t); }
      }
    };
  });
}
