"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { PORTFOLIO_WORLDS } from "@/config/site";
import { universeState } from "@/lib/universeStore";

const CHAPTER_Z = [5.5, -5.0, -15.0, -24.0, -30.0] as const;
const CHAPTER_Y = [0.0, 0.18, -0.12, 0.24, 0.0] as const;

function sampleChapterTrack(scrollProgress: number, values: readonly number[]): number {
  const clamped = THREE.MathUtils.clamp(scrollProgress, 0, 1);
  const scaled = clamped * (values.length - 1);
  const idx = Math.min(Math.floor(scaled), values.length - 2);
  const localT = THREE.MathUtils.smoothstep(scaled - idx, 0, 1);
  return THREE.MathUtils.lerp(values[idx], values[idx + 1], localT);
}

export default function CameraRig() {
  const { camera } = useThree();
  const targetPosRef = useRef(new THREE.Vector3(0, 0, 5.5));
  const lookTargetRef = useRef(new THREE.Vector3(0, 0, 0));
  const desiredLookRef = useRef(new THREE.Vector3(0, 0, 0));
  const smoothPointerRef = useRef(new THREE.Vector2(0, 0));
  const contactPullRef = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const camDamp = 1 - Math.exp(-5.2 * dt);
    const pointerDamp = 1 - Math.exp(-4.5 * dt);

    const {
      scrollProgress,
      activeWorldIndex,
      activeSection,
      contactOpen,
      pointerX,
      pointerY,
      isTouchDevice,
      reducedMotion,
    } = universeState;

    const pScale = (isTouchDevice ? 0.22 : 0.48) * (reducedMotion ? 0.35 : 1);
    smoothPointerRef.current.x = THREE.MathUtils.lerp(
      smoothPointerRef.current.x,
      pointerX * pScale,
      pointerDamp
    );
    smoothPointerRef.current.y = THREE.MathUtils.lerp(
      smoothPointerRef.current.y,
      pointerY * pScale,
      pointerDamp
    );

    const baseZ = sampleChapterTrack(scrollProgress, CHAPTER_Z);
    const baseY = sampleChapterTrack(scrollProgress, CHAPTER_Y);

    // Subtle world cameraOffset weighted around the Work chapter
    const workBell = Math.max(0, 1 - Math.abs(scrollProgress - 0.25) / 0.22);
    const workWeight = activeSection === "work" ? Math.max(workBell, 0.65) : workBell;
    const activeWorld =
      PORTFOLIO_WORLDS[activeWorldIndex] ?? PORTFOLIO_WORLDS[0];
    const [offsetX, offsetY, offsetZ] = activeWorld.worldConfig.cameraOffset;

    contactPullRef.current = THREE.MathUtils.lerp(
      contactPullRef.current,
      contactOpen ? 1 : 0,
      camDamp
    );

    targetPosRef.current.set(
      smoothPointerRef.current.x * 0.62 + offsetX * 0.28 * workWeight,
      baseY +
        smoothPointerRef.current.y * 0.42 +
        offsetY * 0.25 * workWeight +
        contactPullRef.current * 0.35,
      baseZ + offsetZ * 0.35 * workWeight + contactPullRef.current * 2.4
    );

    camera.position.lerp(targetPosRef.current, camDamp);

    desiredLookRef.current.set(
      smoothPointerRef.current.x * 0.25,
      baseY * 0.4 + smoothPointerRef.current.y * 0.18,
      baseZ - 6.0
    );
    lookTargetRef.current.lerp(desiredLookRef.current, camDamp);
    camera.lookAt(lookTargetRef.current);
  });

  return null;
}
