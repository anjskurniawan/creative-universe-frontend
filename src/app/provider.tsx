"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { MessagesProvider } from "@/components/Navbar/NavbarActions/UtilityActions/Messages/messages.state";
import { NotificationsProvider } from "@/components/Navbar/NavbarActions/UtilityActions/NotificationCenter/notifications.state";
import { useRouter } from "next/navigation";
import { Provider } from "@react-spectrum/s2/Provider";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

declare module "@react-spectrum/s2/Provider" {
  interface RouterConfig {
    routerOptions: NonNullable<
      Parameters<ReturnType<typeof useRouter>["push"]>[1]
    >;
  }
}

const ThemeContext = createContext<{ isDarkMode: boolean; setDarkMode: (value: boolean) => void }>({
  isDarkMode: false,
  setDarkMode: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ClientProvider({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const [isDarkMode, setDarkMode] = useState(false);

  return (
    <ThemeContext.Provider value={{ isDarkMode, setDarkMode }}>
    <Provider
      locale="en-US"
      colorScheme={isDarkMode ? "dark" : "light"}
      background="base"
      styles={style({ display: "flex", flexDirection: "column", flexGrow: 1 })}
      router={{ navigate: router.push }}
    >
      <NotificationsProvider>
        <MessagesProvider>{children}</MessagesProvider>
      </NotificationsProvider>
    </Provider>
    </ThemeContext.Provider>
  );
}
