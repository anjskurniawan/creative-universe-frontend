"use client";

import { Card, CardPreview, Text, Footer } from "@react-spectrum/s2/Card";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./ScheduleCard.module.css";
import type { ScheduleDate, ScheduleEvent } from "./showcase.types";


interface ScheduleCardProps extends ScheduleDate { events: readonly ScheduleEvent[] }

export default function ScheduleCard({ events, month, day, weekday }: ScheduleCardProps) {
  return (
    <Card size="L" density="compact" styles={style({ width: "full", alignSelf: "stretch" })}>
      <CardPreview>
        <div className={`${styles.date} ${style({ backgroundColor: "gray-100" })}`}>
          <Text styles={style({ font: "ui", color: "gray-700" })}>{month}</Text>
          <Text styles={style({ font: "heading-2xl", fontWeight: "bold" })}>{day}</Text>
          <Text styles={style({ font: "title" })}>{weekday}</Text>
        </div>
      </CardPreview>
      <div className={styles.information}>
        <div className={styles.header}>
          <Text slot="title">Today&apos;s schedule</Text>
          <Text slot="description">Meetings and internal events.</Text>
        </div>
        <ul className={`cu-type-ui-label ${styles.events} ${style({ font: "ui" })}`}>
          {events.map(event => (
            <li key={event.id} className={styles.event}>
              <time dateTime={event.time} className={`cu-type-detail ${style({ font: "ui-sm", color: "gray-700" })}`}>{event.time}</time>
              <span>{event.title}</span>
            </li>
          ))}
        </ul>
        <Footer><Text styles={style({ font: "ui-sm", color: "gray-700" })}>{events.length} events today</Text></Footer>
      </div>
    </Card>
  );
}
