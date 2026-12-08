"use client";

import { Card, CardPreview, Text, Footer } from "@react-spectrum/s2/Card";
import { Badge } from "@react-spectrum/s2/Badge";
import { Button } from "@react-spectrum/s2/Button";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import ImageIllustration from "@react-spectrum/s2/illustrations/gradient/generic1/Image";
import styles from "./AnnouncementCard.module.css";
import type { AnnouncementData } from "./showcase.types";

interface AnnouncementCardProps { announcement: AnnouncementData; onRead: () => void }

export default function AnnouncementCard({ announcement, onRead }: AnnouncementCardProps) {
  return (
    <Card size="L" density="compact" styles={style({ width: "full", alignSelf: "stretch" })}>
      <CardPreview>
        <div className={styles.artwork}>
          <ImageIllustration />
          <Badge variant="yellow" styles={style({ position: "absolute", top: 16, insetEnd: 16 })}>New</Badge>
        </div>
      </CardPreview>
      <div className={styles.information}>
        <div className={styles.copy}>
          <Text slot="title">{announcement.title}</Text>
          <Text slot="description">{announcement.description}</Text>
        </div>
        <Footer>
          <div className={styles.actions}>
            <Button size="L" variant="secondary" onPress={onRead}>Read announcement</Button>
          </div>
        </Footer>
      </div>
    </Card>
  );
}
