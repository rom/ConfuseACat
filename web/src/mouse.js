/** A scanned rodent brought to life in the vertex shader, wearing real shell fur. */
import * as THREE from 'three';
import { parts } from './assets.js';
import { rand, TAU } from './util.js';

const LEN = 0.14834, SHELLS = 14;
// q = position in body lengths: nose at z=.5, tail tip at z=-.5, belly y≈.03, back y≈.22
const DEFORM = `
uniform float uRun,uPh,uTurn,uYaw,uPitch,uSniff,uT,uUp;
vec3 rot(vec3 p,vec3 c,float yaw,float pit){ p-=c; float s=sin(pit),k=cos(pit); p.yz=mat2(k,s,-s,k)*p.yz; s=sin(yaw); k=cos(yaw); p.xz=mat2(k,-s,s,k)*p.xz; return p+c; }
vec3 alive(vec3 q){
  float foot=smoothstep(.075,.015,q.y)*smoothstep(-.02,.02,q.z), hind=step(q.z,.19), side=sign(q.x);
  float a=uPh+(hind>.5?3.3:0.)+side*.55; q.z+=foot*uRun*.075*sin(a); q.y+=foot*uRun*.045*max(0.,cos(a));
  float body=smoothstep(-.06,.05,q.z); float g=sin(uPh);
  q.y+=body*(1.-foot)*uRun*(.022*sin(uPh*1.+1.)+.05*g*(q.z-.22)); q.z+=uRun*.02*g*(q.z-.2)*(1.-foot);
  float br=1.+.018*sin(uT*7.)*(1.-uRun); q.xy=mix(q.xy,vec2(q.x*br,.11+(q.y-.11)*br),smoothstep(.3,.15,abs(q.z-.17))*(1.-foot));
  float up=uUp*smoothstep(.02,.3,q.z); q=mix(q,rot(q,vec3(0.,.06,.08),0.,-1.05),up*step(.0001,uUp)); 
  float h=smoothstep(.27,.40,q.z+uUp*.0); if(uUp<.5) q=mix(q,rot(q,vec3(0.,.12,.30),uYaw,uPitch),h);
  float nose=smoothstep(.45,.5,q.z); q.y+=nose*.006*sin(uT*26.)*uSniff; q.x+=nose*.004*sin(uT*31.)*uSniff;
  float tl=max(0.,-.01-q.z); q.x+=tl*tl*(1.5*sin(uT*1.7+q.z*9.)*(.35+.4*uRun)+uTurn*2.2)+tl*uRun*.12*sin(uPh*.5+q.z*16.); q.y+=tl*uRun*(.10+.10*sin(uPh+q.z*10.));
  q.x+=uTurn*.9*(q.z-.12)*(q.z-.12)*step(0.,q.z);
  return q; }`;

export async function makeMouse(tint = 0xffffff) {
  const [src] = await parts('street_rat'), g0 = src.geometry;
  const u = { uRun: { value: 0 }, uPh: { value: rand(TAU) }, uTurn: { value: 0 }, uYaw: { value: 0 }, uPitch: { value: 0 }, uSniff: { value: 1 }, uT: { value: rand(50) }, uUp: { value: 0 } };
  const patch = (sh, fur) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\n${DEFORM}\n${fur ? 'attribute float aS; varying float vS; varying vec3 vQ; varying vec2 vF;' : ''}`)
      .replace('#include <begin_vertex>', `vec3 q=position/${LEN}; ${fur ? `vS=aS; vQ=q; vF=uv;
        float len=.0165*smoothstep(.0,.06,q.z)*smoothstep(.035,.075,q.y)*(1.-smoothstep(.40,.47,q.z)*.85)*(1.-smoothstep(.165,.195,q.y)*smoothstep(.27,.30,q.z)); q+=normal*len*aS; q+=vec3(0.,-.5,-1.)*len*aS*aS*.9;` : ''} vec3 transformed=alive(q)*${LEN};`);
  };
  const root = new THREE.Group();
  const skin = src.material.clone(); skin.roughness = 1; skin.metalness = 0; skin.metalnessMap = null; skin.color.set(tint); skin.onBeforeCompile = (sh) => patch(sh, false); skin.customProgramCacheKey = () => 'ratskin';
  const body = new THREE.Mesh(g0, skin); body.castShadow = body.receiveShadow = true; body.frustumCulled = false;
  body.customDepthMaterial = new THREE.MeshDepthMaterial(); body.customDepthMaterial.onBeforeCompile = (sh) => patch(sh, false); body.customDepthMaterial.customProgramCacheKey = () => 'ratd';
  const g = new THREE.InstancedBufferGeometry(); g.index = g0.index; for (const k of Object.keys(g0.attributes)) g.setAttribute(k, g0.attributes[k]); g.instanceCount = SHELLS; g.userData.shared = true;
  g.setAttribute('aS', new THREE.InstancedBufferAttribute(new Float32Array(SHELLS).map((_, i) => (i + 1) / SHELLS), 1));
  const fur = skin.clone(); fur.normalMap = null; fur.roughnessMap = null; fur.side = THREE.FrontSide; fur.onBeforeCompile = (sh) => {
    patch(sh, true);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vS; varying vec3 vQ; varying vec2 vF;
      float fh(vec2 p){ p=fract(p*vec2(233.34,851.73)); p+=dot(p,p+23.45); return fract(p.x*p.y); }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
      vec2 f=vF*vec2(820.,820.); f+=vec2(sin(f.y*.21),cos(f.x*.17))*.8; vec2 id=floor(f); vec2 c=fract(f)-.5; c+=(vec2(fh(id+7.),fh(id+3.))-.5)*.5; float r=fh(id); 
      float keep=smoothstep(.0,.06,vQ.z)*smoothstep(.035,.075,vQ.y); if(length(c)>.62*(1.-vS*.85)*(.6+.4*r)||r<vS*.72||keep<.15) discard;
      float lum=dot(diffuseColor.rgb,vec3(.333)); if(lum<.012) discard; diffuseColor.rgb*=mix(.42,1.55,vS)*(.8+.4*fh(id+11.)); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.35,1.12,.85),vS*step(.7,fh(id+19.)));`);
  }; fur.customProgramCacheKey = () => 'ratfur';
  const coat = new THREE.Mesh(g, fur); coat.receiveShadow = true; coat.frustumCulled = false;
  root.add(body, coat); root.u = u; root.len = LEN;
  // Whiskers
  const pts = []; for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const a = new THREE.Vector3(s * 0.022, 0.115 + i * 0.004, 0.45), e = new THREE.Vector3(s * (0.10 + rand(0.03)), 0.085 + i * 0.014, 0.42 + rand(0.05)), m = a.clone().lerp(e, 0.5).add(new THREE.Vector3(0, 0.012, 0.015)); let p = a; for (let k = 1; k <= 6; k++) { const t = k / 6, q = new THREE.Vector3().addScaledVector(a, (1 - t) ** 2).addScaledVector(m, 2 * t * (1 - t)).addScaledVector(e, t * t); pts.push(p.x, p.y, p.z, q.x, q.y, q.z); p = q; } }
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(pts.map((v) => v * LEN), 3));
  const wm = new THREE.LineBasicMaterial({ color: 0xa89c90, transparent: true, opacity: 0.4 }); wm.onBeforeCompile = (sh) => patch(sh, false); wm.customProgramCacheKey = () => 'ratw';
  const wh = new THREE.LineSegments(wg, wm); wh.frustumCulled = false; root.add(wh);
  return root;
}
