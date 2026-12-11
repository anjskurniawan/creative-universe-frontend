"use client";

import type { ComponentProps, ReactNode } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { SideNavItem, SideNavItemContent, SideNavItemLink, Text } from "@react-spectrum/s2/SideNav";
import { actionLayout } from "./appSideNav.styles";
import styles from "./SidebarItem.module.css";

type BaseProps = {
  icon?: ReactNode;
  label: string;
  isDisabled?: boolean;
};

type ActionProps = BaseProps & {
  type: "action";
  icon: ReactNode;
  onPress: NonNullable<ComponentProps<typeof Button>["onPress"]>;
  id?: never;
  href?: never;
  trailing?: never;
  children?: never;
};

type NavigationProps = BaseProps & {
  type?: "navigation";
  id: string;
  href?: string;
  trailing?: ReactNode;
  children?: ReactNode;
  onPress?: never;
};

export type SidebarItemProps = ActionProps | NavigationProps;

/** Shared horizontal item API; native Button and SideNav retain their own semantics. */
export function SidebarItem(props: SidebarItemProps) {
  const { icon, label, isDisabled } = props;
  const content = <>{icon}<Text>{label}</Text></>;

  if (props.type === "action") {
    return (
      <Button
        variant="accent"
        aria-label={label}
        onPress={props.onPress}
        isDisabled={isDisabled}
        styles={actionLayout}
        UNSAFE_className={`${styles.action} `}
      >
        {content}
      </Button>
    );
  }

  return (
    <SideNavItem id={props.id} href={props.href} textValue={label} isDisabled={isDisabled}>
      <SideNavItemContent>
        {props.href ? <SideNavItemLink>{content}</SideNavItemLink> : content}
        {props.trailing}
      </SideNavItemContent>
      {props.children}
    </SideNavItem>
  );
}
