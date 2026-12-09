import { Button } from "@react-spectrum/s2/Button";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import WorkspacePreview from "./WorkspacePreview";
import type { WorkspaceAction } from "./workspace.types";

export default function DashboardAccess({ action }: { action: WorkspaceAction }) {
  return (
    <section aria-label={action.title} className="min-w-0">
      <WorkspacePreview title={action.title} description={action.description}>
        <Button variant="secondary">{action.title}</Button>
      </WorkspacePreview>
      <p className={`mt-2 ${style({ font: "ui-sm", color: "gray-700" })}`}>{action.description}</p>
    </section>
  );
}
