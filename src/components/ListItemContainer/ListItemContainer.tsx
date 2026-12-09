import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Button, type ButtonProps } from "react-aria-components";
import styles from "./ListItemContainer.module.css";

interface ContainerBaseProps {
  children: ReactNode;
  className?: string;
}

export type ListItemContainerProps = ContainerBaseProps & (
  | ({ as: "article"; onPress?: never } & Omit<ComponentPropsWithoutRef<"article">, keyof ContainerBaseProps>)
  | ({ as: "button" } & Omit<ButtonProps, keyof ContainerBaseProps>)
);

/** Shared row surface. The feature owns content and interaction state. */
export default function ListItemContainer(props: ListItemContainerProps) {
  if (props.as === "button") {
    const { as, children, className = "", ...buttonProps } = props;
    return (
      <Button {...buttonProps}
        data-list-item-root={as}
        className={`list-item-container ${styles.container} ${styles.pressable} ${className}`}>
        {children}
      </Button>
    );
  }

  const { as, children, className = "", ...articleProps } = props;
  return (
    <article {...articleProps}
      data-list-item-root={as}
      className={`list-item-container ${styles.container} ${styles.article} ${className}`}>
      {children}
    </article>
  );
}
