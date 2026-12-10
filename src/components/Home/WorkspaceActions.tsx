import WorkspacePreview from "./WorkspacePreview";
import { Button as AriaButton } from "react-aria-components";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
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

interface WorkspaceActionsProps {
  id: string;
  title: string;
  actions: readonly WorkspaceAction[];
}

export default function WorkspaceActions({ id, title, actions }: WorkspaceActionsProps) {
  if (!actions.length) return null;
  return (
    <section aria-labelledby={id} className="flex min-w-0 flex-col gap-2">
      <h2 id={id} className={style({ font: "title", fontWeight: "medium", color: "heading" })}>{title}</h2>
      <ul className="m-0 grid list-none gap-1 p-0 sm:grid-cols-2">
        {actions.map(action => (
          <li key={action.id} className="min-w-0">
            <WorkspacePreview title={action.title} description={action.description}>
              <AriaButton className={state => `flex min-h-11 w-full items-center justify-between gap-2 px-2 py-2 text-left ${actionStyle(state)} ${style({ font: "ui", color: "neutral" })}`}>
                <span>{action.title}</span>
                <ChevronRight styles={iconStyle({ size: "S", color: "neutral" })} />
              </AriaButton>
            </WorkspacePreview>
          </li>
        ))}
      </ul>
    </section>
  );
}
