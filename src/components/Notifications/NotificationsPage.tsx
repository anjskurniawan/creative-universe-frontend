"use client";

import { AppShell, Container } from "@/components/Layout";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import ChevronLeft from "@react-spectrum/s2/icons/ChevronLeft";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import NotificationList from "./NotificationList";
import { useNotifications } from "./notifications.state";

export default function NotificationsPage() {
  const { items, toggleRead, dismiss } = useNotifications();

  return (
    <AppShell>
      <Container variant="compact" className="flex flex-1 flex-col gap-6 py-6 md:py-8">
        <header className="flex min-w-0 flex-col items-start gap-3">
          <LinkButton href="/" variant="secondary" size="S">
            <ChevronLeft />
            Back to Home
          </LinkButton>
          <h1 id="notifications-page-heading" className={style({ font: "heading-xl" })}>
            Notifications
          </h1>
        </header>
        <section
          aria-labelledby="notifications-page-heading"
          className={style({ backgroundColor: "layer-1", borderRadius: "default", borderWidth: 1, borderStyle: "solid", borderColor: "gray-200", overflow: "hidden" })}
        >
          <NotificationList items={items} onToggleRead={toggleRead} onDismiss={dismiss} isPreview={false} />
        </section>
      </Container>
    </AppShell>
  );
}
