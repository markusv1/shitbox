// The big shine of the giant Laudur bottle behind the hangar of Laudur Airways at the airport: a golden beam up to the sky, a slow glittering star over the roof and glitter round the bottle, so it is found from the runway, the town and the air. Only within 1 km, weaker again from 200 m on, and never again once it has been flown (S.lennukid.leitud).
// Seen past the end of the near camera (1400 m): the shaders hold the depth inside. The star breathes slowly, never flashes. G.varu.pudelisara = { get k() } how strong it is now, 0..1
Osa(G => {
  const { T, P, clamp, scene } = G, H = Math.hypot, KAUGUS = 1000, uT = { value: 0 }, uK = { value: 0 }, uL = { value: 1 }; let g = null, k = 0;
  const M = (vs, fs, u) => new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { uT, uK, uL, ...u }, vertexShader: 'uniform float uT; uniform float uK; uniform float uL; varying vec2 vU; varying float vA;\n#define KINNI gl_Position.z = min(gl_Position.z, gl_Position.w * .99999);\nvoid main(){ ' + vs + ' KINNI }', fragmentShader: 'uniform float uT; uniform float uK; uniform float uL; varying vec2 vU; varying float vA; void main(){ ' + fs + ' }' });
  function loo() {
    g = new T.Group(); const lisa = (o, r) => { o.frustumCulled = false; o.renderOrder = r; o.raycast = () => {}; g.add(o); };
    // the beam turns to the eye round its own axis and never gets thinner than a few pixels
    lisa(new T.Mesh(new T.PlaneGeometry(2, 1).translate(0, .5, 0), M('vU = vec2(position.x, position.y); vec4 a = modelMatrix * vec4(0., 0., 0., 1.); vec2 d = normalize(cameraPosition.xz - a.xz + vec2(.001)); float l = max(8., uL * .02); a.xyz += vec3(d.y * position.x * l, position.y * max(700., uL * .22), -d.x * position.x * l); vA = 1.; gl_Position = projectionMatrix * viewMatrix * a;',
      'float x = abs(vU.x), a = pow(1. - x, 1.6) * .75 * (1. - vU.y) * smoothstep(0., .01, vU.y); a *= .88 + .12 * sin(vU.y * 40. - uT * 2.); gl_FragColor = vec4(mix(vec3(1., .72, .12), vec3(1., .98, .8), pow(1. - x, 3.)), a * uK);')), 20);
    // the star: long rays that turn slowly, always big in the picture
    lisa(new T.Mesh(new T.PlaneGeometry(2, 2), M('vU = position.xy; vec4 a = viewMatrix * modelMatrix * vec4(0., clamp(uL * .22, 24., 44.), 0., 1.); a.xy += position.xy * clamp(uL * .6, 16., max(34., uL * .22)) * (1. + .1 * sin(uT * 2.2)); vA = smoothstep(10., 90., uL) * .4 + .6; gl_Position = projectionMatrix * a;',
      'float r = length(vU), n = atan(vU.y, vU.x), f = max(0., 1. - r); vec2 q = abs(vU); float s = f * f * (.03 / (q.x + .03) + .03 / (q.y + .03)); float c = .5 + .5 * cos(n * 6. + uT * .5), e = .5 + .5 * cos(n * 10. - uT * .35); float v = s * 1.1 + f * f * (pow(c, 14.) + pow(e, 18.)) * .55 + exp(-r * r * 60.) + f * f * f * .4; v = clamp(v, 0., 1.); gl_FragColor = vec4(mix(vec3(1., .74, .1), vec3(1., 1., .92), v * v), v * uK * vA);')), 22);
    const p = [], f = []; for (let i = 0; i < 90; i++) { const a = i * 2.4, r = 4 + (i * 7 % 23); p.push(Math.cos(a) * r, (i * 13 % 47) + 1, Math.sin(a) * r); f.push(i * 1.7 % 6.28); } const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(p, 3)); q.setAttribute('aF', new T.Float32BufferAttribute(f, 1));
    const pm = M('vec3 o = position; o.y = mod(o.y + uT * 1.5, 48.); vA = pow(.5 + .5 * sin(uT * 2.4 + aF), 3.) * smoothstep(0., 5., o.y) * smoothstep(48., 38., o.y); vU = vec2(0.); vec4 a = modelViewMatrix * vec4(o, 1.); gl_Position = projectionMatrix * a; gl_PointSize = clamp(1500. / max(1., -a.z), 5., 38.);',
      'vec2 q = abs(gl_PointCoord * 2. - 1.); float r = length(q), v = max(0., 1. - r) * (.09 / (q.x + .05) + .09 / (q.y + .05)); v = clamp(v, 0., 1.); gl_FragColor = vec4(mix(vec3(1., .8, .2), vec3(1.), v), v * vA * uK);'); pm.vertexShader = 'attribute float aF; ' + pm.vertexShader; lisa(new T.Points(q, pm), 21);
    scene.add(g);
  }
  G.varu.pudelisara = { get k() { return k; } };
  return {
    id: 'pudelisara', start() { k = 0; }, cont() { k = 0; },
    tick(dt) {
      const L = G.varu.lennukid; if (!L) return; const c = L.auto('laudurlennuk'), K = L.KODU.laudurlennuk, x = c ? c.p.x : K[0], z = c ? c.p.z : K[1], C = G.cam.position, d = H(x - C.x, z - C.z);
      const on = !G.W.ilm && !G.S.lennukid?.leitud /* once flown it is on the phone, nobody looks for it any more */ && d < KAUGUS && !(c && (c.lend || c.tuleb || (P.car && G.car === c))); k = clamp(k + (on ? dt : -dt) * .8, 0, 1); if (k <= 0) { if (g) g.visible = false; return; }
      if (!g) loo(); g.visible = true; g.position.set(x, G.W.puudub(x, z) ? G.varu.ohust?.maa(x, z) || 0 : c ? c.p.y : G.W.ground(x, z), z); uT.value = (uT.value + dt) % 7540; uK.value = k * clamp((KAUGUS - d) / 200, 0, 1) * clamp((d - 25) / 175, 0, 1); uL.value = H(d, C.y - g.position.y);
    }
  };
});
