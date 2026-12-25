// The ferry between Kuivastu (Muhu) and Virtsu: a button at both quays, a short dark crossing with the crew talking, and everybody, with the car when they sat in it, is on the other side.
Osa(G => {
  const PI = Math.PI, HIND = 8;
  const S = { kuivastu: { nimi: 'Virtsu', ala: [[-77190, 95262, 45], [-77255, 95243, 45]], maha: [-77372, 95258, -PI / 2], sinna: 'virtsu' }, virtsu: { nimi: 'Kuivastusse', ala: [[-70546, 95109, 35], [-70470, 95298, 30]], maha: [-70470.2, 95297.7, -2.65], sinna: 'kuivastu' } };
  const JUTUD = [[['madrus', 'autod seisma, inimesed kajutisse'], ['mees', 'kus siin baar on'], ['madrus', 'kohvi on'], ['mees', 'see ei ole vastus']], [['mees', 'ma olen merehaige'], ['mees', 'me pole veel liikunud'], ['madrus', 'kilekott on seina peal'], ['mees', 'tänan, võtan kaks']], [['mees', 'vaata hüljes'], ['mees', 'see on ujuja'], ['mees', 'detsembris v'], ['madrus', 'muhulane']]];
  const kast = document.createElement('div'); kast.style.cssText = 'position:fixed;inset:0;z-index:4;background:#10304e;color:#f2efe6;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;font:22px "Lilita One","Arial Black",sans-serif;text-align:center;padding:16px';
  const rida = () => kast.appendChild(document.createElement('p')), pea = rida(), a = rida(), b = rida(); pea.style.cssText = 'color:#ffd98a;font-size:28px;margin:0'; a.style.cssText = b.style.cssText = 'margin:0;min-height:1.3em'; document.body.append(kast);
  let soit = null;
  const lopp = () => { soit = null; kast.style.display = 'none'; };
  const siin = () => !soit && !G.kus.sees && !G.P.sc && !G.P.lend && !G.siire && !G.cine && !G.W.ilm && !G.varu.vaikus && !G.lugu1 && Object.values(S).find(s => s.ala.some(([x, z, r]) => Math.hypot(G.P.p.x - x, G.P.p.z - z) < r));
  function alusta(s) {
    if (!siin()) return; if (!G.maksa(HIND)) return G.toast('piletiraha pole', 'bad');
    const auto = G.P.car, to = S[s.sinna].maha;
    soit = { S: G.S, t: 0, auto, to, l: G.pick(JUTUD), i: 0 }; pea.textContent = `PRAAM ${s.nimi.toUpperCase()}`; a.textContent = b.textContent = ''; kast.style.display = 'flex'; G.fx('horn');
  }
  return {
    id: 'laas_praam', fresh: () => ({ n: 0 }), start: lopp, cont: lopp, quiet: () => !!soit,
    tick(dt) {
      const s = soit; if (!s) return; if (s.S !== G.S) return lopp(); s.t += dt;
      const r = s.l[Math.floor((s.t - .3) / 1.3)]; if (r && s.i <= s.l.indexOf(r)) { s.i = s.l.indexOf(r) + 1; a.textContent = b.textContent; b.textContent = `${r[0] == 'mees' ? 'seltskond' : r[0]}: ${r[1]}`; }
      if (s.t < s.l.length * 1.3 + .8) return;
      const [x, z, f] = s.to, lopeta = () => { lopp(); (G.S.laas_praam ||= { n: 0 }).n++; G.add(40, 'ületasid Suure väina praamiga'); G.save(); };
      lopeta(); if (s.auto) return void G.kiirsoit(x, z, f);
      G.tele(x, z, f); const S0 = G.S; G.P.sc = { x, y: 3, z, face: f, out: [x, 3, z, f] }; const q = G.P.sc; G.W.oota(G.P.p.clone().set(x, 3, z), true).then(() => { if (S0 === G.S && G.P.sc === q) { G.P.sc = null; G.tele(x, z, f); } });
    },
    opts(o) { const s = siin(); if (s) o.push(G.op('praam', `Sõida praamiga ${s.nimi} ${HIND} €`, () => alusta(s))); }
  };
});
