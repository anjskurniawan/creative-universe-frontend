import { useState } from "react";
import { Card, Text } from "@react-spectrum/s2/Card";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { DialogContainer, Dialog, Button, ButtonGroup, Heading, Content } from "@react-spectrum/s2/Dialog";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import VectorDraw from "@react-spectrum/s2/icons/VectorDraw";
import Filmstrip from "@react-spectrum/s2/icons/Filmstrip";
import Camera from "@react-spectrum/s2/icons/Camera";
import { iconStyle, style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { WorkspaceAction } from "./workspace.types";
import type { WorkspaceActionVariant } from "./WorkspaceActions";
import styles from "./WorkspaceActions.module.css";

const actionIcons = { design: VectorDraw, video: Filmstrip, photo: Camera };

type ExampleVariant = Exclude<WorkspaceActionVariant, "list">;

interface QuickActionExamplesProps {
  id: string;
  actions: readonly WorkspaceAction[];
  variant: ExampleVariant;
}

const layout = {
  tiles: `gap-3 ${styles.tiles}`,
  horizontal: `gap-3 ${styles.horizontal}`,
  centered: `gap-3 ${styles.centered}`,
  compact: `gap-2 ${styles.compact}`,
  descriptive: `gap-2 ${styles.descriptive}`,
};

export default function QuickActionExamples({ id, actions, variant }: QuickActionExamplesProps) {
  const [selected, setSelected] = useState<WorkspaceAction | null>(null);
  const vertical = variant === "tiles" || variant === "centered";
  const centered = variant === "centered";
  const descriptive = variant === "descriptive";
  return (
    <section aria-labelledby={id} className="flex min-w-0 flex-col gap-2">
      <h3 id={id} className={style({ font: "title", fontWeight: "medium", color: "heading" })}>Quick Actions</h3>
      <ul className={`m-0 grid list-none p-0 ${layout[variant]}`}>
        {actions.map(action => {
          const Icon = action.icon ? actionIcons[action.icon] : null;
          return (
            <li key={action.id} className="min-w-0">
              {variant === "compact" ? (
                <ActionButton size="M" onPress={() => setSelected(action)}>
                  {Icon && <Icon />}
                  <span>{action.title}</span>
                </ActionButton>
              ) : (
                <Card
                  variant="tertiary"
                  size="M"
                  density="compact"
                  aria-label={action.title}
                  onPress={() => setSelected(action)}
                  styles={style({ width: "full" })}
                >
                  <div className={vertical
                    ? `flex min-h-20 min-w-0 flex-col gap-3 ${centered ? "items-center justify-center text-center" : "items-start justify-between"}`
                    : "flex min-w-0 items-center gap-3"}>
                    {Icon && <Icon aria-hidden="true" styles={iconStyle({ size: "L", color: "neutral" })} />}
                    <div className={`flex min-w-0 flex-col gap-1 ${vertical ? "" : "flex-1"}`}>
                      <Text slot="title" styles={style({ font: "ui", fontWeight: "medium" })}>{action.title}</Text>
                      {descriptive && <Text slot="description" styles={style({ font: "ui-sm" })}>{action.description}</Text>}
                    </div>
                    {!centered && <ChevronRight aria-hidden="true" styles={iconStyle({ size: "S", color: "neutral" })} />}
                  </div>
                </Card>
              )}
            </li>
          );
        })}
      </ul>
      <DialogContainer onDismiss={() => setSelected(null)}>
        {selected && (
          <Dialog size="S">
            {({ close }) => (
              <>
                <Heading slot="title">{selected.title}</Heading>
                <Content>
                  <div className="flex flex-col gap-3">
                    <p>{selected.description}</p>
                    <p className={style({ font: "ui-sm", color: "gray-700" })}>Prototype preview. The source workspace is not connected yet.</p>
                  </div>
                </Content>
                <ButtonGroup><Button variant="primary" onPress={close}>Close</Button></ButtonGroup>
              </>
            )}
          </Dialog>
        )}
      </DialogContainer>
    </section>
  );
}
