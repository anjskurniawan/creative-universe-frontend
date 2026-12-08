"use client";
import { useEffect, useRef } from "react";
export function useShowcaseVideo(
  source: string | undefined,
  active: boolean,
  enabled = true,
  onFailure?: () => void,
) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const failureRef = useRef(onFailure);
  useEffect(() => {
    failureRef.current = onFailure;
  }, [onFailure]);
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !enabled) return;
    let disposed = false;
    let retried = false;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    let stalledTimer: ReturnType<typeof setTimeout> | undefined;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function resume() {
      if (!disposed && active && !motion.matches && video!.readyState >= 1) {
        void video!.play().catch(() => {});
      }
    }
    function syncPlayback() {
      video!.pause();
      if (video!.readyState < 1) return;
      if (active && !motion.matches) {
        if (video!.currentTime > 0.01) video!.currentTime = 0;
        resume();
      } else {
        if (Number.isFinite(video!.duration) && video!.duration > 0) {
          // Stay inside a decodable frame rather than the container's end boundary.
          const target = Math.max(
            0,
            video!.duration - Math.min(0.05, video!.duration / 2),
          );
          if (Math.abs(video!.currentTime - target) > 0.01)
            video!.currentTime = target;
        }
      }
    }
    function retryLoad() {
      if (retried) {
        failureRef.current?.();
        return;
      }
      retried = true;
      retryTimer = setTimeout(() => {
        if (!disposed) video!.load();
      }, 250);
    }
    video.addEventListener("loadedmetadata", syncPlayback);
    video.addEventListener("loadeddata", resume);
    video.addEventListener("canplay", resume);
    video.addEventListener("seeked", resume);
    video.addEventListener("error", retryLoad);
    syncPlayback();
    // Rapid start/end seeks can leave a media pipeline stuck without an error.
    // Recover only the active video, with the same bounded retry budget.
    if (active && !motion.matches) {
      stalledTimer = setTimeout(() => {
        if (!disposed && !retried && (video.seeking || video.readyState < 2)) {
          retryLoad();
        }
      }, 4000);
    }
    // An error may have fired before React attached this effect.
    if (video.error) retryLoad();
    motion.addEventListener("change", syncPlayback);
    return () => {
      disposed = true;
      clearTimeout(retryTimer);
      clearTimeout(stalledTimer);
      motion.removeEventListener("change", syncPlayback);
      video.removeEventListener("loadedmetadata", syncPlayback);
      video.removeEventListener("loadeddata", resume);
      video.removeEventListener("canplay", resume);
      video.removeEventListener("seeked", resume);
      video.removeEventListener("error", retryLoad);
      video.pause();
    };
  }, [active, enabled, source]);
  return videoRef;
}
