"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { MODEL, lightWithStudio, mergeByMaterial } from "./craneModel";

/*
 * The 3D part of CraneGate: the crane, its chain sling and the sign, swaying gently.
 * Every frame it works out where the inside of the sign is on screen and moves the
 * HTML code slots (overlayRef) there, so they sit in the sign and sway with it.
 *
 * Sizing: the whole crane fits the box if that leaves the slots at least
 * `minGateWidth` px wide; otherwise the sign keeps that size and the crane runs off
 * the top of the box (the chains rise out of view).
 */

const FOV = 20;
const DISTANCE = 14;
const PAD = 0.06; // breathing room above and below, as a share of the box height
const SIGN_AT = 0.56; // when cropped: the sign's centre, as a share of the box height from the top
// (not lower: on a phone the keyboard covers the bottom half of the screen)

const SWAY_PX = 8; // gentle sway at the sign, in pixels
const SWING_PX = 4;
const PERIOD = 5.6;
const JOLT_PX = 22; // a wrong code knocks the sign, which then settles
const LIFT_TIME = 1.3; // seconds the crane takes to lift the sign away on success
const TURN = -0.26; // radians: a slight three-quarter view, so the edges and bevels catch the light
const TURN_SWAY = 0.06; // radians: a slow turn back and forth, so the highlights travel

const corners = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
const toScreen = (v, size) => ({ x: ((v.x + 1) / 2) * size.width, y: ((1 - v.y) / 2) * size.height });

function setupMeshopt(loader) {
  loader.setMeshoptDecoder(MeshoptDecoder);
}

/**
 * Pins the slots onto the sign in perspective: maps the element's box onto the four
 * projected corners of the slot area (a square-to-quad homography, as a CSS matrix3d),
 * so the slots stay on the plate when the crane turns.
 */
function place(el, [p0, p1, p2, p3]) {
  const W = el.offsetWidth || 1;
  const H = el.offsetHeight || 1;
  const dx1 = p1.x - p2.x;
  const dx2 = p3.x - p2.x;
  const dx3 = p0.x - p1.x + p2.x - p3.x;
  const dy1 = p1.y - p2.y;
  const dy2 = p3.y - p2.y;
  const dy3 = p0.y - p1.y + p2.y - p3.y;
  const den = dx1 * dy2 - dx2 * dy1 || 1e-9;
  const g = (dx3 * dy2 - dx2 * dy3) / den;
  const h = (dx1 * dy3 - dx3 * dy1) / den;
  const a = p1.x - p0.x + g * p1.x;
  const b = p3.x - p0.x + h * p3.x;
  const d = p1.y - p0.y + g * p1.y;
  const e = p3.y - p0.y + h * p3.y;
  const m = [a / W, d / W, 0, g / W, b / H, e / H, 0, h / H, 0, 0, 1, 0, p0.x, p0.y, 0, 1];
  el.style.transform = `matrix3d(${m.map((v) => +v.toFixed(8)).join(",")})`;
  el.dataset.placed = "true";
}

function Crane({
  modelUrl,
  overlayRef,
  events,
  reduceMotion,
  minGateWidth,
  keepSignText,
  studio,
  onReady,
}) {
  const gltf = useLoader(GLTFLoader, modelUrl, setupMeshopt);
  const parts = useMemo(() => mergeByMaterial(gltf.scene, { keepSignText }), [gltf, keepSignText]);
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => lightWithStudio(gl, scene, studio), [gl, scene, studio]);
  useEffect(() => () => parts.forEach((p) => p.geometry.dispose()), [parts]);

  // redraw when the slots change size (fonts loading, a resize) even when standing still
  useEffect(() => {
    const el = overlayRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => invalidate());
    ro.observe(el);
    return () => ro.disconnect();
  }, [overlayRef, invalidate]);

  // put the slots back in the middle if the 3D goes away
  useEffect(
    () => () => {
      const el = overlayRef.current;
      if (!el) return;
      el.style.transform = "";
      delete el.dataset.placed;
    },
    [overlayRef],
  );

  const pivot = useRef(null);
  const model = useRef(null);
  const time = useRef(0);
  const ready = useRef(false);

  useFrame((state, delta) => {
    const el = overlayRef.current;
    if (!pivot.current || !model.current || !el) return;
    const { size, camera } = state;
    const worldPerPx = (2 * DISTANCE * Math.tan((FOV * Math.PI) / 360)) / size.height;
    const boxH = size.height * worldPerPx;
    const boxW = size.width * worldPerPx;

    // scale: the whole crane if the slots stay big enough, else the sign at that size
    const range = MODEL.viewTop - MODEL.bottom;
    const fitAll = (boxH * (1 - 2 * PAD)) / range;
    const legible = (minGateWidth * worldPerPx) / MODEL.slots.width;
    const fitWidth = (boxW * 0.94) / MODEL.width;
    const s = Math.min(Math.max(fitAll, legible), fitWidth);
    // whole crane: centred; cropped: the sign a little below the middle (but never cut off
    // at the bottom), the chains running off the top
    const signCentre = (MODEL.signTop + MODEL.bottom) / 2;
    const y =
      s <= fitAll
        ? (-(MODEL.viewTop + MODEL.bottom) / 2) * s
        : Math.max(
            boxH * (0.5 - SIGN_AT) - signCentre * s,
            -boxH / 2 + boxH * PAD - MODEL.bottom * s,
          );

    // time: sway, a jolt after a wrong code, the lift after the right one
    if (!reduceMotion) time.current += Math.min(delta, 0.1);
    const now = performance.now() / 1000;
    const t = (time.current / PERIOD) * Math.PI * 2;
    const reach = (MODEL.ropesTop - MODEL.bottom) * s; // pivot to the bottom of the sign
    const perPx = reach > 0 ? worldPerPx / reach : 0; // radians that move the sign a pixel
    const sinceError = now - events.current.errorAt;
    const jolt =
      reduceMotion || sinceError > 3
        ? 0
        : JOLT_PX * Math.exp(-sinceError * 2.2) * Math.sin(sinceError * 11);
    const sinceUnlock = now - events.current.unlockAt;
    const lifting = sinceUnlock >= 0 && sinceUnlock < 60;
    const u = reduceMotion ? 0 : Math.min(1, Math.max(0, sinceUnlock / LIFT_TIME));
    const lift = lifting ? u * u * (3 - 2 * u) * boxH * 1.3 : 0;

    pivot.current.position.set(0, y + MODEL.ropesTop * s + lift, 0);
    model.current.position.set(0, -MODEL.ropesTop * s, 0);
    model.current.scale.setScalar(s);
    pivot.current.rotation.set(
      reduceMotion ? 0 : SWING_PX * perPx * Math.sin(t * 0.73 + 1.1),
      TURN + (reduceMotion ? 0 : TURN_SWAY * Math.sin(t * 0.41 + 0.6)),
      (reduceMotion ? 0 : SWAY_PX * Math.sin(t)) * perPx + jolt * perPx,
    );
    pivot.current.updateMatrixWorld(true);

    // the four corners of the slot area on screen (its height follows the element's shape)
    const { x: sx, y: sy, width: sw, face } = MODEL.slots;
    const hw = sw / 2;
    const hh = hw * ((el.offsetHeight || 1) / (el.offsetWidth || 1));
    const quad = [
      [sx - hw, sy + hh],
      [sx + hw, sy + hh],
      [sx + hw, sy - hh],
      [sx - hw, sy - hh],
    ].map(([x, y], i) =>
      toScreen(model.current.localToWorld(corners[i].set(x, y, face)).project(camera), size),
    );
    place(el, quad);
    if (!ready.current) {
      ready.current = true;
      onReady?.(); // the first frame is placed: the gate can show the crane
    }
  });

  return (
    <>
      {/* direct lights add crisp highlights on the bevels; the studio does the rest */}
      <directionalLight position={[-3, 4, 5]} intensity={1.1} color="#fff4e8" />
      <directionalLight position={[3, 2.5, -4]} intensity={1.26} color="#e8f0ff" />
      <group ref={pivot}>
        <group ref={model}>
          {parts.map((p) => (
            <mesh key={p.material.uuid} geometry={p.geometry} material={p.material} />
          ))}
        </group>
      </group>
    </>
  );
}

/** The colours of the Blender renders: AgX tone mapping, opened up half a stop or so. */
const EXPOSURE = 1.5;
function applyAgX({ gl }) {
  gl.toneMapping = THREE.AgXToneMapping;
  gl.toneMappingExposure = EXPOSURE;
}

export default function CraneScene(props) {
  return (
    <Canvas
      frameloop={props.reduceMotion ? "demand" : "always"}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      camera={{ fov: FOV, position: [0, 0, DISTANCE], near: 0.1, far: 100 }}
      onCreated={applyAgX}
      aria-hidden="true"
    >
      <Crane {...props} />
    </Canvas>
  );
}
