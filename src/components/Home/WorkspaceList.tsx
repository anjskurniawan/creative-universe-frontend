import { Button as AriaButton } from "react-aria-components";
import WorkspacePreview from "./WorkspacePreview";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import { iconStyle, style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { WorkspaceItem } from "./workspace.types";

const titleStyle = style({ font: "title", fontWeight: "medium", color: "heading" });
const detailStyle = style({ font: "ui-sm", color: "gray-700" });
const rowStyle = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  backgroundColor: { default: "transparent", isHovered: "gray-100", isPressed: "gray-200" },
  borderRadius: "default",
  outlineColor: "focus-ring",
  outlineWidth: 2,
  outlineOffset: -2,
  outlineStyle: { default: "none", isFocusVisible: "solid" },
});

interface WorkspaceListProps {
  id: string;
  title: string;
  items: readonly WorkspaceItem[];
}

export default function WorkspaceList({ id, title, items }: WorkspaceListProps) {
  if (!items.length) return null;
  return (
    <section aria-labelledby={id} className="flex min-w-0 flex-col gap-2">
      <h2 id={id} className={titleStyle}>{title}</h2>
      <ul className="m-0 list-none p-0">
        {items.map(item => (
          <li key={item.id}>
            <WorkspacePreview title={item.title} description={item.status ? `${item.description} · ${item.status}` : item.description} detail={item.detail}>
              <AriaButton className={state => `flex min-h-14 w-full min-w-0 items-center gap-2 px-2 py-2 text-left ${rowStyle(state)}`}>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className={style({ font: "ui", fontWeight: "medium" })}>{item.title}</span>
                  <span className={detailStyle}>{item.description}</span>
                  {item.status && <span className={style({ font: "detail", color: "neutral-subdued" })}>{item.status}</span>}
                </span>
                <ChevronRight styles={iconStyle({ size: "S", color: "neutral" })} />
              </AriaButton>
            </WorkspacePreview>
          </li>
        ))}
      </ul>
    </section>
  );
}
