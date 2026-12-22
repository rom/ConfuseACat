import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const texLoader = new THREE.TextureLoader();
const gltf = new GLTFLoader();
const cache = new Map();
let maxAniso = 4;
export const setAnisotropy = (n) => { maxAniso = n; };

const once = (key, fn) => { if (!cache.has(key)) cache.set(key, fn().catch((e) => { cache.delete(key); throw e; })); return cache.get(key); };

export const texture = (url, { srgb = true, repeat = 0 } = {}) => once(`${url}|${repeat}`, async () => {
  const t = await texLoader.loadAsync(url);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = maxAniso;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); }
  return t;
});

export const model = (name) => once(`m:${name}`, async () => (await gltf.loadAsync(`/assets/models/${name}.glb`)).scene);
/** Individual meshes of a model with node transforms baked in, for free placement. */
export const parts = (name) => once(`p:${name}`, async () => {
  const root = await model(name), out = []; root.updateMatrixWorld(true);
  root.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry.clone();
    for (const k of ['position', 'normal']) {
      const a = g.attributes[k], f = new Float32Array(a.count * 3);
      for (let i = 0; i < a.count; i++) { f[i * 3] = a.getX(i); f[i * 3 + 1] = a.getY(i); f[i * 3 + 2] = a.getZ(i); }
      g.setAttribute(k, new THREE.BufferAttribute(f, 3));
    }
    g.applyMatrix4(o.matrixWorld); g.computeBoundingBox();
    const c = g.boundingBox.getCenter(new THREE.Vector3()); g.translate(-c.x, 0, -c.z);
    g.computeBoundingBox(); g.computeBoundingSphere(); g.userData.shared = true;
    out.push({ name: o.name, geometry: g, material: o.material });
  });
  return out;
});

export const catalogue = () => once('catalogue', async () => (await fetch('/assets/creatures/creatures.json')).json());

/** A scanned PBR surface as a ready-made material. */
export async function surface(name, repeat, extra = {}) {
  const base = `/assets/textures/${name}`;
  const [map, normalMap, roughnessMap] = await Promise.all([
    texture(`${base}_diffuse.webp`, { repeat }),
    texture(`${base}_nor_gl.webp`, { srgb: false, repeat }),
    texture(`${base}_rough.webp`, { srgb: false, repeat }),
  ]);
  return new THREE.MeshStandardMaterial({ map, normalMap, roughnessMap, ...extra });
}

/** Drop GPU resources of a finished scene; cached textures stay for reuse. */
export function disposeTree(root) {
  root.traverse((o) => {
    if (o.isInstancedMesh) o.dispose();
    if (o.userData.shared) return;
    if (!o.geometry?.userData.shared) o.geometry?.dispose();
    for (const m of [].concat(o.material || [])) m.dispose();
    o.customDepthMaterial?.dispose();
  });
}

/** Grass tufts with lawn-like shading: normals point up and never flip, so no black blades. */
export const grassParts = (name, tint = 0xffffff, boost = 1.5) => once(`g:${name}:${tint}:${boost}`, async () => {
  const list = (await parts(name)).filter((p) => !/tall|mid_[ab]/.test(p.name)); let mat;
  return list.map((p) => {
    if (!mat) {
      mat = p.material.clone(); mat.normalMap = null; mat.roughnessMap = mat.metalnessMap = null; mat.metalness = 0; mat.roughness = 0.75; mat.transparent = false; mat.alphaTest = 0.35; mat.depthWrite = true; mat.side = THREE.DoubleSide; mat.color.set(tint).multiplyScalar(boost);
      mat.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;'); }; mat.customProgramCacheKey = () => 'grass';
      mat.addEventListener('dispose', () => {});
    }
    const g = p.geometry.clone(), n = g.attributes.normal;
    for (let i = 0; i < n.count; i++) { const x = n.getX(i) * 0.35, y = 0.8, z = n.getZ(i) * 0.35 + 0.35, l = Math.hypot(x, y, z); n.setXYZ(i, x / l, y / l, z / l); }
    g.userData.shared = true; return { name: p.name, geometry: g, material: mat };
  });
});
