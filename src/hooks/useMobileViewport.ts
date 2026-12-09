import { useSyncExternalStore } from "react";

const mobileQuery = "(width < 768px)";

function subscribeMobile(listener: () => void) {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function getMobileSnapshot() {
  return window.matchMedia(mobileQuery).matches;
}

function getServerSnapshot() {
  return false;
}

export function useMobileViewport() {
  return useSyncExternalStore(subscribeMobile, getMobileSnapshot, getServerSnapshot);
}
