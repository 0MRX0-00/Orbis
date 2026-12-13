"use client";

import { useSyncExternalStore } from "react";

export type SectionId = "hero" | "work" | "services" | "about" | "contact";

export interface UniverseState {
  scrollProgress: number;
  sectionProgress: number;
  activeSection: SectionId;
  activeWorldIndex: number;
  activeServiceIndex: number;
  contactOpen: boolean;
  contactProjectType: string;
  pointerX: number;
  pointerY: number;
  pointerVelocity: number;
  isTouchDevice: boolean;
  reducedMotion: boolean;
}

const INITIAL_UNIVERSE_STATE: UniverseState = Object.freeze({
  scrollProgress: 0,
  sectionProgress: 0,
  activeSection: "hero",
  activeWorldIndex: 0,
  activeServiceIndex: -1,
  contactOpen: false,
  contactProjectType: "Business Website Development",
  pointerX: 0,
  pointerY: 0,
  pointerVelocity: 0,
  isTouchDevice: false,
  reducedMotion: false,
});

export const universeState: UniverseState = { ...INITIAL_UNIVERSE_STATE };

let currentSnapshot: UniverseState = INITIAL_UNIVERSE_STATE;
const listeners = new Set<() => void>();

function notifyListeners(): void {
  for (const listener of listeners) {
    listener();
  }
}

/**
 * Mutates high-frequency spatial fields silently without notifying React
 * subscribers so 60fps Three.js and scroll loops cause zero React re-renders.
 */
export function updateUniverseRealtime(
  partial: Partial<
    Pick<
      UniverseState,
      "scrollProgress" | "sectionProgress" | "pointerX" | "pointerY" | "pointerVelocity"
    >
  >
): void {
  if (partial.scrollProgress !== undefined) {
    universeState.scrollProgress = partial.scrollProgress;
  }
  if (partial.sectionProgress !== undefined) {
    universeState.sectionProgress = partial.sectionProgress;
  }
  if (partial.pointerX !== undefined) {
    universeState.pointerX = partial.pointerX;
  }
  if (partial.pointerY !== undefined) {
    universeState.pointerY = partial.pointerY;
  }
  if (partial.pointerVelocity !== undefined) {
    universeState.pointerVelocity = partial.pointerVelocity;
  }
}

/**
 * Mutates universe state and notifies subscribers only when shallow values change.
 */
export function setUniverseState(partial: Partial<UniverseState>): void {
  let changed = false;

  (Object.keys(partial) as (keyof UniverseState)[]).forEach((key) => {
    const nextValue = partial[key];
    if (nextValue !== undefined && !Object.is(universeState[key], nextValue)) {
      (universeState as unknown as Record<keyof UniverseState, unknown>)[key] =
        nextValue;
      changed = true;
    }
  });

  if (!changed) return;

  currentSnapshot = { ...universeState };
  notifyListeners();
}

export function openContactPortal(projectType?: string): void {
  if (projectType !== undefined) {
    setUniverseState({
      contactOpen: true,
      contactProjectType: projectType,
    });
    return;
  }
  setUniverseState({ contactOpen: true });
}

export function closeContactPortal(): void {
  setUniverseState({ contactOpen: false });
}

export function subscribeUniverse(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getUniverseSnapshot(): UniverseState {
  return currentSnapshot;
}

function getServerUniverseSnapshot(): UniverseState {
  return INITIAL_UNIVERSE_STATE;
}

export function useUniverseSelector<T>(
  selector: (state: UniverseState) => T
): T {
  const snapshot = useSyncExternalStore(
    subscribeUniverse,
    getUniverseSnapshot,
    getServerUniverseSnapshot
  );
  return selector(snapshot);
}
