"use client";

import { useSyncExternalStore } from "react";

// Lets a page section tell the nav that the screen has gone dark.
type Scene = "dark" | null;

let scene: Scene = null;
const listeners = new Set<() => void>();

export function setScene(next: Scene) {
  if (next === scene) return;
  scene = next;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useScene() {
  return useSyncExternalStore(
    subscribe,
    () => scene,
    () => null
  );
}
