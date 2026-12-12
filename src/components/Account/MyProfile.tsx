"use client";

import { usePrototypeAccount } from "@/providers/PrototypeAccountProvider";
import Hero from "./Hero";
import ProfileSummary from "./ProfileSummary";
import AccountOverview from "./AccountOverview";
import styles from "./MyProfile.module.css";

export default function MyProfile() {
  const { account } = usePrototypeAccount();

  return (
    <div lang="id" className={`w-full flex-1 ${styles.overview}`}>
      <Hero name={account.name} />

      <div className={styles.overviewGrid}>
        <ProfileSummary account={account} className={styles.profileSummary} />

        <div className={`min-w-0 ${styles.workspace}`}>
          <AccountOverview account={account} />
        </div>
      </div>
    </div>
  );
}
