"use client";

import { useState } from "react";
import { Link } from "@react-spectrum/s2/Link";
import { Switch } from "@react-spectrum/s2/Switch";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Container } from "@/components/Layout";
import Navbar, { type NavbarAction } from "@/components/Navbar";
import { useMessages } from "@/components/Messages";
import { useNotifications } from "@/components/Notifications";
import { useMobileViewport } from "@/hooks/useMobileViewport";
import { useTheme } from "@/providers/ThemeProvider";

const actionLabels: Record<NavbarAction, string> = {
  notifications: "Notifications",
  messages: "Messages",
  apps: "App Launcher",
  profile: "Account",
};

export default function NavbarPlayground() {
  const [lastAction, setLastAction] = useState<NavbarAction | null>(null);
  const { isDarkMode, setDarkMode } = useTheme();
  const isMobile = useMobileViewport();
  const { conversations } = useMessages();
  const { items } = useNotifications();
  const unreadMessages = conversations.filter(item => !item.isRead).length;
  const unreadNotifications = items.filter(item => !item.isRead).length;

  return (
    <div className={`flex min-h-dvh flex-1 flex-col ${style({ backgroundColor: "base" })}`}>
      <Navbar onAction={setLastAction} />

      <Container variant="compact" className="flex flex-1 flex-col gap-6 py-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/playground">UI Playground</Link>
          <Switch isSelected={isDarkMode} onChange={setDarkMode}>Dark mode</Switch>
        </div>

        <header className="flex flex-col gap-2">
          <h1 className={style({ font: "heading-xl" })}>Navbar</h1>
          <p className={style({ font: "body", color: "neutral-subdued" })}>
            Live component preview with the actual application theme, state and navigation.
          </p>
        </header>

        <section aria-labelledby="preview-state" className="flex flex-col gap-3">
          <h2 id="preview-state" className={style({ font: "heading" })}>Preview state</h2>
          <dl className="m-0 grid grid-cols-2 gap-4">
            {[
              ["Viewport", isMobile ? "Mobile" : "Desktop"],
              ["Theme", isDarkMode ? "Dark" : "Light"],
              ["Unread notifications", String(unreadNotifications)],
              ["Unread messages", String(unreadMessages)],
            ].map(([label, value]) => (
              <div key={label} className="flex min-w-0 flex-col gap-1">
                <dt className={style({ font: "detail", color: "neutral-subdued" })}>{label}</dt>
                <dd className={`m-0 ${style({ font: "title" })}`}>{value}</dd>
              </div>
            ))}
          </dl>
          <p role="status" className={style({ font: "body" })}>
            Last action: {lastAction ? actionLabels[lastAction] : "None"}
          </p>
        </section>

        <section aria-labelledby="qa-guide" className="flex flex-col gap-3">
          <h2 id="qa-guide" className={style({ font: "heading" })}>Visual and interaction QA</h2>
          <ul className={`m-0 flex list-disc flex-col gap-2 pl-5 ${style({ font: "body" })}`}>
            <li>Resize the browser across 768px to compare desktop popovers and mobile drawers.</li>
            <li>Open Notifications, Messages, App Launcher and Account. Desktop App Launcher retains prototype feedback.</li>
            <li>Compare light and dark themes, unread badges, icon sizing and spacing.</li>
            <li>Test keyboard focus, Escape, backdrop dismissal and focus restoration.</li>
          </ul>
          <p className={style({ font: "body-sm", color: "neutral-subdued" })}>
            Actions use live prototype state. Navigation and role changes may leave this playground.
          </p>
        </section>
      </Container>
    </div>
  );
}
