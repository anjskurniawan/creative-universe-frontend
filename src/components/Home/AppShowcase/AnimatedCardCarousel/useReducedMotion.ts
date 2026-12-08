import { useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (listener: () => void) => {
  const query = matchMedia(motionQuery);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
};
const readMotion = () => matchMedia(motionQuery).matches;
const serverMotion = () => true;
export function useReducedMotion() {
  return useSyncExternalStore(subscribeMotion, readMotion, serverMotion);
}
