"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import type { HomeRole } from "@/components/Home";
import { usePrototypeRole } from "./PrototypeRoleProvider";
import { demoPassword, getPrototypeAccount, type PrototypeAccount } from "./prototypeAccount";

type AccountChanges = Partial<Pick<PrototypeAccount, "name" | "whatsapp" | "avatarSrc" | "division" | "devices">>;

const AccountContext = createContext<{
  changes: Partial<Record<HomeRole, AccountChanges>>;
  changeLocalPassword: (current: string, replacement: string) => boolean;
  update: (role: HomeRole, values: AccountChanges) => void;
} | null>(null);

export function PrototypeAccountProvider({ children }: { children: ReactNode }) {
  const [changes, setChanges] = useState<Partial<Record<HomeRole, AccountChanges>>>({});

  const localPassword = useRef(demoPassword);

  function changeLocalPassword(current: string, replacement: string) {
    if (current !== localPassword.current) return false;
    localPassword.current = replacement;
    setChanges(previous => ({
      ...previous,
      admin: {
        ...previous.admin,
        devices: (previous.admin?.devices ?? getPrototypeAccount("admin").devices)
          .filter(device => device.current)
          .map(device => ({ ...device, activeAt: new Date().toISOString() })),
      },
    }));
    return true;
  }

  function update(role: HomeRole, values: AccountChanges) {
    setChanges(previous => ({ ...previous, [role]: { ...previous[role], ...values } }));
  }

  return <AccountContext.Provider value={{ changes, update, changeLocalPassword }}>{children}</AccountContext.Provider>;
}

export function usePrototypeAccount() {
  const context = useContext(AccountContext);
  const { role } = usePrototypeRole();
  if (!context) throw new Error("usePrototypeAccount requires PrototypeAccountProvider");

  const activeRole = role ?? "creative";
  return {
    role: activeRole,
    account: { ...getPrototypeAccount(activeRole), ...context.changes[activeRole] },
    changePassword: (current: string, replacement: string) =>
      activeRole === "admin" && context.changeLocalPassword(current, replacement),
    updateAccount: (values: AccountChanges) => context.update(activeRole, values),
  };
}
