import { useState } from "react";
import type { SubAppCardData } from "../showcase.types";
import { useShowcaseVideo } from "./useShowcaseVideo";

export function useCardMedia(app: SubAppCardData, active: boolean) {
  const [failedVideo, setFailedVideo] = useState<string | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [failedPortrait, setFailedPortrait] = useState<string | null>(null);
  const portrait = app.profile?.portraitUrl;
  const showPortrait = Boolean(portrait) && failedPortrait !== portrait;
  const showVideo =
    Boolean(app.video) &&
    (!app.profile?.memberCard || failedVideo !== app.video);
  const videoRef = useShowcaseVideo(app.video, active, showVideo, () => {
    if (app.profile?.memberCard) setFailedVideo(app.video ?? null);
  });
  const memberVideoLoading = Boolean(
    app.profile?.memberCard && showVideo && !videoReady,
  );
  return { portrait, showPortrait, showVideo, videoRef, memberVideoLoading, setFailedPortrait, setVideoReady };
}
