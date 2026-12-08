"use client";

import { useSyncExternalStore } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

const clockFormatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function subscribeClock(onChange: () => void) {
  const timer = window.setInterval(onChange, 1000);
  return () => window.clearInterval(timer);
}

function getClockSnapshot() {
  return clockFormatter.format(new Date());
}

function getServerClockSnapshot() {
  return "--:--";
}

interface GreetingProps {
  date: string;
  name: string;
  division: string;
}

export default function Greeting({ date, name, division }: GreetingProps) {
  const time = useSyncExternalStore(subscribeClock, getClockSnapshot, getServerClockSnapshot);

  return (
    <section aria-labelledby="home-greeting" className="flex min-w-0 flex-col gap-0.5">
      <p className={style({ font: "detail-sm", fontSize: { default: "detail-sm", lg: "ui" }, color: "gray-700" })}>{date}{" | "}<span className="tabular-nums">{time}</span></p>
      <h1 id="home-greeting" className={style({ font: "heading-xl", fontSize: { default: "heading-xl", lg: "heading-2xl", "2xl": "heading-3xl" }, fontWeight: "medium", color: "gray-900" })}>Good Morning</h1>
      <p className={style({ font: "ui-sm", fontSize: { default: "ui-sm", lg: "ui" }, color: "gray-700" })}>
        <span className={style({ fontWeight: "medium", color: "gray-900" })}>{name}</span>
        {" - "}{division}
      </p>
    </section>
  );
}
