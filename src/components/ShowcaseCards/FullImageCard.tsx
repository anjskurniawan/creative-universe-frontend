"use client";

import NextImage from "next/image";

import { Card, CardPreview, Image } from "@react-spectrum/s2/Card";
import { Button as AriaButton } from "react-aria-components";
import { focusRing, style } from "@react-spectrum/s2/style" with { type: "macro" };
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./FullImageCard.module.css";

const actionVisuals = style<{ isFocusVisible: boolean; isHovered: boolean; isPressed: boolean }>({
  ...focusRing(),
  borderRadius: "lg",
  backgroundColor: {
    default: "transparent",
    isHovered: "transparent-black-50",
    isPressed: "transparent-black-100",
  },
});

interface FullImageCardProps {
  name: string;
  artwork: string;
  video?: string;
  active?: boolean;
  onOpen: () => void;
}

export default function FullImageCard({ name, artwork, video, active = true, onOpen }: FullImageCardProps) {
  const reducedMotion = useReducedMotion();
  const shouldPlayVideo = Boolean(video && active && !reducedMotion);

  return (
    <div className={styles.frame}>
      <Card size="L" variant="quiet" styles={style({ width: "full", alignSelf: "stretch" })}>
        <CardPreview>
          <div className={styles.media}>
            {shouldPlayVideo ? (
              <video src={video} poster={artwork} muted loop playsInline autoPlay preload="metadata" aria-hidden="true" />
            ) : (
              artwork.startsWith("/images/sub-apps/") ? (
              <NextImage src={artwork} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" style={{ objectFit: "cover" }} />
            ) : (
              <Image src={artwork} alt="" styles={style({ width: "full", height: "full", objectFit: "cover" })} />
            )
            )}
          </div>
        </CardPreview>
      </Card>
      <AriaButton
        aria-label={`Open ${name}`}
        data-showcase-drag-surface
        className={(state) => `${styles.action} ${actionVisuals(state)}`}
        onPress={onOpen}
      />
    </div>
  );
}
