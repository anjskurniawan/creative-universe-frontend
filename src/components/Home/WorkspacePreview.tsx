import type { ReactNode } from "react";
import { Dialog, DialogTrigger, Button, ButtonGroup, Heading, Content } from "@react-spectrum/s2/Dialog";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface WorkspacePreviewProps {
  title: string;
  description: string;
  detail?: string;
  children: ReactNode;
}

export default function WorkspacePreview({ title, description, detail, children }: WorkspacePreviewProps) {
  return (
    <DialogTrigger>
      {children}
      <Dialog size="S">
        {({ close }) => (
          <>
            <Heading slot="title">{title}</Heading>
            <Content>
              <div className="flex flex-col gap-3">
                <p>{description}</p>
                {detail && <p>{detail}</p>}
                <p className={style({ font: "ui-sm", color: "gray-700" })}>Prototype preview. The source workspace is not connected yet.</p>
              </div>
            </Content>
            <ButtonGroup><Button variant="primary" onPress={close}>Close</Button></ButtonGroup>
          </>
        )}
      </Dialog>
    </DialogTrigger>
  );
}
