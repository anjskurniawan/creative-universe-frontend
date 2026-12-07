import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export default function AttentionPanel() {
  return (
    <section aria-labelledby="attention-heading" className={`flex min-w-0 flex-col gap-4 rounded-lg p-4 ${style({ backgroundColor: "layer-1" })}`}>
      <h2 id="attention-heading" className={style({ font: "title", color: "gray-900" })}>Need Your Attention</h2>
      <p className={style({ font: "ui-sm", color: "gray-700" })}>No items need your attention.</p>
    </section>
  );
}
