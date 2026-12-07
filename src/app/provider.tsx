"use client";

import type { ReactNode } from "react";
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

export function ClientProvider({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();

  return (
    <Provider
      locale="en-US"
      colorScheme="light"
      styles={style({ display: "flex", flexDirection: "column", flexGrow: 1 })}
      router={{ navigate: router.push }}
    >
      {children}
    </Provider>
  );
}
