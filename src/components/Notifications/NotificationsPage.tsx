"use client";

import { AppShell, Container } from "@/components/Layout";
import { Divider } from "@react-spectrum/s2/Divider";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import NotificationList from "./NotificationList";
import { useNotifications } from "./notifications.state";

export default function NotificationsPage() {
  const { items, toggleRead, dismiss } = useNotifications();

  return (
    <AppShell>
      <Container variant="compact" className="flex flex-1 flex-col gap-4 py-6 md:py-8">
        <header className="min-w-0">
          <h1 id="notifications-page-heading" className={style({ font: "heading-lg", color: "neutral" })}>
            Notifications
          </h1>
        </header>
        <Divider size="S" />
        <section aria-labelledby="notifications-page-heading" className={`min-w-0 ${style({backgroundColor: "layer-2"})}`}>
          <NotificationList items={items} onToggleRead={toggleRead} onDismiss={dismiss} isPreview={false} />
        </section>
      </Container>
    </AppShell>
  );
}
