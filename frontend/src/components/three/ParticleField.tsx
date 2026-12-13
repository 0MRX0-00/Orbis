"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { PORTFOLIO_WORLDS } from "@/config/site";
import { universeState } from "@/lib/universeStore";
import {
  PARTICLE_FRAGMENT_SHADER,
  PARTICLE_VERTEX_SHADER,
  TRAIL_FRAGMENT_SHADER,
  TRAIL_VERTEX_SHADER,
} from "./shaders";

interface ParticleFieldProps {
  isMobile: boolean;
}

const TRAIL_COUNT = 60;

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function ParticleField({ isMobile }: ParticleFieldProps) {
  const { gl } = useThree();
  const count = isMobile ? 280 : 850;

  const fieldPointsRef = useRef<THREE.Points>(null);
  const trailPointsRef = useRef<THREE.Points>(null);
  const trailHeadRef = useRef(0);
  const lastPointerRef = useRef(new THREE.Vector2(0, 0));
  const smoothSpeedRef = useRef(0.5);
  const targetPrimaryRef = useRef(new THREE.Color("#2d8b8f"));
  const targetSecondaryRef = useRef(new THREE.Color("#38bdf8"));

  // Reusable scratch vectors to avoid per-frame allocations
  const rayVecRef = useRef(new THREE.Vector3());
  const worldPosRef = useRef(new THREE.Vector3());
  const camForwardRef = useRef(new THREE.Vector3());

  const { fieldGeometry, fieldMaterial } = useMemo(() => {
    const rand = mulberry32(20260409);
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);
    const colorMixes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Distribute along the continuous Z-axis universe (-44 to +10)
      positions[i3] = (rand() - 0.5) * 26;
      positions[i3 + 1] = (rand() - 0.5) * 16;
      positions[i3 + 2] = 10 - rand() * 54;

      scales[i] = 0.55 + rand() * 1.65;
      phases[i] = rand() * Math.PI * 2;
      colorMixes[i] = rand();
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute("aColorMix", new THREE.BufferAttribute(colorMixes, 1));

    const material = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 1.5) },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uSpeed: { value: 0.55 },
        uColorPrimary: { value: new THREE.Color("#2d8b8f") },
        uColorSecondary: { value: new THREE.Color("#38bdf8") },
        uColorSilver: { value: new THREE.Color("#cbd5e1") },
      },
    });

    return { fieldGeometry: geometry, fieldMaterial: material };
  }, [count, gl]);

  const { trailGeometry, trailMaterial } = useMemo(() => {
    const positions = new Float32Array(TRAIL_COUNT * 3);
    const alphas = new Float32Array(TRAIL_COUNT);
    const sizes = new Float32Array(TRAIL_COUNT);

    for (let i = 0; i < TRAIL_COUNT; i++) {
      sizes[i] = 0.9 + (i / TRAIL_COUNT) * 0.6;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aAlpha", new THREE.BufferAttribute(alphas, 1));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.ShaderMaterial({
      vertexShader: TRAIL_VERTEX_SHADER,
      fragmentShader: TRAIL_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 1.5) },
        uColorHead: { value: new THREE.Color("#38bdf8") },
        uColorTail: { value: new THREE.Color("#2d8b8f") },
      },
    });

    return { trailGeometry: geometry, trailMaterial: material };
  }, [gl]);

  useEffect(() => {
    return () => {
      fieldGeometry.dispose();
      fieldMaterial.dispose();
      trailGeometry.dispose();
      trailMaterial.dispose();
    };
  }, [fieldGeometry, fieldMaterial, trailGeometry, trailMaterial]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const damp = 1 - Math.exp(-3.5 * dt);

    const {
      pointerX,
      pointerY,
      pointerVelocity,
      activeWorldIndex,
      activeSection,
      isTouchDevice,
    } = universeState;

    const currentWorld =
      PORTFOLIO_WORLDS[activeWorldIndex] ?? PORTFOLIO_WORLDS[0];

    const worldWeight = activeSection === "work" ? 1 : 0.25;
    targetPrimaryRef.current
      .set("#2d8b8f")
      .lerp(new THREE.Color(currentWorld.worldConfig.primaryHex), worldWeight);
    targetSecondaryRef.current
      .set("#38bdf8")
      .lerp(new THREE.Color(currentWorld.worldConfig.secondaryHex), worldWeight);

    const fieldMat = fieldPointsRef.current?.material as THREE.ShaderMaterial | undefined;
    if (fieldMat) {
      fieldMat.uniforms.uTime.value = state.clock.elapsedTime;
      fieldMat.uniforms.uPixelRatio.value = Math.min(gl.getPixelRatio(), 1.5);
      fieldMat.uniforms.uPointer.value.set(pointerX, pointerY);

      const targetSpeed =
        activeSection === "work" ? currentWorld.worldConfig.particleSpeed : 0.55;
      smoothSpeedRef.current = THREE.MathUtils.lerp(
        smoothSpeedRef.current,
        targetSpeed,
        damp
      );
      fieldMat.uniforms.uSpeed.value = smoothSpeedRef.current;
      (fieldMat.uniforms.uColorPrimary.value as THREE.Color).lerp(
        targetPrimaryRef.current,
        damp
      );
      (fieldMat.uniforms.uColorSecondary.value as THREE.Color).lerp(
        targetSecondaryRef.current,
        damp
      );
    }

    // Interactive 3D cursor particle trail (fine-pointer desktop only)
    const trailPoints = trailPointsRef.current;
    if (!trailPoints) return;

    const showTrail = !isMobile && !isTouchDevice && !universeState.reducedMotion;
    trailPoints.visible = showTrail;
    if (!showTrail) return;

    const trailMat = trailPoints.material as THREE.ShaderMaterial;
    trailMat.uniforms.uPixelRatio.value = Math.min(gl.getPixelRatio(), 1.5);

    const dx = pointerX - lastPointerRef.current.x;
    const dy = pointerY - lastPointerRef.current.y;
    const movedSq = dx * dx + dy * dy;
    lastPointerRef.current.set(pointerX, pointerY);

    const posAttr = trailPoints.geometry.getAttribute("position") as THREE.BufferAttribute;
    const alphaAttr = trailPoints.geometry.getAttribute("aAlpha") as THREE.BufferAttribute;
    const sizeAttr = trailPoints.geometry.getAttribute("aSize") as THREE.BufferAttribute;

    const posArr = posAttr.array as Float32Array;
    const alphaArr = alphaAttr.array as Float32Array;
    const sizeArr = sizeAttr.array as Float32Array;

    // Decay existing trail particles
    for (let i = 0; i < TRAIL_COUNT; i++) {
      alphaArr[i] = Math.max(0, alphaArr[i] - dt * 1.45);
      posArr[i * 3 + 1] += dt * 0.08;
    }

    if (movedSq > 0.00002 || pointerVelocity > 0.02) {
      const rayVec = rayVecRef.current;
      rayVec.set(pointerX, pointerY, 0.5).unproject(state.camera);
      rayVec.sub(state.camera.position).normalize();

      state.camera.getWorldDirection(camForwardRef.current);
      const denom = Math.max(rayVec.dot(camForwardRef.current), 0.25);
      const distance = 4.2 / denom;

      worldPosRef.current
        .copy(state.camera.position)
        .addScaledVector(rayVec, distance);

      const head = trailHeadRef.current;
      const idx3 = head * 3;
      posArr[idx3] = worldPosRef.current.x;
      posArr[idx3 + 1] = worldPosRef.current.y;
      posArr[idx3 + 2] = worldPosRef.current.z;
      alphaArr[head] = Math.min(1, 0.45 + pointerVelocity * 0.65);
      sizeArr[head] = 0.85 + Math.min(pointerVelocity, 1.5) * 0.75;

      trailHeadRef.current = (head + 1) % TRAIL_COUNT;
    }

    posAttr.needsUpdate = true;
    alphaAttr.needsUpdate = true;
    sizeAttr.needsUpdate = true;
  });

  return (
    <group>
      <points
        ref={fieldPointsRef}
        geometry={fieldGeometry}
        material={fieldMaterial}
        frustumCulled={false}
      />
      <points
        ref={trailPointsRef}
        geometry={trailGeometry}
        material={trailMaterial}
        frustumCulled={false}
      />
    </group>
  );
}
