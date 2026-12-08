"use client";

import { useClock } from "./useClock";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface GreetingProps {
  greeting: string;
  date: string;
  name: string;
  division: string;
}

export default function Greeting({ greeting, date, name, division }: GreetingProps) {
  const time = useClock();

  return (
    <section
      aria-labelledby="home-greeting"
      className="flex min-w-0 flex-col gap-0.5"
    >
      <p
        className={`cu-type-detail ${style({ font: "detail-sm", color: "gray-700" })}`}
      >
        {date}
        {" | "}
        <span className="tabular-nums">{time}</span>
      </p>
      <h1
        id="home-greeting"
        className={`cu-type-display ${style({ font: "heading-xl", fontWeight: "bold", color: "gray-900" })}`}
      >
        {greeting}
      </h1>
      <p
        className={`cu-type-ui-label ${style({ font: "ui-sm", color: "gray-700" })}`}
      >
        <span className={style({ fontWeight: "medium", color: "gray-900" })}>
          {name}
        </span>
        {" - "}
        {division}
      </p>
    </section>
  );
}
