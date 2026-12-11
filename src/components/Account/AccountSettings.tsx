"use client";

import { Tab, TabList, TabPanel, Tabs, Text } from "@react-spectrum/s2/Tabs";
import { Link } from "@react-spectrum/s2/Link";
import { useSearchParams } from "next/navigation";
import User from "@react-spectrum/s2/icons/User";
import Lock from "@react-spectrum/s2/icons/Lock";
import Settings from "@react-spectrum/s2/icons/Settings";
import { useMobileViewport } from "@/hooks/useMobileViewport";
import { usePrototypeAccount } from "@/providers/PrototypeAccountProvider";
import ProfileSettings from "./ProfileSettings";
import SecuritySettings from "./SecuritySettings";
import PreferencesSettings from "./PreferencesSettings";
import { mutedText, pageTitle } from "./account.styles";

const panelLayout = "min-w-0 pt-3 md:pl-3 md:pt-0 ";

export default function AccountSettings() {
  const isMobile = useMobileViewport();
  const { role } = usePrototypeAccount();
  const initialSection = useSearchParams().get("section") === "security" ? "security" : "profile";

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      <header>
        <div className={`mb-3 ${mutedText}`}><Link href="/account" isQuiet>My Profile</Link></div>
        <h1 className={pageTitle} lang="en">Settings</h1>
        <p className={`mt-1 ${mutedText}`}>Kelola profil, keamanan akun, dan preferensi portal.</p>
      </header>

      <Tabs key={initialSection} defaultSelectedKey={initialSection} aria-label="Pengaturan akun" orientation={isMobile ? "horizontal" : "vertical"} keyboardActivation="manual">
        <TabList>
          <Tab id="profile"><User /><Text>Profil</Text></Tab>
          <Tab id="security"><Lock /><Text>Keamanan</Text></Tab>
          <Tab id="preferences"><Settings /><Text>Preferensi</Text></Tab>
        </TabList>
        <TabPanel id="profile" UNSAFE_className={panelLayout}>
          <ProfileSettings key={role} />
        </TabPanel>
        <TabPanel id="security" UNSAFE_className={panelLayout}>
          <SecuritySettings key={role} />
        </TabPanel>
        <TabPanel id="preferences" UNSAFE_className={panelLayout}>
          <PreferencesSettings />
        </TabPanel>
      </Tabs>
    </div>
  );
}
