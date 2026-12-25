// Barclay de Tolly mausoleum at Jõgeveste: a small classicist chapel with an arched front, the memorial inside and the two coffins in the vault. Frame: the middle of the house, +z the front (west).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xd8c288, VALGE = 0xefeadc, KIVI = 0x8f8a80, KATUS = 0x5a5f62, TUME = 0x2a2622, PRONKS = 0x5a5236;
  const tyk = list => { const p = []; for (const q of list) for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) p.push(...q[k]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); return g; };
  const puhas = K => K.tick(() => { const k = K.G.varu.kraam; if (k) k.asjad.length = 0; });
  const vaikselt = (K, id, x, z, label, utle, o2 = {}) => K.tegu({ id, x, z, r: 1.3, label, ...o2, fn: () => { const g = K.G, n = K.o[id] = (K.o[id] || 0) + 1; g.say(g.P, utle[(n - 1) % utle.length], 2.8); if (n == 1 && o2.p) g.add(o2.p, o2.tegi); } });
  const kyynal = (K, x, y, z) => { K.mesh(new T.CylinderGeometry(.04, .04, .25, 6), K.mat(VALGE), x, y + .12, z); K.mesh(K.sph(.04, 6, 5), K.mat(0xffd080, { emissive: 0xffa030 }), x, y + .3, z); };
  Koht({
    id: 'jogeveste_mausoleum', nimi: 'Barclay de Tolly mausoleum', x: 78397.8, z: 157539.3, a: -1.339, r: 16, kaugus: 400, etak: [378484], takso: [78380, 157546, -1.34], tapp: [],
    valis(K) {
      const c = K.mat, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, X = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      X(-4.15, -2, -5.35, 4.15, 6.4, 5.35, SEIN, true); X(-4.3, -2, -5.5, 4.3, .5, 5.5, KIVI);
      for (const [y, h, e] of [[5.5, .5, .2], [6.4, .3, .35]]) X(-4.15 - e, y, -5.35 - e, 4.15 + e, y + h, 5.35 + e, VALGE);
      X(-3, 6.7, -4.6, 3, 7.5, 5.2, SEIN); X(-3.2, 7.5, -4.8, 3.2, 7.7, 5.45, VALGE);
      K.mesh(tyk([[[-3, 7.7, 5.2], [3, 7.7, 5.2], [0, 8.8, 3]], [[3, 7.7, 5.2], [3, 7.7, -4.6], [0, 8.8, -2.4], [0, 8.8, 3]], [[3, 7.7, -4.6], [-3, 7.7, -4.6], [0, 8.8, -2.4]], [[-3, 7.7, -4.6], [-3, 7.7, 5.2], [0, 8.8, 3], [0, 8.8, -2.4]]]), c(KATUS));
      for (const x of [-3.7, -2.3, 2.3, 3.7]) { X(x - .28, .5, 5.35, x + .28, 5.3, 5.62, VALGE); X(x - .38, 5.3, 5.35, x + .38, 5.5, 5.72, VALGE); X(x - .38, .5, 5.35, x + .38, .75, 5.72, VALGE); }
      for (const s of [-1, 1]) for (const z of [-3.6, 0, 3.6]) X(s * 4.15 - .15, .5, z - .3, s * 4.15 + .15, 5.5, z + .3, VALGE);
      const kaar = (r, y, z, col) => { X(-r, .5, z - .03, r, y, z, col); K.mesh(new T.CircleGeometry(r, 16, 0, PI), c(col), 0, y, z); };
      kaar(1.75, 3.3, 5.4, VALGE); kaar(1.45, 3.3, 5.43, 0x6a5a40); X(-1, .5, 5.43, 1, 3.1, 5.47, TUME); X(-.02, .5, 5.47, .02, 3.1, 5.49, PRONKS); for (const s of [-.15, .15]) K.mesh(K.sph(.05, 6, 5), c(0xb8963a), s, 1.7, 5.5);
      X(-1.45, 3.1, 5.43, 1.45, 3.3, 5.5, VALGE); const v = K.mesh(new T.TorusGeometry(.45, .1, 6, 16), c(PRONKS), 0, 4.05, 5.48); v.scale.z = .5;
      X(-1.9, 5.55, 5.55, 1.9, 5.95, 5.6, 0xcfc8b4); for (let x = -1.6; x <= 1.6; x += .4) X(x - .07, 5.6, 5.6, x + .07, 5.9, 5.63, KIVI);
      for (const [i, z] of [[0, 6.5], [1, 6.1], [2, 5.75]]) { X(-2.2 + i * .2, -1, 5.35, 2.2 - i * .2, .17 * (i + 1), z, KIVI, true); }
      K.pind(-2.2, 5.35, 2.2, 6.5, (x, z) => z > 6.1 ? .17 : z > 5.75 ? .34 : .5);
      const s = K.silt('BARCLAY DE TOLLY\n1761 – 1818', 2.2, .62, { bg: '#cfc8b4', fg: '#2a2622' }); s.position.set(0, 4.85, 5.52);
      K.uks(0, 5.9, 0, { to: 'kabel', label: 'Sisene kabelisse', w: 2, y: .34 });
      for (const x of [-3.2, 3.2]) { const y = maa(x, 8); X(x - .3, y - .3, 7.7, x + .3, y + .8, 8.3, KIVI, true); K.mesh(new T.CylinderGeometry(.3, .18, .35, 8), c(PRONKS), x, y + .98, 8); }
      const lill = (x, y, z) => { for (let i = 0; i < 7; i++) K.mesh(K.sph(.07, 6, 4), c([0xc0303a, 0xf0ece0, 0xd8a030][i % 3]), x + Math.cos(i) * .18, y + .05 + (i % 2) * .04, z + Math.sin(i) * .14); };
      lill(-3.2, maa(-3.2, 8) + 1.15, 8);
      vaikselt(K, 'vaas', 3.2, 9.1, 'Aseta lill', ['panin lille', 'veel üks õis'], { y: maa(3.2, 9), p: 30, tegi: 'asetasid mausoleumi juurde lille' });
      const py = maa(6, 9); X(4.9, py + .42, 8.75, 7.1, py + .52, 9.25, 0x6a4a30); for (const x of [5, 6.9]) X(x, py - .2, 8.8, x + .12, py + .42, 9.2, KIVI); K.takista(4.9, py, 8.75, 7.1, py + .45, 9.25); K.iste(6, 9, PI, { h: .52, y: py });
      vaikselt(K, 'tahvel', -5.4, 8.6, 'Loe infotahvlit', ['väejuht aastal 1812', 'abikaasa lasi kabeli ehitada', 'puhkab pargis, oma kodu lähedal'], { y: maa(-5.4, 8), p: 20, tegi: 'lugesid mausoleumi loo' });
      const ty = maa(-5.4, 7.6); X(-5.45, ty - .2, 7.5, -5.35, ty + 1, 7.6, TUME); X(-5.9, ty + 1, 7.48, -4.9, ty + 1.6, 7.62, VALGE); for (const y of [1.15, 1.3, 1.45]) X(-5.8, ty + y, 7.62, -5, ty + y + .04, 7.63, TUME);
    },
    sees: {
      kabel: {
        h: 5.4, tee(K) {
          const c = K.mat, X = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s), H = 5.4;
          puhas(K);
          K.pind(-3.7, -4.9, 3.7, 5, 0); for (let i = 0; i < 8; i++) for (let j = 0; j < 10; j++) X(-3.7 + i * .925, -.2, -4.9 + j * .99, -2.775 + i * .925, 0, -3.91 + j * .99, (i + j) % 2 ? 0x6a6660 : 0xb8b2a4);
          X(-3.9, 0, -5.1, -3.7, H, 5, 0xc9c2b0, true); X(3.7, 0, -5.1, 3.9, H, 5, 0xc9c2b0, true); X(-3.7, 0, -5.1, 3.7, H, -4.9, 0xc9c2b0, true); X(-3.7, 0, 5, 3.7, H, 5.2, 0xc9c2b0, true); X(-3.7, H, -4.9, 3.7, H + .15, 5, VALGE);
          for (const x of [-3.6, 3.6]) for (const z of [-4.3, -1.4, 1.5]) K.mesh(new T.CylinderGeometry(.16, .18, H - .5, 10), c(VALGE), x * .97, (H - .5) / 2, z);
          X(-2, 0, -4.9, 2, .45, -3.5, 0x4a4642, true); K.mesh(tyk([[[-1.7, .45, -4.7], [1.7, .45, -4.7], [0, 4.4, -4.7]]]), c(0x3a3632));
          X(-.4, .45, -4.6, .4, 1.6, -4.1, KIVI); X(-.5, 1.6, -4.65, .5, 1.72, -4.05, VALGE); X(-.33, 1.72, -4.52, .33, 2.1, -4.2, 0xe8e4da); X(-.13, 2.1, -4.45, .13, 2.22, -4.25, 0xe8e4da); K.mesh(K.sph(.19, 10, 8), c(0xe8e4da), 0, 2.38, -4.35); for (const s of [-.25, .25]) K.mesh(K.sph(.08, 6, 5), c(0xb8963a), s, 2, -4.2);
          K.mesh(new T.ConeGeometry(.55, 1.2, 10), c(0xdcd8cc), 1.25, 1.05, -4.1); K.mesh(K.sph(.17, 8, 6), c(0xdcd8cc), 1.12, 1.66, -4.02); X(.7, 1.35, -4.2, 1.15, 1.48, -4.05, 0xdcd8cc);
          K.mesh(new T.TorusGeometry(.35, .07, 6, 14), c(PRONKS), -1.2, .9, -3.9);
          for (const x of [-1.8, 1.8]) { X(x - .1, 0, -3.3, x + .1, 1, -3.1, PRONKS, true); kyynal(K, x, 1, -3.2); }
          K.valgus(0, 3.6, -2.6, 0xffe8c0, 7, 10); K.valgus(0, 4, 2.5, 0xdce4f0, 5, 10);
          K.uks(0, 4.9, PI, { to: null, label: 'Mine parki', w: 2 });
          K.uks(-3.6, 3.4, H2, { to: 'volv', label: 'Laskuge hauakambrisse', w: 1.1 });
          vaikselt(K, 'monument', 0, -2.6, 'Vaata monumenti', ['marmor on külm ja rahulik', 'leinaja toetub postamendile', 'büst vaatab ukse poole'], { p: 30, tegi: 'seisid monumendi ees' });
          vaikselt(K, 'vaikus', 0, 0, 'Seisa vaikselt', ['...', 'võtsin mütsi maha'], { p: 20, tegi: 'olid hetke vaikuses' });
          X(2.6, .42, -.4, 3.2, .5, 1.4, 0x5a3a24); for (const z of [-.3, 1.2]) X(2.7, 0, z, 3.1, .42, z + .1, TUME); K.takista(2.6, 0, -.4, 3.2, .5, 1.4); K.iste(2.9, .5, -H2, { h: .5 });
          K.inimene({ x: 2.6, z: 3.4, a: -2.6, pose: 'seisab', nimi: 'valvur Hilja', look: { age: 68, female: 1, hair: 0xc8c4bc, top: 0x3a3a44 }, jutt: ['räägime siin tasa', 'all on kirstud, trepp on järsk', 'abikaasa puhkab tema kõrval', 'park on kevadel valgeid lilli täis'] });
        }
      },
      volv: {
        h: 2.7, tee(K) {
          const c = K.mat, X = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
          puhas(K);
          K.pind(-3.4, -4.4, 3.4, 4.2, 0); X(-3.4, -.2, -4.4, 3.4, 0, 4.2, 0x5a5650); X(-3.6, 0, -4.6, -3.4, 2.7, 4.4, 0x8a8278, true); X(3.4, 0, -4.6, 3.6, 2.7, 4.4, 0x8a8278, true); X(-3.4, 0, -4.6, 3.4, 2.7, -4.4, 0x8a8278, true); X(-3.4, 0, 4.2, 3.4, 2.7, 4.4, 0x8a8278, true); X(-3.4, 2.7, -4.4, 3.4, 2.85, 4.2, 0x78726a);
          for (const z of [-2.6, 0, 2.6]) for (const s of [-1, 1]) { const m = K.mesh(new T.BoxGeometry(1.5, .18, .3), c(0x9a9288), s * 2.85, 2.25, z); m.rotation.z = -s * .6; }
          for (const x of [-1.3, 1.3]) { X(x - .65, 0, -3.3, x + .65, .3, -.7, KIVI, true); X(x - .5, .3, -3.15, x + .5, .9, -.85, 0x2e2a28, true); X(x - .56, .9, -3.2, x + .56, 1.02, -.8, 0x3c3834); X(x - .04, 1.02, -2.7, x + .04, 1.04, -1.6, 0xb8963a); X(x - .25, 1.02, -2.4, x + .25, 1.04, -2.32, 0xb8963a); for (const z of [-2.8, -2, -1.2]) for (const s of [-1, 1]) X(x + s * .5 - .03, .55, z - .12, x + s * .5 + .03, .65, z + .12, 0xb8963a); }
          for (const x of [-2.6, 0, 2.6]) { X(x - .08, 0, -4.1, x + .08, .9, -3.9, PRONKS); kyynal(K, x, .9, -4); }
          K.valgus(0, 2.2, -2, 0xffc880, 5, 8); K.valgus(0, 2.2, 2.6, 0xffd8a8, 3, 7);
          K.uks(0, 4.1, PI, { to: 'kabel', label: 'Mine üles kabelisse', w: 1.1 });
          vaikselt(K, 'kirst1', -1.3, .1, 'Seisa väejuhi kirstu juures', ['puhka rahus', '...'], { p: 30, tegi: 'mälestasid vaikselt' });
          vaikselt(K, 'kirst2', 1.3, .1, 'Seisa abikaasa kirstu juures', ['ta hoidis mälestust', '...']);
        }
      }
    }
  });
}
