"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PORTFOLIO_WORLDS } from "@/config/site";
import { universeState } from "@/lib/universeStore";

interface PortfolioWorlds3DProps {
  isMobile: boolean;
}

export default function PortfolioWorlds3D({ isMobile }: PortfolioWorlds3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const worldGroupRefs = useRef<(THREE.Group | null)[]>([
    null,
    null,
    null,
    null,
    null,
  ]);
  const weightsRef = useRef<number[]>([1, 0, 0, 0, 0]);
  const pointerSmoothRef = useRef(new THREE.Vector2(0, 0));

  const resources = useMemo(() => {
    const geos: THREE.BufferGeometry[] = [];
    const mats: THREE.Material[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geos.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T, baseOpacity: number): T => {
      m.userData.baseOpacity = baseOpacity;
      mats.push(m);
      return m;
    };

    const makePrimaryMat = (primaryHex: string) =>
      trackMat(
        new THREE.MeshStandardMaterial({
          color: new THREE.Color("#11171f"),
          emissive: new THREE.Color(primaryHex),
          emissiveIntensity: 0.32,
          metalness: 0.88,
          roughness: 0.22,
          transparent: true,
          opacity: 1,
        }),
        1
      );

    const makeAccentMat = (hex: string, opacity = 0.8) =>
      trackMat(
        new THREE.MeshStandardMaterial({
          color: new THREE.Color(hex),
          emissive: new THREE.Color(hex),
          emissiveIntensity: 0.55,
          metalness: 0.75,
          roughness: 0.2,
          transparent: true,
          opacity,
        }),
        opacity
      );

    const makeWireMat = (hex: string, opacity = 0.42) =>
      trackMat(
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(hex),
          wireframe: true,
          transparent: true,
          opacity,
        }),
        opacity
      );

    const w0 = PORTFOLIO_WORLDS[0].worldConfig;
    const w1 = PORTFOLIO_WORLDS[1].worldConfig;
    const w2 = PORTFOLIO_WORLDS[2].worldConfig;
    const w3 = PORTFOLIO_WORLDS[3].worldConfig;
    const w4 = PORTFOLIO_WORLDS[4].worldConfig;

    // World 0: kinetic-rings
    const kinetic = {
      ringOuter: trackGeo(new THREE.TorusGeometry(1.95, 0.045, 20, 110)),
      ringMid: trackGeo(new THREE.TorusGeometry(1.45, 0.032, 18, 96)),
      ringInner: trackGeo(new THREE.TorusGeometry(0.98, 0.024, 16, 80)),
      core: trackGeo(new THREE.IcosahedronGeometry(0.65, 1)),
      matDark: makePrimaryMat(w0.primaryHex),
      matTeal: makeAccentMat(w0.primaryHex, 0.88),
      matBlue: makeAccentMat(w0.secondaryHex, 0.78),
      matWire: makeWireMat(w0.secondaryHex, 0.52),
    };

    // World 1: culinary-ribbon
    const ribbon = {
      knot: trackGeo(new THREE.TorusKnotGeometry(1.02, 0.14, 150, 24, 2, 5)),
      haloA: trackGeo(new THREE.TorusGeometry(1.75, 0.012, 12, 100)),
      haloB: trackGeo(new THREE.TorusGeometry(2.08, 0.009, 12, 100)),
      disc: trackGeo(new THREE.CylinderGeometry(0.55, 0.55, 0.03, 48)),
      matBody: makePrimaryMat(w1.primaryHex),
      matRim: makeAccentMat(w1.secondaryHex, 0.72),
      matSilver: makeAccentMat(w1.primaryHex, 0.65),
    };

    // World 2: prism-atelier
    const prism = {
      crystal: trackGeo(new THREE.OctahedronGeometry(1.05, 0)),
      satellite: trackGeo(new THREE.OctahedronGeometry(0.32, 0)),
      frameRing: trackGeo(new THREE.TorusGeometry(1.85, 0.014, 14, 96)),
      matFacet: trackMat(
        new THREE.MeshStandardMaterial({
          color: new THREE.Color("#0e1318"),
          emissive: new THREE.Color(w2.primaryHex),
          emissiveIntensity: 0.28,
          metalness: 0.92,
          roughness: 0.12,
          flatShading: true,
          transparent: true,
          opacity: 0.95,
        }),
        0.95
      ),
      matWire: makeWireMat(w2.secondaryHex, 0.48),
      matAccent: makeAccentMat(w2.primaryHex, 0.82),
    };

    // World 3: monolith-estate
    const monolith = {
      slabTall: trackGeo(new THREE.BoxGeometry(0.68, 2.5, 0.68)),
      slabCantilever: trackGeo(new THREE.BoxGeometry(2.15, 0.42, 0.78)),
      slabBase: trackGeo(new THREE.BoxGeometry(1.45, 0.34, 1.35)),
      frame: trackGeo(new THREE.BoxGeometry(2.45, 2.65, 1.65)),
      matStone: makePrimaryMat(w3.primaryHex),
      matBeam: makeAccentMat(w3.secondaryHex, 0.75),
      matWire: makeWireMat(w3.primaryHex, 0.35),
    };

    // World 4: orbital-enterprise
    const orbital = {
      lattice: trackGeo(new THREE.IcosahedronGeometry(1.22, 2)),
      innerCore: trackGeo(new THREE.OctahedronGeometry(0.64, 0)),
      orbitA: trackGeo(new THREE.TorusGeometry(1.78, 0.015, 14, 100)),
      orbitB: trackGeo(new THREE.TorusGeometry(2.05, 0.011, 14, 100)),
      node: trackGeo(new THREE.SphereGeometry(0.08, 12, 12)),
      matLattice: makeWireMat(w4.primaryHex, 0.56),
      matCore: makePrimaryMat(w4.primaryHex),
      matOrbit: makeAccentMat(w4.secondaryHex, 0.78),
      matNode: makeAccentMat(w4.primaryHex, 0.92),
    };

    return {
      geos,
      mats,
      kinetic,
      ribbon,
      prism,
      monolith,
      orbital,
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
    const damp = 1 - Math.exp(-5 * dt);
    const t = state.clock.elapsedTime;

    const { activeWorldIndex, scrollProgress, pointerX, pointerY } = universeState;

    const root = rootRef.current;
    if (!root) return;

    const inRange = scrollProgress > 0.05 && scrollProgress < 0.62;
    root.visible = inRange;
    if (!inRange) return;

    pointerSmoothRef.current.x = THREE.MathUtils.lerp(
      pointerSmoothRef.current.x,
      pointerX,
      damp
    );
    pointerSmoothRef.current.y = THREE.MathUtils.lerp(
      pointerSmoothRef.current.y,
      pointerY,
      damp
    );

    const baseX = isMobile ? 0 : 1.35;
    root.position.set(
      baseX + pointerSmoothRef.current.x * 0.25,
      0.15 + pointerSmoothRef.current.y * 0.18 + Math.sin(t * 0.7) * 0.07,
      -11.2
    );

    const weights = weightsRef.current;
    for (let i = 0; i < 5; i++) {
      const target = i === activeWorldIndex ? 1 : 0;
      weights[i] = THREE.MathUtils.lerp(weights[i], target, damp);
      const w = weights[i];

      const grp = worldGroupRefs.current[i];
      if (!grp) continue;

      grp.visible = w > 0.01;
      if (!grp.visible) continue;

      const scaleBase = isMobile ? 0.72 : 1.0;
      grp.scale.setScalar(scaleBase * (0.55 + 0.45 * w));

      const twist = (1 - w) * 0.8;
      grp.rotation.set(
        pointerSmoothRef.current.y * 0.18 + Math.sin(t * 0.35 + i) * 0.08,
        t * (0.16 + i * 0.02) + twist + pointerSmoothRef.current.x * 0.25,
        twist * 0.35
      );

      for (const child of grp.children) {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material;
        if (mat && !Array.isArray(mat)) {
          const baseOp =
            typeof mat.userData.baseOpacity === "number"
              ? mat.userData.baseOpacity
              : 1;
          mat.opacity = baseOp * w;
        }
      }
    }
  });

  const { kinetic, ribbon, prism, monolith, orbital } = resources;

  return (
    <group ref={rootRef} position={[isMobile ? 0 : 1.35, 0.15, -11.2]}>
      {/* 0: Kineta Labs - kinetic-rings */}
      <group
        ref={(el) => {
          worldGroupRefs.current[0] = el;
        }}
      >
        <mesh
          geometry={kinetic.ringOuter}
          material={kinetic.matTeal}
          rotation={[0.45, 0.2, 0]}
        />
        <mesh
          geometry={kinetic.ringMid}
          material={kinetic.matBlue}
          rotation={[-0.65, 0.4, 0.3]}
        />
        <mesh
          geometry={kinetic.ringInner}
          material={kinetic.matDark}
          rotation={[0.85, -0.3, 0.5]}
        />
        <mesh geometry={kinetic.core} material={kinetic.matWire} />
      </group>

      {/* 1: Nocturne Table - culinary-ribbon */}
      <group
        ref={(el) => {
          worldGroupRefs.current[1] = el;
        }}
      >
        <mesh geometry={ribbon.knot} material={ribbon.matBody} />
        <mesh
          geometry={ribbon.haloA}
          material={ribbon.matRim}
          rotation={[Math.PI * 0.38, 0.15, 0]}
        />
        <mesh
          geometry={ribbon.haloB}
          material={ribbon.matSilver}
          rotation={[-Math.PI * 0.32, -0.25, 0]}
        />
        <mesh
          geometry={ribbon.disc}
          material={ribbon.matSilver}
          position={[0, -0.85, 0]}
        />
      </group>

      {/* 2: Velora Atelier - prism-atelier */}
      <group
        ref={(el) => {
          worldGroupRefs.current[2] = el;
        }}
      >
        <mesh
          geometry={prism.crystal}
          material={prism.matFacet}
          scale={[0.85, 1.48, 0.85]}
        />
        <mesh
          geometry={prism.crystal}
          material={prism.matWire}
          scale={[0.92, 1.56, 0.92]}
        />
        <mesh
          geometry={prism.satellite}
          material={prism.matAccent}
          position={[1.38, 0.55, 0.35]}
        />
        <mesh
          geometry={prism.satellite}
          material={prism.matAccent}
          position={[-1.32, -0.45, -0.25]}
        />
        <mesh
          geometry={prism.frameRing}
          material={prism.matAccent}
          rotation={[Math.PI * 0.42, 0.35, 0]}
        />
      </group>

      {/* 3: Monolith Living - monolith-estate */}
      <group
        ref={(el) => {
          worldGroupRefs.current[3] = el;
        }}
      >
        <mesh
          geometry={monolith.slabTall}
          material={monolith.matStone}
          position={[-0.35, 0.15, 0]}
        />
        <mesh
          geometry={monolith.slabCantilever}
          material={monolith.matBeam}
          position={[0.35, 0.52, 0.18]}
        />
        <mesh
          geometry={monolith.slabBase}
          material={monolith.matStone}
          position={[0.1, -0.92, -0.1]}
        />
        <mesh geometry={monolith.frame} material={monolith.matWire} />
      </group>

      {/* 4: Aether Systems - orbital-enterprise */}
      <group
        ref={(el) => {
          worldGroupRefs.current[4] = el;
        }}
      >
        <mesh geometry={orbital.lattice} material={orbital.matLattice} />
        <mesh geometry={orbital.innerCore} material={orbital.matCore} />
        <mesh
          geometry={orbital.orbitA}
          material={orbital.matOrbit}
          rotation={[Math.PI * 0.3, 0.4, 0]}
        />
        <mesh
          geometry={orbital.orbitB}
          material={orbital.matOrbit}
          rotation={[-Math.PI * 0.35, -0.35, 0]}
        />
        <mesh
          geometry={orbital.node}
          material={orbital.matNode}
          position={[1.78, 0, 0]}
        />
        <mesh
          geometry={orbital.node}
          material={orbital.matNode}
          position={[-1.45, 0.85, 0.4]}
        />
      </group>
    </group>
  );
}
