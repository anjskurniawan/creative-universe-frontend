"use client";

import { Avatar } from "@react-spectrum/s2/Avatar";
import { Link } from "@react-spectrum/s2/Link";


import { LinkButton, Text } from "@react-spectrum/s2/LinkButton";
import Settings from "@react-spectrum/s2/icons/Settings";
import InfoCircle from "@react-spectrum/s2/icons/InfoCircle";

import { useMobileViewport } from "@/hooks/useMobileViewport";
import { usePrototypeAccount } from "@/providers/PrototypeAccountProvider";
import { getAccountAvatar } from "@/providers/prototypeAccount";
import AccountOverview from "./AccountOverview";
import styles from "./MyProfile.module.css";



export default function MyProfile() {
  const { account } = usePrototypeAccount();
  const actionSize = useMobileViewport() ? "M" : "L";
  const firstName = account.name.trim().split(/\s+/)[0];

  return (
    <main lang="id" className={`w-full flex-1 ${styles.overview}`}>
      <header className="text-center">
        <div className={styles.hero}>
          <h1 className={`wrap-anywhere ${styles.welcome}`}>
            {firstName ? `Selamat datang, ${firstName}` : "Selamat datang di Creative Universe"}
          </h1>
        </div>
        <div className={styles.heroActions}>
          <LinkButton href="/account#account-details" variant="accent" size={actionSize}>
            <InfoCircle />
            <Text>Lihat detail akun</Text>
          </LinkButton>
          <LinkButton href="/account/settings" staticColor="white" size={actionSize}>
            <Settings />
            <Text>Buka pengaturan</Text>
          </LinkButton>
        </div>
      </header>

      <div className={styles.overviewGrid}>
        <aside aria-labelledby="profile-name" className={styles.profileSummary}>
          <div className={styles.profileIdentity}>
            <Avatar src={getAccountAvatar(account.name, account.avatarSrc)} size={102} alt="" />
            <h2 id="profile-name" className={`wrap-anywhere ${styles.profileName}`}>{account.name}</h2>
            <LinkButton href="/account/settings" fillStyle="outline">Edit profil</LinkButton>

          </div>

          <div className={styles.profileDetails}>
            <div className={styles.profileRow}>
              <p className="wrap-anywhere">{account.email ?? "Email belum tersedia"}</p>
              <Link href="/account/settings">Lihat pengaturan profil</Link>
            </div>
            <div className={styles.profileRow}>
              <p>{account.source === "Doran" ? "Kata sandi dikelola oleh Doran" : "Kata sandi akun lokal"}</p>
              <Link href="/account/settings?section=security">Lihat pengaturan keamanan</Link>
            </div>
            <div className={styles.profileRow}>
              <p className="wrap-anywhere">@{account.username}</p>
              <p>{account.roleLabel} · {account.division}</p>
              <p>{account.source === "Doran" ? "Akun Doran" : "Akun lokal"}</p>
            </div>
          </div>
        </aside>

        <div className={`min-w-0 ${styles.workspace}`}>
          <AccountOverview account={account} />
        </div>
      </div>
    </main>
  );
}
