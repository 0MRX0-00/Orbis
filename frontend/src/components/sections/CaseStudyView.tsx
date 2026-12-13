"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, Layers } from "lucide-react";
import type { ProjectWorld, WorldGeometryKind } from "@/config/site";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

function WorldGeometryOverlay({
  geometry,
  primaryHex,
  secondaryHex,
}: {
  geometry: WorldGeometryKind;
  primaryHex: string;
  secondaryHex: string;
}) {
  switch (geometry) {
    case "kinetic-rings":
      return (
        <svg
          viewBox="0 0 600 320"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="300" cy="160" r="118" stroke={primaryHex} strokeWidth="1.2" strokeOpacity="0.65" />
          <ellipse cx="300" cy="160" rx="164" ry="58" transform="rotate(-18 300 160)" stroke={secondaryHex} strokeWidth="1.2" strokeOpacity="0.7" />
          <ellipse cx="300" cy="160" rx="164" ry="58" transform="rotate(24 300 160)" stroke="#cbd5e1" strokeWidth="0.9" strokeOpacity="0.4" />
          <circle cx="300" cy="160" r="26" stroke={secondaryHex} strokeWidth="1.5" />
          <circle cx="300" cy="160" r="4" fill={secondaryHex} />
        </svg>
      );
    case "culinary-ribbon":
      return (
        <svg
          viewBox="0 0 600 320"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M40 210 C150 90, 260 250, 360 130 C430 48, 510 175, 565 110"
            stroke={primaryHex}
            strokeWidth="1.6"
            strokeOpacity="0.75"
          />
          <path
            d="M40 232 C160 120, 255 270, 360 155 C435 72, 515 198, 565 138"
            stroke={secondaryHex}
            strokeWidth="1.1"
            strokeOpacity="0.65"
          />
          <circle cx="360" cy="142" r="54" stroke="#cbd5e1" strokeWidth="0.9" strokeDasharray="4 5" strokeOpacity="0.45" />
        </svg>
      );
    case "prism-atelier":
      return (
        <svg
          viewBox="0 0 600 320"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <polygon points="300,36 410,160 300,284 190,160" stroke={primaryHex} strokeWidth="1.3" strokeOpacity="0.75" />
          <polygon points="300,68 378,160 300,252 222,160" stroke={secondaryHex} strokeWidth="1" strokeOpacity="0.65" />
          <line x1="300" y1="36" x2="300" y2="284" stroke="#cbd5e1" strokeWidth="0.8" strokeOpacity="0.35" />
          <line x1="190" y1="160" x2="410" y2="160" stroke="#cbd5e1" strokeWidth="0.8" strokeOpacity="0.35" />
        </svg>
      );
    case "monolith-estate":
      return (
        <svg
          viewBox="0 0 600 320"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <rect x="195" y="64" width="68" height="196" stroke={primaryHex} strokeWidth="1.2" strokeOpacity="0.7" />
          <rect x="275" y="42" width="76" height="218" stroke={secondaryHex} strokeWidth="1.4" strokeOpacity="0.8" />
          <rect x="363" y="96" width="52" height="164" stroke="#cbd5e1" strokeWidth="1" strokeOpacity="0.45" />
          <line x1="120" y1="260" x2="480" y2="260" stroke="#cbd5e1" strokeWidth="0.9" strokeOpacity="0.4" />
        </svg>
      );
    case "orbital-enterprise":
      return (
        <svg
          viewBox="0 0 600 320"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="300" cy="160" r="98" stroke={primaryHex} strokeWidth="1.3" strokeOpacity="0.75" />
          <circle cx="300" cy="160" r="64" stroke={secondaryHex} strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.6" />
          <polygon points="300,92 359,194 241,194" stroke="#cbd5e1" strokeWidth="1" strokeOpacity="0.55" />
          <circle cx="398" cy="160" r="5" fill={primaryHex} />
          <circle cx="202" cy="160" r="4" fill={secondaryHex} />
        </svg>
      );
  }
}

function WorldHeaderCanvas({ project }: { project: ProjectWorld }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });
  const reducedMotion = usePrefersReducedMotion();
  const { primaryHex, secondaryHex, fogHex, geometry, particleSpeed } =
    project.worldConfig;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frameId = 0;
    let width = 0;
    let height = 0;

    const particles = Array.from({ length: 48 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      r: 0.8 + (i % 3) * 0.7,
      speed: (0.00018 + (i % 5) * 0.00008) * Math.max(0.4, particleSpeed),
      phase: i * 0.65,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    let tick = 0;
    let isDisposed = false;
    const render = () => {
      if (isDisposed) return;
      tick += reducedMotion ? 0 : 0.016;
      const px = (pointerRef.current.x - 0.5) * 32;
      const py = (pointerRef.current.y - 0.5) * 24;

      ctx.fillStyle = fogHex;
      ctx.fillRect(0, 0, width, height);

      const g1 = ctx.createRadialGradient(
        width * 0.35 + px,
        height * 0.42 + py,
        12,
        width * 0.35 + px,
        height * 0.42 + py,
        Math.max(width, height) * 0.55
      );
      g1.addColorStop(0, `${primaryHex}36`);
      g1.addColorStop(1, "transparent");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * 0.7 - px * 0.8,
        height * 0.58 - py * 0.8,
        12,
        width * 0.7 - px * 0.8,
        height * 0.58 - py * 0.8,
        Math.max(width, height) * 0.45
      );
      g2.addColorStop(0, `${secondaryHex}28`);
      g2.addColorStop(1, "transparent");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      for (const p of particles) {
        if (!reducedMotion) {
          p.y = (p.y - p.speed + 1) % 1;
        }
        const x = p.x * width + Math.sin(tick + p.phase) * 8 + px * 0.35;
        const y = p.y * height + py * 0.35;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.phase % 2 > 1 ? `${secondaryHex}88` : "#cbd5e155";
        ctx.fill();
      }

      if (!reducedMotion) {
        frameId = window.requestAnimationFrame(render);
      }
    };

    const handleResize = () => {
      resize();
      if (reducedMotion) render();
    };

    resize();
    window.addEventListener("resize", handleResize);
    render();

    return () => {
      isDisposed = true;
      window.removeEventListener("resize", handleResize);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [fogHex, particleSpeed, primaryHex, reducedMotion, secondaryHex]);

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: (e.clientX - rect.left) / Math.max(1, rect.width),
          y: (e.clientY - rect.top) / Math.max(1, rect.height),
        };
      }}
      className="relative aspect-[16/9] min-h-[260px] w-full overflow-hidden rounded-xl border border-[#cbd5e1]/20 bg-[#0e1318]"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 md:p-10">
        <WorldGeometryOverlay
          geometry={geometry}
          primaryHex={primaryHex}
          secondaryHex={secondaryHex}
        />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#cbd5e1]/15 bg-[#05070a]/85 px-5 py-3 font-mono-label text-[11px] tracking-[0.18em] text-[#94a3b8] uppercase">
        <span>WORLD // {geometry}</span>
        <span className="text-[#cbd5e1]">{project.index} / 05</span>
      </div>
    </div>
  );
}

export function CaseStudyView({
  project,
  nextProject,
}: {
  project: ProjectWorld;
  nextProject: ProjectWorld;
}) {
  const initiateHref = `/?type=${encodeURIComponent(
    project.services[0] || "Business Website Development"
  )}#contact`;

  return (
    <main className="min-h-screen bg-[#05070a] px-6 pt-28 pb-24 text-[#e8eef5] md:px-12 md:pt-36">
      <div className="mx-auto max-w-6xl space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="space-y-8"
        >
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono-label text-xs tracking-[0.2em] text-[#94a3b8] uppercase transition-colors hover:text-[#38bdf8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Digital Worlds</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#2d8b8f]/60 bg-[#1b5e63]/20 px-3.5 py-1 font-mono-label text-[11px] tracking-widest text-[#cbd5e1] uppercase">
              {project.industry}
            </span>
            <span className="rounded-full border border-[#cbd5e1]/20 bg-[#0e1318] px-3.5 py-1 font-mono-label text-[11px] tracking-widest text-[#94a3b8] uppercase">
              {project.year}
            </span>
          </div>

          <h1 className="font-display text-4xl leading-[0.98] font-extrabold tracking-tight text-[#e8eef5] md:text-7xl">
            {project.name}
          </h1>

          <p className="max-w-3xl text-lg leading-relaxed text-[#cbd5e1] md:text-xl">
            {project.overview}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          <WorldHeaderCanvas project={project} />
        </motion.div>

        <div className="grid gap-10 border-y border-[#cbd5e1]/15 py-14 md:grid-cols-12">
          <div className="space-y-4 md:col-span-6">
            <h2 className="font-mono-label text-xs tracking-[0.2em] text-[#38bdf8] uppercase">
              01 — The Challenge
            </h2>
            <p className="text-base leading-relaxed text-[#cbd5e1]">
              {project.challenge}
            </p>
          </div>
          <div className="space-y-4 md:col-span-6">
            <h2 className="font-mono-label text-xs tracking-[0.2em] text-[#2d8b8f] uppercase">
              02 — Our Approach
            </h2>
            <p className="text-base leading-relaxed text-[#cbd5e1]">
              {project.approach}
            </p>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-[#cbd5e1]/20 bg-[#0e1318] p-7">
            <div className="flex items-center gap-2 font-mono-label text-xs tracking-widest text-[#94a3b8] uppercase">
              <Layers className="h-4 w-4 text-[#2d8b8f]" />
              <span>Concept Deliverables</span>
            </div>
            <ul className="mt-5 space-y-3">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="border-b border-[#cbd5e1]/15 pb-3 text-sm text-[#e8eef5] last:border-none last:pb-0"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#cbd5e1]/20 bg-[#0e1318] p-7">
            <div className="space-y-4">
              <p className="font-mono-label text-xs tracking-widest text-[#94a3b8] uppercase">
                Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#cbd5e1]/20 bg-[#161d24] px-3.5 py-1.5 font-mono-label text-xs text-[#cbd5e1]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-8">
              <MagneticButton
                href={initiateHref}
                dataCursor="BUILD"
                className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e1]/30 bg-[#cbd5e1] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#05070a] uppercase transition-colors hover:border-[#38bdf8] hover:bg-[#38bdf8]"
              >
                <span>Initiate Similar World</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-[#cbd5e1]/20 bg-[#0e1318] p-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono-label text-xs tracking-widest text-[#2d8b8f] uppercase">
              Next Concept World // {nextProject.index}
            </p>
            <h3 className="font-display mt-1 text-2xl font-bold text-[#e8eef5]">
              {nextProject.name}
            </h3>
            <p className="mt-1 text-xs text-[#94a3b8]">{nextProject.industry}</p>
          </div>
          <Link
            href={`/work/${nextProject.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e1]/25 bg-[#161d24] px-5 py-3 text-xs font-semibold tracking-widest text-[#cbd5e1] uppercase transition-colors hover:border-[#38bdf8] hover:text-[#38bdf8]"
          >
            <span>Enter Next World</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
