"use client";

import { Card, CardPreview, Content, Text, Footer } from "@react-spectrum/s2/Card";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./ShowcaseCardPlayground.module.css";
import { schedule } from "./showcase.data";

export default function ScheduleCard() {
  return (
    <Card styles={style({ width: "full", alignSelf: "stretch" })}>
      <CardPreview>
        <div className={`${styles.previewMedia} flex w-full flex-col items-center justify-center gap-1 ${style({ backgroundColor: "gray-100" })}`}>
          <Text styles={style({ font: "ui", color: "gray-700" })}>December</Text>
          <Text styles={style({ font: "heading-2xl", fontWeight: "bold" })}>08</Text>
          <Text styles={style({ font: "title" })}>Tuesday</Text>
        </div>
      </CardPreview>
      <Content>
        <Text slot="title">Today's schedule</Text>
        <Text slot="description">Meetings and internal events.</Text>
        <ul className={`col-span-2 m-0 flex list-none flex-col gap-3 p-0 pt-3 ${style({ font: "ui" })}`}>
          {schedule.map(event => (
            <li key={event.time} className="flex items-baseline gap-3">
              <time className={style({ font: "ui-sm", color: "gray-700" })}>{event.time}</time>
              <span>{event.title}</span>
            </li>
          ))}
        </ul>
      </Content>
      <Footer><Text styles={style({ font: "ui-sm", color: "gray-700" })}>{schedule.length} events today</Text></Footer>
    </Card>
  );
}
