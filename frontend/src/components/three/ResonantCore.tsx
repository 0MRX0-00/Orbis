"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { universeState } from "@/lib/universeStore";
import { CORE_FRAGMENT_SHADER, CORE_VERTEX_SHADER } from "./shaders";

interface ResonantCoreProps {
  isMobile: boolean;
}

export default function ResonantCore({ isMobile }: ResonantCoreProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);

  const smoothPointer = useRef(new THREE.Vector2(0, 0));
  const smoothVelocity = useRef(0);

  const coreGeometry = useMemo(
    () => new THREE.IcosahedronGeometry(1.45, isMobile ? 28 : 48),
    [isMobile]
  );

  const innerGeometry = useMemo(() => new THREE.SphereGeometry(0.92, 24, 24), []);

  const ringAGeometry = useMemo(
    () => new THREE.TorusGeometry(2.12, 0.014, 16, isMobile ? 84 : 140),
    [isMobile]
  );

  const ringBGeometry = useMemo(
    () => new THREE.TorusGeometry(2.56, 0.01, 16, isMobile ? 84 : 140),
    [isMobile]
  );

  const coreMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: CORE_VERTEX_SHADER,
        fragmentShader: CORE_FRAGMENT_SHADER,
        uniforms: {
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
          uVelocity: { value: 0 },
          uScroll: { value: 0 },
          uColorBase: { value: new THREE.Color("#0e1318") },
          uColorTeal: { value: new THREE.Color("#2d8b8f") },
          uColorBlue: { value: new THREE.Color("#38bdf8") },
          uColorSilver: { value: new THREE.Color("#cbd5e1") },
        },
      }),
    []
  );

  const innerMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#2d8b8f"),
        transparent: true,
        opacity: 0.24,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  const ringAMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#2d8b8f"),
        emissive: new THREE.Color("#2d8b8f"),
        emissiveIntensity: 0.5,
        metalness: 0.85,
        roughness: 0.22,
        transparent: true,
        opacity: 0.78,
      }),
    []
  );

  const ringBMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#cbd5e1"),
        emissive: new THREE.Color("#38bdf8"),
        emissiveIntensity: 0.35,
        metalness: 0.9,
        roughness: 0.18,
        transparent: true,
        opacity: 0.58,
      }),
    []
  );

  useEffect(() => {
    return () => {
      coreGeometry.dispose();
      innerGeometry.dispose();
      ringAGeometry.dispose();
      ringBGeometry.dispose();
      coreMaterial.dispose();
      innerMaterial.dispose();
      ringAMaterial.dispose();
      ringBMaterial.dispose();
    };
  }, [
    coreGeometry,
    innerGeometry,
    ringAGeometry,
    ringBGeometry,
    coreMaterial,
    innerMaterial,
    ringAMaterial,
    ringBMaterial,
  ]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const damp = 1 - Math.exp(-6 * dt);

    const { pointerX, pointerY, pointerVelocity, scrollProgress, isTouchDevice } =
      universeState;

    const targetX = isTouchDevice ? pointerX * 0.45 : pointerX;
    const targetY = isTouchDevice ? pointerY * 0.45 : pointerY;

    smoothPointer.current.x = THREE.MathUtils.lerp(
      smoothPointer.current.x,
      targetX,
      damp
    );
    smoothPointer.current.y = THREE.MathUtils.lerp(
      smoothPointer.current.y,
      targetY,
      damp
    );
    smoothVelocity.current = THREE.MathUtils.lerp(
      smoothVelocity.current,
      pointerVelocity,
      1 - Math.exp(-4.5 * dt)
    );

    const t = state.clock.elapsedTime;
    const coreMat = coreMeshRef.current?.material as THREE.ShaderMaterial | undefined;
    if (coreMat) {
      coreMat.uniforms.uTime.value = t;
      coreMat.uniforms.uPointer.value.copy(smoothPointer.current);
      coreMat.uniforms.uVelocity.value = smoothVelocity.current;
      coreMat.uniforms.uScroll.value = scrollProgress;
    }

    const group = groupRef.current;
    if (!group) return;

    const exitT = THREE.MathUtils.smoothstep(scrollProgress, 0.02, 0.38);
    group.visible = scrollProgress < 0.44;

    const scale = THREE.MathUtils.lerp(isMobile ? 0.82 : 1.0, 0.48, exitT);
    group.scale.setScalar(scale);
    group.position.set(
      smoothPointer.current.x * 0.24,
      smoothPointer.current.y * 0.18 + exitT * 0.75 + Math.sin(t * 0.8) * 0.06,
      -exitT * 1.4
    );

    group.rotation.y += dt * (0.14 + smoothVelocity.current * 0.12);
    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      -smoothPointer.current.y * 0.24 + exitT * 0.35,
      damp
    );
    group.rotation.z = THREE.MathUtils.lerp(
      group.rotation.z,
      smoothPointer.current.x * 0.18,
      damp
    );

    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.26;
      ringARef.current.rotation.x = Math.PI * 0.36 + smoothPointer.current.y * 0.15;
      const matA = ringARef.current.material as THREE.MeshStandardMaterial;
      matA.opacity = (1 - exitT * 0.85) * 0.78;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * 0.18;
      ringBRef.current.rotation.y = -Math.PI * 0.22 + smoothPointer.current.x * 0.2;
      const matB = ringBRef.current.material as THREE.MeshStandardMaterial;
      matB.opacity = (1 - exitT * 0.85) * 0.58;
    }

    if (innerCoreRef.current) {
      const pulse = 1 + Math.sin(t * 2.1) * 0.04 + smoothVelocity.current * 0.04;
      innerCoreRef.current.scale.setScalar(pulse);
      const matInner = innerCoreRef.current.material as THREE.MeshBasicMaterial;
      matInner.opacity = (1 - exitT * 0.9) * 0.24;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={coreMeshRef} geometry={coreGeometry} material={coreMaterial} />
      <mesh ref={innerCoreRef} geometry={innerGeometry} material={innerMaterial} />
      <mesh
        ref={ringARef}
        geometry={ringAGeometry}
        material={ringAMaterial}
        rotation={[Math.PI * 0.36, 0.28, 0]}
      />
      <mesh
        ref={ringBRef}
        geometry={ringBGeometry}
        material={ringBMaterial}
        rotation={[-Math.PI * 0.24, -0.35, 0.4]}
      />
    </group>
  );
}
