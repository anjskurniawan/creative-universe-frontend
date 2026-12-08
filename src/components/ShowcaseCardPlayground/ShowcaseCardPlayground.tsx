"use client";

import { Container } from "@/components/Layout";
import { useState } from "react";
import { Link } from "@react-spectrum/s2/Link";
import { Switch } from "@react-spectrum/s2/Switch";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { useTheme } from "@/providers/ThemeProvider";
import styles from "./ShowcaseCardPlayground.module.css";
import {
  FullImageCard,
  ApplicationCard,
  ProfileCard,
  ModularMetricCard,
  EditorialMetricCard,
  ScheduleCard,
  AnnouncementCard,
  application,
  announcement,
  profile,
  workflow,
  schedule,
  DashboardCard
} from "@/components/ShowcaseCards";

export default function ShowcaseCardPlayground() {
  const { isDarkMode, setDarkMode } = useTheme();
  const [action, setAction] = useState("No action selected");

  return (
    <Container variant="wide" className="flex flex-1 flex-col gap-8 py-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col items-start gap-2">
          <Link href="/playground">UI Playground</Link>
          <h1 className={style({ font: "heading-xl", fontWeight: "bold" })}>
            Showcase Card
          </h1>
          <p className={style({ font: "body", color: "gray-700" })}>
            Native Spectrum 2 · 5:7 Showcase card exploration
          </p>
        </div>
        <Switch isSelected={isDarkMode} onChange={setDarkMode}>
          Dark mode
        </Switch>
      </header>

      <section aria-label="Native card variants" className={styles.gallery}>
        <div className={styles.sample}>
          <h2 className={style({ font: "title" })}>Full image</h2>
          <div className={styles.cardFrame}>
            <FullImageCard
              name={application.name}
              artwork={application.artwork}
              onOpen={() => setAction("Open Creative Studio poster")}
            />
          </div>
        </div>

        <div className={styles.sample}>
          <h2 className={style({ font: "title" })}>Application</h2>
          <div className={styles.cardFrame}>
            <ApplicationCard
              application={application}
              onOpen={() => setAction("Open Creative Studio")}
            />
          </div>
        </div>

        <div className={styles.sample}>
          <h2 className={style({ font: "title" })}>Profile</h2>
          <div className={styles.cardFrame}>
            <ProfileCard data={profile} />
          </div>
        </div>

        <div className={styles.sample}>
          <h2 className={style({ font: "title" })}>Daily workflow · Modular</h2>
          <div className={styles.cardFrame}>
            <ModularMetricCard workflow={workflow} />
          </div>
        </div>

        <div className={styles.sample}>
          <h2 className={style({ font: "title" })}>Daily workflow · Editorial</h2>
          <div className={styles.cardFrame}>
            <EditorialMetricCard
              workflow={workflow}
              date="Tuesday, 8 December"
            />
          </div>
        </div>

        <div className={styles.sample}>
          <h2 className={style({ font: "title" })}>Schedule</h2>
          <div className={styles.cardFrame}>
            <ScheduleCard
              events={schedule}
              month="December"
              day="08"
              weekday="Tuesday"
            />
          </div>
        </div>

        <div className={styles.sample}>
          <h2 className={style({ font: "title" })}>Announcement</h2>
          <div className={styles.cardFrame}>
            <AnnouncementCard
              announcement={announcement}
              onRead={() => setAction("Read December update")}
            />
          </div>
        </div>

        <div className={styles.sample}>
          <h2 className={style({ font: "title" })}>Dashboard</h2>
          <div className={styles.cardFrame}>
            <DashboardCard
              name="Dashboard"
              description="Explore your workspace."
              onOpen={() => setAction("Open dashboard")}
            />
          </div>
        </div>
      </section>

      <p role="status" className={style({ font: "ui-sm", color: "gray-700" })}>Preview action: {action}</p>
    </Container>
  );
}
