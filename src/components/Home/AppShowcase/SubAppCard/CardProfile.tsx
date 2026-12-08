import type { SubAppCardData } from "../showcase.types";
import { CardCapacity } from "./CardCapacity";
import styles from "./SubAppCard.module.css";

interface CardProfileProps {
  app: SubAppCardData;
  decorative: boolean;
}

export function CardProfile({ app, decorative }: CardProfileProps) {
  return (
    <>
      {app.profile?.memberCard &&
        (app.profile.badge || !app.profile.capacity) && (
          <span className={styles.memberMark} aria-hidden="true">
            {app.profile.badge ?? app.profile.role}
          </span>
        )}
      {app.profile && (
        <div className={styles.profile} aria-hidden={decorative || undefined}>
          {app.profile.label && !app.profile.memberCard && (
            <span className={styles.profileLabel}>{app.profile.label}</span>
          )}
          {!app.profile.hideName && <strong>{app.profile.name}</strong>}
          {app.profile.capacity ? (
            <CardCapacity capacity={app.profile.capacity} />
          ) : (
            app.profile.role && <span>{app.profile.role}</span>
          )}
        </div>
      )}
      {app.profile?.year && (
        <span className={styles.year} aria-hidden={decorative || undefined}>
          {app.profile.year}
        </span>
      )}
    </>
  );
}
