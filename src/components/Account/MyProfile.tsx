"use client";

import { Avatar } from "@react-spectrum/s2/Avatar";
import { Badge } from "@react-spectrum/s2/Badge";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import Settings from "@react-spectrum/s2/icons/Settings";
import { usePrototypeAccount } from "@/providers/PrototypeAccountProvider";
import { getAccountAvatar } from "@/providers/prototypeAccount";
import AccountDetails from "./AccountDetails";
import { mutedText, pageTitle, sectionTitle, surface } from "./account.styles";

export default function MyProfile() {
  const { account } = usePrototypeAccount();

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className={pageTitle} lang="en">My Profile</h1>
          <p className={`mt-1 ${mutedText}`}>Identitas dan informasi akun Creative Universe.</p>
        </div>
        <LinkButton href="/account/settings" variant="secondary" fillStyle="outline">
          <Settings />
          <span>Buka Settings</span>
        </LinkButton>
      </header>

      <section aria-labelledby="profile-name" className={`flex items-center gap-4 border border-solid p-5 md:gap-6 md:p-8 ${surface}`}>
        <Avatar src={getAccountAvatar(account.name, account.avatarSrc)} size={80} />
        <div className="min-w-0">
          <h2 id="profile-name" className={`wrap-anywhere ${sectionTitle}`}>{account.name}</h2>
          <p className={`mt-1 ${mutedText}`}>@{account.username}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant="positive">Akun aktif</Badge>
            <Badge variant="neutral">{account.roleLabel}</Badge>
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        <section aria-labelledby="contact-title" className={`border border-solid p-5 md:p-6 ${surface}`}>
          <h2 id="contact-title" className={sectionTitle}>Kontak</h2>
          <div className="mt-5">
            <AccountDetails items={[["Email", account.email], ["WhatsApp", account.whatsapp]]} />
          </div>
        </section>
        <section aria-labelledby="membership-title" className={`border border-solid p-5 md:p-6 ${surface}`}>
          <h2 id="membership-title" className={sectionTitle}>Keanggotaan</h2>
          <div className="mt-5">
            <AccountDetails items={[["Divisi", account.division], ["Onboarding", "Selesai"], ["Sumber akun", account.source]]} />
          </div>
        </section>
      </div>
    </div>
  );
}
