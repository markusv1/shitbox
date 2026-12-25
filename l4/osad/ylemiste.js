// What the night at Ülemiste (l4/lood/ylemiste.js) leaves behind: from the next day on the tap water of every flat tastes of Alx. Also who is played for the length of the story: G.varu.ylemiste = { keha(id), tagasi() }.
// S.ylemiste: { parim best seconds hidden, vesi 0 nothing, 1 he was in it, 2 it has come to the taps, pyksid his trousers hang on the fence, saagid how he was caught last }.
Osa(G => {
  const { P, W } = G, S = () => G.S.ylemiste ||= {}, NIMI = { habe: 'Torja', kerb: 'Kerb', euro: 'Kak', vargas: 'Alx', boge: 'Boge' }, KRAANID = ['kraanikauss', 'kook'];
  const MAITSE = ['vesi maitseb Alxi moodi', 'natuke Laudurit, natuke sokki', 'kraanist tuli HIK', 'vesi on soe. kellegi pärast', 'järelmaitse on kapuuts', 'sada aastat puhas vesi, siis Alx', 'filter andis lahkumisavalduse', 'vesi ropendas klaasis', 'keetsin läbi. ropendab ikka', 'tuleb viie protsendiga. tasuta', 'jää sees oleks see kokteil'], ISE = ['maitsen täitsa hästi', 'seda ma tunnen. see olen mina', 'tervitused iseendalt', 'linn joob mind. ma olen kuulus', 'natuke soolane. nutsin vist'], NAABER = ['Veevärk teatas: vesi vastab nõuetele, nõuded muudeti ära', 'Veevärk palub mitte küsida mis see oli', 'Raadio: kraanivees leiti üks king'];
  let uued = [], siin = [], kotid = {}, eel = null; const uus = (k, l) => { const v = kotid[k] ||= []; if (!v.length) v.push(...l.map((_, i) => i).sort(() => Math.random() - .5)); return l[v.pop() % l.length]; };
  // every sink says where it stands when it is made
  function kuula() { for (const n of KRAANID) { const d = W.asjad?.[n]; if (!d?.teeb || d.ylem) continue; const f = d.teeb; d.ylem = 1; d.teeb = function (g, ...q) { uued.push(g); if (uued.length > 60) uued.shift(); return f.call(this, g, ...q); }; } }
  const leia = () => { const f = P.f || W.tuba; siin = []; if (!f) return; for (const g of uued) { const { x, y, z } = g.position; if (!x && !z) continue; const [X, Z] = W.linna(f, x, z); siin.push([X, f.y + y, Z]); } uued = []; };
  function keha(id) { // the player goes on as somebody else, the one he was stays with the others
    const e = G.who, vana = G.ALL[e], q = G.ALL[id]; if (!q || q === vana || !G.setWho) return false; if (G.S.alasti) G.alasti(false); G.alasti(false, q); for (const g of [q]) if (g.joob) { g.joob.m.removeFromParent(); g.joob = null; } G.setWho(id); for (const g of [vana, q]) { Object.assign(g, { job: null, own: null, at: false, side: 0, sy: 0, st: '', f: P.f || null, ootel: null, peidus: 0, kinni: 0, nk: null }); g.m.g.scale.setScalar(1); } vana.p.copy(P.p); vana.v.set(0, 0, 0); vana.face = P.face; vana.uus = 1; if (!G.S.ylemEnne) G.S.ylemEnne = e; menyy(); return true;
  }
  const menyy = () => { try { localStorage.setItem('shitbox.who', G.S.ylemEnne || G.who); } catch { } };
  function tagasi() { const e = G.S.ylemEnne; if (!e) return; if (G.who == 'vargas' && e != 'vargas') { keha(e); G.toast(`Oled jälle ${NIMI[e]}`); G.hiljem(1.5, () => G.S.lugu || G.say(G.ALL.vargas, 'mul on üks jalg külm', 3)); } delete G.S.ylemEnne; menyy(); }
  G.varu.ylemiste = { keha, tagasi, kraanid: () => siin };
  return {
    id: 'ylemiste', fresh: () => ({ parim: 0, vesi: 0, pyksid: 0, saagid: [] }), seesKa: 1, start() { kuula(); eel = null; }, cont() { kuula(); eel = null; G.hiljem(.4, leia); }, sisse() { leia(); }, valja() { siin = []; },
    tick() { kuula(); const s = S(), k = G.kell; if (eel !== null && k < eel - .5 && s.vesi == 1 && !G.S.lugu) { s.vesi = 2; G.hiljem(2, () => G.toast(uus('naaber', NAABER))); } eel = k; if (G.S.ylemEnne && !G.S.lugu && !G.siire && !P.sc && !P.car) tagasi(); },
    opts(l) { if (S().vesi != 2 || !P.f || P.sc || G.S.lugu || P.drink) return; if (siin.some(([x, y, z]) => Math.hypot(P.p.x - x, P.p.z - z) < 1.35 && Math.abs(P.p.y - y) < 1)) l.push(G.op('kraanivesi', 'Joo kraanist vett', () => { G.fx('gulp'); G.S.drunk = Math.min(100, (G.S.drunk || 0) + 2); G.add(15, 'jõid tuttavat vett'); G.hiljem(1, () => G.say(P, G.who == 'vargas' ? uus('ise', ISE) : uus('maitse', MAITSE), 3)); })); }
  };
});
