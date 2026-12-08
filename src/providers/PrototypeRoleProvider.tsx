"use client";

import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Dialog, DialogContainer, Button, ButtonGroup, Heading, Content } from "@react-spectrum/s2/Dialog";
import { RadioGroup, Radio } from "@react-spectrum/s2/RadioGroup";
import type { HomeRole } from "@/components/Home";

const roles: readonly { value: HomeRole; label: string; description: string }[] = [
  { value: "user", label: "User", description: "Creative services and work requests" },
  { value: "creative", label: "Creative Agent", description: "Creative production and daily workflow" },
  { value: "leader", label: "SPV / Manager", description: "Team oversight and operational workflow" },
  { value: "admin", label: "Admin", description: "Account and access administration" },
];

const storageKey = "creative-universe:prototype-role";
const changeEvent = "creative-universe:prototype-role-change";
let inMemoryRole: HomeRole | null = null;

function isRole(value: unknown): value is HomeRole {
  return roles.some(role => role.value === value);
}

function getSnapshot(): HomeRole | null {
  if (inMemoryRole) return inMemoryRole;
  try {
    const stored = sessionStorage.getItem(storageKey);
    return isRole(stored) ? stored : null;
  } catch {
    return null;
  }
}

function getServerSnapshot(): undefined {
  return undefined;
}

function subscribe(onChange: () => void) {
  window.addEventListener(changeEvent, onChange);
  return () => window.removeEventListener(changeEvent, onChange);
}

function persistRole(role: HomeRole) {
  inMemoryRole = role;
  try {
    sessionStorage.setItem(storageKey, role);
  } catch {
    // Keep the role in memory if browser storage is unavailable.
  }
  window.dispatchEvent(new Event(changeEvent));
}

interface PrototypeRoleContextValue {
  role: HomeRole | null | undefined;
  selectRole: (role: HomeRole) => void;
  openRoleSelection: () => void;
}

const PrototypeRoleContext = createContext<PrototypeRoleContextValue | null>(null);

export function usePrototypeRole() {
  const context = useContext(PrototypeRoleContext);
  if (!context) throw new Error("usePrototypeRole requires PrototypeRoleProvider");
  return context;
}

export function PrototypeRoleProvider({ children }: { children: ReactNode }) {
  const role = useSyncExternalStore<HomeRole | null | undefined>(subscribe, getSnapshot, getServerSnapshot);
  const pathname = usePathname();
  const router = useRouter();
  const [switching, setSwitching] = useState(false);
  const [draft, setDraft] = useState<HomeRole>("creative");
  const required = pathname === "/" && role === null;
  const isOpen = required || switching;

  function openRoleSelection() {
    setDraft(role ?? "creative");
    setSwitching(true);
  }

  function confirmRole() {
    persistRole(draft);
    setSwitching(false);
    if (pathname !== "/") router.push("/");
  }

  return (
    <PrototypeRoleContext.Provider value={{ role, selectRole: persistRole, openRoleSelection }}>
      {children}
      <DialogContainer onDismiss={() => setSwitching(false)}>
        {isOpen && (
          <Dialog size="S" isKeyboardDismissDisabled={required}>
            <Heading slot="title">Select your role</Heading>
            <Content>
              <div className="flex flex-col gap-4">
                <p>Choose a role to explore the Creative Universe workspace.</p>
                <RadioGroup aria-label="Prototype role" value={draft} onChange={value => { if (isRole(value)) setDraft(value); }}>
                  {roles.map(option => (
                    <Radio key={option.value} value={option.value} description={option.description}>
                      {option.label}
                    </Radio>
                  ))}
                </RadioGroup>
              </div>
            </Content>
            <ButtonGroup>
              {!required && <Button variant="secondary" onPress={() => setSwitching(false)}>Cancel</Button>}
              <Button variant="accent" onPress={confirmRole}>Continue</Button>
            </ButtonGroup>
          </Dialog>
        )}
      </DialogContainer>
    </PrototypeRoleContext.Provider>
  );
}
