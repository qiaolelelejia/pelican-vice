import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

function attrKey(geometry) {
  return Object.keys(geometry.attributes).sort().join(',');
}

function bucketKey(mesh, useWorld) {
  const mat = mesh.material;
  const g = mesh.geometry;
  return [
    mat.uuid,
    attrKey(g),
    mesh.castShadow ? 1 : 0,
    mesh.receiveShadow ? 1 : 0,
    mesh.renderOrder || 0,
    useWorld ? 1 : 0,
  ].join('|');
}

function mergeBucket(meshes, parent, useWorld) {
  if (meshes.length < 2) return meshes[0] || null;
  const attrs = Object.keys(meshes[0].geometry.attributes);
  const prepared = [];
  for (const mesh of meshes) {
    const g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
    for (const name of Object.keys(g.attributes)) {
      if (!attrs.includes(name)) g.deleteAttribute(name);
    }
    const m = useWorld ? mesh.matrixWorld : mesh.matrix;
    g.applyMatrix4(m);
    prepared.push(g);
  }
  let merged;
  try {
    merged = mergeGeometries(prepared, false);
  } catch (err) {
    console.warn('Batch merge skipped', err);
    prepared.forEach((g) => g.dispose());
    return null;
  }
  prepared.forEach((g) => g.dispose());
  if (!merged) return null;
  merged.computeBoundingSphere();
  merged.computeBoundingBox();
  const out = new THREE.Mesh(merged, meshes[0].material);
  out.castShadow = meshes[0].castShadow;
  out.receiveShadow = meshes[0].receiveShadow;
  out.renderOrder = meshes[0].renderOrder || 0;
  out.frustumCulled = meshes[0].frustumCulled;
  if (useWorld) out.matrixAutoUpdate = false;
  for (const mesh of meshes) {
    if (mesh.parent) mesh.parent.remove(mesh);
  }
  parent.add(out);
  return out;
}

/* ------------------------------------------------------------------ */
/*  Vertex-colour batching for flat-coloured materials                 */
/* ------------------------------------------------------------------ */

const colorMats = new Map();

function quantRough(r) {
  if (r < 0.36) return 0.28;
  if (r < 0.62) return 0.48;
  if (r < 0.82) return 0.72;
  return 0.92;
}
function quantMetal(m) {
  if (m < 0.18) return 0.03;
  if (m < 0.5) return 0.28;
  if (m < 0.72) return 0.6;
  return 0.82;
}

function colorSpecFor(mesh, allowBasic = false) {
  const m = mesh.material;
  if (!m || Array.isArray(m) || !m.color) return null;
  if (m.vertexColors || m.map || m.emissiveMap || m.alphaMap || m.transparent || m.opacity < 0.999 || m.alphaTest > 0) return null;
  if (m.depthWrite === false) return null;
  if (m.isMeshStandardMaterial) {
    if (m.emissive && m.emissive.getHex() !== 0) return null;
    const rough = quantRough(m.roughness);
    const metal = quantMetal(m.metalness);
    const side = m.side;
    const flat = Boolean(m.flatShading);
    const key = `std|${rough}|${metal}|${side}|${flat}`;
    return {
      key,
      family: 'std',
      material: { vertexColors: true, roughness: rough, metalness: metal, side, flatShading: flat },
      attrs: ['position', 'normal'],
    };
  }
  if (allowBasic && m.isMeshBasicMaterial) {
    const key = `basic|${m.side}|${m.toneMapped ? 1 : 0}|${m.fog ? 1 : 0}`;
    return {
      key,
      family: 'basic',
      material: { vertexColors: true, side: m.side, toneMapped: m.toneMapped, fog: m.fog },
      attrs: ['position'],
    };
  }
  return null;
}

function getColorMaterial(spec) {
  if (colorMats.has(spec.key)) return colorMats.get(spec.key);
  let mat;
  if (spec.family === 'std') {
    mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: spec.material.roughness,
      metalness: spec.material.metalness,
      side: spec.material.side,
      flatShading: spec.material.flatShading,
    });
  } else {
    mat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      side: spec.material.side,
      toneMapped: spec.material.toneMapped,
      fog: spec.material.fog,
    });
  }
  colorMats.set(spec.key, mat);
  return mat;
}

function mergeColoredBucket(entries, parent, useWorld) {
  if (entries.length < 2) return null;
  const spec = entries[0].spec;
  const prepared = [];
  for (const { mesh } of entries) {
    const g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
    for (const name of Object.keys(g.attributes)) {
      if (!spec.attrs.includes(name)) g.deleteAttribute(name);
    }
    if (spec.family === 'std' && !g.attributes.normal) g.computeVertexNormals();
    const m = useWorld ? mesh.matrixWorld : mesh.matrix;
    g.applyMatrix4(m);
    const c = mesh.material.color;
    const count = g.attributes.position.count;
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    prepared.push(g);
  }
  let merged;
  try {
    merged = mergeGeometries(prepared, false);
  } catch (err) {
    console.warn('Colour batch merge skipped', err);
    prepared.forEach((g) => g.dispose());
    return null;
  }
  prepared.forEach((g) => g.dispose());
  if (!merged) return null;
  merged.computeBoundingSphere();
  merged.computeBoundingBox();
  const first = entries[0].mesh;
  const out = new THREE.Mesh(merged, getColorMaterial(spec));
  out.castShadow = entries.some((e) => e.mesh.castShadow);
  out.receiveShadow = entries.some((e) => e.mesh.receiveShadow);
  out.renderOrder = first.renderOrder || 0;
  if (useWorld) out.matrixAutoUpdate = false;
  for (const { mesh } of entries) {
    if (mesh.parent) mesh.parent.remove(mesh);
  }
  parent.add(out);
  return out;
}

function colorBatchKey(mesh, spec, useWorld) {
  return [
    spec.key,
    mesh.renderOrder || 0,
    useWorld ? 1 : 0,
  ].join('|');
}

/**
 * Merge all unblocked, plain meshes in the scene into material batches.
 * Subtrees flagged userData.noMerge, instanced meshes, sprites, lights and
 * non-mesh objects are left untouched. Flat-coloured materials additionally
 * share a small set of vertex-coloured batches so colour variety costs no
 * extra draw calls.
 */
export function mergeWorldStatic(scene) {
  scene.updateMatrixWorld(true);
  const regular = new Map();
  const colored = new Map();
  const visit = (obj, blocked) => {
    if (blocked) return;
    if (obj !== scene && obj.userData && obj.userData.noMerge) return;
    if (obj.isMesh) {
      const plain =
        !obj.isInstancedMesh &&
        !obj.isSkinnedMesh &&
        !obj.isBatchedMesh &&
        !Array.isArray(obj.material) &&
        obj.children.length === 0 &&
        obj.geometry &&
        obj.geometry.attributes &&
        obj.geometry.attributes.position &&
        !obj.geometry.morphAttributes?.position;
      if (plain) {
        const cs = colorSpecFor(obj, true);
        if (cs) {
          const key = colorBatchKey(obj, cs, true);
          if (!colored.has(key)) colored.set(key, { spec: cs, entries: [] });
          colored.get(key).entries.push({ mesh: obj, spec: cs });
        } else {
          const key = bucketKey(obj, true);
          if (!regular.has(key)) regular.set(key, []);
          regular.get(key).push(obj);
        }
        return;
      }
    }
    for (const child of obj.children) visit(child, false);
  };
  visit(scene, false);
  let mergedGroups = 0;
  let removedMeshes = 0;
  for (const meshes of regular.values()) {
    if (meshes.length < 2) continue;
    const out = mergeBucket(meshes, scene, true);
    if (out) {
      mergedGroups++;
      removedMeshes += meshes.length - 1;
    }
  }
  for (const bucket of colored.values()) {
    if (bucket.entries.length < 2) continue;
    const out = mergeColoredBucket(bucket.entries, scene, true);
    if (out) {
      mergedGroups++;
      removedMeshes += bucket.entries.length - 1;
    }
  }
  scene.updateMatrixWorld(true);
  return { mergedGroups, removedMeshes };
}

/**
 * Merge plain direct child meshes of a group by material. Animated groups and
 * meshes in `skip` are left in place. Use inside rig hierarchies.
 */
export function mergeDirectMeshes(parent, skip = null, allowBasic = false) {
  parent.updateMatrix();
  const buckets = new Map();
  for (const child of [...parent.children]) {
    if (skip && skip.has(child)) continue;
    if (!child.isMesh || child.isInstancedMesh || child.isSkinnedMesh || child.isBatchedMesh) continue;
    if (child.children.length > 0 || Array.isArray(child.material)) continue;
    if (!child.geometry || !child.geometry.attributes.position || child.userData.noMerge) continue;
    child.updateMatrix();
    const key = bucketKey(child, false);
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(child);
  }
  let merged = 0;
  for (const meshes of buckets.values()) {
    if (meshes.length < 2) continue;
    const out = mergeBucket(meshes, parent, false);
    if (out) merged += meshes.length - 1;
  }
  if (allowBasic) merged += mergeDirectColored(parent, skip, true);
  return merged;
}

/**
 * Merge flat-coloured, opaque, untextured standard-material children of one
 * pivot into a single vertex-coloured mesh. Textured, emissive, transparent
 * and MeshBasic materials are left alone unless allowBasic is set.
 */
export function mergeDirectColored(parent, skip = null, allowBasic = false) {
  parent.updateMatrix();
  const buckets = new Map();
  for (const child of [...parent.children]) {
    if (skip && skip.has(child)) continue;
    if (!child.isMesh || child.isInstancedMesh || child.isSkinnedMesh || child.isBatchedMesh) continue;
    if (child.children.length > 0 || Array.isArray(child.material)) continue;
    if (!child.geometry || !child.geometry.attributes.position || child.userData.noMerge) continue;
    if (!allowBasic && !child.material.isMeshStandardMaterial) continue;
    const cs = colorSpecFor(child, allowBasic);
    if (!cs) continue;
    child.updateMatrix();
    const key = colorBatchKey(child, cs, false);
    if (!buckets.has(key)) buckets.set(key, { spec: cs, entries: [] });
    buckets.get(key).entries.push({ mesh: child, spec: cs });
  }
  let removed = 0;
  for (const bucket of buckets.values()) {
    if (bucket.entries.length < 2) continue;
    const out = mergeColoredBucket(bucket.entries, parent, false);
    if (out) removed += bucket.entries.length - 1;
  }
  return removed;
}

/** Batch a whole subtree that moves as one rigid body (e.g. a wheel or gondola). */
export function batchRigidChildren(parent, opts = {}) {
  const skip = opts.skip || null;
  let removed = 0;
  removed += mergeDirectMeshes(parent, skip, false);
  removed += mergeDirectColored(parent, skip, Boolean(opts.allowBasic));
  return removed;
}
