"use client";

import { AppShell, Container } from "@/components/Layout";
import { Divider } from "@react-spectrum/s2/Divider";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import NotificationList from "./NotificationList";
import { useNotifications } from "./notifications.state";

export default function NotificationsPage() {
  const { items, toggleRead, dismiss } = useNotifications();

  return (
    <AppShell className="md:h-dvh md:max-h-dvh md:overflow-hidden">
      <Container variant="full" className={`flex min-h-0 min-w-0 flex-1 flex-col md:overflow-y-auto ${style({ backgroundColor: "layer-2" })}`}>
        <header className={`sticky top-14 z-10 min-w-0 shrink-0 px-4 pt-3 pb-2 md:top-0 ${style({ backgroundColor: "layer-2" })}`}>
          <h1 id="notifications-page-heading" className={style({ font: "heading-xl", margin: 0 })}>
            Notifications
          </h1>
          <div className="mt-3"><Divider size="S" /></div>
        </header>
        <section aria-labelledby="notifications-page-heading" className="min-w-0 px-4 pb-3">
          <NotificationList items={items} onToggleRead={toggleRead} onDismiss={dismiss} isPreview={false} />
        </section>
      </Container>
    </AppShell>
  );
}
