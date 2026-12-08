"use client";
import { useState } from "react";
import styles from "./profile-avatar.module.css";
export function ProfileAvatar({
  name,
  url,
}: {
  name: string;
  url?: string | null;
}) {
  const [failed, setFailed] = useState<string | null>(null);
  return (
    <span className={styles.avatar} aria-hidden="true">
      {url && failed !== url ? (
        // Session-protected images and blob previews use the browser directly.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt="" onError={() => setFailed(url)} />
      ) : (
        name.trim().charAt(0).toUpperCase()
      )}
    </span>
  );
}
