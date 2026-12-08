"use client";

import { UserCard, CardPreview, Content, Text, Footer } from "@react-spectrum/s2/Card";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { StatusLight } from "@react-spectrum/s2/StatusLight";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./ShowcaseCardPlayground.module.css";
import GearSetting from "@react-spectrum/s2/illustrations/gradient/generic1/GearSetting";
import { profile } from "./showcase.data";

export default function ProfileCard() {
  return (
    <UserCard styles={style({ width: "full", alignSelf: "stretch" })}>
      <CardPreview>
        <div className={styles.previewMedia}><GearSetting /></div>
      </CardPreview>
      <Avatar src={profile.avatar} alt="" />
      <Content>
        <Text slot="title">{profile.name}</Text>
        <Text slot="description">{profile.role} · {profile.division}</Text>
      </Content>
      <Footer>
        <StatusLight size="S" variant="positive">Available</StatusLight>
      </Footer>
    </UserCard>
  );
}
