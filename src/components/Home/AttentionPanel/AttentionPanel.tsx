import AttentionList from "./AttentionList";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export default function AttentionPanel() {
  return (
    <section aria-labelledby="attention-heading" className="flex min-w-0 flex-col gap-3">
      <h2 id="attention-heading" className={style({ font: "title", fontWeight: "medium", color: "gray-900" })}>Need Attention</h2>
      <AttentionList />
    </section>
  );
}
