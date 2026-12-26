// Torma Maarja kirik: the big white late-baroque country church with pointed windows, a west tower with a sharp spire and a many-sided east end; inside pews, the boat-like pulpit, altar and organ loft. Frame: the data centre of the house, +z the door (west).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xf0ebdc, KR = 0xd8d0bc, KATUS = 0x8a4436, TORN = 0x3c4448, KL = 0x2e4450, PU = 0x7a5434, TU = 0x44301e, KIVI = 0x928c80, KULD = 0xd8b050, PUNA = 0x8c2c2c;
  const X0 = -11, X1 = 4.8, XM = -3.1, Z0 = -15, Z1 = 18.6, H = 7.6;
  const abi = K => {
    const G = () => K.G, W = K.G?.W;
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const box = (c, x0, y0, z0, x1, y1, z1, so = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), so);
    const cyl = (c, x, y, z, r0, r1, h, n = 10) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z);
    const say = (t, o, s = 2.4) => G().say(o || G().P, t, s);
    const punkt = (k, n, t) => { if (!K.o[k]) { K.o[k] = 1; G().add(n, t); } };
    const jutt = (id, x, z, label, l, q = {}) => K.tegu({ id, x, z, y: q.y || 0, r: q.r || 1.3, label, fn: () => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; say(l[(n - 1) % l.length]); q.tee?.(n); } });
    const heli = (n, v = .8) => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, v);
    const tahvel = (t, w, h, x, y, z, a = 0, so) => { const m = K.silt(t, w, h, so || { bg: '#e8dcb8', fg: '#3a2414' }); m.position.set(x, y, z); m.rotation.y = a; return m; };
    const nurk = (c, pts, o) => { const p = [], [a, b, d] = pts, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], s = (u[1] * v[2] - u[2] * v[1]) * o[0] + (u[2] * v[0] - u[0] * v[2]) * o[1] + (u[0] * v[1] - u[1] * v[0]) * o[2], q = s < 0 ? [...pts].reverse() : pts; for (let i = 2; i < q.length; i++) p.push(...q[0], ...q[i - 1], ...q[i]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); };
    const katus = (c, x0, z0, x1, z1, y, h, inset = 0, gc = c, piki = false) => {
      const P = (u, w, v) => piki ? [v, w, u] : [u, w, v], [u0, u1, v0, v1] = piki ? [z0, z1, x0, x1] : [x0, x1, z0, z1], m = (v0 + v1) / 2, N = (u, w, v) => P(u, w, v);
      nurk(c, [P(u0, y, v0), P(u1, y, v0), P(u1 - inset, y + h, m), P(u0 + inset, y + h, m)], N(0, 1, -1));
      nurk(c, [P(u0, y, v1), P(u1, y, v1), P(u1 - inset, y + h, m), P(u0 + inset, y + h, m)], N(0, 1, 1));
      for (const [u, q, s] of [[u0, u0 + inset, -1], [u1, u1 - inset, 1]]) nurk(inset ? c : gc, [P(u, y, v0), P(u, y, v1), P(q, y + h, m)], N(s, inset ? .5 : 0, 0));
    };
    return { G, maa, box, cyl, say, punkt, jutt, heli, tahvel, nurk, katus };
  };
  const teravik = (K, x, y, z, w, h, a, raam = KR, klaas = KL) => { const c = Math.cos(a), s = Math.sin(a); const tk = (col, ww, hh, off) => { const m = K.mesh(new T.BoxGeometry(ww, hh, .1), K.mat(col), x + s * off, y + hh / 2, z + c * off); m.rotation.y = a; const p = new T.Shape(); p.moveTo(-ww / 2, 0); p.lineTo(0, ww * .8); p.lineTo(ww / 2, 0); const t = K.mesh(new T.ShapeGeometry(p), K.mat(col), x + s * (off + .05), y + hh, z + c * (off + .05)); t.rotation.y = a; }; tk(raam, w + .3, h, 0); tk(klaas, w, h - .05, .04); const m = K.mesh(new T.BoxGeometry(.08, h, .05), K.mat(raam), x + s * .1, y + h / 2, z + c * .1); m.rotation.y = a; };
  function valis(K) {
    const { G, maa, box, cyl, say, punkt, jutt, heli, tahvel, nurk, katus } = abi(K);
    box(VA, X0, -3, Z0, X1, H, Z1, true); box(KIVI, X0 - .1, -3, Z0 - .1, X1 + .1, .7, Z1 + .1); box(KR, X0 - .15, H - .3, Z0 - .15, X1 + .15, H, Z1 + .15);
    katus(KATUS, X0 - .4, Z0, X1 + .4, Z1 + .2, H - .02, 6.2, 0, VA, true);
    { const p = [[X0, Z0], [-7.4, -19], [1.4, -19], [X1, Z0]]; for (let i = 0; i < 3; i++) { const [ax, az] = p[i], [bx, bz] = p[i + 1], o = [(ax + bx) / 2 - XM, 0, (az + bz) / 2 - Z0]; nurk(VA, [[ax, -3, az], [bx, -3, bz], [bx, H, bz], [ax, H, az]], o); nurk(KATUS, [[ax, H, az], [bx, H, bz], [XM, H + 5.4, Z0]], [o[0], 6, o[2]]); }
      K.takista(-9.2, -3, -17.2, 3.1, H, Z0); K.takista(-7.4, -3, -19, 1.4, H, -17.2); teravik(K, XM, 2.4, -19.03, 1.3, 2.8, PI); }
    box(VA, -6.3, -3, -23.4, .9, 3.6, -19, true); katus(KATUS, -6.6, -23.7, 1.2, -18.9, 3.58, 2, 2, VA, true); teravik(K, -2.7, .9, -23.43, .8, 1.5, PI);
    box(VA, X1, -3, -5.5, 9, 4.2, .4, true); katus(KATUS, X1, -5.8, 9.3, .7, 4.18, 2.4, 0, VA); teravik(K, 9.03, .9, -2.5, .9, 1.9, H2);
    for (const [x, a] of [[X0 - .03, -H2], [X1 + .03, H2]]) for (const z of [-11.5, -6.8 + (x > 0 ? 9.8 : 0), -2, 3, 8, 13]) teravik(K, x, 2, z, 1.3, 3.4, a);
    for (const z of [-14.6, -9, .9, 5.5, 10.5, 17.8]) for (const [a, b] of [[X0 - .5, X0], [X1, X1 + .5]]) if (!(a === X1 && z > -6 && z < 1)) { box(KR, a, -3, z - .35, b, 5.6, z + .35); K.takista(a, -3, z - .35, b, 5.6, z + .35); }
    const tz = 15.2; box(VA, XM - 3.1, H, tz - 3.1, XM + 3.1, 18.6, tz + 3.45); box(KR, XM - 3.3, 13.2, tz - 3.3, XM + 3.3, 13.6, tz + 3.65); box(KR, XM - 3.35, 18.6, tz - 3.35, XM + 3.35, 19, tz + 3.7);
    for (let i = 0; i < 4; i++) { const a = i * H2, x = XM + Math.sin(a) * 3.13, z = tz + Math.cos(a) * (i === 0 ? 3.48 : 3.13); teravik(K, x, 14.4, z, 1.2, 2.6, a, KR, TU); const m = K.mesh(new T.CircleGeometry(.8, 16), K.mat(0x22282c), x + Math.sin(a) * .05, 11.6, z + Math.cos(a) * .05); m.rotation.y = a; for (const [w, h] of [[.08, .6], [.45, .08]]) { const q = K.mesh(new T.BoxGeometry(w, h, .04), K.mat(KULD), x + Math.sin(a) * .09 + (w > .2 ? Math.cos(a) * .2 : 0), 11.6 + (h > .2 ? .26 : 0), z + Math.cos(a) * .09 - (w > .2 ? Math.sin(a) * .2 : 0)); q.rotation.y = a; } }
    { const m = K.mesh(new T.CylinderGeometry(2.2, 4.5, 3, 4), K.mat(TORN), XM, 20.5, tz + .15); m.rotation.y = PI / 4; } cyl(VA, XM, 22, tz + .15, 1.7, 1.7, 2.4, 8); for (let i = 0; i < 4; i++) { const a = i * H2; const m = K.mesh(new T.BoxGeometry(.6, 1.3, .08), K.mat(TU), XM + Math.sin(a) * 1.6, 23.2, tz + .15 + Math.cos(a) * 1.6); m.rotation.y = a; }
    cyl(TORN, XM, 24.4, tz + .15, 2.2, .06, 9, 8); cyl(KULD, XM, 33.3, tz + .15, .2, .2, .35, 8); box(KULD, XM - .05, 33.6, tz + .1, XM + .05, 34.6, tz + .2); box(KULD, XM - .35, 34.15, tz + .11, XM + .35, 34.25, tz + .19);
    box(VA, -4.6, -3, Z1, 1.2, 4, 23.3, true); katus(KATUS, -4.9, Z1, 1.5, 23.55, 3.98, 2.2, 0, VA, true);
    const dx = -1.7; box(KR, dx - 1.15, 0, 23.3, dx + 1.15, 2.7, 23.36); box(PU, dx - .9, 0, 23.36, dx + .9, 2.6, 23.4); box(TU, dx - .03, 0, 23.4, dx + .03, 2.6, 23.42); { const p = new T.Shape(); p.moveTo(-1.15, 0); p.lineTo(0, 1); p.lineTo(1.15, 0); K.mesh(new T.ShapeGeometry(p), K.mat(KR), dx, 2.68, 23.37); }
    box(KIVI, dx - 1.5, -.9, 23.3, dx + 1.5, 0, 24.5); K.pind(dx - 1.5, 23.3, dx + 1.5, 24.5, 0); box(KIVI, dx - 1.8, -1.5, 24.5, dx + 1.8, -.22, 25); K.pind(dx - 1.8, 24.5, dx + 1.8, 25, -.22);
    tahvel('TORMA MAARJA KIRIK', 2.8, .42, XM, 6.9, Z1 + .03);
    K.asi('pink', 4.2, 23.4, 0, { y: maa(4.2, 23.4) }); K.iste(4.2, 23.4, 0, { h: maa(4.2, 23.4) + .46 });
    jutt('torn', 2.6, 25, 'Vaata torni poole', ['kael jäi kangeks', 'kukk on tipus, valvab küla', 'Tartu maanteelt paistab ära'], { y: maa(2.6, 25), r: 1.2, tee: () => punkt('torn', 20, 'vahtisid Torma torni') });
    K.uks(dx, 23.8, 0, { to: 'saal', label: 'Astu kirikusse', w: 1.6 });
  }
  const kauge = K => { const b = (c, x0, y0, z0, x1, y1, z1) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), false); b(VA, X0, 0, -19, X1, H, Z1); const m = K.mesh(new T.CylinderGeometry(.1, 8.6, 6, 4), K.mat(KATUS), XM, H + 3, 0); m.rotation.y = PI / 4; m.scale.z = 2.6; b(VA, XM - 3, H, 12, XM + 3, 22, 18.5); K.mesh(new T.CylinderGeometry(.06, 2.6, 12, 8), K.mat(TORN), XM, 28, 15.4); };
  function saal(K) {
    const { G, box, cyl, say, punkt, jutt, heli, tahvel, nurk } = abi(K), h = 7.4, a = -10.6, b = 4.4, z0 = -18, z1 = 18, xm = XM;
    for (const [p, q, r, s] of [[a, -14.4, a, z1], [a, z1, b, z1], [b, z1, b, -14.4], [b, -14.4, 1.2, z0], [1.2, z0, -7.4, z0], [-7.4, z0, a, -14.4]]) K.sein(p, q, r, s, { h, t: .4, m: K.mat(VA) });
    box(0x8a7a66, a, -.12, z0, b, 0, z1); K.pind(a + .2, z0 + .2, b - .2, z1 - .2, 0); box(KR, a, h, z0, b, h + .1, z1); box(PUNA, xm - .8, 0, -13, xm + .8, .02, 17.6);
    for (const x of [a + .23, b - .23]) for (const z of [-11.5, -5, 2, 8, 13]) { box(KR, x - .02, 2, z - .8, x + .02, 5.6, z + .8); box(0xbcd4e4, x - .04, 2.1, z - .65, x + .04, 5.4, z + .65); box(KR, x - .05, 2.1, z - .04, x + .05, 5.4, z + .04); }
    for (const z of [-8, 0, 8]) { cyl(KULD, xm, h - 2, z, .05, .05, 2, 6); cyl(KULD, xm, h - 2.1, z, .55, .55, .08, 12); for (let i = 0; i < 8; i++) cyl(0xfff0c0, xm + Math.sin(i * PI / 4) * .55, h - 2.04, z + Math.cos(i * PI / 4) * .55, .03, .015, .18, 5); }
    K.valgus(xm, 5.2, -9, 0xffe4b8, 12, 16); K.valgus(xm, 5.2, 6, 0xffe4b8, 12, 16);
    for (let z = -8; z <= 10; z += 2) for (const [x0, x1] of [[a + 1.3, xm - 1.1], [xm + 1.1, b - 1.3]]) { box(PU, x0, .42, z - .25, x1, .5, z + .25); box(PU, x0, .5, z + .2, x1, 1.15, z + .3); for (const x of [x0, x1 - .1]) box(TU, x, 0, z - .28, x + .1, .95, z + .3); K.takista(x0, 0, z - .2, x1, .9, z + .3); }
    for (const [x, z] of [[xm - 2.6, -2], [xm + 2.6, 2], [xm - 2.6, 6]]) K.iste(x, z - .02, PI, { h: .5 });
    box(0xb8ae9a, xm - 3, 0, z0 + .2, xm + 3, .18, -13.4); K.pind(xm - 3, z0 + .2, xm + 3, -13.4, .18);
    box(VA, xm - 1.2, .18, -16.6, xm + 1.2, 1.2, -15.6, true); box(PUNA, xm - .5, .8, -15.62, xm + .5, 1.22, -15.57); box(KR, xm - 1.6, .18, -17.75, xm + 1.6, 5.2, -17.6); box(KULD, xm - 1.05, 2, -17.62, xm + 1.05, 4.6, -17.55); box(0x2a3448, xm - .9, 2.15, -17.57, xm + .9, 4.45, -17.52); box(0xe8d8b8, xm - .1, 2.5, -17.54, xm + .1, 4, -17.5); box(0xe8d8b8, xm - .5, 3.4, -17.54, xm + .5, 3.6, -17.5);
    for (const q of [-1.6, 1.6]) cyl(KR, xm + q, .18, -17.5, .2, .18, 5, 10);
    for (const q of [-.9, .9]) { cyl(KULD, xm + q, 1.2, -16, .08, .03, .35, 6); cyl(VA, xm + q, 1.55, -16, .03, .03, .25, 6); cyl(0xffc050, xm + q, 1.8, -16, .025, .004, .09, 6); }
    K.tegu({ id: 'kyynal', x: xm - 1.8, z: -14.6, y: .18, r: 1.3, label: 'Süüta küünal', fn: () => { heli('kolks', .3); say(K.pick(['üks sõprade eest', 'põleb vaikselt', 'soe tunne tuli'])); punkt('kyynal', 40, 'süütasid Tormas küünla'); } });
    { const x = a + 1.3, z = -11; cyl(TU, x, 0, z, .18, .28, 1.3, 8); cyl(PU, x, 1.3, z, .35, .95, .8, 8); cyl(KULD, x, 2.1, z, 1, 1, .08, 8); cyl(PU, x, 2.18, z, .9, .9, .55, 8); cyl(KULD, x, 4.2, z, 1.1, .7, .25, 8); K.ring(x, z, 1, 0, 2.7); }
    jutt('kantsel', a + 3, -10.6, 'Vaata kantslit', ['nagu Noa laev', 'sinna mahub üks jutlus', 'loomi peal ei paista'], { tee: () => punkt('kantsel', 20, 'uurisid laevakujulist kantslit') });
    box(PU, a + .2, 3.6, 12.6, b - .2, 3.9, z1 - .2); for (let x = a + .4; x < b - .3; x += .7) box(VA, x, 3.9, 12.65, x + .12, 4.7, 12.75); box(KULD, a + .2, 4.7, 12.6, b - .2, 4.82, 12.8);
    for (const x of [xm - 3.2, xm + 3.2]) { cyl(VA, x, 0, 12.9, .18, .18, 3.6, 10); K.ring(x, 12.9, .2, 0, 3.6); }
    for (let i = 0; i < 13; i++) cyl(0xc8ccd4, xm - 1.8 + i * .3, 4.4, 16.6, .1, .1, 1.3 + (6 - Math.abs(i - 6)) * .2, 8); box(TU, xm - 2.2, 3.9, 16.4, xm + 2.2, 4.4, 17);
    K.tegu({ id: 'orel', x: xm + .1, z: 11.4, r: 1.4, label: 'Kuula orelit', fn: () => { heli('orel', .7); say('UUUUU. kananahk'); punkt('orel', 40, 'kuulasid Torma orelit'); } });
    box(PU, 2.6, 0, 14.8, 3.6, 1.05, 15.6, true); box(VA, 2.75, 1.05, 14.95, 3.2, 1.09, 15.35);
    jutt('raamat', 1.8, 15.2, 'Kirjuta külalisraamatusse', ['käisime siin. olime vaikselt', 'ilus kirik, ilus päev', 'auto jäi õue, meie ka varsti'], { tee: () => punkt('raamat', 30, 'kirjutasid külalisraamatusse') });
    K.inimene({ x: xm + 3, z: -13.6, y: 0, a: .2, nimi: 'kirikuvanem Maie', jutt: ['tere tulemast, võtke müts maha', 'kirik on üle kahesaja viiekümne aasta vana', 'kantsel on meie uhkus', 'tornikell käib, küla teab aega'], look: { top: 0x3a3a4a, hair: 0xd0ccc4, age: 70 } });
    box(TU, xm - .9, 0, z1 - .28, xm + .9, 2.6, z1 - .2); K.uks(-1.7, z1 - .6, PI, { to: null, label: 'Mine õue', w: 1.4 });
  }
  Koht({ id: 'torma_kirik', nimi: 'Torma kirik', x: 117132.5, z: 65859.5, a: 5.131, r: 36, kaugus: 700, etak: [395202], jata: false, takso: [117091.8, 65874.2, -2.79], valis, kauge, sees: { saal: { h: 7.4, tee: saal } }, tapp: [] });
}
