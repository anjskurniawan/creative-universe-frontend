"use client";

import { Container } from "@/components/Layout";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import NotificationHeader from "./NotificationHeader";
import NotificationList from "./NotificationList";
import { useNotifications } from "./notifications.state";

export default function NotificationsPage() {
  const { items, toggleRead, dismiss } = useNotifications();
  return (
    <Container variant="compact" className="py-4 sm:py-6">
      <div className={style({ paddingBottom: 16 })}>
        <LinkButton href="/navbar" variant="secondary" size="M">Back to Navbar</LinkButton>
      </div>
      <section className={`rounded-xl ${style({ backgroundColor: "layer-1" })}`}>
        <NotificationHeader />
        <NotificationList items={items} onToggleRead={toggleRead} onDismiss={dismiss} isPreview={false} />
      </section>
    </Container>
  );
}
