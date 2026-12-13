"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SERVICES, type ServiceGeometryType } from "@/config/site";
import { universeState } from "@/lib/universeStore";

interface ServicesObjects3DProps {
  isMobile: boolean;
}

export default function ServicesObjects3D({ isMobile }: ServicesObjects3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const itemRefs = useRef<(THREE.Group | null)[]>([]);
  const highlightWeightsRef = useRef<number[]>([0, 0, 0, 0, 0, 0]);

  const resources = useMemo(() => {
    const geos: THREE.BufferGeometry[] = [];
    const mats: THREE.Material[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geos.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T, role: string): T => {
      m.userData.role = role;
      mats.push(m);
      return m;
    };

    const boxOuter = trackGeo(new THREE.BoxGeometry(0.74, 0.74, 0.74));
    const boxInner = trackGeo(new THREE.BoxGeometry(0.42, 0.42, 0.42));
    const prism = trackGeo(new THREE.OctahedronGeometry(0.48, 0));
    const ring = trackGeo(new THREE.TorusGeometry(0.56, 0.014, 12, 64));
    const plane = trackGeo(new THREE.BoxGeometry(0.76, 0.48, 0.025));
    const cone = trackGeo(new THREE.ConeGeometry(0.42, 0.82, 6));
    const octa = trackGeo(new THREE.OctahedronGeometry(0.44, 0));
    const morphTorus = trackGeo(new THREE.TorusKnotGeometry(0.32, 0.09, 96, 16, 2, 3));

    const items = SERVICES.map((service) => {
      const accent = new THREE.Color(service.accentHex || "#2d8b8f");
      const solidMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: new THREE.Color("#10161d"),
          emissive: accent,
          emissiveIntensity: 0.25,
          metalness: 0.88,
          roughness: 0.22,
          transparent: true,
          opacity: 0.92,
        }),
        "solid"
      );
      const wireMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: accent,
          wireframe: true,
          transparent: true,
          opacity: 0.55,
        }),
        "wire"
      );
      const accentMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: new THREE.Color("#cbd5e1"),
          emissive: accent,
          emissiveIntensity: 0.45,
          metalness: 0.85,
          roughness: 0.18,
          transparent: true,
          opacity: 0.78,
        }),
        "accent"
      );

      return {
        geometryType: service.geometryType as ServiceGeometryType,
        solidMat,
        wireMat,
        accentMat,
      };
    });

    return {
      geos,
      mats,
      boxOuter,
      boxInner,
      prism,
      ring,
      plane,
      cone,
      octa,
      morphTorus,
      items,
    };
  }, []);

  useEffect(() => {
    return () => {
      for (const g of resources.geos) g.dispose();
      for (const m of resources.mats) m.dispose();
    };
  }, [resources]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const damp = 1 - Math.exp(-5.5 * dt);
    const t = state.clock.elapsedTime;

    const { activeServiceIndex, scrollProgress, pointerX, pointerY } =
      universeState;

    const root = rootRef.current;
    if (!root) return;

    const inRange = scrollProgress > 0.3 && scrollProgress < 0.86;
    root.visible = inRange;
    if (!inRange) return;

    root.position.set(pointerX * 0.22, -0.15 + pointerY * 0.14, -20.6);

    const count = itemRefs.current.length;
    const xSpan = isMobile ? 2.1 : 3.6;

    for (let i = 0; i < count; i++) {
      const grp = itemRefs.current[i];
      if (!grp) continue;

      const isActive = activeServiceIndex === i;
      const hasAnyActive = activeServiceIndex >= 0;

      const targetHighlight = isActive ? 1 : 0;
      highlightWeightsRef.current[i] = THREE.MathUtils.lerp(
        highlightWeightsRef.current[i],
        targetHighlight,
        damp
      );
      const h = highlightWeightsRef.current[i];

      const norm = count > 1 ? (i / (count - 1)) * 2 - 1 : 0;
      const arcX = norm * xSpan;
      const arcY = -Math.pow(norm, 2) * (isMobile ? 0.38 : 0.65) + 0.35;
      const arcZ = Math.pow(norm, 2) * 1.15;

      const targetY = arcY + Math.sin(t * 0.9 + i * 1.1) * 0.08 + h * 0.32;
      const targetZ = arcZ + h * 0.85;

      grp.position.set(arcX, targetY, targetZ);

      const baseScale = isMobile ? 0.54 : 0.82;
      const dimScale = hasAnyActive && !isActive ? 0.82 : 1.0;
      const targetScale = baseScale * THREE.MathUtils.lerp(dimScale, 1.38, h);
      grp.scale.setScalar(targetScale);

      grp.rotation.y += dt * (0.28 + h * 0.95);
      grp.rotation.x = Math.sin(t * 0.6 + i) * 0.16 + h * 0.22;

      const dimAlpha = hasAnyActive && !isActive ? 0.48 : 0.92;
      for (const child of grp.children) {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material;
        if (!mat || Array.isArray(mat)) continue;
        const role = mat.userData.role;
        if (role === "solid") {
          const std = mat as THREE.MeshStandardMaterial;
          std.emissiveIntensity = THREE.MathUtils.lerp(0.24, 0.88, h);
          std.opacity = THREE.MathUtils.lerp(dimAlpha, 1.0, h);
        } else if (role === "wire") {
          const basic = mat as THREE.MeshBasicMaterial;
          basic.opacity = THREE.MathUtils.lerp(
            hasAnyActive && !isActive ? 0.28 : 0.55,
            0.95,
            h
          );
        } else if (role === "accent") {
          const std = mat as THREE.MeshStandardMaterial;
          std.emissiveIntensity = THREE.MathUtils.lerp(0.42, 1.05, h);
          std.opacity = THREE.MathUtils.lerp(
            hasAnyActive && !isActive ? 0.38 : 0.78,
            1.0,
            h
          );
        }
      }
    }
  });

  const { boxOuter, boxInner, prism, ring, plane, cone, octa, morphTorus, items } =
    resources;

  return (
    <group ref={rootRef} position={[0, -0.15, -20.6]}>
      {items.map((item, idx) => (
        <group
          key={SERVICES[idx]?.id ?? idx}
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
        >
          {item.geometryType === "cube-frame" && (
            <>
              <mesh geometry={boxOuter} material={item.wireMat} />
              <mesh geometry={boxInner} material={item.solidMat} />
            </>
          )}
          {item.geometryType === "prism-core" && (
            <>
              <mesh
                geometry={prism}
                material={item.solidMat}
                scale={[0.82, 1.32, 0.82]}
              />
              <mesh
                geometry={ring}
                material={item.accentMat}
                rotation={[Math.PI * 0.4, 0.2, 0]}
              />
            </>
          )}
          {item.geometryType === "layered-planes" && (
            <>
              <mesh
                geometry={plane}
                material={item.solidMat}
                position={[0, 0, -0.18]}
              />
              <mesh
                geometry={plane}
                material={item.wireMat}
                position={[0.06, 0.05, 0]}
              />
              <mesh
                geometry={plane}
                material={item.accentMat}
                position={[-0.06, -0.05, 0.18]}
              />
            </>
          )}
          {item.geometryType === "beacon-cone" && (
            <>
              <mesh geometry={cone} material={item.solidMat} />
              <mesh
                geometry={ring}
                material={item.accentMat}
                position={[0, -0.35, 0]}
                rotation={[Math.PI / 2, 0, 0]}
              />
            </>
          )}
          {item.geometryType === "octa-node" && (
            <>
              <mesh geometry={octa} material={item.solidMat} />
              <mesh
                geometry={octa}
                material={item.wireMat}
                scale={1.25}
                rotation={[0, Math.PI / 4, 0]}
              />
              <mesh
                geometry={ring}
                material={item.accentMat}
                rotation={[Math.PI * 0.35, -0.3, 0]}
              />
            </>
          )}
          {item.geometryType === "morph-torus" && (
            <>
              <mesh geometry={morphTorus} material={item.solidMat} />
              <mesh
                geometry={ring}
                material={item.wireMat}
                scale={1.15}
                rotation={[Math.PI * 0.45, 0.15, 0]}
              />
            </>
          )}
        </group>
      ))}
    </group>
  );
}
