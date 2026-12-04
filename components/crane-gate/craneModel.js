import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

/*
 * Facts about braca-catena-cartello.glb, in its own units (glTF, Y up, metres; the
 * origin is the crane hook's saddle). If you re-export the model with a different sign,
 * these are the numbers to update.
 */
export const MODEL = {
  viewTop: 1.42, // just above the pulley block: the ropes above it are left to run off screen
  ropesTop: 2.05, // where the ropes end: the sway pivots here
  bottom: -2.4, // bottom tip of the sign
  signTop: -1.68, // top edge of the sign's plate
  width: 1.08, // the sign, edge to edge (the widest part)
  // the space inside the sign's dark frame, above the stripes, where the code slots go
  slots: { x: 0, y: -1.975, width: 0.62, face: 0.017 },
};

/** Meshes left out: the WORK IN PROGRESS lettering, which the code slots replace. */
const SIGN_TEXT = /^Testo/;

/** A plain float copy of an attribute (the model's are quantized to save space). */
function toFloat(attr) {
  const out = new Float32Array(attr.count * attr.itemSize);
  for (let i = 0; i < attr.count; i++)
    for (let c = 0; c < attr.itemSize; c++) out[i * attr.itemSize + c] = attr.getComponent(i, c);
  return new THREE.BufferAttribute(out, attr.itemSize);
}

/**
 * Bakes the model into one geometry per material (~230 parts → 7 draw calls), in the
 * model's own space. Materials are used exactly as exported.
 */
export function mergeByMaterial(root, { keepSignText = false } = {}) {
  root.updateMatrixWorld(true);
  const groups = new Map();
  root.traverse((o) => {
    if (!o.isMesh || (!keepSignText && SIGN_TEXT.test(o.name))) return;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", toFloat(o.geometry.attributes.position));
    if (o.geometry.attributes.normal) g.setAttribute("normal", toFloat(o.geometry.attributes.normal));
    if (o.geometry.index) g.setIndex(o.geometry.index.clone());
    g.applyMatrix4(o.matrixWorld);
    if (!g.attributes.normal) g.computeVertexNormals();
    const list = groups.get(o.material) ?? [];
    list.push(g);
    groups.set(o.material, list);
  });
  return [...groups].map(([material, list]) => {
    const indexed = list.every((g) => g.index);
    const ready = list.map((g) => (indexed || !g.index ? g : g.toNonIndexed()));
    const geometry = mergeGeometries(ready, false);
    ready.forEach((g) => g.dispose());
    return { material, geometry };
  });
}

/*
 * The studio, rebuilt as a reflection environment and tuned against the Blender
 * render: a mid-grey room, a large hot soft box above and to the left (the key), a
 * small cool fill on the right, a rim strip above and behind, and a faint warm bounce
 * from below. Everything on the crane is metal, so what it reflects is what it looks
 * like: faces turned away from the soft boxes fall to deep orange, and the bevels and
 * studs that face them catch bright highlights. Positions are in the model's space
 * (Y up, metres).
 */
const WORLD = [0.15, 0.153, 0.16]; // the grey room, linear
const SOFTBOXES = [
  // position, size (w, h), watts, colour
  [[-1.6, 5.0, 1.6], [3.6, 1.6], 4400, [1, 0.96, 0.9]], // key
  [[3.8, 0.6, 1.4], [1.2, 2.0], 700, [0.88, 0.93, 1]], // fill
  [[0.4, 4.0, -2.4], [4.4, 0.6], 1700, [1, 1, 1]], // rim
  [[0, -3.0, 2.2], [3.4, 0.5], 140, [1, 0.9, 0.8]], // bounce
];

/** Lights a scene with the render's studio; returns the clean-up. */
export function lightWithStudio(gl, scene, strength) {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color().setRGB(...WORLD, THREE.LinearSRGBColorSpace);
  const plane = new THREE.PlaneGeometry(1, 1);
  for (const [position, [w, h], watts, color] of SOFTBOXES) {
    // brightness per area, like a real soft box
    const radiance = (watts / (w * h)) * 0.002 * strength;
    const panel = new THREE.Mesh(
      plane,
      new THREE.MeshBasicMaterial({
        color: new THREE.Color().setRGB(
          color[0] * radiance,
          color[1] * radiance,
          color[2] * radiance,
          THREE.LinearSRGBColorSpace,
        ),
        side: THREE.DoubleSide,
      }),
    );
    panel.position.set(...position);
    panel.scale.set(w, h, 1);
    panel.lookAt(0, -0.2, 0);
    studio.add(panel);
  }
  const pmrem = new THREE.PMREMGenerator(gl);
  const target = pmrem.fromScene(studio, 0.02, 0.1, 100, { size: 512 });
  pmrem.dispose();
  plane.dispose();
  studio.traverse((o) => o.material?.dispose());

  scene.environment = target.texture;
  return () => {
    if (scene.environment === target.texture) scene.environment = null;
    target.dispose();
  };
}
