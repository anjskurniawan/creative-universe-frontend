import { Divider } from "@react-spectrum/s2/Divider";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export default function MessageFooter() {

  return (
    <footer>
      <Divider size="S" styles={style({ marginX: 16 })} />
      <div className={style({ display: "flex", justifyContent: "center", padding: 12 })}>
        <LinkButton href="/messages" variant="secondary" size="M">
          View all messages
        </LinkButton>
      </div>
    </footer>
  );
}
