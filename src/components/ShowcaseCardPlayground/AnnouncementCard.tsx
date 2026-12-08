"use client";

import { Card, CardPreview, Content, Text, Footer } from "@react-spectrum/s2/Card";
import { Badge } from "@react-spectrum/s2/Badge";
import { Button } from "@react-spectrum/s2/Button";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./ShowcaseCardPlayground.module.css";
import ImageIllustration from "@react-spectrum/s2/illustrations/gradient/generic1/Image";
import { announcement } from "./showcase.data";

export default function AnnouncementCard({ onRead }: { onRead: () => void }) {
  return (
    <Card styles={style({ width: "full", alignSelf: "stretch" })}>
      <CardPreview>
        <div className={styles.previewMedia}><ImageIllustration /></div>
        <Badge variant="yellow" styles={style({ position: "absolute", top: 16, insetEnd: 16 })}>New</Badge>
      </CardPreview>
      <Content>
        <Text slot="title">{announcement.title}</Text>
        <Text slot="description">{announcement.description}</Text>
      </Content>
      <Footer>
        <Button variant="secondary" onPress={onRead}>Read announcement</Button>
      </Footer>
    </Card>
  );
}
