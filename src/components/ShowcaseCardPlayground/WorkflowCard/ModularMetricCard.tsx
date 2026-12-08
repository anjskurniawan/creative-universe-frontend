"use client";

import { Card, Text } from "@react-spectrum/s2/Card";
import { Meter } from "@react-spectrum/s2/Meter";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { workflow } from "../showcase.data";
import { completion, metrics } from "./workflow.data";
import styles from "./WorkflowCard.module.css";

export default function ModularMetricCard() {
  return (
    <Card size="L" density="compact" styles={style({ width: "full", alignSelf: "stretch" })}>
      <div className={styles.modular}>
        <Text slot="title">Daily workflow</Text>
        <div className={`${styles.summary} ${style({ backgroundColor: "gray-100", borderRadius: "lg" })}`}>
          <Text styles={style({ font: "body-sm", color: "gray-700" })}>Today's completion</Text>
          <div className={styles.metricHeadline}>
            <p className={style({ font: "heading-3xl", fontWeight: "bold", color: "gray-900" })}>{completion}%</p>
            <div className={styles.taskGrid} aria-hidden="true">
              {Array.from({ length: workflow.total }, (_, index) => {
                const state = index < workflow.completed ? "completed" : index < workflow.completed + workflow.inProgress ? "active" : "pending";
                return <span key={index} className={state === "completed" ? style({ backgroundColor: "blue-800", borderRadius: "sm" }) : state === "active" ? style({ backgroundColor: "blue-400", borderRadius: "sm" }) : style({ backgroundColor: "gray-300", borderRadius: "sm" })} />;
              })}
            </div>
          </div>
          <Text styles={style({ font: "body-sm" })}>{workflow.completed} of {workflow.total} tasks completed</Text>
          <Meter aria-label="Task completion" value={completion} size="M" styles={style({ width: "full" })} />
        </div>
        <dl className={styles.metricsGrid}>
          {metrics.map(metric => (
            <div key={metric.label} className={`${styles.metricTile} ${style({ backgroundColor: "gray-100", borderRadius: "lg" })}`}>
              <dt className={style({ font: "body-sm", color: "gray-700" })}>{metric.label}</dt>
              <dd className={style({ font: "heading-xl", fontWeight: "bold", color: "gray-900" })}>{metric.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Card>
  );
}
