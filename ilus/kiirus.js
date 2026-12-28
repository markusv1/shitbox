// Keeps the game quick: measures the frames, finds how sharp the picture may be on this machine and gives the others their budgets.
// ILUS.kiirus.samm(n)        in the loop of every level, n = time of requestAnimationFrame: gives an even dt (s, at most .05) for the game
// ILUS.kiirus.kaader(R)      once a frame, before anything is drawn (a second call in the same frame does nothing)
// ILUS.kiirus.mastaap        .45..1, part of the canvas' width and height the scene is drawn at. Changes in steps of .05, seldom
// ILUS.kiirus.tase           0 weak phone, 1 phone, 2 laptop, 3 strong
// ILUS.kiirus.koorem         0..3, how much must be saved besides the sharpness (the processor is what is slow)
// ILUS.kiirus.kaugus(kind)   [a, b, c]: metres where the 2nd, 3rd model and "nothing" start. Kinds: mees, loom, auto, asi. The same array until something changes, do not write into it
// ILUS.kiirus.aste(kind, d, enne)  0..3, which model at d metres; enne = the one now: 8% more is needed to change back, so nothing flickers on the border
// ILUS.kiirus.vahe(d)        people d metres away move every 1st, 2nd or 4th frame
// ILUS.kiirus.varjuSamm      the shadow map is drawn again every n-th frame; varjuSuurus its side in pixels
// ILUS.kiirus.kolmnurki      triangles all new models together may use in one picture; proove: 0..1, share of the samples of AO and reflections; ruudud: tiles around the player with full detail
// ILUS.kiirus.saast          1, .75, .55, .4: the same thing as koorem as a factor, for budgets of one's own
// ILUS.kiirus.enne(R, st, cam) .. parast()  round the drawing of the main scene, with its target already set: a new thing (a tile, a place, a car) stays unseen for the few pictures it takes to make its shaders and textures, instead of the whole game standing still. sooja(R, st, cam) starts making the shaders of everything in st, valmis(set) tells when they are ready
// ILUS.kiirus.kuula(fn)      fn() when a budget (not mastaap) changed
// In #test nothing adapts (the software renderer is slow and pictures must repeat); ILUS.kiirus.proovi(ms, frames) feeds invented frame times to it.
window.ILUS ||= {};
{
  const I = window.ILUS, KV = 'shitbox.kiirus', TEST = location.hash.startsWith('#test'), VAHIM = .45, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), kuulajad = [];
  const touch = I.touch ?? matchMedia('(pointer: coarse)').matches, tuumi = navigator.hardwareConcurrency || 4, malu = navigator.deviceMemory || 0 /* Safari does not tell */;
  const K = I.kiirus = { mastaap: 1, tase: touch ? 1 : 2, koorem: 0, piir30: false, gpu: 0, varjuSamm: 1, varjuSuurus: 2048, kolmnurki: 4e5, proove: 1, ruudud: 1, lood: [] };

  // ---------- what kind of machine
  let R = null, gl = null, nimi = '', ajaja = null; function tutvu(r) {
    R = r; gl = r.getContext(); try { const e = gl.getExtension('WEBGL_debug_renderer_info'); nimi = String(e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)); } catch { } if (!TEST) try { ajaja = gl.getExtension('EXT_disjoint_timer_query_webgl2'); } catch { }
    const n = nimi, tark = /swiftshader|llvmpipe|software|basic render/i.test(n);
    if (touch) { const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || /Mac/.test(navigator.platform); /* an iPhone tells neither its chip nor its cores: all are taken for A13, the measuring finds the older ones */ const vana = ios ? Math.max(screen.width, screen.height) < 600 : malu && malu <= 3 || tuumi <= 4 || /Adreno \(TM\) [3-5]\d\d|Mali-(T|G5[0-7]|G31)|PowerVR|Apple A(8|9|10|11|12)\b/i.test(n); K.tase = vana ? 0 : /Adreno \(TM\) (7[3-9]|8)\d|Apple M\d/i.test(n) ? 2 : 1; }
    else K.tark = tark; K.tase = tark ? 0 : /RTX|GTX 1[06]|Radeon (RX|Pro)|Apple M\d|Arc/i.test(n) ? 3 : /GeForce|Apple/i.test(n) || tuumi >= 12 ? 3 : tuumi <= 2 || /HD Graphics ([2-5]\d{2,3})?\b(?!.*(Iris|UHD))/i.test(n) && tuumi <= 4 ? 1 : 2;
    eelarve(); algus();
  }

  // ---------- budgets
  const KAUG = { mees: [4.3, 12, 40], loom: [8, 20, 120], auto: [11, 45, 260], asi: [7, 18, 90] }, kaugus = {};
  function eelarve() {
    const t = K.tase, k = K.koorem, q = [.6, .8, 1.15, 1.6][t] * [1, .8, .62, .48][k]; for (const n in KAUG) kaugus[n] = KAUG[n].map((d, i) => i == 2 && n != 'mees' ? d * Math.min(1, .6 + q * .4) : d * q);
    K.saast = [1, .75, .55, .4][k]; K.varjuSamm = [3, 2, 1, 1][t] + k; K.varjuSuurus = [1024, 1536, 2048, 2048][t]; K.kolmnurki = Math.round([12e4, 22e4, 45e4, 9e5][t] * [1, .75, .55, .4][k]); K.proove = [.5, .7, 1, 1][t] * [1, .9, .75, .6][k]; K.ruudud = t > 1 && !k ? 2 : 1; for (const f of kuulajad) try { f(); } catch (e) { console.warn('kiirus', e); }
  }
  K.sunni = t => { K.tase = t; eelarve(); }; // for tests
  K.kuula = f => (kuulajad.push(f), f); K.kaugus = n => kaugus[n] || kaugus.asi; K.vahe = d => d < 14 && K.koorem < 3 ? 1 : d < 40 && !K.koorem ? 1 : d < 40 ? 2 : d < 90 && !K.koorem ? 2 : 4;
  K.aste = (n, d, enne) => { const l = K.kaugus(n); let a = d < l[0] ? 0 : d < l[1] ? 1 : d < l[2] ? 2 : 3; if (enne !== undefined && a < enne && d > l[enne - 1] * .92) a = enne; return a; };

  // ---------- memory of what was found, for this machine, level and strength of the graphics
  const leht = (location.pathname.match(/level(\d)/) || [0, 1])[1], tugevus = () => { let s = 0; for (const n of I.NIMED || []) s += I.s[n]; return Math.round(s / 350); }, voti = () => [leht, tugevus(), innerWidth > innerHeight ? 'l' : 'p', Math.round(Math.max(innerWidth, innerHeight) / 200)].join('.');
  let teada = {}; try { teada = JSON.parse(localStorage.getItem(KV)) || {}; } catch { } let salvV = 0; const salvesta = () => { if (TEST) return; clearTimeout(salvV); salvV = setTimeout(() => { delete teada[voti()]; teada[voti()] = [K.mastaap, K.koorem]; const l = Object.keys(teada); if (l.length > 16) delete teada[l[0]]; try { localStorage.setItem(KV, JSON.stringify(teada)); } catch { } }, 1500); };
  function algus() { // where to begin: what was found last time, else by the number of pixels
    nullist(900); lagi = 1; oota = 0; K.piir30 = false; if (TEST) { K.mastaap = 1; return; } const q = teada[voti()], k0 = K.koorem; if (Array.isArray(q) && q[0] >= VAHIM && q[0] <= 1) { K.mastaap = q[0]; K.koorem = clamp(q[1] | 0, 0, 3); } else { const c = R?.domElement, p = c ? c.width * c.height : 1e6, t = tugevus(); K.mastaap = clamp(Math.round(Math.sqrt([3e5, 65e4, 13e5, 5e6][K.tase] * (t > 2 ? 1 : 1.6) / Math.max(p, 1)) * 20) / 20, .55, 1); K.koorem = 0; } if (k0 !== K.koorem) eelarve();
  }
  let voti0 = ''; function muutus() { const v = voti(); if (v === voti0) return nullist(500); voti0 = v; if (R) algus(); } I.kuula?.(m => { if (m != 'heli') muutus(); }); addEventListener('resize', () => setTimeout(muutus, 300)); for (const e of ['focus', 'pageshow']) addEventListener(e, () => nullist(800)); document.addEventListener('visibilitychange', () => nullist(1200));

  // ---------- measuring. A window is 40 good frames or 1.5 s; loading hitches and tab switches are left out
  const AK = 40, aken = new Float32Array(AK), jrk = new Float32Array(AK); let aeglasi = 0, an = 0, summa = 0, viim = 0, vaikus = 0, lagi = 1, oota = 0; function nullist(ms) { an = 0; summa = 0; vaikus = Math.max(vaikus, performance.now() + ms); }
  function kaadriaeg(d, n) {
    aeglasi = d > 250 ? aeglasi + 1 : 0; const pikk = d > 250 && aeglasi < 5; /* one long picture is a hitch, five in a row is a slow machine */ if (d > 0 && !pikk && d < 3000) I.fps = I.fps ? I.fps + (1000 / Math.max(d, 4) - I.fps) * .04 : 1000 / d; if (n < vaikus || !(d > 2) || pikk || d > 3000) return; aken[an++] = d; summa += d; if (an < AK && (summa < 1500 || an < 12)) return;
    const l = jrk.subarray(0, an); l.set(aken.subarray(0, an)); l.sort(); const med = l[an >> 1]; let s = 0, m = 0; for (const x of l) if (x < med * 2.6) { s += x; m++; } const kesk = s / m, laiali = l[an * .9 | 0] - l[an * .1 | 0]; an = 0; summa = 0; I.fps = 1000 / kesk; I.koik?.() ? otsusta(kesk, laiali, n) : I.kerge?.otsusta(kesk, kapp(kesk, laiali), n);
  }

  // ---------- deciding. katse: a change on trial, its worth is judged by the next window
  let katse = null, head = 0, rahu = 0, ooteaeg = 20000, asjata = 0; const pane = m => { K.mastaap = clamp(Math.round(m * 20) / 20, VAHIM, 1); nullist(350); salvesta(); }, koorma = k => { K.koorem = clamp(k, 0, 3); eelarve(); nullist(500); salvesta(); };
  const kapp = (ms, laiali) => Math.abs(ms - 33.4) < 1.6 && laiali < 5 /* even 30: the phone itself holds it there (low power mode) */, kirja = s => { K.lood.push(s); if (K.lood.length > 30) K.lood.shift(); };
  function otsusta(ms, laiali, n) {
    const fps = 1000 / ms, gpuVaba = K.gpu > 0 && K.gpu < ms * .55;
    if (katse) { const q = katse; katse = null;
      if (q.liik == 'alla' && ms > q.ms * .94) { // smaller did not help
        if (++asjata >= 2 || K.mastaap <= VAHIM) { asjata = 0; pane(q.algne); if (K.koorem < 3) { katse = { liik: 'koorem', ms }; koorma(kapp(ms, laiali) ? 3 : K.koorem + 1); kirja('protsessor ' + K.koorem); return; } rahu = n + 45000; kirja('jääb'); return; }
        q.edasi = q.algne;
      } else if (q.liik == 'alla') asjata = 0;
      else if (q.liik == 'yles' && (fps < 46 && !K.piir30 || ms > q.ms * 1.12)) { lagi = q.enne; pane(q.enne); oota = n + ooteaeg; ooteaeg = Math.min(ooteaeg * 2, 3e5); kirja('tagasi ' + K.mastaap); return; }
      else if (q.liik == 'koorem' && ms > q.ms * .96 && fps < 38) { if (K.koorem < 3) { katse = { liik: 'koorem', ms }; koorma(K.koorem + 1); return; } if (kapp(ms, laiali)) { K.piir30 = true; koorma(0); kirja('30 piir'); return; } koorma(1); rahu = n + 45000; kirja('rahu'); return; }
      else if (q.liik == 'kergem' && (fps < 46 || ms > q.ms * 1.12)) { koorma(q.enne); oota = n + ooteaeg; ooteaeg = Math.min(ooteaeg * 2, 3e5); return; }
      if (fps < 38 && q.edasi) return alla(ms, q.edasi, n);
    }
    if (K.piir30) { if (fps > 38) { K.piir30 = false; rahu = 0; } else if (kapp(ms, laiali)) { if (n > oota) lagi = 1; if (++head >= 6 && K.mastaap < lagi - .01) { head = 0; katse = { liik: 'yles', ms, enne: K.mastaap }; pane(K.mastaap + .05); } return; } else if (fps < 28.5 && K.mastaap > VAHIM) { lagi = K.mastaap - .05; pane(lagi); oota = n + ooteaeg; ooteaeg = Math.min(ooteaeg * 2, 3e5); return; } else return; }
    if (n < rahu) return;
    if (fps < 38) { head = 0; if (gpuVaba || K.mastaap <= VAHIM) { if (K.koorem < 3) { katse = { liik: 'koorem', ms }; koorma(K.koorem + 1); kirja('koorem ' + K.koorem); } else rahu = n + 45000; return; } return alla(ms, K.mastaap, n); }
    if (fps < 53) { head = 0; return; } if (++head < 6) return; head = 0;
    if (n > oota) lagi = 1; if (K.mastaap < lagi - .01 && !(K.gpu > 11.5)) { katse = { liik: 'yles', ms, enne: K.mastaap }; pane(K.mastaap + .05); kirja('üles ' + K.mastaap); } else if (K.koorem && n > oota) { katse = { liik: 'kergem', ms, enne: K.koorem }; koorma(K.koorem - 1); }
  }
  function alla(ms, algne, n) { const m = K.mastaap, uus = clamp(m * clamp(Math.sqrt(22.5 / ms), .72, .94), VAHIM, m - .05); if (m <= VAHIM + .001) { rahu = n + 20000; return; } katse = { liik: 'alla', ms, algne }; lagi = 1; pane(uus); kirja('alla ' + K.mastaap); }

  // ---------- time of the graphics chip where the browser tells it (Chrome on computers): one frame of ten
  let paring = null, lugeja = 0; function mooda() { if (!ajaja) return; try { if (paring) { if (!gl.getQueryParameter(paring, gl.QUERY_RESULT_AVAILABLE)) return; const v = gl.getQueryParameter(paring, gl.QUERY_RESULT) / 1e6; if (!gl.getParameter(ajaja.GPU_DISJOINT_EXT) && v > 0 && v < 200) K.gpu = K.gpu ? K.gpu * .7 + v * .3 : v; gl.deleteQuery(paring); paring = null; }
    if (++lugeja % 10 || gl.isContextLost()) return; const q = gl.createQuery(); gl.beginQuery(ajaja.TIME_ELAPSED_EXT, q); queueMicrotask(() => { try { gl.endQuery(ajaja.TIME_ELAPSED_EXT); paring = q; } catch { ajaja = null; } }); } catch { ajaja = null; } }

  let aeg0 = -1; K.kaader = r => { if (r && r !== R) tutvu(r); if (TEST) return; const n = document.timeline?.currentTime ?? performance.now(); if (n === aeg0) return; aeg0 = n; const p = performance.now(), d = viim ? p - viim : 0; viim = p; if (document.hidden) return; I.kerge?.kaader(r); kaadriaeg(d, p); mooda(); };
  // an even step for the game: the times of requestAnimationFrame jump by a millisecond or two (Safari rounds them), which shows as trembling. The step is a whole number of screen refreshes when it is near one, what is left over is given back little by little, so the clock stays right
  let samm0 = 0, vark = 1000 / 60, vaar = 0, lyh = 0; K.samm = n => { const d = n - samm0; samm0 = n; if (!(d > 0)) return 0; if (d > 50) { vaar = 0; return .05; } const k = Math.max(1, Math.round(d / vark)), t = k * vark, vahe = d - t; if (Math.abs(vahe) > Math.min(2.6, vark * .3)) { if (d > 4 && d < 21 && ++lyh > 12) { vark = d; lyh = 0; } const s = d + vaar; vaar = 0; if (s < 0) { vaar = s; return 0; } return Math.min(.05, s / 1000); } lyh = 0; vark += (d / k - vark) * .04; vaar += vahe; const a = clamp(vaar * .15, -.5, .5); vaar -= a; return Math.min(.05, (t + a) / 1000); };

  // ---------- new things wait for their shaders and pictures. Compiling happens beside the game (KHR_parallel_shader_compile), only asking for the result too early stops it
  const nahtud = new WeakMap(), tuttav = new WeakSet(), ootel = [], peidus = []; let taust = null, tk = 0; const PILDID = ['map', 'emissiveMap', 'normalMap', 'alphaMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'lightMap', 'bumpMap']; K.ootel = ootel; K.lyhike = 0; Object.defineProperty(K, 'kohe', { get: () => TEST && !K.ootaTestis }); // in tests everything at once
 
  // asking a ready program for its uniforms still takes a millisecond or more (where the browser cannot compile aside, all of it): not over 8 ms in one picture
  const tehtud = new WeakSet(); let vA = 0, vS = 0; K.valmis = (s, r) => { if (!R) { if (!r) return true; tutvu(r); } for (const m of s) { const p = R.properties.get(m).currentProgram; if (!p || tehtud.has(p)) { s.delete(m); continue; } if (!p.isReady()) continue; const a = performance.now(); if (a - vA > 12 + vS) { vA = a; vS = 0; } if (vS > 8 && !K.kohe) break; p.getUniforms(); p.getAttributes(); tehtud.add(p); vS += performance.now() - a; s.delete(m); } return !s.size; };
  K.sooja = (r, st, cam) => { if (r !== R) tutvu(r); return r.compile(st, cam); };
  function uus(o, st, cam) { const s = R.compile(o, cam, st), t = new Set(); for (const m of s) for (const n of PILDID) { const p = m[n]; if (p?.image && p.version > 0 && !p.isRenderTargetTexture && R.properties.get(p).__version !== p.version) t.add(p); } if (!K.valmis(s) || t.size) ootel.push({ o, s, t, a: performance.now() }); }
  K.enne = (r, st, cam) => { if (TEST && !K.ootaTestis) return; if (r !== R) tutvu(r); const esmane = !nahtud.has(st); let n = 0; if (esmane) { nahtud.set(st, 1); try { taust = r.compile(st, cam); } catch (e) { console.warn('kiirus', e); } }
    for (const g of st.children) { const e = nahtud.get(g), k = g.children.length; if (e === k) continue; nahtud.set(g, k); if (e === undefined) { for (const c of g.children) tuttav.add(c); if (!esmane && n++ < 8 && !g.isLight) uus(g, st, cam); } else for (const c of g.children) if (!tuttav.has(c)) { tuttav.add(c); if (n++ < 8) uus(c, st, cam); } }
    if (taust && (tk = (tk + 1) % 5) == 0 && K.valmis(taust)) taust = null; /* what is hidden now is made ready little by little */ if (!ootel.length) return; const a = performance.now(), toas = window.World?.tuba?.K?.g; for (let i = ootel.length - 1; i >= 0; i--) { const q = ootel[i]; for (const p of q.t) { if (performance.now() - a > 3) break; q.t.delete(p); try { r.initTexture(p); } catch { } } if (!q.o.parent || K.valmis(q.s) && !q.t.size || a - q.a > 1500) { ootel.splice(i, 1); continue; } if (q.o.visible && q.o !== toas && q.o.parent !== toas) { q.o.visible = false; peidus.push(q.o); K.lyhike++; } } };
  K.parast = () => { for (const o of peidus) o.visible = true; peidus.length = 0; };

  // ---------- shadow of what stands still (levels 1 to 3 have a thousand separate boxes): squares of 24 m melted into one body of bare corners each, drawn only into the shadow maps.
  // algus() .. on(o, q, liigub, sobib) for every visible mesh .. lopp(). on: true when o is in such a body now and need not throw its own shadow. When one of a square moves or goes, the square falls apart at once and is melted again later without it
  K.varjukogu = (st, kihid, mat) => {
    const T = THREE, RUUT = 24, ruudud = new Map(), juur = new T.Group(); juur.name = 'ilusVari'; juur.matrixAutoUpdate = false; st.add(juur); let nr = 0; const v = new T.Vector3();
    function sulata(c) { const l = c.l.filter(q => q.nr === nr); c.muutus = nr; c.l = l; if (l.length < 3) return; let n = 0; for (const { o } of l) n += o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count; const P = new Float32Array(n * 3); let k = 0; for (const { o } of l) { const p = o.geometry.attributes.position, x = o.geometry.index, m = x ? x.count : p.count; for (let i = 0; i < m; i++) { v.fromBufferAttribute(p, x ? x.getX(i) : i).applyMatrix4(o.matrixWorld); P[k++] = v.x; P[k++] = v.y; P[k++] = v.z; } }
      c.g?.dispose(); c.m?.removeFromParent(); c.g = new T.BufferGeometry(); c.g.setAttribute('position', new T.BufferAttribute(P, 3)); c.g.computeBoundingSphere(); c.m = new T.Mesh(c.g, mat); c.m.matrixAutoUpdate = false; c.m.userData.kaugelt = 1; c.m.layers.mask = 0; for (const i of kihid) c.m.layers.enable(i); juur.add(c.m); for (const q of l) q.sees = true; c.arv = l.length; c.valmis = true; }
    const katki = c => { c.valmis = false; c.arv = 0; c.muutus = nr; if (c.m) c.m.visible = false; for (const q of c.l) q.sees = false; };
    return { juur, algus() { nr++; for (const c of ruudud.values()) c.n = 0; },
      on(o, q, liigub, sobib) { let k = q.vk; if (k === null) return false; if (k === undefined) { if (!sobib || liigub || o.isSkinnedMesh || o.isInstancedMesh || o.morphTargetInfluences || !o.geometry?.attributes?.position || Array.isArray(o.material) || o.material.isShaderMaterial || o.material.alphaTest > 0 || o.material.onBeforeCompile !== T.Material.prototype.onBeforeCompile || (o.geometry.drawRange.count < 1e9)) { if (nr > 5) q.vk = null; return false; } const e = o.matrixWorld.elements, i = Math.floor(e[12] / RUUT) + '_' + Math.floor(e[14] / RUUT); let c = ruudud.get(i); if (!c) ruudud.set(i, c = { l: [], valmis: false, muutus: nr, n: 0, arv: 0 }); k = q.vk = { o, c, nr, sees: false }; c.l.push(k); if (!c.valmis) c.muutus = nr; }
        if (liigub || !sobib) { q.vk = null; return false; } k.nr = nr; if (k.sees) k.c.n++; return k.sees && k.c.valmis; },
      lopp() { let tehtud = false; for (const c of ruudud.values()) { if (c.valmis && c.n !== c.arv) { c.l = c.l.filter(q => q.nr === nr); katki(c); } else if (!tehtud && nr - c.muutus > (c.valmis ? 240 : 30) && c.l.length > 2 && (!c.valmis || c.l.length > c.arv + 2)) { sulata(c); tehtud = true; } } }, // one square in a picture
      kinni() { for (const c of ruudud.values()) c.g?.dispose(); ruudud.clear(); juur.removeFromParent(); }, get arv() { let n = 0, m = 0; for (const c of ruudud.values()) if (c.valmis) { n++; m += c.arv; } return [n, m]; } };
  };

  K.vaikne = nullist; let kell2 = 0; K.proovi = (ms, k = 1) => { for (let i = 0; i < k; i++) { const d = typeof ms == 'function' ? ms(K) : ms; kell2 = Math.max(kell2, performance.now()) + d; vaikus = 0; kaadriaeg(d, kell2); } return [K.mastaap, K.koorem, K.piir30]; };
  I.seis = () => I.koik?.() ? `teravus ${Math.round(K.mastaap * 100)}%${K.piir30 ? ', telefon ise hoiab 30 kaadrit (akusääst)' : ''}` : ''; voti0 = voti(); eelarve();
}
