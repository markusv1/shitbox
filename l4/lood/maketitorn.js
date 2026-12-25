// Maketitorn: on Kerb's model table pile up whatever the office is made of, as high as it goes. The record is S.kerb.torn. S.lugu.o: tk the pile [[kind, x]], labi over.
{
  const PI = Math.PI, H = PI / 2, ID = 'kerbikontor', LAI = 1.1, LIIGID = ['pakk', 'kast', 'kohuke', 'pakk', 'tikud'];
  Lugu(G => {
    const { P, pick } = G, KO = () => G.varu.kontor, KK = () => G.varu.kerbikontor, o = () => G.S.lugu.o, tk = () => o().tk ||= [], sees = () => KO().sees(ID, 'buroo') && KK()?.K === G.tuba.K, op = (id, l, fn) => ({ ...G.op('mt:' + id, l, fn), sc: 1 }), jargmine = n => n < 2 ? 'kast' : LIIGID[(n * 7 + 3) % 5];
    let mang = null, oota = 0; const lopeta = () => { mang = null; KO()?.kinni(); if (P.sc) KO().lase(); };
    function laua() { const [lx, lz] = KK().LAUD, f = G.tuba, Y = KK().Y; mang = { r: KO().riba(), f }; KO().hoia(lx + 1.55, lz, -H, { y: Y, out: [lx + 1.55, lz, -H], vaade: cam => { const h = tk().reduce((s, [k]) => s + KK()?.LIIK[k].h || 0, 0), a = G.koht(f.K, lx, lz + 2 + h * .7, 0, Y + 2.15 + h * .5), b = G.koht(f.K, lx, lz, 0, Y + 1.15 + h * .65); cam.position.set(a.x, Math.min(a.y, f.y + Y + 2.4) /* the ceiling is at 3 */, a.z); cam.lookAt(b.x, b.y, b.z); const fv = cam.aspect < 1 ? 66 : 50; if (cam.fov != fv) { cam.fov = fv; cam.updateProjectionMatrix(); } } }); KO().klahvid(k => { if (k != ' ' && k != 'Enter') return false; pane(); return true; }); }
    function lopp(kukkus) { if (o().labi) return; const n = tk().length, s = G.S.kerb ||= {}, rek = n > (s.torn || 0); if (rek) s.torn = n; o().labi = 1; oota = 2.6; G.fx(kukkus ? 'bad' : 'big'); G.toast(kukkus ? 'TORN KUKKUS' : 'TORN SEISAB', 'huge'); G.add(n * 10, `${n} juppi${rek ? ', büroo rekord' : `, rekord on ${s.torn}`}`); G.say(P, pick(kukkus ? ['see oli kavandatud lammutus', 'kuradi kohuke', 'alla on ka arhitektuur'] : ['ma lähen enne kui ta mõtleb', 'käed eemale. keegi ei hinga']), 2.4); }
    function pane() { if (!mang || o().labi) return; const k = jargmine(tk().length), x = Math.round((mang.r.v - .5) * LAI * 100) / 100, uus = [...tk(), [k, x]]; if (!KK().seisab(uus)) return lopp(true); tk().push([k, x]); G.fx('clank'); if (tk().length >= 18) lopp(false); else if (tk().length % 5 == 0) G.say(G.tuba?.inimesed[1], pick(['see on kõrgem kui mu palk', 'linnaplaneerija keelaks ära', 'pane sinna lift ka']), 2); }
    const torn = {
      id: 'torn', todo: () => sees() ? `Lao maketitorn. rekord: ${G.S.kerb?.torn || 0}` : 'Mine Kõvernurka tagasi', mark: () => sees() ? null : [-633.2, 2, -1450.8, 'Kõvernurk'], start() { G.varu.rahu = true; }, cont() { G.varu.rahu = true; },
      tick(dt) {
        if (!sees()) { if (mang) lopeta(); return; } if (o().labi) { oota -= dt; KO().naita(`<h3>MAKETITORN</h3><p class="suur">${tk().length} juppi</p>`); KK().virn(tk()); return; }
        KO().eemale([[-7.8, -2.9, 1.2], [2.2, -7.2, -.6], [-2.6, -7, .4], [7.4, -1.8, -2], [-4.2, -3.4, 1]], [], 'mt'); if (!mang || mang.f !== G.tuba) { if (P.sc) return; laua(); } const r = mang.r, l = tk(), all = l.at(-1), k = jargmine(l.length); r.kiirus = .6 + l.length * .06; r.koht = .5 + (all ? all[1] / LAI : 0); r.laius = (all ? KK().LIIK[all[0]].w * .8 : .4) / LAI; KO().naita(`<h3>TORN: ${l.length}, rekord ${G.S.kerb?.torn || 0}</h3><p>järgmine: ${KK().LIIK[k].n}</p>${r.html}`); r.tick(dt); KK().virn(l, [k, (r.v - .5) * LAI]);
      },
      opts(l) { if (!mang || o().labi) return; l.push(op('pane', 'PANE', pane)); if (tk().length) l.push(op('seis', 'Jäta seisma', () => lopp(false))); },
      ok() { if (!o().labi || oota > 0) return false; lopeta(); KK()?.virn(G.S.kerb?.maja || [], null, G.S.kerb?.augud || 0); return true; }, jata: lopeta, skip() { o().labi = 1; oota = 0; }
    };
    return { id: 'maketitorn', nimi: 'Maketitorn', sammud: [torn], lopp: lopeta };
  });
}
