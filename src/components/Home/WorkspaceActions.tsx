import WorkspacePreview from "./WorkspacePreview";
import { Button as AriaButton } from "react-aria-components";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import VectorDraw from "@react-spectrum/s2/icons/VectorDraw";
import Filmstrip from "@react-spectrum/s2/icons/Filmstrip";
import Camera from "@react-spectrum/s2/icons/Camera";
import ArrowRight from "@react-spectrum/s2/icons/ArrowRight";
import styles from "./WorkspaceActions.module.css";
import { iconStyle, style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { WorkspaceAction } from "./workspace.types";

const actionStyle = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  backgroundColor: { default: "transparent", isHovered: "gray-100", isPressed: "gray-200" },
  borderRadius: "default",
  outlineColor: "focus-ring",
  outlineWidth: 2,
  outlineOffset: -2,
  outlineStyle: { default: "none", isFocusVisible: "solid" },
});

const tileStyle = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  backgroundColor: { default: "layer-1", isHovered: "gray-100", isPressed: "gray-200" },
  borderColor: "gray-300",
  borderWidth: 1,
  borderStyle: "solid",
  borderRadius: "lg",
  outlineColor: { default: "focus-ring", forcedColors: "Highlight" },
  outlineWidth: 2,
  outlineOffset: 2,
  outlineStyle: { default: "none", isFocusVisible: "solid" },
  font: "ui",
  fontWeight: "medium",
  color: "neutral",
});

const actionIcons = { design: VectorDraw, video: Filmstrip, photo: Camera };

interface WorkspaceActionsProps {
  id: string;
  title: string;
  actions: readonly WorkspaceAction[];
  variant?: "list" | "tiles";
}

export default function WorkspaceActions({ id, title, actions, variant = "list" }: WorkspaceActionsProps) {
  if (!actions.length) return null;
  const isTile = variant === "tiles";
  return (
    <section aria-labelledby={id} className="flex min-w-0 flex-col gap-2">
      <h2 id={id} className={style({ font: "title", fontWeight: "medium", color: "heading" })}>{title}</h2>
      <ul className={isTile ? `m-0 grid list-none gap-3 p-0 ${styles.tiles}` : "m-0 grid list-none gap-1 p-0 sm:grid-cols-2"}>
        {actions.map(action => {
          const Icon = action.icon ? actionIcons[action.icon] : null;
          return (
            <li key={action.id} className="min-w-0">
              <WorkspacePreview title={action.title} description={action.description}>
                {isTile ? (
                  <AriaButton className={state => `flex h-full min-h-28 w-full flex-col items-start justify-between gap-3 p-3 text-left ${tileStyle(state)}`}>
                    {Icon && <Icon aria-hidden="true" styles={iconStyle({ size: "XL", color: "neutral" })} />}
                    <span>{action.title}</span>
                    <ArrowRight aria-hidden="true" styles={iconStyle({ size: "S", color: "neutral" })} />
                  </AriaButton>
                ) : (
                  <AriaButton className={state => `flex min-h-11 w-full items-center justify-between gap-2 px-2 py-2 text-left ${actionStyle(state)} ${style({ font: "ui", color: "neutral" })}`}>
                    <span>{action.title}</span>
                    <ChevronRight styles={iconStyle({ size: "S", color: "neutral" })} />
                  </AriaButton>
                )}
              </WorkspacePreview>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
