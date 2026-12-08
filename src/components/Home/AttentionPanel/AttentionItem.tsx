import { ListViewItem, Text } from "@react-spectrum/s2/ListView";
import ReviewLink from "@react-spectrum/s2/icons/ReviewLink";
import FileUser from "@react-spectrum/s2/icons/FileUser";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { AttentionItemData } from "./attention.types";

// Return the native collection node directly so ListView owns its collection and interaction states.
export function renderAttentionItem(item: AttentionItemData) {
  return (
    <ListViewItem key={item.id} id={item.id} textValue={item.title} hasChildItems href={`/home/attention/${item.id}`}>
      {item.id === "review-design-request" ? <ReviewLink /> : <FileUser />}
      <Text>{item.title}</Text>
      <Text slot="description" styles={style({ fontSize: "ui-xs" })}>{item.description}</Text>
    </ListViewItem>
  );
}
