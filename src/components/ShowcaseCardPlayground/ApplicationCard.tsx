"use client";

import { ProductCard, CardPreview, Image, Content, Text, Footer } from "@react-spectrum/s2/Card";
import { Button } from "@react-spectrum/s2/Button";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./ShowcaseCardPlayground.module.css";
import { application } from "./showcase.data";

export default function ApplicationCard({ onOpen }: { onOpen: () => void }) {
  return (
    <ProductCard styles={style({ width: "full", alignSelf: "stretch" })}>
      <CardPreview>
        <div className={styles.previewMedia}>
          <Image slot="preview" src={application.artwork} alt="" styles={style({ width: "full", height: "full", objectFit: "cover" })} />
        </div>
      </CardPreview>
      <Image slot="thumbnail" src={application.thumbnail} alt="" />
      <Content>
        <Text slot="title">{application.name}</Text>
        <Text slot="description">{application.description}</Text>
      </Content>
      <Footer>
        <Button variant="primary" onPress={onOpen}>Open application</Button>
      </Footer>
    </ProductCard>
  );
}
