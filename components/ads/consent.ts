"use client";

import { useSyncExternalStore } from "react";

const KEY = "ad-consent-v1";
const EVENT = "ad-consent-change";

export type AdConsent = "granted" | "denied" | null;

function read(): AdConsent {
  try {
    const value = window.localStorage.getItem(KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** "pending" on the server and during hydration, so nothing is rendered too early. */
export function useAdConsent(): AdConsent | "pending" {
  return useSyncExternalStore<AdConsent | "pending">(subscribe, read, () => "pending");
}

export function setAdConsent(value: AdConsent): void {
  try {
    if (value === null) window.localStorage.removeItem(KEY);
    else window.localStorage.setItem(KEY, value);
  } catch {
    /* storage blocked: the choice only lasts until reload */
  }
  window.dispatchEvent(new Event(EVENT));
}
