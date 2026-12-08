"use client";

import { useState } from "react";
import { Link } from "@react-spectrum/s2/Link";
import { Switch } from "@react-spectrum/s2/Switch";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { useTheme } from "@/app/provider";
import ApplicationCard from "./ApplicationCard";
import ProfileCard from "./ProfileCard";
import WorkflowCard from "./WorkflowCard";
import ScheduleCard from "./ScheduleCard";
import AnnouncementCard from "./AnnouncementCard";

export default function ShowcaseCardPlayground() {
  const { isDarkMode, setDarkMode } = useTheme();
  const [action, setAction] = useState("No action selected");
  return (
    <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-8 px-4 py-8 md:px-6 xl:px-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col items-start gap-2">
          <Link href="/">UI Playground</Link>
          <h1 className={style({ font: "heading-xl", fontWeight: "bold" })}>Showcase Card</h1>
          <p className={style({ font: "body", color: "gray-700" })}>Native Spectrum 2 card exploration · Creative Universe</p>
        </div>
        <Switch isSelected={isDarkMode} onChange={setDarkMode}>Dark mode</Switch>
      </header>
      <section aria-label="Native card variants" className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        <div className="flex min-w-0 flex-col gap-3"><h2 className={style({ font: "title" })}>Application</h2><ApplicationCard onOpen={() => setAction("Open Creative Studio")} /></div>
        <div className="flex min-w-0 flex-col gap-3"><h2 className={style({ font: "title" })}>Profile</h2><ProfileCard /></div>
        <div className="flex min-w-0 flex-col gap-3"><h2 className={style({ font: "title" })}>Daily workflow</h2><WorkflowCard /></div>
        <div className="flex min-w-0 flex-col gap-3"><h2 className={style({ font: "title" })}>Schedule</h2><ScheduleCard /></div>
        <div className="flex min-w-0 flex-col gap-3"><h2 className={style({ font: "title" })}>Announcement</h2><AnnouncementCard onRead={() => setAction("Read December update")} /></div>
      </section>
      <p role="status" className={style({ font: "ui-sm", color: "gray-700" })}>Preview action: {action}</p>
    </main>
  );
}
