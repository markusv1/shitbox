// Kondase keskus in Viljandi: the red brick house of naive art by the church, a giant strawberry at the door, a gallery of invented pictures and a studio. Frame: the middle of the house, +z out of the door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const NIMED = ['kass sõidab rattaga', 'lehm käib saunas', 'kuu sööb pannkooki', 'mees ja hiigelkurk', 'neli meest ühes autos', 'jänes katusel', 'kala kõnnib poodi', 'vanaema lendab'];
  let PILT;
  const pildid = K => PILT ||= K.tex(512, 256, g => {
    const R = (col, x, y, w, h) => { g.fillStyle = col; g.fillRect(x, y, w, h); }, O = (col, x, y, rx, ry = rx) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); }, P = (col, ...p) => { g.fillStyle = col; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.fill(); };
    const taust = (taevas, maa) => { R(taevas, 0, 0, 128, 128); R(maa, 0, 84, 128, 44); };
    const t = [
      () => { taust('#7ac0ee', '#5aa83c'); for (const x of [36, 92]) { O('#222', x, 100, 20); O('#7ac0ee', x, 100, 14); } R('#c22', 36, 86, 56, 5); O('#e88a20', 62, 68, 22, 18); O('#e88a20', 82, 46, 15); P('#e88a20', 70, 40, 74, 22, 84, 34); P('#e88a20', 84, 34, 96, 22, 96, 42); O('#111', 78, 44, 3); O('#111', 90, 44, 3); O('#ffd23a', 18, 18, 11); },
      () => { R('#8a5a30', 0, 0, 128, 128); for (let y = 8; y < 128; y += 14) R('#6a4020', 0, y, 128, 2); R('#444', 92, 80, 30, 40); O('#f4f4f4', 52, 78, 34, 24); O('#222', 40, 72, 12, 9); O('#222', 64, 90, 9, 7); O('#f4f4f4', 84, 56, 18, 16); O('#f0a0a0', 90, 66, 12, 8); O('#111', 80, 50, 3); O('#111', 92, 50, 3); R('#3a8a3a', 66, 30, 30, 8); for (const x of [20, 40, 108]) O('#ffffffaa', x, 24, 14, 10); },
      () => { taust('#1c2458', '#22502c'); O('#ffe27a', 60, 46, 34); O('#111', 48, 38, 4); O('#111', 72, 38, 4); O('#7a2a20', 60, 60, 12, 9); O('#d89840', 98, 78, 24, 10); O('#b87428', 98, 74, 18, 6); for (const [x, y] of [[12, 14], [112, 20], [20, 66], [100, 44]]) O('#fff', x, y, 2.5); R('#c33', 16, 92, 20, 18); P('#555', 12, 92, 26, 76, 40, 92); },
      () => { taust('#f0d8a0', '#3a78c0'); O('#4a8a2a', 74, 62, 46, 18); for (let i = 0; i < 9; i++) O('#8ac04a', 40 + i * 9, 56 + i % 3 * 6, 2.5); R('#8a5a30', 4, 92, 40, 12); R('#c22', 14, 62, 16, 30); O('#eebc98', 22, 52, 11); R('#333', 10, 38, 24, 7); g.strokeStyle = '#222'; g.lineWidth = 2; g.beginPath(); g.moveTo(30, 68); g.lineTo(56, 36); g.lineTo(70, 56); g.stroke(); },
      () => { taust('#a0d8f0', '#888'); R('#3a8a5a', 14, 66, 100, 34); R('#3a8a5a', 30, 40, 66, 28); R('#dff', 36, 46, 54, 20); for (const x of [44, 57, 70, 83]) { O('#eebc98', x, 56, 7); O('#111', x - 2, 55, 1.5); O('#111', x + 3, 55, 1.5); } for (const x of [34, 94]) { O('#111', x, 102, 13); O('#ccc', x, 102, 5); } O('#ffd23a', 110, 78, 5); O('#666', 8, 86, 8, 5); },
      () => { taust('#f4a860', '#4a7a30'); R('#c8402c', 26, 62, 76, 50); P('#5a2a20', 18, 64, 64, 24, 110, 64); R('#ffe8a0', 36, 74, 18, 18); R('#3a2010', 70, 78, 18, 34); O('#eee', 64, 26, 14, 11); O('#eee', 76, 16, 8); O('#eee', 72, 2, 3, 11); O('#eee', 80, 4, 3, 10); O('#111', 79, 15, 2); },
      () => { taust('#d8ecf8', '#b8a888'); O('#5a8ac8', 60, 58, 34, 20); P('#5a8ac8', 28, 58, 8, 40, 8, 76); O('#fff', 80, 52, 7); O('#111', 82, 52, 3.5); g.strokeStyle = '#c22'; g.lineWidth = 3; g.beginPath(); g.arc(80, 70, 7, .2, 2.6); g.stroke(); R('#333', 48, 76, 6, 24); R('#333', 70, 76, 6, 24); R('#c8a040', 96, 70, 20, 24); R('#fff', 98, 36, 28, 14); g.fillStyle = '#222'; g.font = 'bold 11px sans-serif'; g.fillText('POOD', 98, 47); },
      () => { taust('#8ac8f0', '#6ab040'); for (const [x, y] of [[20, 26], [100, 18]]) { O('#fff', x, y, 18, 9); } P('#7a3a8a', 44, 82, 64, 42, 84, 82); O('#eebc98', 64, 34, 11); O('#ddd', 64, 26, 12, 7); R('#eebc98', 30, 50, 68, 6); R('#8a5a30', 30, 78, 70, 4); P('#c8a040', 100, 72, 122, 64, 118, 92); for (let x = 8; x < 120; x += 22) { R('#c22', x, 110, 12, 10); P('#333', x - 2, 110, x + 6, 102, x + 14, 110); } }
    ];
    t.forEach((f, i) => { g.save(); g.translate(i % 4 * 128, (i / 4 | 0) * 128); g.beginPath(); g.rect(0, 0, 128, 128); g.clip(); f(); g.restore(); });
  });
  const lõuend = (K, i, x, y, z, a, s) => { const g = new T.PlaneGeometry(s, s), u = g.attributes.uv; for (let k = 0; k < u.count; k++) u.setXY(k, (i % 4 + u.getX(k)) / 4, 1 - ((i / 4 | 0) + 1 - u.getY(k)) / 2); const m = K.mesh(g, pildid(K), x, y, z); m.rotation.y = a; return m; };
  const maasikas = (V, K, x, z, s, y = 0) => { const k = K.mesh(new T.SphereGeometry(.5 * s, 10, 8), V.c(0xd4232a), x, y + .62 * s, z); k.scale.y = 1.15; for (let i = 0; i < 14; i++) { const a = i * 2.4, h = (i % 5 - 2) * .17 * s, r = Math.sqrt(Math.max(0, .25 * s * s - h * h / 1.3)); K.mesh(new T.SphereGeometry(.028 * s, 4, 3), V.c(0xf4d060), x + Math.cos(a) * r, y + .62 * s + h, z + Math.sin(a) * r); } for (let i = 0; i < 5; i++) { const a = i * 1.26, l = K.mesh(new T.ConeGeometry(.1 * s, .4 * s, 4), V.c(0x3f8a34), x + Math.cos(a) * .18 * s, y + 1.17 * s, z + Math.sin(a) * .18 * s); l.rotation.set(Math.sin(a) * 1.3, 0, -Math.cos(a) * 1.3); } };
  const TELL = 0xa84a34, VALGE = 0xe8e0d0, KATUS = 0x5a4a48, KIVI = 0x8d8a82;
  Koht({
    id: 'viljandi_kondas', nimi: 'Kondase keskus', x: 51495.3, z: 117852, a: 2.635, r: 30, kaugus: 350, etak: [219488], takso: [51500.3, 117829.3, -2.05],
    valis(K) {
      const V = Vil2(K), { B, aken, viil, G } = V;
      V.piir([[-14.4, 11.1], [-14.4, -4.3], [-4.7, -4.3], [-4.7, -9.4], [1.9, -9.6], [2, -4.3], [13.5, -4.1], [13.4, 11.1]], -1.2, 7.6, TELL, { serv: VALGE, lagi: KATUS });
      viil(-14.4, -4.3, 13.5, 11.1, 7.8, 4.2, KATUS, TELL); viil(-4.7, -9.5, 2, 3.4, 7.8, 3.2, KATUS, TELL, 'z');
      for (const y of [.15, 3.9]) B(-14.65, y, 11.1, 13.65, y + .22, 11.4, y < 1 ? KIVI : VALGE);
      for (const x of [-12, -8.6, -5.2, -1.8, 1.6, 9.8]) for (const y of [1.1, 4.8]) aken(x, 11.3, y, 1.4, 1.9, 0, { kaar: true });
      for (const x of [-12, -8, 6, 10]) for (const y of [1.1, 4.8]) aken(x, -4.55, y, 1.3, 1.9, PI, { kaar: true });
      for (const z of [-1.4, 3.4, 8.2]) for (const y of [1.1, 4.8]) { aken(-14.65, z, y, 1.3, 1.9, -H2, { kaar: true }); aken(13.7, z, y, 1.3, 1.9, H2, { kaar: true }); }
      aken(6.4, 11.3, 4.8, 1.6, 2, 0, { kaar: true });
      B(5.3, 0, 11.25, 7.5, 3, 11.38, VALGE); B(5.5, 0, 11.38, 7.3, 2.75, 11.42, 0x3a5a4a); for (const x of [5.95, 6.85]) B(x - .28, 1.2, 11.42, x + .28, 2.4, 11.44, 0x24303c); B(5, -.3, 11.3, 7.8, .06, 12.6, KIVI);
      V.silt('KONDASE KESKUS', 4.6, .6, 6.4, 3.55, 11.45, 0, { bg: '#f2ead8', fg: '#8a2a1c' });
      V.silt('naiivkunst', 2.6, .5, -10, 3.5, 11.45, 0, { bg: '#d4232a', fg: '#fff4c0' });
      const y = V.maa(9.6, 12.8); maasikas(V, K, 9.6, 12.8, 1.5, y); K.ring(9.6, 12.8, .75, y, y + 1.6);
      K.uks(6.4, 11.45, 0, { to: 'galerii', label: 'Mine näitusele', w: 1.8 });
      V.tegu('maasikas', 9.6, 14.1, 'Hammusta maasikat', () => { G().fx('clank'); V.ytle(null, 'betoon', 'hammas ütles krõks', 'valmis pole veel'); }, { y });
    },
    sees: {
      galerii: {
        h: 3.6, tee(K) {
          const V = Vil2(K), { B, G } = V;
          V.tuba(-6, -5, 6, 5, 3.6, 0xf0ece2, 0x9a6a40);
          B(-6, 0, -5, -5.96, .9, 5, TELL); B(5.96, 0, -5, 6, .9, 5, TELL);
          const kus = [[-3.9, -4.97, 0], [-1.3, -4.97, 0], [1.3, -4.97, 0], [3.9, -4.97, 0], [-5.97, -2.4, H2], [-5.97, 1.6, H2], [5.97, -2.4, -H2], [5.97, 1.6, -H2]];
          kus.forEach(([x, z, a], i) => { const s = Math.sin(a), q = Math.cos(a); K.kastR(x + s * .02, z + q * .02, a, .84, .02, 1.02, 2.7, V.c(0x3a2a1a), false); lõuend(K, i, x + s * .05, 1.86, z + q * .05, a, 1.5);
            V.tegu('pilt' + i, x + s * .9, z + q * .9, 'Vaata pilti', () => { const o = K.o; V.ytle(null, NIMED[i], 'ma oskaks ka', 'see vaatab mind', NIMED[i] + '. selge'); o.n = (o.n || 0) | 1 << i; if (o.n == 255 && !o.koik) { o.koik = 1; G().add(60, 'vaatasid kõik naiivsed pildid läbi'); } }, { r: 1.1 }); });
          B(-.9, 0, -.5, .9, .45, .5, 0xece8de, true); maasikas(V, K, 0, 0, .8, .45);
          V.tegu('kuju', 0, 1.3, 'Silita maasikat', () => V.ytle(vaht, 'MITTE KATSUDA', 'ta on õrn', 'käed taha palun'));
          const vaht = K.inimene({ x: 3.4, z: 2.6, a: PI * 1.3, nimi: 'valvur Aime', look: { age: 66, woman: true, hair: 0xc8c0b0, top: 0x7a2a4a, glasses: 1 }, jutt: ['siin joonistas igaüks nagu oskas', 'lehm saunas on meie uhkus', 'maasikas pole söömiseks', 'ateljee on tagapool'] });
          K.inimene({ x: -4.3, z: -.3, a: -H2, nimi: 'kriitik Endel', look: { age: 54, hair: 0x555048, beard: true, top: 0x222228 }, jutt: ['sügav', 'väga sügav kurk', 'ma nutsin natuke', 'perspektiiv puudub. geniaalne'] });
          V.pink(-2.4, 2.6, PI);
          K.uks(0, 4.92, PI, { to: null, label: 'Mine õue', w: 1.6 }); B(-.9, 0, 4.94, .9, 2.4, 5, 0x3a5a4a);
          K.uks(5.92, 3.9, -H2, { to: 'ateljee', label: 'Mine ateljeesse', w: 1.2 }); B(5.94, 0, 3.3, 6, 2.3, 4.5, 0x6a4a2a);
        }
      },
      ateljee: {
        h: 3, tee(K) {
          const V = Vil2(K), { B, G } = V, o = K.o;
          V.tuba(-4, -3.5, 4, 3.5, 3, 0xe8dcc0, 0x8a6a48);
          K.asi('vil2_molbert', -1.6, -1.9, 0); K.asi('vil2_molbert', 1.6, -1.9, 0);
          const valmis = [2, 6].map((i, k) => { const m = K.lahti(lõuend(K, i, k ? 1.6 : -1.6, 1.13, -1.69, 0, .66)); m.visible = !!(o.maalid & 1 << k); return m; });
          valmis.forEach((m, k) => V.tegu('maali' + k, k ? 1.6 : -1.6, -.8, 'Maali pilt', () => { m.visible = true; o.maalid = (o.maalid || 0) | 1 << k; G().fx('splash'); V.ytle(null, 'see on kuu v pannkook', 'kala jalgadega. nii peabki', 'MEISTRITEOS'); if (!o.maalis) { o.maalis = 1; G().add(40, 'maalisid naiivse meistriteose'); } }, { r: 1 }));
          B(-4, 0, -3.5, -3.3, .9, -1, 0x6a4a2a, true); for (let i = 0; i < 6; i++) K.mesh(new T.CylinderGeometry(.09, .09, .18, 8), V.c([0xd4232a, 0x2a6ad4, 0xf4d030, 0x3a9a3a, 0x8a3aa0, 0xf4f4f4][i]), -3.65, .99, -3.2 + i * .4);
          V.tegu('varv', -2.6, -2.1, 'Nuusuta värvi', () => V.ytle(null, 'pea käib ringi', 'punane lõhnab kõige paremini', 'nüüd näen ka lehma saunas'));
          B(3.2, 0, -.8, 4, .8, .8, 0x9a7a50, true); K.mesh(new T.CylinderGeometry(.13, .15, .26, 10), V.c(0xc8ced4), 3.55, .93, 0);
          V.tegu('tee', 2.5, 0, 'Joo teed', () => { G().fx('gulp'); V.ytle(null, 'pintsli maik', 'see oli värvivesi', 'soe'); });
          K.inimene({ x: .1, z: -2.6, a: 0, nimi: 'kunstnik Ruudi', pose: 'tootab', look: { age: 72, hair: 0xd8d8d8, beard: true, top: 0x3a6a8a }, jutt: ['joonista mis näed, ja siis natuke juurde', 'kool rikub käe ära', 'maasikas peab olema suurem kui maja', 'võta pintsel'] });
          V.pink(0, 2.6, PI);
          K.uks(-3.92, 1.6, H2, { to: 'galerii', label: 'Mine näitusele', w: 1.2 }); B(-4, 0, 1, -3.94, 2.3, 2.2, 0x6a4a2a);
        }
      }
    }
  });
}
