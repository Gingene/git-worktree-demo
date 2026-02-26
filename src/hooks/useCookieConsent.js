import { useState } from "react";

const STORAGE_KEY = "cookie-consent";
const EXPIRY_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

function readConsent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function shouldShowBanner() {
  const consent = readConsent();
  if (!consent || !consent.timestamp) return true;
  return Date.now() - consent.timestamp > EXPIRY_MS;
}

export function useCookieConsent() {
  const [showBanner, setShowBanner] = useState(() => shouldShowBanner());

  function saveConsent(accepted) {
    const value = { accepted, timestamp: Date.now() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    setShowBanner(false);
  }

  function acceptAll() {
    saveConsent(true);
  }

  function acceptNecessary() {
    saveConsent(false);
  }

  return { showBanner, acceptAll, acceptNecessary };
}
