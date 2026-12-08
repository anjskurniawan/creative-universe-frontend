"use client";

import type { CSSProperties } from "react";
import type { SubAppCardProps } from "./card.types";
import { useCardMedia } from "./useCardMedia";
import { CardMedia } from "./CardMedia";
import { CardProfile } from "./CardProfile";
import styles from "./SubAppCard.module.css";

/** One sub-app poster; its parent owns carousel positioning and motion. */
export function SubAppCard({
  app,
  decorative = false,
  active = false,
  className,
  ...props
}: SubAppCardProps) {
  const media = useCardMedia(app, active);
  const { showPortrait, showVideo, memberVideoLoading } = media;
  return (
    <div
      {...props}
      style={{ "--poster-color": app.color, ...props.style } as CSSProperties}
      className={[styles.card, className].filter(Boolean).join(" ")}
      data-sub-app={app.id}
      data-member-video={
        (app.profile?.memberCard && (showVideo || showPortrait)) || undefined
      }
      data-member-card={app.profile?.memberCard || undefined}
      data-profile-footer={app.profile?.separateFooter || undefined}
      data-profile-name-hidden={app.profile?.hideName || undefined}
      aria-busy={memberVideoLoading || undefined}
      data-account-profile={app.profile?.accountProfile || undefined}
    >
      <CardMedia app={app} decorative={decorative} media={media} />
      <CardProfile app={app} decorative={decorative} />
    </div>
  );
}
