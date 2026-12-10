"use client";

import type { ReactNode } from "react";
import { ThemeProvider, useTheme } from "@/providers/ThemeProvider";
import { PrototypeAccountProvider } from "@/providers/PrototypeAccountProvider";
import { PrototypeRoleProvider } from "@/providers/PrototypeRoleProvider";
import { MessagesProvider } from "@/components/Messages";
import { NotificationsProvider } from "@/components/Notifications";
import { useRouter } from "next/navigation";
import { Provider } from "@react-spectrum/s2/Provider";
import { ToastContainer } from "@react-spectrum/s2/Toast";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

declare module "@react-spectrum/s2/Provider" {
  interface RouterConfig {
    routerOptions: NonNullable<
      Parameters<ReturnType<typeof useRouter>["push"]>[1]
    >;
  }
}

function ProviderContent({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const { isDarkMode } = useTheme();

  return (
    <Provider
      locale="en-US"
      colorScheme={isDarkMode ? "dark" : "light"}
      background="base"
      styles={style({ display: "flex", flexDirection: "column", flexGrow: 1 })}
      router={{ navigate: router.push }}
    >
      <NotificationsProvider>
        <MessagesProvider>
          <PrototypeRoleProvider>
            <PrototypeAccountProvider>{children}</PrototypeAccountProvider>
          </PrototypeRoleProvider>
        </MessagesProvider>
      </NotificationsProvider>
      <ToastContainer />
    </Provider>
  );
}

export function ClientProvider({ children }: { children: ReactNode }) {
  return <ThemeProvider><ProviderContent>{children}</ProviderContent></ThemeProvider>;
}
