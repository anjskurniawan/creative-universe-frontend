"use client";

import { Card, CardPreview, Text, Footer } from "@react-spectrum/s2/Card";
import { Button } from "@react-spectrum/s2/Button";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import GearSetting from "@react-spectrum/s2/illustrations/gradient/generic1/GearSetting";
import styles from "./DashboardCard.module.css";

export default function DashboardCard({ name, description, onOpen }: { name: string; description: string; onOpen: () => void }) {
  return (
    <Card size="L" density="compact" styles={style({ width: "full", alignSelf: "stretch" })}>
      <CardPreview>
        <div className={`${styles.media} ${style({ backgroundColor: "gray-100" })}`}><GearSetting /></div>
      </CardPreview>
      <div className={styles.content}>
        <div className="flex min-w-0 flex-col gap-1">
          <Text slot="title">{name}</Text>
          <Text slot="description">{description}</Text>
        </div>
        <Footer><div className="flex w-full justify-end"><Button size="L" variant="primary" onPress={onOpen}>Open dashboard</Button></div></Footer>
      </div>
    </Card>
  );
}
