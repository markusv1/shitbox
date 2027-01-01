// The picture: everything drawn after the scene (light, shadows, gloss, wet, reflections, textures). See ilus/LEPING.md
// ILUS.pilt.haara(R, level) goes right after each `new WebGLRenderer`. While all six sliders are 0 the old R.render runs and nothing here is allocated.
// One frame: near sun shadow (moving things too), now and then the far shadow and the rain cover (only what stands still), scene into a half-float target with depth, half size AO, composite, bloom chain, light shafts, final.
// Nothing may crawl: shadow maps move in whole texels, the AO pattern is a 4x4 tile that the blur cancels exactly, the textures lie in the world and have mips, grain stands still and is as fine as one step of the screen.
// Alpha of the scene target tells what a pixel is: 1 stands still (gets textures), .625 moving car paint, .5 anything else that moves (textures would swim on it), .25 realistic models (own textures), .92 to .99 stands still and has its own texture and gloss (pinnad.js), .1 leaves and grass (mets.js).
window.ILUS ||= {};
// what a realistic model writes as its class: .262 to .298, how much the sun meets its smooth skin (the picture alone knows only the flat triangles)
window.ILUS.NVALGUS = '\n#if NUM_DIR_LIGHTS > 0\n.262 + .036 * clamp(dot(normal, directionalLights[0].direction), 0., 1.)\n#else\n.25\n#endif\n';
{
  const I = window.ILUS, T = THREE, SEIS = 30, KAUG = 31, KATE = 29, V3 = () => new T.Vector3(), NIMED = ['valgus', 'varjud', 'laige', 'margus', 'peegeldused', 'tekstuurid'];
  const PI = I.pilt = { on: false, haara, seis: () => '', samme: 0, peale: [] /* what is painted over the finished light, with parts of a pixel: fn(R, cam, render, U). Compares its depth with U.tD itself (linnapuud.js) */ };
  const lahti = () => NIMED.some(n => I.s[n] > 0), tase = () => Math.max(0, Math.min(3, (I.kiirus?.tase ?? (I.touch ? 1 : 2)) | 0)), mastaap = () => Math.max(.4, Math.min(1, Math.round((I.kiirus?.mastaap ?? 1) * 20) / 20));

  // ---------- GLSL
  const YHINE = `precision highp float; precision highp sampler2D; precision highp sampler2DShadow; varying vec2 u; uniform vec4 uK, uRida;
float kaugus(float d, vec2 r) { return uRida.w / (d * 2. - 1. - uRida.x * r.x - uRida.y * r.y + uRida.z); }
vec2 kiir(vec2 q) { return (q * 2. - 1.) * uK.xy; }
vec3 koht(sampler2D D, vec2 q) { vec2 r = kiir(q); return vec3(r, -1.) * kaugus(textureLod(D, q, 0.).x, r); }
vec3 normaal(sampler2D D, vec2 q, vec2 e, vec3 p) { vec3 a = koht(D, q + vec2(e.x, 0.)) - p, b = p - koht(D, q - vec2(e.x, 0.)), c = koht(D, q + vec2(0., e.y)) - p, d = p - koht(D, q - vec2(0., e.y)); return normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(d.z) ? c : d)); }
float hele(vec3 c) { return dot(c, vec3(.3, .6, .1)); }
`;
  const TIPP = 'varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }';
  // half size: corner darkness (r), short shadow towards the sun (g), distance for the upsampling (ba)
  const AO = YHINE + `uniform sampler2D tD; uniform vec2 uE, uSuurus; uniform vec3 uPv; uniform float uRaad;
// a half size pixel lies between the full size ones: always read from the middle of one, or the ground gets stripes
vec3 kohtT(vec2 q) { return koht(tD, (floor(q * uSuurus + .01) + .5) / uSuurus); }
void main() { float d = textureLod(tD, u, 0.).x; if (d > .999999) { gl_FragColor = vec4(1.); return; } vec2 uu = (floor(u * uSuurus + .01) + .5) / uSuurus; vec3 p = koht(tD, uu), N = normaal(tD, uu, uE, p); float Z = -p.z; ivec2 g = ivec2(gl_FragCoord.xy) & 3; float m = float((g.x * 4 + g.y * 9 + (g.x ^ g.y) * 2) & 15) / 16.;
float a = 0., w = 0., r = min(uRaad / (Z * uK.y * 2.), .22); vec2 k = vec2(uK.y / uK.x, 1.) * r; p += N * (.006 + Z * .0015);
for (int i = 0; i < NAO; i++) { float f = (float(i) + m + .3) / float(NAO), t = (float(i) + m) * 2.39996; vec3 v = kohtT(uu + vec2(cos(t), sin(t)) * f * k) - p; float l = dot(v, v), c = dot(v, N) / sqrt(l + 1e-4); a += max(0., c - .1) * (1. - smoothstep(.35, 1.3, sqrt(l) / uRaad)); }
float ao = clamp(1. - a / float(NAO) * 2.3, 0., 1.), ko = 1.;
#ifdef KONTAKT
if (dot(N, uPv) > .02 && Z < 40.) { float L = .1 + Z * .02; for (int i = 0; i < 8; i++) { vec3 x = p + uPv * L * (float(i) + .4 + m) / 8.; vec2 q = vec2(x.x / uK.x, x.y / uK.y) / -x.z * .5 + .5; float z = kohtT(q).z - x.z; if (z > .006 + Z * .002 && z < L * .8) { ko = 0.; break; } } ko = mix(ko, 1., smoothstep(25., 40., Z)); }
#endif
float s = clamp(sqrt(Z / 400.), 0., 1.) * 255.; gl_FragColor = vec4(ao, ko, floor(s) / 255., fract(s)); }`;
  const AOHAGU = `precision highp float; uniform sampler2D tA; float zz(vec4 c) { float s = (c.b * 255. + c.a) / 255.; return s * s * 400.; }
void main() { ivec2 g = ivec2(gl_FragCoord.xy), m = textureSize(tA, 0) - 1; vec4 c = texelFetch(tA, g, 0); float Z = zz(c), w = 0.; vec2 s = vec2(0.); for (int y = -2; y < 2; y++) for (int x = -2; x < 2; x++) { vec4 q = texelFetch(tA, clamp(g + ivec2(x, y), ivec2(0), m), 0); float k = max(1e-3, 1. - abs(zz(q) - Z) / (.08 + Z * .05)); s += q.rg * k; w += k; } gl_FragColor = vec4(s / w, c.ba); }`;

  const KOOND = YHINE + `uniform sampler2D tC, tD, tA, tN; uniform sampler2DShadow tS, tF, tU; uniform mat4 uS, uF, uU; uniform mat3 uIV; uniform vec3 uCam, uPaike, uTaevas, uMaa, uSuund, uYles, uAlla, uPvV; uniform vec2 uE, uUdu; uniform vec4 uP; uniform float uAeg, uOo, uSees, uMaaY, uTx, uTxF, kV, kS, kL, kM, kP, kT; uniform vec2 uSuurus;
const float PI = 3.14159;
// the normal of the face this pixel is on: of the two sides the one whose next two depths point straight at this one (depth is a straight line on a plane), so folds and edges do not sparkle
vec3 teravN(vec2 q, vec2 e, float d, vec3 p) { vec2 x = vec2(e.x, 0.), y = vec2(0., e.y); vec4 a = vec4(textureLod(tD, q - x, 0.).x, textureLod(tD, q + x, 0.).x, textureLod(tD, q - x * 2., 0.).x, textureLod(tD, q + x * 2., 0.).x), b = vec4(textureLod(tD, q - y, 0.).x, textureLod(tD, q + y, 0.).x, textureLod(tD, q - y * 2., 0.).x, textureLod(tD, q + y * 2., 0.).x); vec2 h = abs(a.xy * 2. - a.zw - d), v = abs(b.xy * 2. - b.zw - d);
vec2 r; vec3 dx, dy; if (h.x < h.y) { r = kiir(q - x); dx = p - vec3(r, -1.) * kaugus(a.x, r); } else { r = kiir(q + x); dx = vec3(r, -1.) * kaugus(a.y, r) - p; } if (v.x < v.y) { r = kiir(q - y); dy = p - vec3(r, -1.) * kaugus(b.x, r); } else { r = kiir(q + y); dy = vec3(r, -1.) * kaugus(b.y, r) - p; } return normalize(cross(dx, dy)); }
vec3 taevas(vec3 r) { return mix(uAlla, uYles, sqrt(clamp(r.y, 0., 1.))); }
// kiirus: 4 reads for the far map, it is soft already
float vari4(sampler2DShadow s, vec3 g, float t) { return (textureLod(s, g + vec3(-.7, -.3, 0.) * t, 0.) + textureLod(s, g + vec3(.3, -.7, 0.) * t, 0.) + textureLod(s, g + vec3(.7, .3, 0.) * t, 0.) + textureLod(s, g + vec3(-.3, .7, 0.) * t, 0.)) * .25; }
float vari(sampler2DShadow s, vec3 g, float t) { 
#if TASE < 1
return (textureLod(s, g + vec3(-.7, -.3, 0.) * t, 0.) + textureLod(s, g + vec3(.3, -.7, 0.) * t, 0.) + textureLod(s, g + vec3(.7, .3, 0.) * t, 0.) + textureLod(s, g + vec3(-.3, .7, 0.) * t, 0.)) * .25;
#else
float a = 0.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) a += textureLod(s, g + vec3(float(x), float(y), 0.) * t * 1.25, 0.) * float((2 - abs(x)) * (2 - abs(y))); return a / 16.;
#endif
}
float sein(vec2 t) { return textureLod(tN, t, 0.).r; }
// what lies around a mirrored ray: sky, and under the skyline dark houses or trees
vec3 ymbrus(vec3 r, float sees) { vec3 c = taevas(r); float s = .05 + .16 * texture2D(tN, vec2(atan(r.x, r.z) * .32, .37)).r; c = mix(c, mix(uMaa, uAlla, .35) * .42, 1. - smoothstep(s - .03, s + .03, r.y)); return mix(c, (uTaevas + uMaa) * .22, sees); }
bool puhas(float a) { return a > .914 || a < .115 || abs(a - .5) < .005 || abs(a - .625) < .005 || abs(a - .845) < .005 || a > .245 && a < .303; }
void main() {
  vec4 src = texture2D(tC, u); vec3 col = max(src.rgb, 0.); float d = textureLod(tD, u, 0.).x; vec2 r2 = kiir(u); vec3 vr = vec3(r2, -1.), I = normalize(uIV * vr);
  if (d > .999999) {
#ifdef VALG
    // slow high clouds and the glow around the sun; level 4 has its own clouds (uSees < 0 there)
    float sp = max(dot(I, uSuund), 0.); if (uP.w > .5 && I.y > .015) { vec2 q = I.xz / (I.y + .18); float a = texture2D(tN, q * .045 + uAeg * .0006).r, b = texture2D(tN, q * .19 - uAeg * .0011).r, c = smoothstep(.5, .78, a * .72 + b * .34) * smoothstep(.015, .22, I.y); col = mix(col, mix(uAlla, vec3(1.), .25) * (.75 + .35 * b) + uPvV * .22 * pow(sp, 3.), c * .62 * kV); }
    col += uPvV * (pow(sp, 700.) * 5. + pow(sp, 60.) * .28 + pow(sp, 8.) * .1) * kV * (uP.w > .5 ? 1. : .45) * (1. - uSees);
#endif
    gl_FragColor = vec4(col, 1.); return; }
  float Z = kaugus(d, r2);
  if (Z > uUdu.y) { // kiirus: all fog there, nothing of what follows would show: only the haze over it, the same as at the end
#ifdef VALG
    float s = pow(max(dot(I, uSuund), 0.), 6.), f = (1. - exp(-max(length(vr) * Z - 6., 0.) * .0032)) * (1. - uSees) * .5; vec3 c = mix(mix(uAlla, uYles, .12), uAlla * .7 + uPvV * .5, s * (uP.w > .5 ? .7 : .4)); col = mix(col, c, f * kV * .5);
#endif
    gl_FragColor = vec4(min(col, 24.), 1.); return; }
  vec3 p = vr * Z, N = teravN(u, uE, d, p);
  if (src.a > .2 && src.a < .3) { /* melted models are smooth in the light but made of flat triangles: over two centimetres these do not show in the shadows */ vec2 e = uE * clamp(.017 / (Z * uE.y * uK.y * 2.), 1.5, 22.); vec3 a = koht(tD, u - vec2(e.x, 0.)), b = koht(tD, u + vec2(e.x, 0.)), c = koht(tD, u - vec2(0., e.y)), f = koht(tD, u + vec2(0., e.y)); vec4 v = step(abs(vec4(a.z, b.z, c.z, f.z) - p.z), vec4(.045 + Z * .002)); vec3 M = cross(mix(p, b, v.y) - mix(p, a, v.x), mix(p, f, v.w) - mix(p, c, v.z)); if (max(v.x, v.y) * max(v.z, v.w) > .5 && dot(M, M) > 1e-14) N = normalize(M); }
  vec3 wp = uIV * p + uCam, wn = normalize(uIV * N); float kaug = length(p), udu = smoothstep(uUdu.x, uUdu.y, Z), sel = 1. - udu, ndv = clamp(-dot(wn, I), 0., 1.);
  float cl = src.a; if (!puhas(cl)) { /* several samples in a pixel: the edge of two kinds would look like a third one (blades of grass like car paint), so it goes with a neighbour */ ivec2 m = ivec2(gl_FragCoord.xy); float c = cl > .3 ? .92 : .1; for (int i = 0; i < 4; i++) { float a = texelFetch(tC, m + ivec2(i < 2 ? i * 2 - 1 : 0, i > 1 ? i * 2 - 5 : 0), 0).a; if (puhas(a)) { c = a; break; } } cl = c; }
  float seisab = smoothstep(.76, .92, cl), paris = 1. - smoothstep(.3, .45, cl), varv = smoothstep(.56, .6, cl) * (1. - smoothstep(.66, .74, cl)), ule = smoothstep(.72, .92, wn.y), omap = step(.915, cl) * step(cl, .994) /* has its own texture (pinnad.js) */, sile1 = omap * clamp((cl - .92) / .07, 0., 1.) /* and this gloss */, leht = 1. - smoothstep(.12, .2, cl) /* leaves and grass (mets.js) */, helen = 1. - smoothstep(.02, .06, cl) /* shines by itself (eri.js) */, vesi1 = step(abs(cl - .845), .008) * smoothstep(.9, .98, wn.y) /* the lake (eri.js) */; seisab = max(seisab, vesi1);
  // ---- shadows
  float sh = 1., ao = 1., ko = 1., sees = uSees;
#ifdef KATTE
  if (uSees < .5) { vec4 g = uU * vec4(wp + wn * .2, 1.); vec3 q = g.xyz * .5 + .5; float e = max(abs(g.x), abs(g.y)); if (e < 1.) { q.z -= .0012; const vec2 t = vec2(3.2, 1.4) / 512.; /* kiirus: 4 reads, it is blurred anyway */ sees = max(sees, (1. - (textureLod(tU, q + vec3(t, 0.), 0.) + textureLod(tU, q - vec3(t, 0.), 0.) + textureLod(tU, q + vec3(-t.y, t.x, 0.), 0.) + textureLod(tU, q + vec3(t.y, -t.x, 0.), 0.)) * .25) * (1. - smoothstep(.85, 1., e))); } }
#endif
  float ndl = mix(cl > .256 && cl < .304 ? clamp((cl - .262) / .036, 0., 1.) /* the model said it itself (I.NVALGUS) */ : max(dot(wn, uSuund), 0.), .55, leht);
#ifdef VARI
  if (uP.y > .5) { vec3 o = wp + mix(wn, uSuund * 8., leht) * (.02 + Z * .001); vec4 g = uS * vec4(o + mix(wn, uSuund, leht) * uTx * 1.6, 1.); vec3 q = g.xyz * .5 + .5; float e = max(abs(g.x), abs(g.y)), k = smoothstep(.8, .98, e); if (k < 1.) sh = vari(tS, q - vec3(0., 0., .00012), uP.x);
#ifdef KAUGV
    if (k > 0.) { g = uF * vec4(o + mix(wn, uSuund, leht) * uTxF * 1.6, 1.); q = g.xyz * .5 + .5; e = max(abs(g.x), abs(g.y)); sh = mix(sh, e < 1. ? mix(vari4(tF, q - vec3(0., 0., .0004), uP.z), 1., smoothstep(.85, 1., e)) : 1., k); }
#else
    sh = mix(sh, 1., k);
#endif
  }
#endif
#ifdef AOP
  { vec2 q = u * vec2(textureSize(tA, 0)) - .5; ivec2 i = ivec2(floor(q)), m = textureSize(tA, 0) - 1; vec2 f = fract(q), s = vec2(0.); float w = 0.; for (int k = 0; k < 4; k++) { ivec2 o = ivec2(k & 1, k >> 1); vec4 c = texelFetch(tA, clamp(i + o, ivec2(0), m), 0); float z = (c.b * 255. + c.a) / 255.; z = z * z * 400.; float g = (o.x > 0 ? f.x : 1. - f.x) * (o.y > 0 ? f.y : 1. - f.y) * max(1e-3, 1. - abs(z - Z) / (.05 + Z * .04)) + 1e-5; s += c.rg * g; w += g; } s /= w; ao = mix(1., mix(1., s.x * mix(1., s.x, kS * .6), min(1., kS * 1.2)), sel); ao = mix(ao, 1., leht * .5); ko = mix(1., s.y, min(1., kS * 1.2) * sel * (1. - leht)); }
#endif
  if (cl > .256 && cl < .304) sh = min(sh, smoothstep(.0, .2, ndl)); /* the far side of a smooth body is in shadow all over, whatever its triangles say */
  // ---- the light the old material was drawn with, taken off to know its own colour
  vec3 amb = mix(uMaa, uTaevas, wn.y * .5 + .5), L0 = amb + uPaike * ndl; vec3 alb = col / max(L0, vec3(.02)); float al = hele(alb), mx = max(alb.r, max(alb.g, alb.b)), mn = min(alb.r, min(alb.g, alb.b)), sat = (mx - mn) / (mx + 1e-3);
  float roh = smoothstep(1.04, 1.22, alb.g / (max(alb.r, alb.b) + 1e-3)), hall = 1. - smoothstep(.16, .34, sat), lumi = smoothstep(.4, .58, al) * ule * max(hall, smoothstep(.95, 1.05, alb.b / (alb.r + 1e-3)) * (1. - smoothstep(.55, .7, sat))) * (1. - sees), seinas = 1. - smoothstep(.25, .5, abs(wn.y));
  float vesi = smoothstep(.985, .998, wn.y) * smoothstep(1.35, 1.9, alb.b / (alb.r + 1e-3)) * smoothstep(.85, 1., alb.b / (alb.g + 1e-3)) * seisab * (1. - sees) * (1. - omap); vesi = max(vesi, vesi1);
  float klaas = (1. - smoothstep(.02, .075, al)) * seisab * seinas * smoothstep(.75, 1.1, alb.b / (alb.r + 1e-3)) * (1. - roh) * (1. - sees * .9) * (1. - omap);
  vec3 n2 = wn; float mull = 1., kare = 1.;
  float jalg = Z * uE.y * uK.y * 2.; // metres in one pixel
#if defined(TEKS) || defined(MARG)
  // the plane a wall is textured in: its direction in steps of 22.5 degrees, so that nothing slides far from the middle of the map
  vec3 tT = vec3(1., 0., 0.), tB = vec3(0., 0., 1.); vec2 st = wp.xz; bool pind = abs(wn.y) > .72; if (!pind) { float a = floor(atan(wn.x, wn.z) / PI * 8. + .5) / 8. * PI; tT = vec3(cos(a), 0., -sin(a)); tB = vec3(0., 1., 0.); st = vec2(dot(wp.xz, tT.xz), wp.y); }
  // how the texture point moves to the next pixel, from the plane itself, so there are no seams on edges
  vec3 rx = uIV * vec3(uE.x * 2. * uK.x, 0., 0.), ry = uIV * vec3(0., uE.y * 2. * uK.y, 0.); vec3 r0 = uIV * vr; float nr = min(dot(wn, r0), -.04); vec3 px = Z * (rx - r0 * dot(wn, rx) / nr), py = Z * (ry - r0 * dot(wn, ry) / nr); vec2 gx = vec2(dot(px, tT), dot(px, tB)), gy = vec2(dot(py, tT), dot(py, tB));
  #define PROOV(s) textureGrad(tN, st * (s), gx * (s), gy * (s))
  const mat2 PO = mat2(.8, .6, -.6, .8);
  vec4 suur = PROOV(.021), kesk = textureGrad(tN, PO * st * .137, PO * gx * .137, PO * gy * .137);
#endif
#ifdef TEKS
  float kt = kT * seisab * sel * (1. - vesi) * (1. - klaas * .8) * (1. - omap); if (kt > .003) {
    vec4 peen = PROOV(.47); vec2 kal = (peen.gb - .5) * 2.; float tume = 1., samm = max(length(gx), length(gy));
    float tel = smoothstep(1.55, 2.1, alb.r / (alb.g + 1e-3)) * (1. - smoothstep(1.7, 2.3, alb.g / (alb.b + 1e-3))) * seinas * (1. - smoothstep(.35, .5, al)), puu = smoothstep(1.12, 1.4, alb.r / (alb.g + 1e-3)) * smoothstep(1.15, 1.5, alb.g / (alb.b + 1e-3)) * (1. - tel) * (1. - smoothstep(.3, .5, al)) * (1. - uOo * ule * (1. - sees)), asf = hall * ule * (1. - smoothstep(.3, .42, al)), krohv = seinas * (1. - tel) * (1. - puu) * (1. - roh);
    float laik = (suur.r - .5) * 2., laik2 = (kesk.r - .5) * 2., tera = (peen.r - .5) * 2.;
    // everything gets uneven colour and a fine grain
    float viis = 1. - .75 * sees; tume += (laik * .16 + laik2 * .12 + tera * .14) * viis; float kon = .35 * viis;
    // grass: tufts, dry spots
    vec4 lib = textureGrad(tN, PO * st * .61, PO * gx * .61, PO * gy * .61); float lk = roh * (1. - seinas * .75) * (1. - sees); tume += lk * ((lib.g - .5) * 1.5 + (peen.b - .5) * .8 + (lib.r - .5) * .35 + .1); vec3 toon = mix(vec3(1.), vec3(1.14, 1.02, .82), lk * smoothstep(-.6, 1.2, laik + laik2 * .5)); kal = mix(kal, (lib.gb - .5) * 2.6, lk); kon = mix(kon, .6, lk);
    // asphalt: stones, cracks, patches
    float pragu = (1. - smoothstep(.0, .05 + samm * .3, abs(PROOV(.093).a - .02) )) * smoothstep(.35, .75, suur.r + kesk.r * .3) / (1. + samm * 26.); tume += asf * ((lib.g - .5) * 1.0 + (peen.g - .5) * .5 - tera * .08 - pragu * .4 - laik * .08 - laik2 * .06); kon = mix(kon, .5, asf);
    // snow: soft dunes and sparkles
    tume = mix(tume, 1. + laik2 * .1 + tera * .06, lumi); kon = mix(kon, .5, lumi);
    // bricks
    if (tel > .01) { vec2 q = st / vec2(.25, .078); float rida = floor(q.y); q.x += mod(rida, 2.) * .5; vec2 f = fract(q), w = vec2(.045, .12), e = max(samm / vec2(.25, .078), .02), a = smoothstep(vec2(0.), w + e, min(f, 1. - f) + e * .35); float vuuk = 1. - a.x * a.y, k = 1. - smoothstep(.12, .7, samm / .078), kivi = fract(sin(dot(floor(q), vec2(12.99, 78.23))) * 437.58); vec3 mort = vec3(1.25, 1.55, 1.75) * .92; toon = mix(toon, mix(mix(vec3(1.), vec3(1.1, .86, .78) * (.72 + .55 * kivi), .8), mort, vuuk), tel * k); kal = mix(kal, kal * .6 + vec2(sign(.5 - f.x) * (1. - a.x), sign(.5 - f.y) * (1. - a.y)) * -1.1, tel * k); kon = mix(kon, .5, tel); }
    // wood: fibres along the boards (the boards themselves are in the models)
    if (puu > .01) { vec2 k1 = pind ? vec2(.8, .37) : vec2(.13, 1.7); float syy = textureGrad(tN, st * k1, gx * k1, gy * k1).r - .5; vec2 k2 = k1 * 3.7; syy += .5 * (textureGrad(tN, st.xy * k2 + .3, gx * k2, gy * k2).r - .5); tume += puu * syy * (pind ? .55 : 1.15); }
    // plaster: dirt runs down, the foot of the wall is damp
    vec2 sj = vec2(.31, .022); float jooks = textureGrad(tN, st * sj, gx * sj, gy * sj).r; tume += krohv * ((jooks - .5) * .5 + tera * .1) * (1. - sees * .85); tume *= 1. - krohv * (1. - sees) * .3 * (1. - smoothstep(0., 1.1, wp.y - uMaaY + laik2 * .5));
    col *= mix(vec3(1.), max(toon * tume, .12), kt); alb *= mix(1., max(tume, .2), kt); vec3 g3 = tT * kal.x + tB * kal.y; n2 = normalize(wn - g3 * kon * kt * .8); kare = tera; }
#endif
  // ---- wet ground and puddles: only where rain falls
  float lomp = 0., marg = 0.;
#ifdef MARG
  { if (omap > .5 && wn.y > .9) { /* a photographed ground changes its colour from dot to dot: what it is is asked from the mean of the dots around, else the edge of a puddle falls into crumbs */ vec3 k = col; for (int i = 0; i < 12; i++) { float a = float(i) * 2.399963, r = 2. + 1.1 * float(i); k += texelFetch(tC, clamp(ivec2(gl_FragCoord.xy + vec2(cos(a), sin(a)) * r), ivec2(0), textureSize(tC, 0) - 1), 0).rgb; } k /= max(L0, vec3(.02)) * 13.; float mx2 = max(k.r, max(k.g, k.b)), mn2 = min(k.r, min(k.g, k.b)); roh = smoothstep(1.02, 1.16, k.g / (max(k.r, k.b) + 1e-3)); hall = 1. - smoothstep(.16, .34, (mx2 - mn2) / (mx2 + 1e-3)); }
    float lai = kesk.r * .55 + suur.r * .75, maas = ule * smoothstep(.93, .985, wn.y) * (1. - smoothstep(1.6, 2.6, abs(wp.y - uMaaY) - Z * .06)) * seisab * (1. - sees) * (1. - lumi) * (1. - vesi) * sel, h = (1. - .45 * roh) * mix(.45, 1., hall) * (1. - .6 * smoothstep(35., 110., Z)); marg = maas * h * min(1., kM * 1.6); float lavi = mix(.92, .67, kM) + .1 * (1. - hall); lomp = maas * smoothstep(lavi, lavi + .07 + min(jalg * .6, .1), lai) * (1. - roh * .75) * mix(1. - smoothstep(25., 70., Z), 1., hall) * smoothstep(0., .12, kM);
    float pime = mix(1., mix(.7, .5, lomp), marg); col *= mix(1., pime, 1. - .3 * roh); col = mix(col, col * vec3(.86, .93, 1.), marg * .4); n2 = normalize(mix(n2, wn, lomp * .97)); n2 = normalize(n2 + vec3(kesk.g - .5, 0., kesk.b - .5) * .03 * lomp); }
#endif
  if (vesi > .01) { vec2 q = wp.xz; vec4 a = texture2D(tN, q * .16 + uAeg * vec2(.011, .007)), b = texture2D(tN, q.yx * .43 - uAeg * vec2(.017, .012)); n2 = normalize(n2 + vec3(a.g + b.g - 1., 0., a.b + b.b - 1.) * .3 * vesi * max(kP, max(kL, kV))); if (vesi1 > .5) { vec4 c = texture2D(tN, q * 1.31 + uAeg * vec2(.041, -.03)); n2 = normalize(mix(vec3(0., 1., 0.), n2, .55) + vec3(c.g - .5, 0., c.b - .5) * .16 / (1. + Z * .05)); } }
  // ---- new light over the old one
  float n1 = max(dot(n2, uSuund), 0.); vec3 am2 = mix(uMaa, uTaevas, n2.y * .5 + .5); float ks = 1., ka = 1.; vec3 sv = uPaike, av = am2;
#ifdef VALG
  float oma = 1. - .55 * (1. - seisab); sv *= mix(vec3(1.), vec3(1.34, 1.2, 1.0), kV * oma * (1. - lumi * .8)); av *= mix(vec3(1.), vec3(.82, .88, .99), kV * oma * (1. - sees * .8) * (1. - .55 * uOo));
#endif
  float vk = min(1., kS * 1.25), sv1 = mix(1., min(sh, ko), vk), sr = uPaike.g / (uPaike.g + am2.g + 1e-3); av *= 1. - (1. - min(sh, ko)) * kS * .5 * sr * (1. - sees); amb *= 1. - (1. - min(sh, ko)) * kS * .35 * sr; vec3 L1 = av * ao + sv * n1 * sv1 * mix(1., ao, .3); vec3 suhe = L1 / max(L0, vec3(.02)); if (paris > .5) suhe = (leht > .5 ? av * ao + sv * ndl * sv1 : amb * ao + uPaike * ndl * sv1) / max(L0, vec3(.02)); suhe = mix(suhe, vec3(1.), max(helen, .8 * smoothstep(.86, .93, sile1) /* a window shows what it mirrors and the room behind it, no shadow lies on it */)); float hel = smoothstep(1.1, 2.2, hele(col)); col *= mix(vec3(1.), clamp(suhe, 0., 2.5), sel * (1. - hel * .8));
  // ---- mirrors
  float fr = pow(1. - clamp(-dot(n2, I), 0., 1.), 5.); fr = min(fr, mix(.3, 1., max(seisab, varv))); vec3 R = reflect(I, normalize(mix(n2, wn, ule * .85 * (1. - vesi)))); R.y = max(R.y, wn.y > .7 ? .02 : -1.); float pm = 0.; vec3 pt = vec3(1.);
#if defined(PEEG) || defined(MARG) || defined(LAIG)
  float p1 = min(1., max(kP, max(kM * .7 * max(lomp, marg), kL * .8 * max(max(klaas, sile1), max(varv, vesi)))) );
  float liik = 1. - seisab, sile = hall * ule * (1. - lumi) * (1. - smoothstep(.55, .85, al));
  pm = max(lomp * (.2 + .8 * fr), marg * (.02 + .45 * fr) * (1. - lomp)); pm = max(pm, vesi * (.05 + .95 * fr)); pm = max(pm, klaas * (.16 + .8 * fr) * max(kP, kL)); pm = max(pm, varv * (.09 + .8 * fr) * max(kP, kL)); pm = max(pm, sile * seisab * (1. - omap) * (.012 + .3 * fr) * kP * mix(1., 1.7, sees)); pm = max(pm, sile1 * sile1 * (.03 + .6 * fr) * kP); pm *= p1 * sel * (1. - paris);
  if (pm > .004) { vec3 rc = ymbrus(R, sees);
#ifdef SSR
    if (kP > 0. && Z < 60.) { vec3 vR = R * uIV, x = p + N * (.01 + Z * .002); float s = .1 + Z * .02, t = 0., leid = 0.; vec2 y = u; float s0 = s; for (int i = 0; i < NSSR; i++) { t += s; vec3 k = x + vR * t; if (k.z > -.05) break; y = vec2(k.x / uK.x, k.y / uK.y) / -k.z * .5 + .5; if (y.x < 0. || y.x > 1. || y.y < 0. || y.y > 1.) break; float z = koht(tD, y).z - k.z; if (z > 0. && z < s * 1.6 + .7) { leid = 1.; break; } s *= KASV; }
      if (leid > .5) { float a = t - s, b = t; for (int i = 0; i < 5; i++) { float m = (a + b) * .5; vec3 k = x + vR * m; y = vec2(k.x / uK.x, k.y / uK.y) / -k.z * .5 + .5; if (koht(tD, y).z > k.z) b = m; else a = m; } float jaak = koht(tD, y).z - (x + vR * b).z; vec2 f = smoothstep(vec2(0.), vec2(.09, .06), min(y, 1. - y)) * (1. - smoothstep(.3, .9, abs(jaak) / (1. + t * .1))); rc = mix(rc, min(textureLod(tC, y, 0.).rgb, 4.), f.x * f.y * min(1., kP * 1.8) * (1. - smoothstep(40., 60., Z))); } }
#endif
    col = mix(col, rc, clamp(pm, 0., .95)); }
#endif
#ifdef LAIG
  { vec3 H = normalize(uSuund - I); float nh = max(dot(n2, H), 0.), va = sv1 * sh * step(0., ndl) * smoothstep(0., .08, ndl + vesi + lomp), e = mix(38., 420., max(max(lomp, klaas), max(varv, vesi))), jou = mix(.09, 1., max(max(lomp, klaas), max(varv * .8, vesi))) + marg * .3 + .1 * (1. - seisab) + .08 * sees * ule; jou *= 1. - lumi * .8; jou *= 1. - roh * .6 * (1. - marg); if (omap > .5 && lomp < .1) { e = max(mix(6., 260., sile1 * sile1), e * marg); jou = max(mix(.12, .8, sile1), jou * marg); }
    float sf = .04 + .96 * pow(1. - max(dot(H, -I), 0.), 5.); col += uPvV * pow(nh, e) * (e + 8.) * .0055 * jou * sf * 14. * va * kL * sel * (1. - uSees) * (1. - paris);
    // soft sheen of the sky along edges, on everything
    col += (mix(ymbrus(R, sees), am2 * .5, .5)) * (fr * .5 + .035 * hall + .05 * (1. - seisab) * smoothstep(-.1, .8, n2.y)) * kL * ao * sel * (1. - paris) * (1. - roh * .7) * mix(1., .15 + sile1, omap);
    float sade = lumi * smoothstep(.985, 1., fract(sin(dot(floor(wp.xz * 24.), vec2(12.99, 78.23))) * 437.58)) * smoothstep(12., 2., Z); col += sade * uPvV * .9 * kL * sh * pow(max(dot(reflect(I, wn), uSuund), 0.) + .25, 2.); }
#endif
#ifdef VALG
  { float s = pow(max(dot(I, uSuund), 0.), 6.), f = (1. - exp(-max(kaug - 6., 0.) * .0032)) * (1. - sees) * .5; vec3 c = mix(mix(uAlla, uYles, .12), uAlla * .7 + uPvV * .5, s * (uP.w > .5 ? .7 : .4)); col = mix(col, c, f * kV * (1. - udu * .5)); }
#endif
  gl_FragColor = vec4(min(col, 24.), 1.);
}`;

  const ALLA = `precision highp float; varying vec2 u; uniform sampler2D tC; uniform vec2 uE; uniform float uLavi; vec3 v(vec2 o) { vec3 c = textureLod(tC, u + o * uE, 0.).rgb;
#ifdef ESIMENE
float l = max(c.r, max(c.g, c.b)); c *= max(l - uLavi, 0.) / max(l, 1e-3); c /= 1. + max(c.r, max(c.g, c.b)) * .35;
#endif
return c; } void main() { gl_FragColor = vec4((v(vec2(-1.)) + v(vec2(1., -1.)) + v(vec2(-1., 1.)) + v(vec2(1.))) * .25, 1.); }`;
  const YLES = 'precision highp float; varying vec2 u; uniform sampler2D tC; uniform vec2 uE; void main() { vec4 e = uE.xyxy * vec4(1., 1., -1., 0.); gl_FragColor = vec4((texture2D(tC, u).rgb * 4. + (texture2D(tC, u + e.xw).rgb + texture2D(tC, u - e.xw).rgb + texture2D(tC, u + e.wy).rgb + texture2D(tC, u - e.wy).rgb) * 2. + texture2D(tC, u + e.xy).rgb + texture2D(tC, u - e.xy).rgb + texture2D(tC, u + e.zy).rgb + texture2D(tC, u - e.zy).rgb) / 16. * .8, 1.); }';
  const KIIRED = 'precision highp float; varying vec2 u; uniform sampler2D tD; uniform vec2 uPs; uniform float uAs; void main() { vec2 s = (uPs - u) / 24.; float a = 0.; for (int i = 0; i < 24; i++) { vec2 q = u + s * (float(i) + .5), w = (q - uPs) * vec2(uAs, 1.); a += step(.999999, textureLod(tD, clamp(q, 0., 1.), 0.).x) * (1. - float(i) * .018) * exp(-dot(w, w) * 5.); } vec2 w = (u - uPs) * vec2(uAs, 1.); gl_FragColor = vec4(vec3(a / 24. * exp(-dot(w, w) * 1.6)), 1.); }';
  const LOPP = `precision highp float; varying vec2 u; uniform sampler2D tC, tB, tK; uniform vec2 uE; uniform vec3 uPvV; uniform float kV, uTerav, uKiir, uOo, uTxB; float hele(vec3 c) { return dot(c, vec3(.3, .6, .1)); }
vec3 v(vec2 o) { return texture2D(tC, u + o * uE).rgb; }
void main() { vec3 c = v(vec2(0.));
#ifdef TERAV
vec3 a = v(vec2(1., 0.)), b = v(vec2(-1., 0.)), e = v(vec2(0., 1.)), f = v(vec2(0., -1.)), lo = min(c, min(min(a, b), min(e, f))), hi = max(c, max(max(a, b), max(e, f))); c = clamp(c + (c - (a + b + e + f) * .25) * uTerav, lo, hi);
#endif
#ifdef VALG
#ifdef KIIR
c += uPvV * texture2D(tK, u).r * uKiir * kV;
#endif
c += texture2D(tB, u).rgb * kV * mix(.34, .55, uOo);
// a film curve that leaves the middle and the cheerful colours alone: a little more contrast, soft highlights
vec3 x = c * mix(1.04, 1.22, uOo); x = mix(x, x * x * (3. - 2. * min(x, 1.)) , .22 * step(x, vec3(1.))); vec3 y = mix(x, .62 + .4 * (1. - exp(-(x - .62) / .4)), step(vec3(.62), x)); float l = hele(y); y = max(mix(vec3(l), y, 1.1), 0.); c = mix(min(c, 1.), y, kV); vec2 q = u - .5; c *= 1. - .3 * kV * smoothstep(.25, .75, dot(q, q) * 1.5);
#endif
c = clamp(c, 0., 1.); gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
ivec2 g = ivec2(gl_FragCoord.xy) & 7; float n = fract(52.9829189 * fract(dot(vec2(g), vec2(.06711056, .00583715)))); gl_FragColor.rgb += (n - .5) / 255.; }`;

  // ---------- one tileable picture of noise: r height, gb its slope, a distance to the borders of cells (cracks)
  function* myra() { // kiirus: made in bites
    const N = 512, h = new Float32Array(N * N), o = new Uint8Array(N * N * 4); let sx = 1234567; const rn = () => (sx = Math.imul(sx ^ sx >>> 15, 2246822519) + 1013904223 | 0, (sx >>> 8) / 16777216);
    let a = .5; for (let c = 4; c <= 256; c *= 2) { const gx = new Float32Array(c * c), gy = new Float32Array(c * c); for (let i = 0; i < c * c; i++) { const q = rn() * 6.2832; gx[i] = Math.cos(q); gy[i] = Math.sin(q); } const s = N / c, w = new Float32Array(s), v = new Float32Array(s); for (let i = 0; i < s; i++) { const f = v[i] = (i + .5) / s; w[i] = f * f * f * (f * (f * 6 - 15) + 10); }
      for (let y = 0; y < N; y++) { if (y % 64 == 0) yield; const j = y / s | 0, k = y % s, fy = v[k], wy = w[k], r0 = j * c, r1 = (j + 1) % c * c; for (let x = 0; x < N; x++) { const i = x / s | 0, i1 = (i + 1) % c, l = x % s, fx = v[l], wx = w[l], A = gx[r0 + i] * fx + gy[r0 + i] * fy, B = gx[r0 + i1] * (fx - 1) + gy[r0 + i1] * fy, D = gx[r1 + i] * fx + gy[r1 + i] * (fy - 1), E = gx[r1 + i1] * (fx - 1) + gy[r1 + i1] * (fy - 1), p = A + (B - A) * wx, q = D + (E - D) * wx; h[y * N + x] += (p + (q - p) * wy) * a; } } a *= c < 16 ? .62 : .74; }
    const C = 9, px = [], py = []; for (let i = 0; i < C * C; i++) { px.push(rn()); py.push(rn()); } let s2 = 0; for (const v of h) s2 += v * v; const k = 1 / Math.sqrt(s2 / h.length) * .17;
    for (let y = 0; y < N; y++) for (let x = (y % 24 ? 0 : (yield, 0)); x < N; x++) { const q = y * N + x, X = x / N * C + h[q] * .55, Y = y / N * C + h[(q + 7919) % (N * N)] * .55, i = Math.floor(X), j = Math.floor(Y); let d1 = 9, d2 = 9; for (let b = -1; b < 2; b++) for (let e = -1; e < 2; e++) { const n = (j + b + C) % C * C + (i + e + C) % C, dx = i + e + px[n] - X, dy = j + b + py[n] - Y, d = Math.sqrt(dx * dx + dy * dy); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
      const gx = (h[y * N + (x + 1) % N] - h[y * N + (x + N - 1) % N]) * k * 2.2, gy = (h[(y + 1) % N * N + x] - h[(y + N - 1) % N * N + x]) * k * 2.2, u = v => Math.max(0, Math.min(255, Math.round(v * 255))); o[q * 4] = u(.5 + h[q] * k); o[q * 4 + 1] = u(.5 + gx); o[q * 4 + 2] = u(.5 + gy); o[q * 4 + 3] = u(d2 - d1); }
    const t = new T.DataTexture(o, N, N, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
  }

  // ---------- materials for our own passes. They are children of the game's materials (Object.create), so colours, maps and uniforms stay live and the game's own ones are never touched
  let nr = 1e7; const laps = (m, alg, lisa) => { const c = Object.create(m); Object.defineProperty(c, 'id', { value: nr++ }); c._listeners = undefined; Object.assign(c, lisa); if (alg) { c.onBeforeCompile = function (s, R) { m.onBeforeCompile(s, R); alg(s); }; c.customProgramCacheKey = () => alg.voti + m.customProgramCacheKey(); } m.addEventListener('dispose', () => c.dispose()); return c; };
  const alfa = a => { const f = s => { const i = s.fragmentShader.lastIndexOf('}'); s.fragmentShader = s.fragmentShader.slice(0, i) + `\ngl_FragColor.a = ${a};\n}`; }; f.voti = 'ilus' + a + '|'; return f; }, LIIGUB = alfa('.5'), VARV = alfa('.625');
  const tyhi = s => { if (((s.fragmentShader.match(/\bdiscard\b/g) || []).length > (/uAukK/.test(s.fragmentShader) ? 1 : 0))) { s.fragmentShader = '#define ILUSVARI\n' + s.fragmentShader; /* a material may ask whether it only throws a shadow (linnapuud.js) */ return; } s.fragmentShader = 'void main() { gl_FragColor = vec4(1.); }'; }; tyhi.voti = 'ilusV|';
  const lapsed = new WeakMap(), vlapsed = new WeakMap(), algne = T.Material.prototype.onBeforeCompile;
  // for the main pass: a moving thing marks itself in alpha; a see-through one leaves the alpha under it alone
  function pohi(m, liigub, varv) { let q = lapsed.get(m); if (!q) lapsed.set(m, q = {}); if (m.transparent) return m.blending > 2 && m.blending != T.CustomBlending || m.blendSrcAlpha !== null ? m : q.t ||= laps(m, null, { forceSinglePass: true, /* kiirus: glass with two sides is one draw */ blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: m.blending == T.CustomBlending ? m.blendSrc : m.premultipliedAlpha ? T.OneFactor : T.SrcAlphaFactor, blendDst: m.blending == T.CustomBlending ? m.blendDst : m.blending == T.AdditiveBlending ? T.OneFactor : T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor }); if (!liigub || m.userData?.ilus) return m; return varv ? q.v ||= laps(m, VARV) : q.l ||= laps(m, LIIGUB); }
  // for the shadow maps: only the shape
  const lihtsad = {}; function varjuM(m, o) { if (m.userData?.vari) return m.userData.vari; if (m.isShaderMaterial || m.alphaTest > 0) return m; if (m.onBeforeCompile === algne) { const k = (o.isSkinnedMesh ? 1 : 0) + (o.isInstancedMesh ? 2 : 0) + (o.instanceColor ? 4 : 0) + (o.morphTargetInfluences ? 8 : 0); return lihtsad[k] ||= new T.MeshBasicMaterial({ side: T.DoubleSide, fog: false, colorWrite: false }); } let c = vlapsed.get(m); if (!c) vlapsed.set(m, c = laps(m, tyhi, { side: T.DoubleSide, colorWrite: false, polygonOffset: false })); return c; }

  function haara(R, tasand) {
    const W = World, vana = R.render, stseen = W.scene, l4 = tasand == 4, U = {}, mats = new Map(), vars = { w: 0, h: 0 }, qk = new T.Camera(), qs = new T.Scene(), tmp = new T.Vector2(), v1 = V3(), v2 = V3(), v3 = V3(), v4 = V3(), nullis = new T.Color(0); let kaadreid = 0, tr = null, sees = false, algas = false, siht = null, ruut = null, hemi = null, paike = null, kuppel = null, info0 = null, hdr = null, nimek = [], tr0 = null, tase0 = -1;
    PI.U = U; const uus = (n, v) => U[n] = { value: v }; for (const n of ['tC', 'tD', 'tA', 'tN', 'tS', 'tF', 'tU', 'tB', 'tK']) uus(n, null); for (const n of ['uS', 'uF', 'uU']) uus(n, new T.Matrix4()); uus('uIV', new T.Matrix3()); for (const n of ['uCam', 'uPv', 'uSuund']) uus(n, V3()); for (const n of ['uPaike', 'uTaevas', 'uMaa', 'uYles', 'uAlla', 'uPvV']) uus(n, V3()); for (const n of ['uE', 'uUdu', 'uPs', 'uSuurus']) uus(n, new T.Vector2()); for (const n of ['uK', 'uRida', 'uP']) uus(n, new T.Vector4()); for (const n of ['uAeg', 'uOo', 'uSees', 'uMaaY', 'uTx', 'uTxF', 'kV', 'kS', 'kL', 'kM', 'kP', 'kT', 'uRaad', 'uLavi', 'uTerav', 'uKiir', 'uAs', 'uTxB']) uus(n, 0);
    const mat = (nimi, fs, def = {}, lisa = {}) => { const k = nimi + JSON.stringify(def); let m = mats.get(k); if (!m) mats.set(k, m = new T.ShaderMaterial({ uniforms: U, vertexShader: TIPP, fragmentShader: fs, name: 'ilus ' + nimi, defines: def, depthTest: false, depthWrite: false, fog: false, toneMapped: false, ...lisa })); return m; };
    // kiirus: a pass whose shader is still being made is drawn with its last ready one, so moving a slider does not freeze the picture
    const viimane = {}, tegemisel = new Map(), valmisM = new WeakSet(); const tee = m => { if (valmisM.has(m)) return true; let s = tegemisel.get(m); if (!s) { ruut.material = m; const g = R.getRenderTarget(); if (/lopp/.test(m.name)) R.setRenderTarget(siht); else R.setRenderTarget(tr.ko); s = R.compile(qs, qk); R.setRenderTarget(g); tegemisel.set(m, s); } if (I.kiirus?.valmis && !I.kiirus.valmis(s, R)) return false; tegemisel.delete(m); valmisM.add(m); return true; };
    const vali = (nimi, fs, def, lisa) => { const m = mat(nimi, fs, def, lisa); if (tee(m)) return viimane[nimi] = m; return viimane[nimi] || m; };
    const pane = (m, sihtRt) => { ruut.material = m; m.uniformsNeedUpdate = true; R.setRenderTarget(sihtRt); vana.call(R, qs, qk); };
    const rt = (w, h, o = {}) => new T.WebGLRenderTarget(Math.max(1, w | 0), Math.max(1, h | 0), { type: hdr, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter, generateMipmaps: false, ...o });
    const kaart = n => { const d = new T.DepthTexture(n, n, T.UnsignedIntType); d.compareFunction = T.LessEqualCompare; d.minFilter = d.magFilter = T.LinearFilter; const t = new T.WebGLRenderTarget(n, n, { format: T.RedFormat, depthTexture: d, depthBuffer: true }); { const g = R.getRenderTarget(); R.setRenderTarget(t); R.clear(); R.setRenderTarget(g); } /* kiirus: may be read before anything is drawn in it */ return { t, n, k: new T.OrthographicCamera(-1, 1, 1, -1, 1, 300), c: V3(), s: V3(), aeg: -1e9 }; };
    const vabasta = o => { if (!o) return; for (const t of Object.values(o)) { const l = Array.isArray(t) ? t : [t]; for (const q of l) { const r = q?.t || q; if (r?.isRenderTarget) { r.depthTexture?.dispose(); r.dispose(); } } } };

    function kinni() { // everything back to nothing
      kogus?.kinni(); kogus = null; vabasta(tr); vabasta(tr0); tr = tr0 = null; vars.w = 0; for (const m of mats.values()) m.dispose(); mats.clear(); for (const n in viimane) delete viimane[n]; tegemisel.clear(); soeV = ''; soeOk = false; soeJ = myraG = null; otsus = null; U.tN.value?.dispose(); for (const n of ['tC', 'tD', 'tA', 'tN', 'tS', 'tF', 'tU', 'tB', 'tK']) U[n].value = null; ruut?.geometry.dispose(); if (ruut) qs.remove(ruut); ruut = null; stseen.traverse(o => { o.layers.disable(SEIS); o.layers.disable(KAUG); o.layers.disable(KATE); delete o.__ilus; delete o.__ilusK; delete o.__ilusL; }); nimek = []; kaadreid = 0; siht = null;
    }
    let myraG = null; const lopuni = g => { let q; do q = g.next(); while (!q.done); myraG = null; return q.value; };
    function moodud() {
      const t = tase(), s = mastaap(); if (!hdr) { const e = R.extensions; hdr = R.capabilities.isWebGL2 && (e.has('EXT_color_buffer_float') || e.has('EXT_color_buffer_half_float')) ? T.HalfFloatType : T.UnsignedByteType; }
      R.getDrawingBufferSize(tmp); if (siht) { tmp.x = siht.width; tmp.y = siht.height; } const w = Math.max(16, Math.round(tmp.x * s)), h = Math.max(16, Math.round(tmp.y * s)), aa = [2, 2, 2, 4][t];
      if (!tr || tr.w != w || tr.h != h || tr.aa != aa) { vabasta(tr); const d = new T.DepthTexture(w, h, T.UnsignedIntType); tr = { w, h, aa, st: rt(w, h, { samples: aa, depthBuffer: true, depthTexture: d }), ko: rt(w, h), ao: null, ah: null, b: [], ki: null }; }
      const ao = I.s.varjud > 0 || variK, val = I.s.valgus > 0; if (ao && !tr.ao) { const q = t ? .5 : .4; tr.ao = rt(w * q, h * q, { type: T.UnsignedByteType, minFilter: T.NearestFilter, magFilter: T.NearestFilter }); tr.ah = tr.ao.clone(); }
      if (val && !tr.b.length) { const n = t ? 5 : 4; for (let i = 0; i < n; i++) tr.b.push(rt(w / (4 << i), h / (4 << i))); } if (val && t && !tr.ki) tr.ki = rt(w / 8, h / 8, { type: T.UnsignedByteType });
      if (tase0 != t) { vabasta(tr0); tr0 = null; tase0 = t; } tr0 ||= {}; if (ao && !tr0.lahi) tr0.lahi = kaart([1024, 1536, 2048, 3072][t]); if (ao && t && !tr0.kaug) tr0.kaug = kaart([0, 1024, 2048, 2048][t]); if ((I.s.margus > 0 || val || I.s.peegeldused > 0 || I.s.laige > 0 || I.s.tekstuurid > 0) && !tr0.kate) tr0.kate = kaart(512);
      if (!ruut) { ruut = new T.Mesh(new T.PlaneGeometry(2, 2)); ruut.frustumCulled = false; qs.add(ruut); } U.tN.value ||= Object.assign(lopuni(myraG || myra()), { anisotropy: Math.min(R.capabilities.getMaxAnisotropy(), [1, 4, 8, 8][t]) }); return t;
    }

    // ---- what is in the scene now: what moves, what throws a shadow
    // one arm that moves means the whole man moves; a door does not make the house move
    const kogu = o => { let r = o; while (r.parent && r.parent !== stseen) r = r.parent; if (r === o || r.__ilusK !== undefined) return; let suur = false, n = 0; r.traverse(c => { n++; if (c.__ilus && c.__ilus.r > 3.2) suur = true; }); Object.defineProperty(r, '__ilusK', { value: suur || n > 400 ? 0 : 1, configurable: true, writable: true }); };
    // a small group standing alone in the scene is a thing (man, car, sheep), not the place: it never gets the textures that lie in the world. As big as a car: 2
    const asi = g => { let R1 = 0, n = 0; const e = g.matrixWorld.elements; g.traverse(c => { if (!c.isMesh || c.isInstancedMesh && !c.count) return; const b = c.geometry; if (!b?.attributes?.position) return; if (!b.boundingSphere) try { b.computeBoundingSphere(); } catch { return; } const q = c.matrixWorld.elements, s = b.boundingSphere, k = Math.hypot(q[0], q[1], q[2]), x = s.center; n++; R1 = Math.max(R1, Math.hypot(q[0] * x.x + q[4] * x.y + q[8] * x.z + q[12] - e[12], q[1] * x.x + q[5] * x.y + q[9] * x.z + q[13] - e[13], q[2] * x.x + q[6] * x.y + q[10] * x.z + q[14] - e[14]) + s.radius * k); }); if (n) Object.defineProperty(g, '__ilusK', { value: R1 < 4.2 && n > 1 ? R1 > 1.75 ? 2 : 1 : 0, configurable: true, writable: true }); };
    PI.kogu = () => kogus?.arv; let kogus = null; /* kiirus: what stands still, melted together for the shadow maps */
    function vaata() {
      if (!l4 && I.s.varjud > 0 && !kogus && I.kiirus?.varjukogu) kogus = I.kiirus.varjukogu(stseen, [SEIS, KAUG, KATE], new T.MeshBasicMaterial({ side: T.DoubleSide, fog: false, colorWrite: false })); kogus?.algus(); nimek.length = 0; let juurN = null; /* kiirus: the group in the scene we are in; __ilusL: something in it has moved */ const n = kaadreid; const kai = (o, liigub) => {
        if (o.parent === stseen) juurN = o;
        if (!o.visible || o === kogus?.juur) return; if (o.isLight && !(o.layers.mask >> SEIS & 1)) { o.layers.enable(SEIS); o.layers.enable(KAUG); o.layers.enable(KATE); } /* kiirus: the shadow passes see the same lights, else three.js takes every material of the scene for changed twice a picture */ if (o.parent === stseen && o.__ilusK === undefined && o.children.length) asi(o); if (o.__ilusK) liigub = o.__ilusK == 2 ? 2 : true; if (o.isMesh || o.isPoints || o.isLine || o.isSprite) { let q = o.__ilus; const m = o.material, e = o.matrixWorld.elements;
          if (!q || q.m !== m || q.g !== o.geometry) { const m1 = Array.isArray(m) ? m[0] : m; let r = 0; if (o.isMesh && o.geometry) { if (!o.geometry.boundingSphere) try { o.geometry.computeBoundingSphere(); } catch { } r = o.geometry.boundingSphere?.radius; if (!(r >= 0)) r = 5; if (o.isInstancedMesh) r = Math.max(r, .4); } const heidab = o.isMesh && m1 && m1.visible !== false && !m1.transparent && m1.depthWrite && m1.colorWrite && m1.side !== T.BackSide && r < 1e5; q = Object.defineProperty(o, '__ilus', { value: { m, g: o.geometry, r, heidab, liigub: !!(q?.liigub || o.isSkinnedMesh || o.isInstancedMesh && o.instanceMatrix.usage == T.DynamicDrawUsage), x: e[12], y: e[13], z: e[14], a: e[0], b: e[2], c: e[5], varv: !!(m1 && (m1.userData?.varv || /auto$|autovarv/.test(l4 && m1.onBeforeCompile !== algne ? m1.customProgramCacheKey() : ''))), kihid: -1 }, configurable: true, writable: true, enumerable: false }).__ilus; }
          if (!q.liigub && (Math.abs(q.x - e[12]) + Math.abs(q.y - e[13]) + Math.abs(q.z - e[14]) + Math.abs(q.a - e[0]) + Math.abs(q.b - e[2]) + Math.abs(q.c - e[5]) > 1e-4)) { if (n > 2) { q.liigub = true; if (juurN) juurN.__ilusL = 1; kogu(o); } q.x = e[12]; q.y = e[13]; q.z = e[14]; q.a = e[0]; q.b = e[2]; q.c = e[5]; }
          const li = q.liigub || liigub, sk = Math.hypot(e[0], e[1], e[2]) || 1, r = q.r * sk; let k = q.heidab ? (r > .1 ? 1 : 0) + (!li && r > .9 ? 2 : 0) + (!li && r > .7 ? 4 : 0) : 0; if (o.layers.mask === 0 || o.userData.varjuta /* its old one throws the shadow (asjad.js) */ || kogus?.on(o, q, q.liigub || juurN?.__ilusK && juurN.__ilusL, k & 1)) k = 0; if (k != q.kihid) { q.kihid = k; k & 1 ? o.layers.enable(SEIS) : o.layers.disable(SEIS); k & 2 ? o.layers.enable(KAUG) : o.layers.disable(KAUG); k & 4 ? o.layers.enable(KATE) : o.layers.disable(KATE); }
          q.li = li; q.va = q.varv || liigub == 2 && !o.isSkinnedMesh && r > 1.1; nimek.push(o); }
        const c = o.children; for (let i = 0; i < c.length; i++) kai(c[i], liigub); }; kai(stseen, false); kogus?.lopp();
    }
    const vahetatud = []; function vaheta(f) { for (const o of nimek) { const m = o.material; let k; if (Array.isArray(m)) { k = m.map(q => f(q, o)); if (k.every((q, i) => q === m[i])) k = m; } else k = f(m, o); if (k && k !== m) { vahetatud.push(o, m); o.material = k; } } }
    const tagasi = () => { for (let i = 0; i < vahetatud.length; i += 2) vahetatud[i].material = vahetatud[i + 1]; vahetatud.length = 0; };

    // ---- a map of depth seen from the sun (or from straight above). The middle moves in whole texels, measured from a near corner of a 64 m net so that the turning sun does not make it crawl
    const YL = new T.Vector3(0, 0, 1), XL = new T.Vector3(1, 0, 0); function kaardista(q, siht3, suund, R1, kiht, U4, sygav = 130) {
      const k = q.k, tx = 2 * R1 / q.n; v4.set(Math.round(siht3.x / 64) * 64, Math.round(siht3.y / 64) * 64, Math.round(siht3.z / 64) * 64); k.up.copy(Math.abs(suund.y) > .98 ? XL : YL); k.position.copy(suund); k.lookAt(0, 0, 0); k.updateMatrixWorld(true); const e = k.matrixWorld.elements, X = v2.set(e[0], e[1], e[2]), Y = v3.set(e[4], e[5], e[6]); v1.subVectors(siht3, v4); const a = Math.round(v1.dot(X) / tx) * tx, b = Math.round(v1.dot(Y) / tx) * tx, c = v1.dot(suund); k.position.copy(v4).addScaledVector(X, a).addScaledVector(Y, b).addScaledVector(suund, c + sygav);
      k.left = k.bottom = -R1; k.right = k.top = R1; k.near = 1; k.far = sygav * 2; k.updateProjectionMatrix(); k.updateMatrixWorld(true); k.layers.set(kiht); const fo = stseen.fog, ac = R.autoClear; stseen.fog = null; R.autoClear = false; vaheta((m, o) => o.__ilus.heidab ? varjuM(m, o) : m); try { R.setRenderTarget(q.t); R.clear(); vana.call(R, stseen, k); } finally { tagasi(); stseen.fog = fo; R.autoClear = ac; } U4.multiplyMatrices(k.projectionMatrix, k.matrixWorldInverse); q.c.copy(siht3); q.s.copy(suund);
    }

    function valgused() { // the light of the level right now, in the units of the finished colour
      const set = (v, c, k) => v.set(c.r, c.g, c.b).multiplyScalar(k); if (l4) { const q = W.U; set(U.uPaike.value, q.uPaike.value, 1); set(U.uTaevas.value, q.uTaevas.value, 1); set(U.uMaa.value, q.uMaa.value, 1); U.uSuund.value.copy(q.uSuund.value).normalize(); set(U.uYles.value, W.TAE.uYles.value, 1); set(U.uAlla.value, W.TAE.uAlla.value, 1); U.uOo.value = Math.min(1, q.uOo.value); }
      if (!l4 || W.tuba) { if (!hemi?.parent || !paike?.parent) for (const o of stseen.children) { if (o.isHemisphereLight) hemi ??= o; if (o.isDirectionalLight) paike ??= o; if (o.material?.uniforms?.a && o.material.uniforms.b) kuppel = o.material.uniforms; } const P = 1 / Math.PI; if (hemi) { set(U.uTaevas.value, hemi.color, hemi.intensity * P); set(U.uMaa.value, hemi.groundColor, hemi.intensity * P); } if (paike) { set(U.uPaike.value, paike.color, l4 ? 0 : paike.intensity * P); if (!l4) U.uSuund.value.copy(paike.position).sub(paike.target.position).normalize(); } }
      if (!l4) { const f = stseen.fog?.color || nullis; set(U.uYles.value, kuppel ? kuppel.a.value : f, 1); set(U.uAlla.value, kuppel ? kuppel.b.value : f, 1); const l = hele3(U.uAlla.value); U.uOo.value = Math.max(0, Math.min(1, (.42 - l) / .32)); } U.uPvV.value.copy(U.uPaike.value).multiplyScalar(l4 ? 1.1 : 1.35);
      const l = l4 && W.tuba && !W.tuba.valis; U.uSees.value = l ? 1 : 0; const f = stseen.fog; U.uUdu.value.set(f?.near ?? 1e5, f?.far ?? 2e5); return l;
    }
    const hele3 = v => v.x * .3 + v.y * .6 + v.z * .1;

    function alusta(cam) { // from here until lopeta() the game draws into our target
      algas = true; const g = R.getRenderTarget(); siht = g; const t = moodud(); tr.t = t; info0 = { ...R.info.render }; const ac = R.autoClear; R.setRenderTarget(tr.st); R.clear(); R.autoClear = ac; return t;
    }
    // kiirus: which shaders the sliders need. Never by place or hour: what is off there is switched by uniforms, so nothing is compiled on the way
    const defid = t => { const s = I.s, def = { TASE: t }, ld = {}, ad = { NAO: [6, 8, 12, 16][t] }; if (t > 0) ad.KONTAKT = 1; if (s.varjud > 0) { def.VARI = 1; def.AOP = 1; if (tr0.kaug) def.KAUGV = 1; } if (tr0.kate) def.KATTE = 1; if (s.valgus) def.VALG = ld.VALG = 1; if (s.laige) def.LAIG = 1; if (s.margus) def.MARG = 1; if (s.tekstuurid) def.TEKS = 1; if (s.peegeldused) { def.PEEG = 1; def.SSR = 1; def.NSSR = [10, 14, 26, 40][t]; def.KASV = ['1.42', '1.28', '1.14', '1.085'][t]; } if (t > 0 || mastaap() < 1) ld.TERAV = 1; return { def, ld, ad }; };
    // kiirus: when the pipeline goes on, the shaders of the whole scene are made beside the old picture. true when all is ready to be shown
    let otsus = null, variK = false, soeV = '', soeL = [], soeA = 0, soeOk = false; const tuledVari = st => { const l = []; st.traverse(o => { if (o.isDirectionalLight && o.castShadow) { o.castShadow = false; l.push(o); } }); return l; };
    let soeJ = null; function* soeTee(st, cam, vari) { // in bites of some 8 ms
      const olgu = [...st.children], g8 = performance.now(); if (!U.tN.value) { const g = myraG = myra(); let a = g8, q; for (;;) { q = g.next(); if (q.done) break; if (performance.now() - a > 8) { yield; a = performance.now(); } } myraG = null; U.tN.value = Object.assign(q.value, { anisotropy: Math.min(R.capabilities.getMaxAnisotropy(), [1, 4, 8, 8][tase()]) }); yield; }
      moodud(); yield; for (let kord = 0; kord < (vari ? 2 : 1); kord++) for (let i = 0; i < olgu.length;) { const g = R.getRenderTarget(), t = moodud(); vaata(); const sm = vari ? tuledVari(st) : []; try { R.setRenderTarget(kord ? tr0.lahi.t : tr.st); vaheta(kord ? (m, o) => o.__ilus.heidab ? varjuM(m, o) : m : (m, o) => pohi(m, o.__ilus.li, o.__ilus.va)); const a = performance.now(); while (i < olgu.length && performance.now() - a < 8) { const o = olgu[i++]; if (o.parent === st && !o.isLight) soeL.push(R.compile(o, cam, st)); } } finally { tagasi(); for (const o of sm) o.castShadow = true; R.setRenderTarget(g); } yield; }
      if (l4) { const g = R.getRenderTarget(); R.setRenderTarget(tr.st); soeL.push(R.compile(W.taust, cam)); R.setRenderTarget(g); yield; }
      const d = defid(moodud()); vali('koond', KOOND, d.def); yield; vali('lopp', LOPP, d.ld); if (vari) { vali('ao', AO, d.ad); vali('aoh', AOHAGU); } yield; if (I.s.valgus) { vali('alla', ALLA, {}); vali('alla1', ALLA, { ESIMENE: 1 }); vali('yles', YLES, {}, YL_L); }
    }
    function soe(st, cam) {
      const K = I.kiirus, vari = I.s.varjud > 0, v = vari ? 'v' : '-'; if (!K?.valmis || soeOk && v === soeV) return true;
      if (v !== soeV) { soeV = v; soeOk = false; soeL = []; soeJ = soeTee(st, cam, vari); }
      if (soeJ) { let q; do q = soeJ.next(); while (!q.done && K.kohe); if (!q.done) return false; soeJ = null; soeA = performance.now(); if (!K.kohe) return false; }
      soeL = soeL.filter(s => !K.valmis(s, R)); for (const m of tegemisel.keys()) tee(m); if (soeL.length || tegemisel.size) if (performance.now() - soeA < 5000) return false; return soeOk = true;
    }
    const YL_L = { blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, transparent: true };

    function lopeta(st, cam) {
      const t = tr.t, s = I.s, c01 = n => s[n] / 200, sisu = R.info.render, seis = { calls: sisu.calls, tris: sisu.triangles }, ac = R.autoClear, mw = st.matrixWorldAutoUpdate, sm = [], ve = R.shadowMap.enabled; let tuba, suurK = false; kaadreid++; sees = true;
      try {
        if (st.matrixWorldAutoUpdate) st.updateMatrixWorld(); if (!cam.parent && cam.matrixWorldAutoUpdate) cam.updateMatrixWorld(); st.matrixWorldAutoUpdate = false; vaata(); tuba = valgused(); const S = U.uSuund.value, now = performance.now(); U.uAeg.value = now / 1000 % 36000; cam.getWorldPosition(U.uCam.value); const e = cam.matrixWorld.elements, ette = v1.set(-e[8], 0, -e[10]); if (ette.lengthSq() > 0) ette.normalize(); const ex = ette.x, ez = ette.z, C = U.uCam.value;
        for (const n of NIMED) U[{ valgus: 'kV', varjud: 'kS', laige: 'kL', margus: 'kM', peegeldused: 'kP', tekstuurid: 'kT' }[n]].value = c01(n);
        const { def, ld, ad } = defid(t), paikest = hele3(U.uPaike.value) > .012 && !tuba, varjud = variK && !!tr0.lahi && !!tr.ao;
        // our shadow map instead of the old one
        if (varjud) sm.push(...tuledVari(st)); U.uP.value.set(0, 0, 0, l4 ? 0 : 1);
        if (varjud && paikest) { const R1 = [20, 24, 28, 32][t], q = tr0.lahi; v2.set(C.x + ex * R1 * .62, C.y, C.z + ez * R1 * .62);
          // kiirus: one big map in a picture at most, and on a weaker machine the near one only every varjuSamm-th picture
          const f = tr0.kaug, R2 = [0, 95, 120, 150][t], kc = v3.set(C.x + ex * R2 * .4, C.y, C.z + ez * R2 * .4), kaugele = f && (now - f.aeg > [0, 6000, 3000, 2000][t] || f.c.distanceTo(kc) > R2 * .18 || f.s.dot(S) < .99997), vk = q.c.distanceTo(v2);
          if (kaugele && (f.aeg < 0 || vk < R1 * .08 || f.c.distanceTo(kc) > R2 * .4)) { f.aeg = now; suurK = true; kaardista(f, kc.clone(), S, R2, KAUG, U.uF.value, 220); }
          if (!suurK && kaadreid % (I.kiirus?.varjuSamm || 1) == 0 || vk > R1 * .08 || q.s.dot(S) < .9999 || q.aeg < 0) { q.aeg = now; kaardista(q, v2.set(C.x + ex * R1 * .62, C.y, C.z + ez * R1 * .62).clone(), S, R1, SEIS, U.uS.value); } U.uTx.value = 2 * R1 / q.n; U.uP.value.x = 1 / q.n; U.uP.value.y = 1; U.tS.value = q.t.depthTexture;
          if (f) { U.uTxF.value = 2 * R2 / f.n; U.uP.value.z = 1 / f.n; U.tF.value = f.t.depthTexture; } }
        else if (varjud) { U.tS.value = tr0.lahi.t.depthTexture; U.tF.value = tr0.kaug?.t.depthTexture || null; }
        if (tr0.kate) { const f = tr0.kate; U.tU.value = f.t.depthTexture; v2.copy(C); if (!tuba && !(suurK && f.aeg > 0) && (now - f.aeg > 5000 || Math.hypot(f.c.x - C.x, f.c.z - C.z) > 9 || Math.abs(f.c.y - C.y) > 30)) { f.aeg = now; kaardista(f, v2.clone(), new T.Vector3(0, 1, 0), 45, KATE, U.uU.value, 60); } }
        // the scene itself
        R.autoClear = false; vaheta((m, o) => pohi(m, o.__ilus.li, o.__ilus.va)); R.setRenderTarget(tr.st); const enne = { c: sisu.calls, t: sisu.triangles }; try { I.kiirus?.enne?.(R, st, cam); vana.call(R, st, cam); } finally { I.kiirus?.parast?.(); tagasi(); } PI.stseen = { calls: sisu.calls, tris: sisu.triangles }; if (!R.info.autoReset) { seis.calls += sisu.calls - enne.c; seis.tris += sisu.triangles - enne.t; } else { seis.calls = sisu.calls; seis.tris = sisu.triangles; }
        // how to get back from depth to place; the third row is taken whole, level 4 tilts its near plane
        const p = cam.projectionMatrix.elements; U.uK.value.set(1 / p[0], 1 / p[5], 0, 0); U.uRida.value.set(p[2], p[6], p[10], p[14]); U.uIV.value.setFromMatrix4(cam.matrixWorld); U.tC.value = tr.st.texture; U.tD.value = tr.st.depthTexture; U.uE.value.set(1 / tr.w, 1 / tr.h); U.uSuurus.value.set(tr.w, tr.h); U.uMaaY.value = maaY(C);
        if (varjud) { U.uRaad.value = .5 + s.varjud / 200 * .7; v2.copy(S).transformDirection(cam.matrixWorldInverse); if (!paikest) v2.set(0, 0, 0); U.uPv.value.copy(v2); pane(vali('ao', AO, ad), tr.ao); U.tA.value = tr.ao.texture; pane(vali('aoh', AOHAGU), tr.ah); U.tA.value = tr.ah.texture; }
        pane(vali('koond', KOOND, def), tr.ko); if (PI.peale.length) { R.setRenderTarget(tr.ko); for (const f of PI.peale) f(R, cam, vana, U); }
        if (s.valgus) { const b = tr.b; U.uLavi.value = l4 ? .72 - .38 * U.uOo.value : .78 - .1 * U.uOo.value; for (let i = 0; i < b.length; i++) { const a = i ? b[i - 1] : tr.ko; U.tC.value = a.texture; U.uE.value.set((i ? .5 : 1) / a.width, (i ? .5 : 1) / a.height); pane(i ? vali('alla', ALLA, {}) : vali('alla1', ALLA, { ESIMENE: 1 }), b[i]); } for (let i = b.length - 1; i > 0; i--) { U.tC.value = b[i].texture; U.uE.value.set(1 / b[i].width, 1 / b[i].height); pane(vali('yles', YLES, {}, YL_L), b[i - 1]); } U.tB.value = b[0].texture;
          v2.copy(S).transformDirection(cam.matrixWorldInverse); if (tr.ki && paikest && v2.z < -.05 && s.valgus > 60) { const x = v2.x / -v2.z * p[0] * .5 + .5, y = v2.y / -v2.z * p[5] * .5 + .5, aar = Math.max(Math.abs(x - .5), Math.abs(y - .5)), k = Math.max(0, Math.min(1, (1.1 - aar) / .6)) * Math.min(1, -v2.z * 2) * Math.min(1, (s.valgus - 60) / 80); if (k > .001) { U.uPs.value.set(x, y); U.uAs.value = tr.w / tr.h; U.uKiir.value = k * .34; const m = mat('kiired', KIIRED); if (tee(m)) { pane(m, tr.ki); U.tK.value = tr.ki.texture; ld.KIIR = 1; } } } }
        U.tC.value = tr.ko.texture; U.uE.value.set(1 / tr.w, 1 / tr.h); const suum = mastaap(); U.uTerav.value = .22 + (1 - suum) * .9; R.autoClear = false; pane(vali('lopp', LOPP, ld), siht);
      } finally { tagasi(); for (const o of sm) o.castShadow = true; st.matrixWorldAutoUpdate = mw; R.autoClear = ac; R.setRenderTarget(siht); sisu.calls = seis.calls; sisu.triangles = seis.tris; sees = algas = false; }
    }
    const maaY = C => { try { const P = window.game?.P?.p; if (P && Math.abs(P.y - C.y) < 12) return P.y; const y = W.ground?.(C.x, C.z); return Number.isFinite(y) ? y : C.y - 1.7; } catch { return C.y - 1.7; } };

    const tavaline = (st, cam) => { const K = I.kiirus; if (st !== stseen || !K?.enne) return vana.call(R, st, cam); try { K.enne(R, st, cam); return vana.call(R, st, cam); } finally { K.parast(); } };
    R.render = function (st, cam) {
      if (sees || !cam?.isPerspectiveCamera || st !== stseen && !(l4 && st === W.taust)) return vana.call(R, st, cam);
      if (st === stseen) I.kiirus?.kaader?.(R); if (!lahti()) { if (tr) { kinni(); } PI.on = false; algas = false; return tavaline(st, cam); } if (R.getContext().isContextLost()) return; let v = otsus; otsus = null; if (v === null) { try { v = soe(stseen, cam); } catch (e) { console.warn('ilus soe', e); tagasi(); v = true; } if (v) variK = I.s.varjud > 0; } if (st !== stseen) otsus = v || PI.on; if (!v && !PI.on) return tavaline(st, cam); PI.on = true;
      try { if (st !== stseen) { alusta(cam); return vana.call(R, st, cam); } if (!algas) alusta(cam); lopeta(st, cam); } catch (e) { algas = sees = false; if (!PI.viga) console.error('ilus pilt', e); PI.viga = e; R.setRenderTarget(siht); return vana.call(R, st, cam); }
    };
    R.domElement.addEventListener('webglcontextrestored', () => { for (const q of [tr0?.kaug, tr0?.kate]) if (q) q.aeg = -1e9; });
    PI.kinni = kinni; PI.vana = vana; PI.R = R; PI.sihid = () => [tr, tr0]; PI.lapsed = () => mats.size;
  }
}
