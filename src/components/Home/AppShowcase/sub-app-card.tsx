"use client";
import { ProfileAvatar } from "./profile-avatar";
import { useShowcaseVideo } from "./use-showcase-video";
import Image from "next/image";
import { useState, type ComponentProps, type CSSProperties } from "react";
import styles from "./sub-app-card.module.css";

export interface SubAppCardData {
  id: string;
  name: string;
  color: string;
  artwork: string;
  video?: string;
  profile?: {
    name: string;
    role: string;
    badge?: string;
    capacity?: {
      label: string;
      tone:
        | "available"
        | "unknown"
        | "unavailable"
        | "moderate"
        | "high"
        | "very-high";
    };
    year?: string;
    label?: string;
    accountProfile?: boolean;
    memberCard?: boolean;
    separateFooter?: boolean;
    hideName?: boolean;
    avatarUrl?: string | null;
    portraitUrl?: string | null;
  };
}

interface SubAppCardProps extends ComponentProps<"div"> {
  app: SubAppCardData;
  decorative?: boolean;
  active?: boolean;
}

/** One sub-app poster; its parent owns carousel positioning and motion. */
export function SubAppCard({
  app,
  decorative = false,
  active = false,
  className,
  ...props
}: SubAppCardProps) {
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
      {app.profile?.memberCard && !showVideo && showPortrait ? (
        <Image
          src={portrait!}
          alt=""
          fill
          unoptimized
          sizes="330px"
          draggable={false}
          className={styles.artwork}
          onError={() => setFailedPortrait(portrait ?? null)}
        />
      ) : app.profile?.memberCard && !showVideo ? (
        <div className={styles.memberPortrait}>
          <div className={styles.memberAvatar}>
            <ProfileAvatar
              name={app.profile.name}
              url={app.profile.avatarUrl}
            />
          </div>
        </div>
      ) : showVideo ? (
        <video
          ref={videoRef}
          src={app.video}
          className={styles.artwork}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden={decorative || undefined}
          aria-label={decorative ? undefined : app.name}
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoReady(true)}
        />
      ) : (
        <Image
          src={app.artwork}
          alt={decorative ? "" : app.name}
          fill
          unoptimized
          sizes="(max-width: 500px) 72vw, (max-width: 900px) 47vw, 330px"
          draggable={false}
          className={styles.artwork}
        />
      )}
      {memberVideoLoading && (
        <span
          className={styles.videoSpinner}
          role="status"
          aria-label="Loading video"
        />
      )}
      {app.profile?.memberCard &&
        (app.profile.badge || !app.profile.capacity) && (
          <span className={styles.memberMark} aria-hidden="true">
            {app.profile.badge ?? app.profile.role}
          </span>
        )}
      {app.profile && (
        <div className={styles.profile} aria-hidden={decorative || undefined}>
          {app.profile.label && !app.profile.memberCard && (
            <span className={styles.profileLabel}>{app.profile.label}</span>
          )}
          {!app.profile.hideName && <strong>{app.profile.name}</strong>}
          {app.profile.capacity ? (
            <span
              className={styles.capacity}
              data-tone={app.profile.capacity.tone}
            >
              <i className={styles.capacityDot} />
              {app.profile.capacity.label}
            </span>
          ) : (
            app.profile.role && <span>{app.profile.role}</span>
          )}
        </div>
      )}
      {app.profile?.year && (
        <span className={styles.year} aria-hidden={decorative || undefined}>
          {app.profile.year}
        </span>
      )}
    </div>
  );
}
