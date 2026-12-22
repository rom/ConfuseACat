/**
 * "Photo meshes": closed 3D bodies rebuilt from a photograph and its inflated
 * depth grid (see tools/assets/build_creatures.py), animated on the GPU.
 * Every body is one unit wide (fish, birds, props) or one unit long (animals
 * seen from above) before scaling.
 */
import * as THREE from 'three';
import { texture, catalogue } from './assets.js';

const geoCache = new Map();

function bodyGeometry(name, m, depthScale, twoSided, byHeight) {
  const key = `${name}|${depthScale}|${twoSided}`;
  if (geoCache.has(key)) return geoCache.get(key);
  const { cols, rows } = m;
  const d = Uint8Array.from(atob(m.depth), (c) => c.charCodeAt(0));
  const W = byHeight ? m.w / m.h : 1, H = byHeight ? 1 : m.h / m.w;
  const at = (r, c) => (r < 0 || c < 0 || r >= rows || c >= cols ? 0 : Math.max(0, d[r * cols + c] - 1) / 254);
  const zs = m.thick * depthScale * W;
  const n = cols * rows, sides = twoSided ? 2 : 1;
  const pos = new Float32Array(n * 3 * sides), nor = new Float32Array(n * 3 * sides), uv = new Float32Array(n * 2 * sides), thick = new Float32Array(n * sides);
  const idx = [];
  const dx = W / (cols - 1), dy = H / (rows - 1), v = new THREE.Vector3();
  for (let s = 0; s < sides; s++) {
    const f = s ? -1 : 1;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const i = s * n + r * cols + c, z = at(r, c);
      pos.set([(c / (cols - 1) - 0.5) * W, (0.5 - r / (rows - 1)) * H, f * z * zs], i * 3);
      uv.set([c / (cols - 1), 1 - r / (rows - 1)], i * 2);
      thick[i] = z;
      // Soften the slope: the photograph already contains most of the shading.
      v.set(-(at(r, c + 1) - at(r, c - 1)) * zs / (2 * dx), (at(r + 1, c) - at(r - 1, c)) * zs / (2 * dy), 1).normalize();
      nor.set([v.x, v.y, v.z * f], i * 3);
    }
    for (let r = 0; r < rows - 1; r++) for (let c = 0; c < cols - 1; c++) {
      const a = r * cols + c;
      if (!(d[a] | d[a + 1] | d[a + cols] | d[a + cols + 1])) continue;
      const q = [a, a + cols, a + 1, a + 1, a + cols, a + cols + 1].map((k) => k + s * n);
      if (s) q.reverse();
      idx.push(...q);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('aThick', new THREE.BufferAttribute(thick, 1));
  g.setIndex(idx);
  g.computeBoundingSphere(); g.boundingSphere.radius *= 1.5;
  geoCache.set(key, g);
  return g;
}

/* Deformation programs. Each edits `p` (position) and `nrm` (normal). */
const GLSL = {
  fish: {
    decl: 'uniform float uPhase,uAmp,uTurn;',
    body: /* glsl */`
      float s = .5 - p.x;
      float env = .04 + s*s*.95;
      float w = uAmp*env*sin(s*5.2 - uPhase) + uTurn*(s-.35)*abs(s-.35)*1.3;
      float dw = -(uAmp*(1.9*s*sin(s*5.2-uPhase) + env*5.2*cos(s*5.2-uPhase)) + uTurn*2.6*abs(s-.35));
      float fin = smoothstep(.42,.02,aThick)*smoothstep(.05,.2,abs(p.y)+s*.12);
      p.z += w + fin*.016*sin(uPhase*1.6 + p.x*16. + p.y*11.);
      float ca = 1./sqrt(1.+dw*dw), sa = dw*ca;
      nrm = vec3(ca*nrm.x - sa*nrm.z, nrm.y, sa*nrm.x + ca*nrm.z);`,
  },
  // Same undulation, seen from above.
  koi: {
    decl: 'uniform float uPhase,uAmp,uTurn;',
    body: /* glsl */`
      float s = .5 - p.x, env = .03 + s*s*.95;
      float fin = smoothstep(.10,.17,abs(p.y))*smoothstep(.55,.35,s);
      p.x -= fin*(.5+.5*sin(uPhase*.45))*(abs(p.y)-.10)*.7;
      float w = uAmp*env*sin(s*5.2 - uPhase) + uTurn*(s-.35)*abs(s-.35)*1.5;
      float dw = -(uAmp*(1.9*s*sin(s*5.2-uPhase) + env*5.2*cos(s*5.2-uPhase)) + uTurn*3.*abs(s-.35));
      p.x -= dw*p.y; p.y += w; p.z += smoothstep(.3,.0,aThick)*.02*sin(uPhase*1.3+p.x*14.);`,
  },
  bird: {
    decl: `uniform vec3 uHead; uniform vec2 uNeck,uNeckDir,uTailP; uniform float uTail,uBreath,uLegY,uTuck,uFluff,uFootX;
      vec3 rotAx(vec3 v, vec3 a, float t){ float c=cos(t),s=sin(t); return v*c + cross(a,v)*s + a*dot(a,v)*(1.-c); }`,
    body: /* glsl */`
      float chest = smoothstep(.15,.9,aThick);
      p.z *= 1. + chest*(uBreath*.05 + uFluff*.22);
      p.y += chest*uBreath*.004*sign(p.y-uLegY);
      if (p.y < uLegY) { float k = uLegY - p.y, m = uTuck*smoothstep(.24,.15,abs(p.x-uFootX))*smoothstep(.5,.2,aThick); p.y = uLegY - k*mix(1.,.18,m); p.x -= k*m*.9; }
      float hw = smoothstep(-.07,.10,dot(p.xy-uNeck,uNeckDir));
      vec3 piv = vec3(uNeck,0.);
      vec3 ax = normalize(vec3(uNeckDir*.55 + vec2(0.,.6),0.));
      vec3 q = p - piv;
      q = rotAx(q, vec3(0.,0.,1.), uHead.y*hw); q = rotAx(q, ax, uHead.x*hw); q = rotAx(q, vec3(1.,0.,0.), uHead.z*hw);
      p = piv + q;
      nrm = rotAx(rotAx(nrm, vec3(0.,0.,1.), uHead.y*hw), ax, uHead.x*hw);
      float tw = smoothstep(.0,.16,uTailP.x - p.x)*step(uLegY-.04,p.y+.12);
      vec3 tp = vec3(uTailP,0.);
      p = tp + rotAx(p-tp, vec3(0.,0.,1.), uTail*tw);`,
  },
  butterfly: {
    decl: 'uniform float uFlap,uLag;',
    body: /* glsl */`
      float ax = max(0., abs(p.x) - .022);
      float a = uFlap + uLag*ax*1.6 - uLag*(p.y)*.35;
      float sx = sign(p.x);
      p.x = sx*(min(abs(p.x),.022) + ax*cos(a));
      p.z += ax*sin(a) + (ax<=0. ? 0.03*(1.-pow(abs(position.x)/.022,2.)) : 0.);
      nrm = vec3(-sx*sin(a), 0., cos(a));`,
  },
  crawler: {
    decl: 'uniform float uPhase,uAmp,uTurn,uSpine;',
    body: /* glsl */`
      float leg = smoothstep(.30,.04,aThick);
      float sd = sign(p.x);
      float tri = sin(p.y*17.)>0. ? 0. : 3.14159;
      float ph = uPhase + tri + (sd>0.?0.:3.14159);
      p.y += leg*uAmp*sin(ph)*.065*smoothstep(.04,.2,abs(p.x));
      p.z += leg*uAmp*max(0.,cos(ph))*.03;
      float s = .5 - p.y;
      p.x += uSpine*uAmp*sin(s*7. - uPhase*.5)*(.02 + s*s*.13) + uTurn*(s-.3)*abs(s-.3)*.9;`,
  },
  prop: {
    decl: 'uniform float uTime,uSway,uSeed;',
    body: /* glsl */`
      float h = p.y+.5; h = h*h*uSway;
      p.x += h*(sin(uTime*.9+uSeed) + .5*sin(uTime*2.1+uSeed*3.+p.y*5.));
      p.z += h*.6*cos(uTime*.7+uSeed*2.);`,
  },
};

export function deform(material, kind, uniforms, extraFragment) {
  const g = GLSL[kind];
  material.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>\nattribute float aThick;\n${g.decl}\nvoid deformBody(inout vec3 p, inout vec3 nrm){${g.body}}`)
      .replace('#include <beginnormal_vertex>', 'vec3 bp = position; vec3 bn = normal; deformBody(bp,bn);\nvec3 objectNormal = bn;')
      .replace('#include <begin_vertex>', material.isMeshDepthMaterial || material.isMeshDistanceMaterial
        ? 'vec3 bp = position; vec3 bn = vec3(0.,0.,1.); deformBody(bp,bn);\nvec3 transformed = bp;'
        : 'vec3 transformed = bp;');
    if (extraFragment) extraFragment(sh);
  };
  material.customProgramCacheKey = () => `${kind}|${extraFragment ? extraFragment.key || 'x' : ''}`;
  return material;
}

/** Derive fine surface relief (feather barbs, scales) from the photo's own luminance. */
function relief(strength) {
  const f = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { float l = dot(diffuseColor.rgb, vec3(.35,.5,.15));
        vec3 sx = dFdx(vViewPosition), sy = dFdy(vViewPosition);
        vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1);
        vec3 gr = sign(det)*(dFdx(l)*r1 + dFdy(l)*r2);
        normal = normalize(abs(det)*normal + gr*length(sx)*${strength.toFixed(3)}); }`);
    f.more?.(sh);
  };
  f.key = `r${strength}`;
  return f;
}

/**
 * Alpha-to-coverage gives feather-fine antialiased cut-out edges. The blend
 * setup keeps the canvas itself opaque so the page never shines through.
 */
export const COVERAGE = {
  alphaToCoverage: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.ZeroFactor,
  blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
};

const DEPTH = { koi: 1.0, fish: 0.62, bird: 1.15, butterfly: 0.0, crawler: 0.75, prop: 0.55 };
const swim = () => ({ uPhase: { value: 0 }, uAmp: { value: 0.05 }, uTurn: { value: 0 } });
const UNIFORMS = {
  koi: swim,
  fish: swim,
  bird: () => ({ uHead: { value: new THREE.Vector3() }, uNeck: { value: new THREE.Vector2() }, uNeckDir: { value: new THREE.Vector2(1, 0) }, uTailP: { value: new THREE.Vector2() }, uTail: { value: 0 }, uBreath: { value: 0 }, uLegY: { value: -1 }, uTuck: { value: 0 }, uFluff: { value: 0 }, uFootX: { value: 0 } }),
  butterfly: () => ({ uFlap: { value: 0.3 }, uLag: { value: 0 } }),
  crawler: () => ({ uPhase: { value: 0 }, uAmp: { value: 0 }, uTurn: { value: 0 }, uSpine: { value: 0 } }),
  prop: () => ({ uTime: { value: 0 }, uSway: { value: 0 }, uSeed: { value: Math.random() * 9 } }),
};

/**
 * @returns {Promise<THREE.Mesh & {u: object, meta: object}>}
 */
export async function photoMesh(name, o = {}) {
  const m = (await catalogue())[name];
  if (!m) throw new Error(`unknown creature ${name}`);
  const map = await texture(`/assets/creatures/${name}.webp`);
  const kind = m.kind, u = UNIFORMS[kind]();
  const flat = kind === 'koi' || kind === 'butterfly' || kind === 'crawler' || o.flat;
  const geo = bodyGeometry(name, m, o.depth ?? DEPTH[kind], !flat, kind === 'crawler');
  const hook = relief(o.relief ?? 0.5); hook.more = o.fragment; hook.key += o.fragment?.key || '';
  const soft = name === 'fly';
  const mat = deform(new THREE.MeshStandardMaterial({
    map, roughness: o.roughness ?? 0.7, metalness: 0, color: o.color ?? 0xffffff,
    side: THREE.DoubleSide,
    alphaTest: soft ? 0.12 : 0.42, transparent: soft, ...(soft ? {} : COVERAGE),
  }), kind, u, hook);
  if (o.glow) { mat.emissive = new THREE.Color(0xffffff); mat.emissiveMap = map; mat.emissiveIntensity = o.glow; }
  const mesh = new THREE.Mesh(geo, mat);
  if (o.shadow) {
    mesh.castShadow = true;
    mesh.customDepthMaterial = deform(new THREE.MeshDepthMaterial({ map, alphaTest: 0.4 }), kind, u);
  }
  mesh.geometry.userData.shared = true;
  mesh.u = u; mesh.meta = m; mesh.aspect = m.h / m.w;
  mesh.frustumCulled = false;
  return mesh;
}
