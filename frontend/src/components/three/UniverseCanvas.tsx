"use client";

import { Component, useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PORTFOLIO_WORLDS } from "@/config/site";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import { setUniverseState, universeState, updateUniverseRealtime } from "@/lib/universeStore";
import CameraRig from "./CameraRig";
import ParticleField from "./ParticleField";
import PortfolioWorlds3D from "./PortfolioWorlds3D";
import ResonantCore from "./ResonantCore";
import ServicesObjects3D from "./ServicesObjects3D";
import { DOME_FRAGMENT_SHADER, DOME_VERTEX_SHADER } from "./shaders";

const emptySubscribe = () => () => {};

class CanvasBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <UniverseFallback /> : this.props.children;
  }
}

// Scales the shared clock so reduced-motion runs the same scene at a calmer pace.
function ClockScaler({ scale }: { scale: number }) {
  const acc = useRef(0);
  useFrame((state, delta) => {
    acc.current += Math.min(delta, 0.1) * scale;
    state.clock.elapsedTime = acc.current;
  }, -1000);
  return null;
}

function checkWebGLAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function subscribeResize(callback: () => void): () => void {
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
}

function getIsMobileSnapshot(): boolean {
  return typeof window !== "undefined" ? window.innerWidth < 768 : false;
}

function subscribeVisibility(callback: () => void): () => void {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

function getIsTabHiddenSnapshot(): boolean {
  return typeof document !== "undefined"
    ? document.visibilityState === "hidden"
    : false;
}

function SceneAtmosphere() {
  const domeRef = useRef<THREE.Mesh>(null);
  const fogRef = useRef<THREE.FogExp2>(null);

  const colorARef = useRef(new THREE.Color("#05070a"));
  const colorBRef = useRef(new THREE.Color("#0e1318"));
  const accentRef = useRef(new THREE.Color("#2d8b8f"));
  const fogTargetRef = useRef(new THREE.Color("#05070a"));

  const domeGeometry = useMemo(() => new THREE.SphereGeometry(62, 32, 24), []);
  const domeMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: DOME_VERTEX_SHADER,
        fragmentShader: DOME_FRAGMENT_SHADER,
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uColorA: { value: new THREE.Color("#05070a") },
          uColorB: { value: new THREE.Color("#0e1318") },
          uAccent: { value: new THREE.Color("#2d8b8f") },
          uScroll: { value: 0 },
        },
      }),
    []
  );

  useEffect(() => {
    return () => {
      domeGeometry.dispose();
      domeMaterial.dispose();
    };
  }, [domeGeometry, domeMaterial]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const damp = 1 - Math.exp(-3.2 * dt);

    const { scrollProgress, activeSection, activeWorldIndex, pointerVelocity } =
      universeState;

    // Gentle exponential decay of pointerVelocity when idle
    if (pointerVelocity > 0.001) {
      updateUniverseRealtime({
        pointerVelocity: pointerVelocity * Math.exp(-3.8 * dt),
      });
    }

    const activeWorld =
      PORTFOLIO_WORLDS[activeWorldIndex] ?? PORTFOLIO_WORLDS[0];

    if (activeSection === "work") {
      colorARef.current.set(activeWorld.worldConfig.fogHex);
      colorBRef.current.set("#0e1318");
      accentRef.current.set(activeWorld.worldConfig.primaryHex);
      fogTargetRef.current.set(activeWorld.worldConfig.fogHex);
    } else if (activeSection === "services") {
      colorARef.current.set("#05070a");
      colorBRef.current.set("#0b1218");
      accentRef.current.set("#38bdf8");
      fogTargetRef.current.set("#05080d");
    } else if (activeSection === "about" || activeSection === "contact") {
      colorARef.current.set("#05070a");
      colorBRef.current.set("#0c1116");
      accentRef.current.set("#2d8b8f");
      fogTargetRef.current.set("#05070a");
    } else {
      colorARef.current.set("#05070a");
      colorBRef.current.set("#0e1318");
      accentRef.current.set("#2d8b8f");
      fogTargetRef.current.set("#05070a");
    }

    const domeMesh = domeRef.current;
    if (domeMesh) {
      const domeMat = domeMesh.material as THREE.ShaderMaterial;
      const uniforms = domeMat.uniforms;
      uniforms.uTime.value = state.clock.elapsedTime;
      uniforms.uScroll.value = scrollProgress;
      (uniforms.uColorA.value as THREE.Color).lerp(colorARef.current, damp);
      (uniforms.uColorB.value as THREE.Color).lerp(colorBRef.current, damp);
      (uniforms.uAccent.value as THREE.Color).lerp(accentRef.current, damp);
      domeMesh.position.copy(state.camera.position);
    }

    if (fogRef.current) {
      fogRef.current.color.lerp(fogTargetRef.current, damp);
      const targetDensity =
        activeSection === "work" ? 0.048 : activeSection === "contact" ? 0.036 : 0.042;
      fogRef.current.density = THREE.MathUtils.lerp(
        fogRef.current.density,
        targetDensity,
        damp
      );
    }
  });

  return (
    <>
      <fogExp2 ref={fogRef} attach="fog" args={["#05070a", 0.042]} />
      <mesh
        ref={domeRef}
        geometry={domeGeometry}
        material={domeMaterial}
        frustumCulled={false}
      />
    </>
  );
}

function UniverseFallback() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#05070a]"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-75"
        style={{
          background:
            "radial-gradient(circle at 50% 44%, rgba(45,139,143,0.18) 0%, rgba(14,19,24,0.65) 42%, #05070a 80%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 65% 32%, rgba(56,189,248,0.12) 0%, transparent 45%)",
        }}
      />
      <svg
        className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 opacity-25 md:h-[760px] md:w-[760px]"
        viewBox="0 0 600 600"
        fill="none"
      >
        <circle
          cx="300"
          cy="300"
          r="250"
          stroke="#2d8b8f"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <circle cx="300" cy="300" r="190" stroke="#cbd5e1" strokeWidth="0.75" />
        <circle
          cx="300"
          cy="300"
          r="128"
          stroke="#38bdf8"
          strokeWidth="0.75"
          strokeOpacity="0.65"
        />
      </svg>
    </div>
  );
}

export default function UniverseCanvas() {
  const reducedMotion = usePrefersReducedMotion();

  const webGLSupported = useSyncExternalStore(
    emptySubscribe,
    checkWebGLAvailable,
    () => false
  );

  const isMobile = useSyncExternalStore(
    subscribeResize,
    getIsMobileSnapshot,
    () => false
  );

  const tabHidden = useSyncExternalStore(
    subscribeVisibility,
    getIsTabHiddenSnapshot,
    () => false
  );

  useEffect(() => {
    let lastX = 0;
    let lastY = 0;
    let lastTime = performance.now();
    let initialized = false;

    const pushPointer = (clientX: number, clientY: number, isTouch: boolean) => {
      const width = window.innerWidth || 1;
      const height = window.innerHeight || 1;
      const nx = (clientX / width) * 2 - 1;
      const ny = -(clientY / height) * 2 + 1;
      const now = performance.now();

      let velocity = 0;
      if (initialized) {
        const dt = Math.max((now - lastTime) / 1000, 0.008);
        const dist = Math.hypot(nx - lastX, ny - lastY);
        velocity = Math.min(2.0, (dist / dt) * 0.25);
      } else {
        initialized = true;
      }

      lastX = nx;
      lastY = ny;
      lastTime = now;

      setUniverseState({ isTouchDevice: isTouch });
      updateUniverseRealtime({
        pointerX: nx,
        pointerY: ny,
        pointerVelocity: velocity,
      });
    };

    const handlePointerMove = (e: PointerEvent) => {
      pushPointer(e.clientX, e.clientY, e.pointerType === "touch");
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) {
        pushPointer(touch.clientX, touch.clientY, true);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  useEffect(() => {
    setUniverseState({ reducedMotion });
  }, [reducedMotion]);

  if (!webGLSupported) {
    return <UniverseFallback />;
  }

  return (
    <div
      className="fixed inset-0 z-0 h-[100lvh] pointer-events-none"
      aria-hidden="true"
    >
      <CanvasBoundary>
      <Canvas
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => e.preventDefault());
        }}
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        frameloop={tabHidden ? "never" : "always"}
        camera={{ position: [0, 0, 5.5], fov: 44, near: 0.1, far: 120 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
      >
        <color attach="background" args={["#05070a"]} />
        <ambientLight intensity={0.45} color="#cbd5e1" />
        <directionalLight position={[4, 6, 5]} intensity={1.8} color="#cbd5e1" />
        <pointLight position={[-4, -2, 3]} intensity={1.9} color="#2d8b8f" />
        <pointLight position={[3, 2, -12]} intensity={2.2} color="#38bdf8" />
        <pointLight position={[-3, 1, -21]} intensity={1.8} color="#2d8b8f" />

        <ClockScaler scale={reducedMotion ? 0.35 : 1} />
        <SceneAtmosphere />
        <CameraRig />
        <ResonantCore isMobile={isMobile} />
        <ParticleField isMobile={isMobile} />
        <PortfolioWorlds3D isMobile={isMobile} />
        <ServicesObjects3D isMobile={isMobile} />
      </Canvas>
      </CanvasBoundary>
    </div>
  );
}
