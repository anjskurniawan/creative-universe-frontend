"use client";

import { Card, CardPreview, Image } from "@react-spectrum/s2/Card";
import { Button as AriaButton } from "react-aria-components";
import { focusRing, style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./FullImageCard.module.css";

interface FullImageCardProps {
  name: string;
  artwork: string;
  video?: string;
  active?: boolean;
  onOpen: () => void;
}

export default function FullImageCard({ name, artwork, video, active = true, onOpen }: FullImageCardProps) {
  return (
    <div className={styles.frame}>
      <Card size="L" variant="quiet" styles={style({ width: "full", alignSelf: "stretch" })}>
        <CardPreview>
          <div className={styles.media}>
            {video && active ? (
              <video src={video} poster={artwork} muted loop playsInline autoPlay preload="metadata" aria-hidden="true" />
            ) : (
              <Image src={artwork} alt="" styles={style({ width: "full", height: "full", objectFit: "cover" })} />
            )}
          </div>
        </CardPreview>
      </Card>
      <AriaButton
        aria-label={`Open ${name}`}
        data-showcase-drag-surface
        className={`${styles.action} ${style({ ...focusRing(), borderRadius: "lg" })}`}
        onPress={onOpen}
      />
    </div>
  );
}
