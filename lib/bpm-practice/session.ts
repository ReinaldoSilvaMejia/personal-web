import { useSyncExternalStore } from "react";
import type { Result } from "./exam";

/*
  Datos guardados en sessionStorage: duran mientras la pestaña siga abierta,
  también al recargar la página. No salen del navegador del alumno.
*/

export type Attempt = Result & { at: number };

const ACCESS_KEY = "bpm-practice-access";
const ATTEMPTS_KEY = "bpm-practice-attempts";
const NO_ATTEMPTS: Attempt[] = [];

const listeners = new Set<() => void>();
// Copia en memoria: la página sigue funcionando si el navegador bloquea el almacenamiento.
const memory = new Map<string, string>();

function read(key: string): string | null {
  try {
    return sessionStorage.getItem(key) ?? memory.get(key) ?? null;
  } catch {
    return memory.get(key) ?? null;
  }
}

function write(key: string, value: string) {
  memory.set(key, value);
  try {
    sessionStorage.setItem(key, value);
  } catch {
    // Sin almacenamiento disponible: queda solo en memoria.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

let cachedRaw: string | null = null;
let cachedAttempts = NO_ATTEMPTS;

function getAttempts(): Attempt[] {
  const raw = read(ATTEMPTS_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedAttempts = raw ? (JSON.parse(raw) as Attempt[]) : NO_ATTEMPTS;
    } catch {
      cachedAttempts = NO_ATTEMPTS;
    }
  }
  return cachedAttempts;
}

export function useAttempts(): Attempt[] {
  return useSyncExternalStore(subscribe, getAttempts, () => NO_ATTEMPTS);
}

export function saveAttempt(result: Result) {
  write(ATTEMPTS_KEY, JSON.stringify([...getAttempts(), { ...result, at: Date.now() }]));
}

export function useAccess(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => read(ACCESS_KEY) === "ok",
    () => false,
  );
}

export function grantAccess() {
  write(ACCESS_KEY, "ok");
}
