// Shows the way: to the step of the mission that runs, else to the place chosen on the map, else (quietly) to the nearest mission not done yet.
// The arrow, the name and the metres stand in #suund (made and placed by kaart.js, a button: tap it to choose, for a taxi or to put it away), a line of small arrows lies on the street.
// The way follows the lanes (G.varu.teed.tee). Those are known only near the player; farther off a rough net of the streets on the map screen (l4/andmed/kaart.json) tells which corner to go to first.
Osa(G => {
  const { T, W, P, clamp, wrap } = G, H = Math.hypot, $ = i => document.getElementById(i), kmT = d => d > 950 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.round(d / 10) * 10 + ' m', kaart = () => G.varu.kaart;
  const st = document.createElement('style'); st.textContent = `button#suund{pointer-events:auto;border:0;border-radius:22px;background:#2b2018d0;color:#fff6df;padding:5px 14px 5px 9px;min-height:44px;text-align:left;font:700 15px/1.1 "PT Sans",Arial,sans-serif;text-shadow:none;z-index:3;max-width:min(62vw,300px)}#suund b{display:block;overflow:hidden;text-overflow:ellipsis;font:400 16px/1.15 "Lilita One","Arial Black",sans-serif;color:#ffd23f}#suund i{flex:none;transition:none}#suund.vaikne{background:#2b201899}#suund.vaikne b{color:#fff6df}#suund.vaikne i{background:#fff6df;width:18px;height:21px}#suund em{font-style:normal;color:#fff6df;margin-left:7px}.kinni #suund{display:none}`; document.head.append(st);
  const e = $('suund'), nool = e.querySelector('i'), txt = e.querySelector('span'); let oige = 0; // how far the arrow is turned

  // ---------- where to
  let pakub = null, pakT = 0, siht = null, sihtK = '';
  function kuhu() {
    const s = G.S.kaart?.siht, l = W.ilm ? null : G.looMark?.(), ul = s && String(s.id).startsWith('ules:'); if (W.ilm) return null; if (s && !ul && !W.tuba) return { id: s.id, nimi: s.nimi, x: s.x, z: s.z, liik: 'siht' };
    if (l && Number.isFinite(l[0]) && Number.isFinite(l[2])) return { id: 'lugu', nimi: String(l[3] || 'siia'), x: l[0], y: l[1], z: l[2], liik: 'lugu' }; if (W.tuba || G.lugu1) return null; if (s) return { id: s.id, nimi: s.nimi, x: s.x, z: s.z, liik: 'siht' };
    return pakub && { id: 'ules:' + pakub.id, nimi: '★ ' + pakub.nimi, x: pakub.x, z: pakub.z, liik: 'pakub' };
  }
  function pakkuja() { // the nearest mission one can begin now; a chosen one that can not be done any more is forgotten
    const l = G.ules.koik().filter(u => u.saab), s = G.S.kaart?.siht; if (s && String(s.id).startsWith('ules:') && !G.lugu1 && !l.some(u => 'ules:' + u.id == s.id)) kaart()?.siht(null); let b = null; for (const u of l) { const d = H(u.x - P.p.x, u.z - P.p.z) + (u.tehtud ? 1e5 : 0) - (pakub?.id == u.id ? 25 : 0); if (!b || d < b.d) b = { d, u }; } pakub = b && b.d < 9e4 ? b.u : null; return pakub;
  }
  const vali = u => { kaart()?.siht({ id: 'ules:' + u.id, nimi: u.nimi, x: u.x, z: u.z }); teeT = 0; };
  function takso(q) { const k = kaart(), id = q.id; if (!k?.telli || H(q.x - P.p.x, q.z - P.p.z) < 60 || !k.saab?.(id)) return []; return [{ label: `Telli takso, ${k.hind(q)} €`, fn: () => k.telli(id) }]; }
  e.onclick = () => {
    if (G.S.mode != 'play' || !siht) return; const q = siht, d = kmT(H(q.x - P.p.x, q.z - P.p.z)), l = []; if (q.liik == 'pakub') { const u = pakub; vali(u); G.fx('pick'); l.push({ label: 'Lähme ise, nool näitab', fn() { } }, ...takso(q)); if (l.length > 1) G.vali(`${u.nimi}, ${d}${u.todo ? ': ' + u.todo : ''}`, l); return; }
    l.push(...takso(q)); if (q.liik == 'siht') l.push({ label: 'Võta nool maha', fn: () => kaart()?.siht(null) }); if (!G.lugu1) l.push({ label: 'Vali muu ülesanne', fn: () => G.hiljem(.01, G.ules.leht) }); if (l.length) G.vali(`${q.nimi.replace('★ ', '')}, ${d}`, l);
  };

  // ---------- the rough net of the whole city
  let vork = null, laeb = null; const lae = () => laeb ||= W.toob('l4/andmed/kaart.json').then(d => { ehita(d); }, () => { laeb = null; });
  function ehita(d) {
    const S = new Map(), ruut = new Map(), votan = (x, z) => { const k = x * 65536 + z; let n = S.get(k); if (!n) S.set(k, n = { x, z, l: [] }); return n; }, seo = (a, b, k = 1) => { const L = H(a.x - b.x, a.z - b.z) * k; a.l.push([b, L]); b.l.push([a, L]); }, kast = (x, z) => Math.floor(x / 60) * 4096 + Math.floor(z / 60), otsad = [];
    for (const [c, , l] of d.teed) { if (c > 1) continue; let a = null; const rida = {}; for (let i = 0; i < l.length; i += 2) { const b = votan(l[i], l[i + 1]); if (a && a !== b) { seo(a, b, c ? 1.12 : 1); const n = Math.ceil(H(b.x - a.x, b.z - a.z) / 30); for (let k = 0, v = null; k <= n; k++) { const q = kast(a.x + (b.x - a.x) * k / n, a.z + (b.z - a.z) * k / n); if (q !== v) { v = q; let m = ruut.get(q); if (!m) ruut.set(q, m = []); m.push([a, b, rida]); } } } if (!i || i > l.length - 3) otsad.push([b, rida]); a = b; } }
    const lahim = (x, z, R, ei) => { let b = null; for (let i = -Math.ceil(R / 60); i <= Math.ceil(R / 60); i++) for (let j = -Math.ceil(R / 60); j <= Math.ceil(R / 60); j++) for (const s of ruut.get(kast(x + i * 60, z + j * 60)) || []) { if (s[2] === ei) continue; const [p, q] = s, dx = q.x - p.x, dz = q.z - p.z, u = clamp(((x - p.x) * dx + (z - p.z) * dz) / (dx * dx + dz * dz), 0, 1), D = H(p.x + dx * u - x, p.z + dz * u - z); if (D < R && (!b || D < b.D)) b = { D, p, q, u }; } return b; };
    for (const [n, rida] of otsad) { const b = lahim(n.x, n.z, n.l.length > 1 ? 13 : 45, rida); if (b) for (const q of [b.p, b.q]) if (q !== n) seo(n, q, 1.05); }
    const tehtud = new Set(); let nr = 1; for (const l of ruut.values()) for (let i = 1; i < l.length; i++) for (let j = 0; j < i; j++) { const [a, b, r] = l[i], [c, d, v] = l[j]; if (r === v || a === c || a === d || b === c || b === d) continue; const ux = b.x - a.x, uz = b.z - a.z, wx = d.x - c.x, wz = d.z - c.z, D = ux * wz - uz * wx; if (Math.abs(D) < 1) continue; const u = ((c.x - a.x) * wz - (c.z - a.z) * wx) / D, w = ((c.x - a.x) * uz - (c.z - a.z) * ux) / D; if (u <= 0 || u >= 1 || w <= 0 || w >= 1) continue; const k = [a, b, c, d].map(n => n.nr ||= nr++).join(); if (tehtud.has(k)) continue; tehtud.add(k); const m = { x: a.x + ux * u, z: a.z + uz * u, l: [] }; for (const q of [a, b, c, d]) seo(m, q); } // streets that cross without a common corner
    vork = { lahim };
  }
  function kaugelt(x0, z0, x1, z1) { // corners from here to there
    if (!vork) return lae(), null; const a = vork.lahim(x0, z0, 420), b = vork.lahim(x1, z1, 420); if (!a || !b) return null; const g = new Map(), tuli = new Map(), q = [], hh = n => H(n.x - x1, n.z - z1), pane = (n, d, f) => { if (d >= (g.get(n) ?? 1e9)) return; g.set(n, d); tuli.set(n, f); let i = q.push([d + hh(n), n, d]) - 1; while (i) { const p = i - 1 >> 1; if (q[p][0] <= q[i][0]) break; [q[p], q[i]] = [q[i], q[p]]; i = p; } }, vota = () => { const r = q[0], v = q.pop(); if (q.length) { q[0] = v; for (let i = 0; ;) { let m = i, c = 2 * i + 1; if (q[c] && q[c][0] < q[m][0]) m = c; if (q[c + 1] && q[c + 1][0] < q[m][0]) m = c + 1; if (m == i) break; [q[m], q[i]] = [q[i], q[m]]; i = m; } } return r; };
    for (const n of [a.p, a.q]) pane(n, H(n.x - x0, n.z - z0), null); let best = null, bd = 1e9; for (let i = 0; q.length && i < 14000; i++) { const [, n, d] = vota(); if (d > g.get(n)) continue; const h = hh(n); if (h < bd) { bd = h; best = n; } if (n === b.p || n === b.q) { best = n; break; } for (const [m, L] of n.l) pane(m, d + L, n); } if (!best) return null; const l = [[x1, z1]]; for (let n = best; n; n = tuli.get(n)) l.unshift([n.x, n.z]); return l;
  }

  // ---------- the way: tee [[x, z, metres so far]], the first piece in detail; yle: metres after its end
  let tee = null, yle = 0, teeT = 0, kaug = null, kaugK = '', otse = false, juures = 0, J = 0; const pikkus = l => { let s = 0; l.forEach((p, i) => { if (i) s += H(p[0] - l[i - 1][0], p[1] - l[i - 1][1]); p[2] = s; }); return l; };
  const vabalt = (q, d) => { const n = Math.ceil(d / 1.5), y = P.p.y + .7; for (let i = 1; i < n; i++) { const u = i / n, x = P.p.x + (q.x - P.p.x) * u, z = P.p.z + (q.z - P.p.z) * u; if (!W.on(x, z) || W.hits(x, Math.max(y, W.ground(x, z) + .6), z, .2, .6) || W.vesi(x, z) !== null) return false; } return true; };
  function leiaTee(q) {
    const x = P.p.x, z = P.p.z, d = H(q.x - x, q.z - z), a = P.car ? G.car.face : undefined, t = G.varu.teed?.tee; juures = 0; otse = false; if (d < (P.car ? 25 : 90) && vabalt(q, d)) { otse = true; tee = pikkus([[x, z], [q.x, q.z]]); yle = 0; return; }
    let l = d < 620 ? t?.(x, z, q.x, q.z, a, !P.car) : null; yle = 0; const e = l?.[l.length - 1]; if (e && H(e[0] - q.x, e[1] - q.z) > (d < 330 ? 60 : 35)) l = null;
    if (!l) { if (kaugK != sihtK || !kaug || !kaug.some(p => H(p[0] - x, p[1] - z) < 140)) { kaug = kaugelt(x, z, q.x, q.z); kaugK = sihtK; } if (kaug) { let k = 0, bd = 1e9; kaug.forEach((p, i) => { const D = H(p[0] - x, p[1] - z); if (D < bd) { bd = D; k = i; } }); let i = k; while (i < kaug.length - 1 && H(kaug[i + 1][0] - x, kaug[i + 1][1] - z) < 210) i++; let m = 0; for (let j = i + 1; j < kaug.length; j++) m += H(kaug[j][0] - kaug[j - 1][0], kaug[j][1] - kaug[j - 1][1]); for (; i >= k && !l; i--) { l = t?.(x, z, kaug[i][0], kaug[i][1], a, !P.car); if (l && H(l[l.length - 1][0] - kaug[i][0], l[l.length - 1][1] - kaug[i][1]) > 90) l = null; if (k < i - 6) i -= 2; } yle = m; } }
    if (!l) { tee = null; return; } if (!yle) l.push([q.x, q.z]); tee = pikkus(l);
  }
  function edene() { // where along it he is; far from it a new one is made
    let bd = 1e9; const i0 = juures, m = Math.min(tee.length - 1, i0 + 40); for (let i = Math.max(1, i0); i <= m; i++) { const [ax, az, s] = tee[i - 1], [bx, bz, s1] = tee[i], l = s1 - s || 1, u = clamp(((P.p.x - ax) * (bx - ax) + (P.p.z - az) * (bz - az)) / l / l, 0, 1), d = H(ax + (bx - ax) * u - P.p.x, az + (bz - az) * u - P.p.z); if (d < bd - .01) { bd = d; juures = i; J = s + l * u; } if (bd < 6 && d > bd + 25) break; } return bd;
  }
  const O = [0, 0, 0], kohal = s => { let i = Math.max(1, juures); while (i > 1 && tee[i - 1][2] > s) i--; while (i < tee.length - 1 && tee[i][2] < s) i++; const a = tee[i - 1], b = tee[i], u = clamp((s - a[2]) / (b[2] - a[2] || 1), 0, 1); O[0] = a[0] + (b[0] - a[0]) * u; O[1] = a[1] + (b[1] - a[1]) * u; O[2] = Math.atan2(b[0] - a[0], b[1] - a[1]); return O; };
  const nurk = (s0, s1) => { const [x, z] = kohal(s0), X = x, Z = z, q = kohal(s1); return Math.atan2(q[0] - X, q[1] - Z); };
  function poore() { // the next corner in words
    const L = tee[tee.length - 1][2]; if (L - J > 14 && P.car && G.car.s > -1 && Math.abs(wrap(nurk(J + 1, J + 9) - G.car.face)) > 2.2) return 'keera ringi'; for (let s = J + 3; s < Math.min(L - 12, J + 140); s += 4) { const d = wrap(nurk(s + 5, s + 12) - nurk(Math.max(0, s - 7), s)); if (Math.abs(d) < .75) continue; const m = Math.round((s - J) / 10) * 10; return `${Math.abs(d) > 2.5 ? 'keera ringi' : d > 0 ? 'vasakule' : 'paremale'}${m > 10 ? ` ${m} m pärast` : ''}`; } return 'otse';
  }

  // ---------- small arrows on the ground, one draw call
  const N = 26, geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute([0, 0, .55, .5, 0, -.1, .5, 0, -.45, 0, 0, .55, .5, 0, -.45, 0, 0, .12, 0, 0, .55, 0, 0, .12, -.5, 0, -.45, 0, 0, .55, -.5, 0, -.45, -.5, 0, -.1], 3)); geo.userData.yhine = 1;
  const M = new T.InstancedMesh(geo, new T.MeshBasicMaterial({ color: 0xffd23f, transparent: true, opacity: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -10, side: T.DoubleSide }), N), Q = new T.Object3D(); Q.rotation.order = 'YXZ'; M.frustumCulled = false; M.count = 0; M.visible = false; M.renderOrder = 2; M.name = 'juht'; G.scene.add(M);
  function maha() {
    const samm = P.car ? 5 : 2.6, a = Math.ceil((J + (P.car ? 5 : 1.6)) / samm) * samm, L = tee[tee.length - 1][2] - (yle ? 0 : 1.2); let n = 0, y = P.p.y, k = 0; const bx = Math.round(P.p.x), bz = Math.round(P.p.z); for (let s = a; s < L && n < N; s += samm, k++) { const [x, z, f] = kohal(s); if (!W.on(x, z)) break; const g = W.support(x, z, y + .9), g1 = W.support(x + Math.sin(f) * .5, z + Math.cos(f) * .5, g + .5); if (Math.abs(g - y) < 1.5) y = g; Q.position.set(x - bx, y + .09, z - bz); Q.rotation.set(-Math.atan2(clamp(g1 - g, -.3, .3), .5), f, 0); Q.scale.setScalar((P.car ? 2.1 : .85) * clamp((N - k) / 6, .25, 1)); Q.updateMatrix(); M.setMatrixAt(n++, Q.matrix); }
    M.position.set(bx, 0, bz); M.count = n; M.visible = n > 0; M.instanceMatrix.needsUpdate = true;
  }

  let maT = 0, txT = 0, tekst = '', hint = ''; G.varu.juht = { get siht() { return siht; }, get tee() { return tee; }, get hint() { return hint; }, get pakub() { return pakub; }, vali: id => { const u = G.ules.koik().find(u => u.id == id); if (u) vali(u); } };
  const peida = () => { M.visible = false; M.count = 0; tee = null; hint = ''; };
  return {
    id: 'juht', seesKa: 1, fresh: () => ({ algus: 0 }), start() { siht = tee = kaug = pakub = null; pakT = 0; sihtK = ''; lae(); G.S.juht.algus = 0; }, cont() { siht = tee = kaug = pakub = null; pakT = 0; sihtK = ''; lae(); G.S.juht.algus = 1; },
    todo() { if (W.ilm && M.visible) peida(); return null; }, sisse() { peida(); }, quiet: () => false,
    tick(dt) {
      if ((pakT -= dt) < 0) { pakT = 1.5; const u = pakkuja(), s = G.S.juht; if (s && !s.algus && G.S.t > 6 && u && !G.lugu1 && !W.tuba) { s.algus = 1; if (!G.S.kaart?.siht && !G.S.tehtud[u.id]) { vali(u); G.toast(`ESIMENE ÜLESANNE: ${u.nimi}`, 'huge'); G.fx('pick'); } } }
      siht = kuhu(); const k = siht ? siht.id + '|' + Math.round(siht.x / 3) + '|' + Math.round(siht.z / 3) : ''; if (k != sihtK) { if (!k || !sihtK || sihtK.split('|')[0] != k.split('|')[0] || teeT < 3.2) teeT = 0; sihtK = k; }
      const on = !!siht && !G.cine && !(P.sc && !P.sc.iste) && !kaart()?.soit; e.hidden = !on; if (!on) { if (M.visible) peida(); return; } const d = H(siht.x - P.p.x, siht.z - P.p.z), sees = !!W.tuba, tahan = !sees && siht.liik != 'pakub' && d > (P.car ? 9 : 3.5);
      if (tahan) { if ((teeT -= dt) < 0) { teeT = otse ? .8 : 4; leiaTee(siht); maT = 0; } if ((maT -= dt) < 0 && tee) { maT = P.car ? .12 : .2; if (edene() > (P.car ? 22 : 16) && teeT < 3) teeT = 0; if (!W.tuba) maha(); } if (!tee) M.visible = false; } else if (M.visible || tee) peida();
      let a = Math.atan2(siht.x - P.p.x, siht.z - P.p.z); if (tee && !otse && tee[tee.length - 1][2] - J > 8) { const q = kohal(J + (P.car ? 16 : 9)); a = Math.atan2(q[0] - P.p.x, q[1] - P.p.z); } oige += wrap(wrap(G.cv.yaw - a) - oige) * Math.min(1, dt * 8); nool.style.transform = `rotate(${oige.toFixed(3)}rad)`;
      if ((txT -= dt) < 0) { txT = .25; const m = tee && !otse ? Math.max(d, tee[tee.length - 1][2] - J + yle) : d; hint = tee && !otse && P.car ? poore() : ''; const t = [siht.nimi, d < 8 ? 'siin' : kmT(m), hint, siht.liik].join('|'); if (t != tekst) { tekst = t; const b = document.createElement('b'), s = document.createElement('small'); b.textContent = siht.nimi; s.textContent = d < 8 ? 'siin' : kmT(m); if (hint) { const h = document.createElement('em'); h.textContent = hint; s.append(h); } txt.replaceChildren(b, s); e.classList.toggle('vaikne', siht.liik == 'pakub'); } }
    }
  };
});
