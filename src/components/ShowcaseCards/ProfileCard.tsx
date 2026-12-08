"use client";

import { Card, CardPreview, Text } from "@react-spectrum/s2/Card";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { StatusLight } from "@react-spectrum/s2/StatusLight";
import type { ComponentProps } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import GearSetting from "@react-spectrum/s2/illustrations/gradient/generic1/GearSetting";
import styles from "./ProfileCard.module.css";
import type { ProfileData } from "./showcase.types";

interface ProfileCardProps {
  data: ProfileData;
  status?: string;
  statusVariant?: ComponentProps<typeof StatusLight>["variant"];
}

export default function ProfileCard({ data, status = "Available", statusVariant = "positive" }: ProfileCardProps) {
  return (
    <Card size="L" density="compact" styles={style({ width: "full", alignSelf: "stretch" })}>
      <CardPreview>
        <div className={`${styles.artwork} ${style({ backgroundColor: "gray-100" })}`}>
          <GearSetting />
        </div>
      </CardPreview>
      <div className={styles.information}>
        <div className={styles.avatar}>
          <Avatar src={data.avatar} alt="" size={64} isOverBackground />
        </div>
        <div className={styles.copy}>
          <Text slot="title">{data.name}</Text>
          <Text slot="description">{data.role} · {data.division}</Text>
        </div>
        <div className={styles.status}>
          <StatusLight size="S" variant={statusVariant}>{status}</StatusLight>
        </div>
      </div>
    </Card>
  );
}
