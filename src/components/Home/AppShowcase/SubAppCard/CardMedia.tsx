import Image from "next/image";
import type { SubAppCardData } from "../showcase.types";
import type { useCardMedia } from "./useCardMedia";
import { ProfileAvatar } from "./ProfileAvatar";
import styles from "./SubAppCard.module.css";

interface CardMediaProps {
  app: SubAppCardData;
  decorative: boolean;
  media: ReturnType<typeof useCardMedia>;
}

export function CardMedia({ app, decorative, media }: CardMediaProps) {
  const { portrait, showPortrait, showVideo, videoRef, memberVideoLoading, setFailedPortrait, setVideoReady } = media;
  return (
    <>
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
    </>
  );
}
