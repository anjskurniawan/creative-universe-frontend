"use client";

import NextImage from "next/image";

import { Card, CardPreview, Image, Text, Footer } from "@react-spectrum/s2/Card";
import { Button } from "@react-spectrum/s2/Button";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./ApplicationCard.module.css";
import type { ApplicationCardData } from "./showcase.types";

interface ApplicationCardProps {
  application: ApplicationCardData;
  onOpen: () => void;
}

export default function ApplicationCard({ application, onOpen }: ApplicationCardProps) {
  return (
    <Card size="L" density="compact" styles={style({ width: "full", alignSelf: "stretch" })}>
      <CardPreview>
        <div className={styles.artwork}>
          {application.artwork.startsWith("/images/sub-apps/") ? (
            <NextImage src={application.artwork} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" style={{ objectFit: "cover" }} />
          ) : (
            <Image
            src={application.artwork}
            alt=""
            styles={style({ width: "full", height: "full", objectFit: "cover" })}
          />
          )}
        </div>
      </CardPreview>
      <div className={styles.information}>
        <div className={`${styles.logo} ${style({ backgroundColor: "base", borderRadius: "default" })}`}>
          <Image
            src={application.thumbnail}
            alt=""
            styles={style({ width: "full", height: "full", objectFit: "contain" })}
          />
        </div>
        <div className={styles.copy}>
          <Text slot="title">{application.name}</Text>
          <Text slot="description">{application.description}</Text>
        </div>
        <Footer>
          <div className={styles.actions}>
            <Button size="L" variant="primary" onPress={onOpen}>
              Open application
            </Button>
          </div>
        </Footer>
      </div>
    </Card>
  );
}
