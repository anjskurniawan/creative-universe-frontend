import { Dialog, DialogTrigger, Button, ButtonGroup, Heading, Content } from "@react-spectrum/s2/Dialog";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { WorkspaceAction } from "./workspace.types";

export default function DashboardAccess({ action }: { action: WorkspaceAction }) {
  return (
    <section aria-label={action.title} className="min-w-0">
      <DialogTrigger>
        <Button variant="secondary">{action.title}</Button>
        <Dialog size="S">
          {({ close }) => (
            <>
              <Heading slot="title">{action.title}</Heading>
              <Content>
                <div className="flex flex-col gap-3">
                  <p>{action.description}</p>
                  <p className={style({ font: "ui-sm", color: "gray-700" })}>Dashboard preview. The dedicated dashboard is not connected yet.</p>
                </div>
              </Content>
              <ButtonGroup><Button variant="primary" onPress={close}>Close</Button></ButtonGroup>
            </>
          )}
        </Dialog>
      </DialogTrigger>
      <p className={`mt-2 ${style({ font: "ui-sm", color: "gray-700" })}`}>{action.description}</p>
    </section>
  );
}
