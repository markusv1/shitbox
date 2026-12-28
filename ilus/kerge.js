// The light picture: a machine that can not keep up while every graphics slider is at 0 draws fewer points and colours them more simply. A machine that keeps up never notices this file.
// Measured on a computer without a graphics chip: nearly all of the time goes into colouring points, most of it into sharp textures (anisotropy), shadows and smoothed edges; the game's own work is a few ms.
// ILUS.kerge.valik       'ise' (by itself when the frames stay slow), 'sees', 'ei'; sea(v) changes and remembers it
// ILUS.kerge.on          the light picture is on now; mastaap: part of the canvas' width and height
// ILUS.kerge.aa0         asked by the levels before the renderer is made: no smoothed edges, they can not be turned off later
// ILUS.kerge.otsusta(ms, uhtlane, n)  from kiirus.js, a measured window of frames; pane(i, R): a step by hand (tests, where nothing adapts)
window.ILUS ||= {};
{
  const I = window.ILUS, KV = 'shitbox.kerge', TEST = location.hash.startsWith('#test'), touch = matchMedia('(pointer: coarse)').matches, loe = k => { try { return localStorage.getItem(k); } catch { return null; } }, kirjuta = (k, v) => { try { localStorage.setItem(k, v); } catch { } };
  // [sharpness, light picture]
  const READ = { ise: [[1, 0], [.8, 0], [.8, 1], [.65, 1], [.5, 1], [.4, 1]], sees: [[1, 1], [.8, 1], [.65, 1], [.5, 1], [.4, 1]], ei: [[1, 0]] }, koht = (location.pathname.match(/level(\d)|(eesti)/) || [0, 1]).slice(1).find(Boolean) || 1;
  const K = I.kerge = { valik: ['sees', 'ei'].includes(loe(KV)) ? loe(KV) : 'ise', on: false, mastaap: 1, aste: 0, aa0: false }, rida = () => READ[K.valik];
  let R = null, baas = 1, teada = {}; try { teada = JSON.parse(loe(KV + 1)) || {}; } catch { }
  // is there a graphics chip at all: asked before the first picture, only of small computers
  function kiibita() { if (touch || (navigator.hardwareConcurrency || 4) > 4) return false; try { const g = document.createElement('canvas').getContext('webgl2'), e = g.getExtension('WEBGL_debug_renderer_info'), n = String(g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER)); g.getExtension('WEBGL_lose_context')?.loseContext(); return /swiftshader|llvmpipe|software|basic render/i.test(n); } catch { return false; } }
  const algus = () => { const t = teada[K.valik + koht] ?? (K.valik == 'ise' ? teada.ise : 0); return Math.min(rida().length - 1, Math.max(0, Number.isInteger(t) ? t : K.valik == 'ise' && (I.kiirus?.tark || K.tark) ? 4 : 0)); };
  if (!TEST && K.valik == 'ise' && teada.ise === undefined) K.tark = kiibita(); K.aa0 = K.valik == 'sees' || !TEST && !!rida()[algus()][1];

  // the last sum for every point, from light to the numbers of the screen, by three square roots in place of powers: the same colours within a step of 255
  if (K.aa0) THREE.ShaderChunk.colorspace_pars_fragment = THREE.ShaderChunk.colorspace_pars_fragment.replace(/return vec4\( mix\( pow[^;]*;/, 'vec3 a = sqrt(value.rgb), b = sqrt(a), c = sqrt(b); return vec4(max(.585122381 * a + .783140355 * b - .368262736 * c, 0.), value.a);');

  const PILDID = ['map', 'emissiveMap', 'alphaMap', 'normalMap', 'bumpMap', 'lightMap', 'aoMap'], varjud = new Set(), W = () => typeof World == 'undefined' ? null : World;
  // levels 1 to 3 are made of a thousand separate meshes and half of those in sight are smaller than two points of the picture: these are left out, by layers, so the game's own visible stays its own. Some of them looked over in every picture
  let nimekiri = [], jark = 0, uueks = 0; const peidus = new Set(), P = new THREE.Vector3(), Q = new THREE.Vector3(), naita = o => { o.layers.mask = 1; peidus.delete(o); };
  function pisikesed(cam) {
    const n = performance.now(); if (n > uueks) { uueks = n + 2000; jark = 0; nimekiri = []; World.scene.traverse(o => { if (o.isMesh && o.frustumCulled && !o.isInstancedMesh && !o.isSkinnedMesh && (o.layers.mask === 1 || peidus.has(o) || !o.layers.mask && peidus.add(o) /* a copy of a hidden one */)) nimekiri.push(o); }); for (const o of peidus) if (!o.parent) naita(o); }
    Q.setFromMatrixPosition(cam.matrixWorld); const vaike = .003 / K.mastaap; for (let k = Math.min(nimekiri.length, 160); k > 0; k--) { const o = nimekiri[jark = (jark + 1) % nimekiri.length], g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); const v = g.boundingSphere.radius * o.matrixWorld.getMaxScaleOnAxis() / Math.max(P.copy(g.boundingSphere.center).applyMatrix4(o.matrixWorld).distanceTo(Q), .1); if (v < vaike) { if (o.layers.mask === 1) { o.layers.mask = 0; peidus.add(o); } } else if (v > vaike * 1.2 && peidus.has(o)) naita(o); }
  }
  function lylita(on) {
    const w = W(), gl = R.getContext(), cap = R.capabilities, S = new Set(), sea = (t, q) => { const x = R.properties.get(t).__webglTexture, siht = t.isDataArrayTexture ? gl.TEXTURE_2D_ARRAY : gl.TEXTURE_2D; if (!x || t.isCubeTexture) return; R.state.bindTexture(siht, x); gl.texParameterf(siht, 0x84FE, on ? 1 : Math.min(t.anisotropy, cap.getMaxAnisotropy())); if (q) gl.texParameteri(siht, gl.TEXTURE_MIN_FILTER, on ? gl.LINEAR_MIPMAP_NEAREST : gl.LINEAR_MIPMAP_LINEAR); R.state.unbindTexture(); };
    K.max0 ||= cap.getMaxAnisotropy; cap.getMaxAnisotropy = on ? () => 1 : K.max0; w?.kerge?.(on); if (!on) for (const o of peidus) naita(o); if (!w?.scene) return;
    for (const s of [w.scene, w.taust]) s?.traverse(o => { if (o.isLight && o.castShadow) varjud.add(o); for (const m of o.material ? [].concat(o.material) : []) for (const n of PILDID) if (m[n]?.anisotropy > 1) S.add(m[n]); });
    for (const l of varjud) l.castShadow = !on; if (K.max0.call(cap) > 1) { for (const t of S) sea(t); for (const u of w.kihid || []) if (u.value) sea(u.value, 1); }
  }
  function pane(i, r) {
    if (r && r !== R) { R = r; baas = R.getPixelRatio(); } if (!R) return; K.aste = i; const [m, k] = rida()[i], vaba = !I.koik?.(), lyhem = Math.min(innerWidth, innerHeight) * baas; K.mastaap = vaba ? Math.min(1, Math.max(m, 240 / lyhem)) : 1; if (Math.abs(R.getPixelRatio() - baas * K.mastaap) > .001) R.setPixelRatio(baas * K.mastaap); const on = vaba && !!k; if (on !== K.on) { K.on = on; lylita(on); }
  }
  K.pane = pane; K.kaader = r => { if (r && r !== R) pane(algus(), r); }; K.pisikesed = cam => { if (K.on && koht < 4) pisikesed(cam); };
  K.sea = v => { K.valik = v; kirjuta(KV, v); if (v == 'sees' && I.koik?.()) I.seaKoik(0); katse = null; aeglasi = kiireid = 0; pane(algus(), R); I.kiirus?.vaikne?.(500); };
  I.kuula?.(m => { if (m == 'heli') return; if (I.koik() && K.valik == 'sees') { K.valik = 'ise'; kirjuta(KV, 'ise'); } pane(Math.min(K.aste, rida().length - 1), R); }); addEventListener('resize', () => setTimeout(() => pane(K.aste, R), 0));

  // ---------- deciding, as in kiirus.js: a step is on trial until the next window
  let katse = null, proovitud = 0, aeglasi = 0, kiireid = 0, rahu = 0, oota = 0, ooteaeg = 30000;
  const astu = i => { pane(i, R); I.kiirus?.vaikne?.(500); teada[K.valik + koht] = i; if (K.valik == 'ise') teada.ise = i; kirjuta(KV + 1, JSON.stringify(teada)); };
  K.otsusta = (ms, uhtlane, n) => {
    const fps = 1000 / ms, lopp = rida().length - 1, i = K.aste, q = katse; katse = null; if (uhtlane) { aeglasi = kiireid = 0; return; } // an even 30: the machine is held there, or is just quick enough
    if (q?.alla && ms > q.ms * .93) { rahu = n + 60000; if (K.on) { const k = rida().findIndex(a => a[1]); astu(Math.max(k, q.enne)); } return; } // fewer points did not help, it is not the picture that is slow
    if (q && !q.alla && fps < 45) { astu(q.enne); oota = n + ooteaeg; ooteaeg = Math.min(ooteaeg * 2, 6e5); return; }
    if (fps < 38) { kiireid = 0; if (i >= lopp || n < rahu || ++aeglasi < 2 && ms < 60) return; aeglasi = 0; katse = { alla: 1, ms, enne: i }; astu(Math.min(lopp, i + (ms > 130 ? 3 : ms > 60 ? 2 : 1))); return; }
    aeglasi = 0; if (fps < 54 || i < 1) { kiireid = 0; return; } if (++kiireid < 8 || n < oota) return; kiireid = 0; if (rida()[i][1] > rida()[i - 1][1] && proovitud++) return; /* out of the light picture is tried once: the shaders are made again for it */ katse = { ms, enne: i }; astu(i - 1);
  };
  const seis = I.seis; I.seis = () => K.on || K.mastaap < 1 ? `${K.on ? 'kerge pilt, ' : ''}teravus ${Math.round(K.mastaap * 100)}%` : seis?.() || '';
}
