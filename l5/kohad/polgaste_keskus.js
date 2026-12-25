// Põlgaste community house: the big two-storey pale yellow house of 1937 with many wings, the old manor's stone fence, the yard with its bench, notice board and basketball hoop. Frame: the building's own axes, +z south-southeast to the main door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xdcc484, VV = 0xf2eedf, KA = 0x8a3a2a, KV = 0x8a847a;
  const P = [[7.1, 18.1], [7.3, 41.5], [-8.5, 41.4], [-8.6, 12.6], [-20.7, 12.6], [-20.8, 10.7], [-28.8, 10.9], [-28.9, -4.6], [-14.4, -4.8], [-14.6, -33.7], [26.9, -34], [26.8, -22.3], [-3, -22.1], [-3, .8], [24.5, .9], [24.3, 16.3], [19.7, 16.3], [19.7, 18]];
  const OSAD = [[-14.5, -33.8, 26.8, -22.2], [-14.5, -22.2, -3, .8], [-28.8, -4.6, -8.6, 10.8], [-20.7, .8, -8.6, 12.6], [-8.6, .8, 24.4, 16.3], [-8.5, 16.3, 7.2, 41.4]];
  const KATUS = [[-14.5, -33.8, 26.8, -22.2], [-14.5, -28, -3, .8], [-28.8, -4.6, -8.6, 11.6], [-14, .8, 24.4, 16.3], [-8.5, 9, 7.2, 41.4]];
  Koht({
    id: 'polgaste_keskus', nimi: 'Põlgaste külakeskus', x: 128015, z: 157843, a: .357, r: 60, kaugus: 600, etak: [697946], takso: [128021, 157890, -1.9], tapp: [],
    kauge(K) { for (const [x0, z0, x1, z1] of KATUS) { K.box(x0, 0, z0, x1, 7.4, z1, K.mat(VA), false); K.box(x0 + 1.5, 7.4, z0 + 1.5, x1 - 1.5, 10, z1 - 1.5, K.mat(KA), false); } },
    valis(K) {
      const { M, G, maa, B, katus, aken, silt, tegu, heli, pink, puu, lill } = LounaR3k(K);
      const y = maa(0, 20), h = y + 7.4;
      for (const [x0, z0, x1, z1] of OSAD) { B(x0, y - 4, z0, x1, y + .5, z1, KV); B(x0, y + .5, z0, x1, h, z1, VA); K.takista(x0, y - 4, z0, x1, h, z1); }
      KATUS.forEach(([x0, z0, x1, z1], i) => katus(x0, z0, x1, z1, h + i * .015, 3.8 + i * .06, KA, VA, .4));
      for (let i = 0; i < P.length; i++) { const [ax, az] = P[i], [bx, bz] = P[(i + 1) % P.length], dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx) + PI, s = Math.sin(a), c = Math.cos(a);
        K.kastR((ax + bx) / 2 + s * .02, (az + bz) / 2 + c * .02, a, L / 2 + .08, .08, h - .22, h + .06, M(VV), false); K.kastR((ax + bx) / 2, (az + bz) / 2, a, L / 2 + .04, .05, y + 3.6, y + 3.75, M(VV), false);
        const n = Math.floor((L - .8) / 3.1); for (let j = 0; j < n; j++) { const t = (j + .5) / n, x = ax + dx * t, z = az + dz * t; let e = 0; while (e < .4 && OSAD.some(q => x + s * e > q[0] && x + s * e < q[2] && z + c * e > q[1] && z + c * e < q[3])) e += .02; for (const hh of [1.2, 4.6]) { if (hh < 3 && i == 1 && Math.abs(x + .6) < 2.6 && z > 41) continue; aken(x + s * e, z + c * e, y + hh, 1.4, 1.9, a); } } }
      const f = Math.max(y, maa(-.6, 42.5)) + .14, g = maa(-.6, 43.4);
      B(-1.9, f, 41.4, .7, f + 2.7, 41.55, VV); B(-1.65, f, 41.52, .45, f + 2.5, 41.62, 0x4a3420); B(-.62, f, 41.62, -.58, f + 2.5, 41.64, 0x26180e); for (const x of [-1.5, -.45]) B(x, f + 1.3, 41.62, x + .7, f + 2.3, 41.64, 0x30404e);
      B(-2.6, f + 2.9, 41.4, 1.4, f + 3.1, 43, KA); for (const x of [-2.4, 1.2]) { B(x - .1, f - .4, 42.7, x + .1, f + 2.9, 42.9, VV); K.ring(x, 42.8, .14, y - 1, f + 2); }
      B(-2.6, g - 1, 41.4, 1.4, f, 42.6, KV); K.pind(-2.6, 41.4, 1.4, 42.6, f); if (f - g > .42) { B(-2, g - 1, 42.6, .8, (f + g) / 2, 43.1, KV); K.pind(-2, 42.6, .8, 43.1, (f + g) / 2); }
      silt('PÕLGASTE KÜLAKESKUS', 3.6, .46, -.6, f + 3.5, 41.6, 0, '#f2eedf', '#3a2a20');
      tegu('uks', -.6, 42.2, f, 'Proovi ust', ['lukus. rahvatants alles õhtul', 'seest kostab akordion', 'võti on Sirje käes. Sirje on poes'], 20, 'proovisid külakeskuse ust', () => heli('sammud'));
      for (let x = -34; x <= 30; x += 1.15) { if (x > -13 && x < 11) continue; const q = maa(x, 48); B(x - .58, q - .4, 47.8, x + .58, q + .85 + (x * 3 % 2 > 1 ? .12 : 0), 48.3, Math.abs(x * 7 % 3) > 1 ? 0x8a8278 : 0x9a8e80); B(x - .6, q + .84, 47.75, x + .6, q + 1, 48.35, 0x9a5a44); K.takista(x - .58, q - .5, 47.8, x + .58, q + 1, 48.3); }
      for (const x of [-13.6, 11.6]) { const q = maa(x, 48); B(x - .45, q - .4, 47.6, x + .45, q + 1.8, 48.5, 0x9a5a44); K.mesh(K.sph(.35, 8, 6), M(VV), x, q + 2.05, 48.05); K.takista(x - .45, q - .5, 47.6, x + .45, q + 1.8, 48.5); }
      silt('MÕISASÜDA', 1.4, .3, 11.6, maa(11.6, 48) + 1.3, 48.52, 0, '#e8e0c4', '#3a2a20');
      tegu('mois', 11.6, 49.6, maa(11.6, 49.6), 'Loe tulpa', ['mõisast jäi aed ja uhkus', 'härrad läksid, tellised jäid', 'olen nüüd ka natuke parun'], 20, 'lugesid Põlgaste mõisa tulpa');
      pink(-6, 45, PI); pink(5, 45, PI); for (const x of [-4, 3]) lill(x, 42.4, .5, 0xd84a5a);
      { const x = 14, z = 30, q = maa(x, z); B(x - .08, q - .4, z - .08, x + .08, q + 3.1, z + .08, 0x3a3a3c, true); B(x - .7, q + 2.5, z + .08, x + .7, q + 3.4, z + .14, VV); const r = K.mesh(new T.TorusGeometry(.24, .025, 5, 14), M(0xd85a20), x, q + 2.65, z + .4); r.rotation.x = H2;
        const pall = K.mesh(K.sph(.14, 10, 8), M(0xc86a2a), x + 1, q + .14, z + 2.4); K.lahti(pall); let t0 = 0, sees = 0;
        K.tick(dt => { if (t0 <= 0) return; t0 = Math.max(0, t0 - dt); const t = 1 - t0 / 1.3, u = Math.min(1, t / .7), v = Math.max(0, t - .7) / .3; pall.position.set(x + (1 - u) + (sees ? 0 : .6 * v), q + .14 + (t < .7 ? 2.5 * u + Math.sin(u * PI) * 1.4 : 2.5 * (1 - v)), z + .4 + 2 * (1 - u) + 2 * v); if (!t0) pall.position.set(x + 1, q + .14, z + 2.4); });
        tegu('korv', x, z + 3, maa(x, z + 3), 'Viska korvi', ['SEES. ilma vaatamata', 'rõngas. tuul', 'SEES. kus kaamera on v', 'laud ütles põmm'], 30, 'viskasid Põlgastes korvi', (gg, n) => { sees = n % 2; t0 = 1.3; heli('sammud'); }); }
      { const x = -12, z = 33, q = maa(x, z); for (const s of [-1, 1]) B(x + s * .9 - .05, q - .3, z - .05, x + s * .9 + .05, q + 1.9, z + .05, 0x5a4030); B(x - .95, q + .8, z - .04, x + .95, q + 1.8, z + .04, 0x6a4a30); silt('KÜLA KUULUTUSED', 1.6, .26, x, q + 1.66, z + .06, 0, '#efe6cc', '#3a2a18'); for (let i = 0; i < 4; i++) B(x - .8 + i * .42, q + .95 + i % 2 * .1, z + .045, x - .45 + i * .42, q + 1.4 + i % 2 * .08, z + .055, [0xf6f4ee, 0xf0e0a0, 0xd0e4f0, 0xf0d0c0][i]); K.takista(x - 1, q - .5, z - .1, x + 1, q + 2, z + .1);
        tegu('kuulutus', x, z + 1.2, maa(x, z + 1.2), 'Loe kuulutusi', ['laupäeval simman. tule joomata', 'kadunud kits. vastab nimele Ants', 'aeroobika esmaspäeval. ei', 'müüa haagis. ühe rattaga'], 20, 'lugesid küla kuulutusi'); }
      K.inimene({ x: 3.5, z: 44, y: maa(3.5, 44), a: .2, nimi: 'kultuurijuht Sirje', pose: 'seisab', jutt: ['näitering otsib meest. mistahes', 'saal on soe, rahvas veel soojem', 'see maja on 1937. aastast', 'pühib jalgu ka see, kes ei sisene'], look: { top: 0x7a3a5a, hair: 0x6a3a2a, age: 49, female: 1 } });
      for (const [x, z] of [[-34, 20], [-36, -8], [-22, 30], [22, 40], [32, 24], [31, -6], [-24, -26], [12, -8]]) puu(x, z, 7 + Math.abs(x % 3));
    }
  });
}
