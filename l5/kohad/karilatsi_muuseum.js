// Põlva talurahvamuuseum Karilatsis: the long old school house, a log granary, the Dutch windmill, a village swing and a steam engine in the yard. Frame: the yard west of the school, +z south-south-east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xe6e0cc, TU = 0x4a3524, PU = 0x8a6440, KV = 0x5c5650, SI = 0x2e3438, RAUD = 0x26282a, OLG = 0xc8a860, KLA = 0x3c5262;
  const Pliiats = K => {
    const W = K.G?.W, M = c => typeof c == 'number' ? K.mat(c) : c;
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const tex = (mw, mh, draw) => { const m = K.tex(128, 128, draw); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.map.repeat.set(1 / mw, 1 / mh); m.map.needsUpdate = true; return m; };
    const palk = () => tex(2, 2, g => { for (let i = 0; i < 8; i++) { g.fillStyle = ['#8a6a46', '#7c5e3e', '#927250', '#836440'][i % 4]; g.fillRect(0, i * 16, 128, 16); g.fillStyle = '#4a3622'; g.fillRect(0, i * 16 + 13, 128, 3); g.fillRect((i * 53) % 128, i * 16 + 3, 9, 2); } });
    const laud = () => tex(1.6, 1.6, g => { g.fillStyle = '#b98a50'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 10; i++) { g.fillStyle = i % 3 ? '#a8793f' : '#c49558'; g.fillRect(i * 12.8, 0, 11, 128); g.fillStyle = '#5a3c1e'; g.fillRect(i * 12.8 + 11, 0, 1.8, 128); } });
    const kast = (m, x0, y0, z0, x1, y1, z1, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(m), s);
    const geo = (m, p) => { const u = []; for (let i = 0; i < p.length; i += 3) u.push(p[i] + p[i + 2], p[i + 1]); const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(p, 3)); q.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); q.computeVertexNormals(); return K.mesh(q, typeof m == 'number' ? K.mat(m, { side: 2 }) : m, 0, 0, 0); };
    const nel = (m, a, b, c, d) => geo(m, [...a, ...b, ...c, ...a, ...c, ...d]);
    const katus = (m, x0, z0, x1, z1, y0, y1, k = 0, ots = m) => { const x = (x0 + x1) / 2, A = [x, y1, z0 + k], B = [x, y1, z1 - k]; nel(m, [x0, y0, z0], [x0, y0, z1], B, A); nel(m, [x1, y0, z1], [x1, y0, z0], A, B); geo(k ? m : ots, [x1, y0, z0, x0, y0, z0, ...A]); geo(k ? m : ots, [x0, y0, z1, x1, y0, z1, ...B]); };
    const aken = (x, z, a, y, w = 1, h = 1.2, r = VA) => { const s = Math.sin(a), c = Math.cos(a), t = (d, m, ww, hh, yy, dd) => K.kastR(x + s * d, z + c * d, a, ww / 2, dd, yy, yy + hh, M(m), false); t(.03, r, w, h, y, .03); t(.05, KLA, w - .16, h - .16, y + .08, .025); t(.07, r, .06, h - .1, y + .05, .015); t(.07, r, w - .1, .05, y + h * .6, .015); };
    return { maa, tex, palk, laud, kast, geo, nel, katus, aken, M };
  };

  Koht({
    id: 'karilatsi_muuseum', nimi: 'Põlva talurahvamuuseum', x: 130349, z: 141961.5, a: 32 * PI / 180, r: 82, kaugus: 450, etak: [686265, 686261, 8261825], takso: [130302, 141944, 1.75],
    valis(K) {
      const G = () => K.G, o = K.o, P = Pliiats(K), { maa, kast, katus, aken, M } = P;
      const kord = (key, p, tegi) => { if (!o[key]) { o[key] = 1; G().add(p, tegi); } };
      {
        const h = maa(17, 2), seina = P.palk(), kivi = P.tex(2, 2, g => { g.fillStyle = '#8a847a'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 40; i++) { g.fillStyle = ['#9a948a', '#77726a', '#8d8070', '#a09a90'][i % 4]; g.beginPath(); g.ellipse((i * 47) % 128, (i * 29) % 128, 14, 10, i, 0, 7); g.fill(); } });
        kast(kivi, 17, h - .9, -11.2, 27, h + .6, 15.8, true); kast(seina, 17.1, h + .6, -11.1, 26.9, h + 3.5, 15.7, true);
        katus(SI, 16.6, -11.7, 27.4, 16.3, h + 3.45, h + 7.2, 3.6);
        for (let z = -9; z <= 14; z += 2.6) { if (Math.abs(z - 2) > 1.6 && Math.abs(z + 9) > .5) aken(17.1, z, -H2, h + 1.3, 1.15, 1.6); aken(26.9, z, H2, h + 1.3, 1.15, 1.6); }
        for (const x of [19.5, 24.5]) { aken(x, -11.1, PI, h + 1.3, 1.15, 1.6); aken(x, 15.7, 0, h + 1.3, 1.15, 1.6); }
        for (const z of [-4, 8]) { kast(M(VA), 21.6, h + 5.2, z - .4, 22.4, h + 8.2, z + .4); kast(M(KV), 21.5, h + 8.2, z - .5, 22.5, h + 8.4, z + .5); }
        const y = maa(16, 2); for (const z of [.6, 3.4]) kast(VA, 15.5, y, z - .08, 15.66, h + 2.9, z + .08, true); katus(TU, 15.2, .3, 17.2, 3.7, h + 2.9, h + 4.1, 0, M(VA));
        kast(M(0x6a3a26), 17.0, y, 1.3, 17.12, h + 2.7, 2.7); kast(VA, 16.98, h + 2.7, 1.2, 17.14, h + 2.85, 2.8); K.pind(15.3, .4, 17, 3.6, y + .08); kast(KV, 15.3, y - .3, .4, 17, y + .08, 3.6);
        K.uks(17, 2, -H2, { to: 'klass', label: 'Astu koolimajja', w: 1.4, y });
        const s = K.silt('KARILATSI KOOL 1889', 3, .45, { bg: '#f0e8d0', fg: '#3a2818' }); s.position.set(16.95, h + 3.15, -2.5); s.rotation.y = -H2;
        K.inimene({ x: 14.8, z: 4.6, y: maa(14.8, 4.6), a: -H2 - .4, nimi: 'giid Maie', jutt: ['pilet on euro, naer tasuta', 'koolimaja on 1889. aastast', 'tuulik toodi Pranglist siia', 'õue peal ära sülita, see on eksponaat', 'kiik peab kuus meest. teoorias'], look: { top: 0x5a6a8a, hair: 0xb8b0a0, glasses: 1, age: 61, female: 1 } });
      }
      {
        const h = maa(46, 3), sein = P.palk();
        kast(sein, 48, h - .5, -4.6, 52.6, h + 2.9, 10.7, true); katus(OLG, 45.9, -5.3, 53.3, 11.4, h + 2.7, h + 5.6, 1.6);
        for (const z of [-4.4, -.6, 6.6, 10.4]) kast(TU, 46.4, maa(46.5, z), z - .09, 46.58, h + 2.85, z + .09, true);
        for (const z of [-2, 3, 8]) { kast(TU, 47.9, h, z - .6, 48.02, h + 2, z + .6); kast(RAUD, 47.86, h + 1, z + .25, 47.92, h + 1.15, z + .4); }
        for (const [x, z] of [[47.6, -3.6], [47.6, 5], [47.4, 9.4]]) { const t = K.mesh(new T.CylinderGeometry(.3, .26, .7, 9), M(PU), x, h + .35, z); K.ring(x, z, .32, h, h + .7); }
        K.uks(48, 3, -H2, { to: 'ait', label: 'Astu aita', w: 1.2, y: maa(47, 3) });
      }
      {
        const X = -62.6, Z = -22.4, h = maa(X, Z), laud = P.palk(), kaheksa = (r0, r1, y0, y1, m) => { const g = new T.CylinderGeometry(r1, r0, y1 - y0, 8).rotateY(PI / 8); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * r0 * 6.3, u.getY(i) * (y1 - y0)); K.mesh(g, m, X, (y0 + y1) / 2, Z); };
        kaheksa(5.3, 5.0, h - .8, h + 1.6, M(KV)); kaheksa(4.95, 3.1, h + 1.6, h + 10.6, laud); kaheksa(3.5, 3.4, h + 10.6, h + 11, M(TU)); kaheksa(3.3, 1.9, h + 11, h + 13.4, M(SI)); kaheksa(1.9, .15, h + 13.4, h + 14.5, M(SI));
        K.ring(X, Z, 5.15, h - 1, h + 11);
        const tiib = new T.Group(); tiib.position.set(X + 4.3, h + 11.4, Z); K.g.add(tiib); K.lahti(tiib);
        const puu = K.mat(0x9a7c54), lapp = (w, hh, d, y, z) => { const m = new T.Mesh(new T.BoxGeometry(d, hh, w), puu); m.position.set(0, y, z); return m; };
        for (let k = 0; k < 4; k++) { const t = new T.Group(); t.rotation.x = k * H2 + .35; t.add(lapp(.22, 8.6, .18, 4.3, 0), lapp(.08, 6.6, .06, 5.2, 1.5), lapp(.06, 6.6, .06, 5.2, .75)); for (let i = 0; i < 9; i++) t.add(lapp(1.5, .08, .06, 2 + i * .8, .78)); tiib.add(t); }
        const voll = K.mesh(new T.CylinderGeometry(.3, .3, 1.6, 8), M(TU), X + 3.6, h + 11.4, Z); voll.rotation.z = H2;
        kast(TU, X + 4.9, h, Z - .75, X + 5.3, h + 2.4, Z + .75);
        K.pind(X + 5, Z - 1, X + 6.6, Z + 1, maa(X + 6, Z) + .03);
        K.uks(X + 5.35, Z, H2, { to: 'veski', label: 'Astu tuulikusse', w: 1.4, y: maa(X + 6, Z) });
        let hoog = .25; K.tick(dt => { hoog += (.25 - hoog) * Math.min(1, dt * .25); tiib.rotation.x += dt * hoog; });
        K.tegu({ id: 'tiivad', x: X + 7.5, z: Z + 2.5, y: maa(X + 7.5, Z + 2.5), r: 2, label: 'Lase tuul peale', fn: () => { const g = G(); hoog = 1.6; g.fx?.('click'); g.say(g.P, K.pick(['jahu hakkab tulema', 'mine eest, muidu saad tiivaga', 'don Quijote oli siin eile', 'tuul on tasuta, euro nõu eest']), 2.4); kord('tiivad', 70, 'panid tuuliku käima'); } });
      }
      {
        const X = 1, Z = 10, h = maa(X, Z), ylal = 4.6, pikk = 4.1, kiik = new T.Group(), osa = (w, hh, d, c, x, y, z) => kiik.add(K.mesh(new T.BoxGeometry(w, hh, d), K.mat(c), x, y, z));
        for (const x of [-1.7, 1.7]) { for (const s of [-1, 1]) { const b = K.mesh(new T.BoxGeometry(.2, 5.1, .2), M(PU), X + x, h + 2.3, Z + s * 1.1); b.rotation.x = -s * .44; K.takista(X + x - .14, h, Z + s * 2.1 - .2, X + x + .14, h + 1.2, Z + s * 2.1 + .2); } }
        kast(TU, X - 2, h + ylal - .08, Z - .1, X + 2, h + ylal + .12, Z + .1);
        for (const x of [-1.25, 1.25]) for (const z of [-.4, .4]) osa(.09, pikk, .09, PU, x, -pikk / 2, z); osa(2.8, .12, 1, 0x9a7048, 0, -pikk, 0); for (const x of [-1.25, 1.25]) osa(.07, .07, .9, TU, x, -pikk + 1.1, 0);
        kiik.position.set(X, h + ylal, Z); K.g.add(kiik); K.lahti(kiik);
        let hoog = 0, soov = 0; K.tick((dt, t) => { const q = G()?.P?.sc; if (!q?.kiik) soov = .06; hoog += (soov - hoog) * Math.min(1, dt * .6); const a = Math.sin(t * 2.1) * hoog; kiik.rotation.x = a; if (q?.kiik) { const [x, z] = K.linna(X, Z - Math.sin(a) * pikk); q.x = x; q.z = z; q.y = K.g.position.y + h + ylal - Math.cos(a) * pikk + .06; } });
        K.tegu({ id: 'kiik', x: X, z: Z + 2.4, y: h, r: 1.8, label: 'Astu kiigele', fn: () => { const g = G(), c = g.koht(K, X, Z, 0, h + .6), v = g.koht(K, X, Z + 3, PI, h); soov = .35; g.P.sc = { kiik: 1, x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face + H2, .15, 9], out: [v.x, v.y, v.z, v.face], pose: () => {} }; g.say(g.P, 'ettevaatust, ma lendan', 2); kord('kiik', 80, 'kiikusid külakiigel'); } });
        K.tegu({ id: 'hoogu', sc: 1, x: X, z: Z, y: h, r: 9, label: 'Anna hoogu', on: () => !!G()?.P?.sc?.kiik, fn: () => { const g = G(); soov = Math.min(1.15, soov + .25); g.say(g.P, soov > 1 ? 'ÜLE VÕLLI EI LÄHE' : K.pick(['kõrgemale', 'kõht jäi alla', 'hoo peal on hea']), 1.8); if (soov > 1) kord('lagi', 90, 'kiikusid peaaegu üle võlli'); } });
        K.tegu({ id: 'maha', sc: 1, x: X, z: Z, y: h, r: 9, label: 'Tule maha', on: () => !!G()?.P?.sc?.kiik, fn: () => { const g = G(), q = g.P.sc; g.P.sc = null; g.P.p.set(...q.out.slice(0, 3)); soov = .06; g.say(g.P, 'maa kiigub edasi', 2); } });
      }
      {
        const X = 6, Z = -3, h = maa(X, Z), katel = K.mesh(new T.CylinderGeometry(.65, .65, 2.6, 12), M(0x2e4a34), X, h + 1.35, Z); katel.rotation.z = H2;
        for (const x of [-.9, 1]) for (const z of [-.75, .75]) { const r = x < 0 ? .55 : .42; const t = K.mesh(new T.TorusGeometry(r, .09, 5, 12), M(0x7a2a22), X + x, h + r, Z + z); kast(0x7a2a22, X + x - r, h + r - .04, Z + z - .04, X + x + r, h + r + .04, Z + z + .04); kast(0x7a2a22, X + x - .04, h, Z + z - .04, X + x + .04, h + 2 * r, Z + z + .04); }
        K.mesh(new T.CylinderGeometry(.18, .18, 1.8, 8), M(RAUD), X - 1, h + 2.8, Z); K.mesh(new T.CylinderGeometry(.3, .2, .3, 8), M(RAUD), X - 1, h + 3.75, Z); K.mesh(new T.TorusGeometry(.8, .07, 5, 16), M(RAUD), X + .4, h + 1.6, Z + .9);
        K.takista(X - 1.6, h, Z - .9, X + 1.6, h + 2, Z + 1);
        const aur = [0, 1, 2].map(i => { const m = new T.Mesh(new T.SphereGeometry(.3, 7, 5), K.mat(0xd8d8d8)); m.visible = false; K.g.add(m); K.lahti(m); return m; });
        let kaua = 0; K.tick((dt, t) => { kaua = Math.max(0, kaua - dt); aur.forEach((m, i) => { const q = (t * .5 + i / 3) % 1; m.visible = kaua > 0; m.position.set(X - 1 + q * .8, h + 4 + q * 2.4, Z); m.scale.setScalar(.6 + q * 1.4); }); });
        K.tegu({ id: 'aur', x: X, z: Z + 2, y: h, r: 1.8, label: 'Anna auru', fn: () => { const g = G(); kaua = 6; g.fx?.('click'); g.say(g.P, K.pick(['TUUT ütleks ta, kui vilet oleks', 'opelist võimsam', 'suitseb nagu Boge', 'rehepeks algab. peida end']), 2.4); kord('aur', 60, 'kütsid aurukatelt'); } });
      }
      {
        const h = maa(10, 14); for (let i = 0; i < 6; i++) for (let j = 0; j < 4 - (i == 0 || i == 5); j++) { const c = K.mesh(new T.CylinderGeometry(.14, .14, .9, 6), M(j % 2 ? 0xa8845a : 0x94704a), 10 + i * .3, h + .14 + j * .26, 14); c.rotation.x = H2; } K.takista(9.8, h, 13.5, 11.7, h + 1, 14.5);
        const y = maa(9, 6); kast(PU, 8.6, y + .4, 5, 9.1, y + .48, 7.4); for (const z of [5.1, 7.2]) kast(TU, 8.7, y - .1, z, 9, y + .4, z + .1); kast(PU, 9.05, y + .55, 5, 9.13, y + .95, 7.4); K.takista(8.6, y, 5, 9.15, y + .45, 7.4); K.iste(8.82, 6.2, -H2, { h: .48, y });
      }
    },
    sees: {
      klass: { h: 3.4, valgus: { taevas: 0xfff2dc, maa: 0x8a7656, jou: 1 }, tee(K) {
        const G = () => K.G, o = K.o, P = Pliiats(K), { maa, kast, aken, M } = P, y = maa(16, 2), sein = P.laud(), x0 = 17, x1 = 26.6, z0 = -5, z1 = 9;
        const kord = (key, p, tegi) => { if (!o[key]) { o[key] = 1; G().add(p, tegi); } };
        kast(M(0x7a5a3a), x0, y - .2, z0, x1, y, z1); K.pind(x0, z0, x1, z1, y); kast(M(VA), x0, y + 3.4, z0, x1, y + 3.5, z1);
        kast(sein, x0 - .2, y, z0, x0, y + 3.4, z1, true); kast(sein, x1, y, z0, x1 + .2, y + 3.4, z1, true); kast(sein, x0, y, z0 - .2, x1, y + 3.4, z0, true); kast(sein, x0, y, z1, x1, y + 3.4, z1 + .2, true);
        for (const z of [-3, 5, 7.4]) aken(x0, z, H2, y + 1, 1.1, 1.5); for (const z of [-2.6, 1, 4.6]) aken(x1, z, -H2, y + 1, 1.1, 1.5);
        kast(TU, x0, y, 1.35, x0 + .07, y + 2.4, 2.65); K.uks(x0, 2, H2, { to: null, label: 'Mine õue', w: 1.3, y });
        kast(TU, 19.6, y + .9, z1 - .08, 24, y + 2.3, z1); kast(0x1e3428, 19.7, y + 1, z1 - .1, 23.9, y + 2.2, z1 - .08);
        const tahvel = K.silt('2 + 2 = 5 v', 2.6, .6, { bg: '#1e3428', fg: '#e8e8e0' }); tahvel.position.set(21.8, y + 1.65, z1 - .12); tahvel.rotation.y = PI;
        K.asi('kirjutuslaud', 21.8, 7.3, PI, { y });
        const op = K.inimene({ x: 23.4, z: 7.9, y, a: PI, nimi: 'koolmeister', jutt: ['käed pingile', 'kes hiljaks jäi, küdeb ahju', 'sulg tilgub, poiss ka', 'kepp on eksponaat. täna veel', 'eesti keeles on õ. harjuta'], look: { top: 0x1e1e22, hair: 0x7a7a7a, glasses: 1, age: 64 } });
        const pingid = []; for (const x of [19.3, 22, 24.7]) for (const z of [.2, 2.6, 4.8]) pingid.push([x, z, 0, 0]);
        K.kobar('koolipink', pingid, { y }); for (const q of K.raam.asjad) if (q.n == 'koolipink') q.n = 'muuseumipink';
        K.iste(22, -.45, 0, { h: .45, y });
        K.asi('ahi', 25.9, -4.3, -H2, { y }); K.asi('nagi', 19, -4.7, 0, { y }); K.asi('raamaturiiul', 25, 8.8, PI, { y });
        kast(TU, 18.3, y, 7.6, 18.5, y + 1.2, 7.8, true); const k = K.mesh(new T.SphereGeometry(.28, 10, 8), M(0x3a6a8a), 18.4, y + 1.45, 7.7); K.lahti(k); let poorleb = 0; K.tick(dt => { poorleb = Math.max(0, poorleb - dt); k.rotation.y += dt * poorleb * 3; });
        K.tegu({ id: 'sulg', x: 20.6, z: 1.4, y, label: 'Kirjuta sulega', fn: () => { const g = G(); g.say(g.P, K.pick(['tint on näos', 'kirjutasin KAK. plekk tuli peale', 'sulg läks katki', 'ilukiri nagu arstil']), 2.4); g.hiljem?.(1.6, () => g.say(op, 'kaks miinusega', 2)); kord('sulg', 70, 'kirjutasid tindiga'); } });
        K.tegu({ id: 'vasta', x: 20.8, z: 6.2, y, r: 1.6, label: 'Vasta tahvli ees', fn: () => g_vali() });
        const g_vali = () => { const g = G(); g.vali('kui palju on 7 + 6 v', [['13', 'õige. sinust saab inimene', 1], ['üks kast', 'nurka', 0], ['ma olin eile haige', 'sa olid eile kõrtsis', 0]].map(([label, utle, ok]) => ({ label, fn: () => { g.say(op, utle, 2.6); if (ok) kord('vasta', 80, 'vastasid õigesti'); else kord('nurk', 40, 'teenisid nurga'); } }))); };
        K.tegu({ id: 'kell', x: 18.4, z: -1, y, label: 'Helista koolikella', fn: () => { const g = G(); g.fx?.('click'); g.say(g.P, 'KÕLL KÕLL', 2); g.hiljem?.(1, () => g.say(op, 'vahetund on läbi, mitte alanud', 2.6)); kord('kell', 40, 'helistasid koolikella'); } });
        kast(0xc8a030, 18.1, y + 1.4, -1.6, 18.4, y + 1.7, -1.3); kast(TU, 17.9, y, -1.55, 18.0, y + 1.9, -1.4); kast(TU, 17.9, y + 1.82, -1.55, 18.35, y + 1.9, -1.4);
        K.tegu({ id: 'gloobus', x: 19.2, z: 7, y, label: 'Keeruta gloobust', fn: () => { const g = G(); poorleb = 3; g.say(g.P, 'kus siin Põlva on', 2.4); kord('gloobus', 30, 'keerutasid gloobust'); } });
        K.tegu({ id: 'nurk', x: 17.8, z: -4.2, y, r: 1.2, label: 'Seisa nurgas', fn: () => { const g = G(); g.say(g.P, K.pick(['ma ei teinud midagi', 'siit on hea vaade ahjule', 'vana koht']), 2.4); kord('seis', 30, 'seisid vabatahtlikult nurgas'); } });
        K.valgus(21.8, y + 3, 2, 0xffe6bc, 9, 14);
      } },
      ait: { h: 2.8, valgus: { taevas: 0xd8c8a8, maa: 0x5a4a34, jou: .85 }, tee(K) {
        const G = () => K.G, o = K.o, P = Pliiats(K), { maa, kast, M } = P, y = maa(47, 3), sein = P.palk(), x0 = 48, x1 = 52.4, z0 = -4.4, z1 = 10.4;
        const kord = (key, p, tegi) => { if (!o[key]) { o[key] = 1; G().add(p, tegi); } };
        kast(M(0x6a5034), x0, y - .2, z0, x1, y, z1); K.pind(x0, z0, x1, z1, y); kast(M(TU), x0, y + 2.8, z0, x1, y + 2.9, z1);
        kast(sein, x0 - .2, y, z0, x0, y + 2.8, z1, true); kast(sein, x1, y, z0, x1 + .2, y + 2.8, z1, true); kast(sein, x0, y, z0 - .2, x1, y + 2.8, z0, true); kast(sein, x0, y, z1, x1, y + 2.8, z1 + .2, true);
        for (const z of [-2, 2, 6]) kast(TU, x0, y + 2.55, z - .1, x1, y + 2.75, z + .1);
        kast(TU, x0, y, 2.4, x0 + .07, y + 2.1, 3.6); K.uks(x0, 3, H2, { to: null, label: 'Mine õue', w: 1.2, y });
        for (const z of [-3.2, -1.2, .8]) { kast(PU, 51.2, y, z - .9, 52.4, y + .9, z + .9, true); kast(z < -2 ? 0xc8a860 : z < 0 ? 0xa88048 : 0x8a7048, 51.3, y + .9, z - .8, 52.3, y + .93, z + .8); }
        for (let i = 0; i < 5; i++) { const s = K.mesh(new T.SphereGeometry(.34, 8, 6).scale(1, 1.25, 1), M(0xb8a478), 48.5 + (i % 2) * .5, y + .38, -3.9 + i * .28); } K.takista(48, y, -4.4, 49.4, y + .8, -2.6);
        for (const z of [5.4, 6.6, 7.8]) { K.mesh(new T.CylinderGeometry(.4, .45, .7, 9), M(OLG), 51.8, y + .35, z); K.mesh(new T.ConeGeometry(.55, .4, 9), M(0x9a8040), 51.8, y + .9, z); K.ring(51.8, z, .48, y, y + 1.1); }
        K.mesh(new T.CylinderGeometry(.45, .5, .7, 10), M(PU), 50.6, y + .35, 9.4); const kivi = K.mesh(new T.CylinderGeometry(.38, .38, .18, 12), M(KV), 50.6, y + .8, 9.4); const pulk = K.mesh(new T.BoxGeometry(.06, .4, .06), M(TU), 50.85, y + 1, 9.4); const kvern = new T.Group(); kvern.add(kivi, pulk); kivi.position.set(0, 0, 0); pulk.position.set(.25, .2, 0); kvern.position.set(50.6, y + .8, 9.4); K.g.add(kvern); K.lahti(kvern); K.ring(50.6, 9.4, .5, y, y + 1);
        let jahvab = 0; K.tick(dt => { jahvab = Math.max(0, jahvab - dt); if (jahvab) kvern.rotation.y += dt * 3; });
        kast(RAUD, 48.3, y, 8.6, 49.3, y + .12, 9.6); kast(RAUD, 48.3, y, 9.5, 48.4, y + 1.3, 9.6, true); kast(VA, 48.3, y + 1.1, 9.4, 48.9, y + 1.4, 9.6);
        K.asi('tynn', 48.5, .3, 0, { y });
        K.asi('pink', 51.9, 3, -H2, { y }); K.iste(51.9, 3, -H2, { h: .45, y });
        const eit = K.inimene({ x: 50.9, z: 6.4, y, a: -2.4, nimi: 'aidaperenaine', jutt: ['salves on rukis, mitte su õlu', 'vanasti kaaluti terad ja mehed üle', 'hiired on muuseumi töötajad', 'vihtleja ja peksja. üks töö'], look: { top: 0x8a3a3a, hair: 0xd8d8d8, age: 73, female: 1 } });
        K.tegu({ id: 'jahva', x: 50, z: 8.8, y, label: 'Jahvata käsikiviga', fn: () => { const g = G(); jahvab = 3; g.fx?.('click'); g.say(g.P, K.pick(['käsi väsis ära', 'pool peotäit jahu', 'nüüd leiba kolme nädala pärast']), 2.4); kord('jahva', 60, 'jahvatasid käsikiviga'); } });
        K.tegu({ id: 'kaal', x: 49, z: 8.6, y, label: 'Kaalu ennast', fn: () => { const g = G(); g.say(g.P, K.pick(['kuus puuda ja kott', 'kaal valetab, ma olen riietega', 'rohkem kui siga, vähem kui lehm']), 2.4); kord('kaal', 40, 'käisid viljakaalul'); } });
        K.tegu({ id: 'kali', x: 49.3, z: .5, y, label: 'Joo kalja', fn: () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['hapu ja hea', 'see on enne õlut', 'rosinad jäid hamba vahele']), 2.4); kord('kali', 40, 'jõid aidakalja'); } });
        K.tegu({ id: 'salv', x: 50.4, z: -2, y, r: 1.5, label: 'Sobra viljasalves', fn: () => { const g = G(); g.say(g.P, K.pick(['leidsin hiire. tema leidis minu', 'vanaisa peidetud pudel. tühi', 'terad läksid püksi', 'ainult rukis']), 2.4); g.hiljem?.(1.8, () => g.say(eit, 'käed eest', 1.8)); kord('salv', 30, 'sobrasid salves'); } });
        K.valgus(50.2, y + 2.4, 3, 0xffd8a0, 8, 12);
      } },
      veski: { h: 4.4, valgus: { taevas: 0xe0d0b0, maa: 0x5a4a34, jou: .9 }, tee(K) {
        const G = () => K.G, o = K.o, P = Pliiats(K), { maa, kast, M } = P, X = -62.6, Z = -22.4, y = maa(X + 6, Z), sein = P.palk(), R = 4.55;
        const kord = (key, p, tegi) => { if (!o[key]) { o[key] = 1; G().add(p, tegi); } };
        kast(M(0x6a5034), X - R, y - .2, Z - R, X + R, y, Z + R); K.pind(X - R, Z - R, X + R, Z + R, y); kast(M(TU), X - R, y + 4.4, Z - R, X + R, y + 4.5, Z + R);
        for (let i = 0; i < 8; i++) { const a = i * PI / 4; K.kastR(X + Math.sin(a) * R, Z + Math.cos(a) * R, a, R * .43, .1, y, y + 4.4, sein); K.kastR(X + Math.sin(a + PI / 8) * R * 1.05, Z + Math.cos(a + PI / 8) * R * 1.05, a + PI / 8, .16, .16, y, y + 4.4, M(TU)); }
        kast(TU, X + R - .18, y, Z - .65, X + R - .1, y + 2.2, Z + .65); K.uks(X + R - .1, Z, -H2, { to: null, label: 'Mine õue', w: 1.3, y });
        K.mesh(new T.CylinderGeometry(1.35, 1.45, .8, 14), M(PU), X - .6, y + .4, Z); K.mesh(new T.CylinderGeometry(1.05, 1.05, .25, 16), M(KV), X - .6, y + .93, Z); K.ring(X - .6, Z, 1.42, y, y + 1.2);
        const vol = new T.Group(), lisa = (g, c, x, yy, z) => { const m = new T.Mesh(g, K.mat(c)); m.position.set(x, yy, z); vol.add(m); return m; };
        lisa(new T.CylinderGeometry(1.05, 1.05, .25, 16), 0x8a847a, 0, 1.22, 0); lisa(new T.BoxGeometry(1.7, .06, .16), TU, 0, 1.38, 0); lisa(new T.CylinderGeometry(.16, .16, 3.2, 8), 0x7a5430, 0, 2.8, 0); lisa(new T.CylinderGeometry(1.3, 1.3, .18, 16), 0x6a4a2c, 0, 3.7, 0);
        for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; lisa(new T.BoxGeometry(.12, .3, .12), 0xc8a878, Math.sin(a) * 1.3, 3.55, Math.cos(a) * 1.3); }
        vol.position.set(X - .6, y, Z); K.g.add(vol); K.lahti(vol); let kaib = 0; K.tick(dt => { kaib = Math.max(0, kaib - dt); vol.rotation.y += dt * (kaib ? 2.4 : .25); });
        for (const [x, z] of [[-1.6, -3.1], [-2.4, -2.5], [-2, -2.8], [-1.4, 3.1], [-2.3, 2.6]]) { K.mesh(new T.SphereGeometry(.38, 8, 6).scale(1, 1.3, 1), M(0xd8cca8), X + x, y + .45, Z + z); K.ring(X + x, Z + z, .38, y, y + .9); }
        const m = K.inimene({ x: X + .4, z: Z - 2.4, y, a: .4, nimi: 'mölder Juhan', jutt: ['jahu on kõrvas, naine on kodus', 'kivid käivad, mina seisan', 'tuult pole, siis puhun ise', 'veskis räägitakse kõik ära'], look: { top: 0xd0c8b8, hair: 0xe0e0d8, age: 66 } });
        K.tegu({ id: 'kivid', x: X + 1.6, z: Z, y, label: 'Vabasta veskikivi', fn: () => { const g = G(); kaib = 8; g.fx?.('click'); g.say(g.P, 'KRRR käib', 2); g.hiljem?.(1.5, () => g.say(m, 'sõrmed eemale, jahu peab valge olema', 2.6)); kord('kivid', 60, 'panid veskikivid käima'); } });
        K.tegu({ id: 'kott', x: X - .4, z: Z + 2.6, y, label: 'Tõsta jahukotti', fn: () => { const g = G(); g.say(g.P, K.pick(['selg ütles ei', 'viis puuda, null kiitust', 'nüüd olen üleni valge']), 2.4); kord('kott', 70, 'tõstsid jahukotti'); } });
        K.valgus(X + 1, y + 3, Z + 1, 0xffd8a0, 9, 11);
      } }
    }, tapp: []
  });
}
