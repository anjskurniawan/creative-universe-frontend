"use client";

import { usePrototypeAccount } from "@/providers/PrototypeAccountProvider";
import ProfileSettings from "./ProfileSettings";
import SecuritySettings from "./SecuritySettings";
import PreferencesSettings from "./PreferencesSettings";
import { pageTitle } from "./account.styles";

export default function AccountSettings({ section }: { section: "profile" | "security" | "preferences" }) {
  const { role } = usePrototypeAccount();

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      <header>
        <h1 className={pageTitle} lang="en">{section === "profile" ? "Profile" : section === "security" ? "Security" : "Preferences"}</h1>
      </header>

      {section === "profile" && <ProfileSettings key={role} />}
      {section === "security" && <SecuritySettings key={role} />}
      {section === "preferences" && <PreferencesSettings />}
    </div>
  );
}
