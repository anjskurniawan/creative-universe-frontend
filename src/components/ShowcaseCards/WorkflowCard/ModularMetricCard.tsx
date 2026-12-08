"use client";

import { Card, Text } from "@react-spectrum/s2/Card";
import { Meter } from "@react-spectrum/s2/Meter";
import { StatusLight } from "@react-spectrum/s2/StatusLight";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { workflow as defaultWorkflow } from "../showcase.data";
import styles from "./WorkflowCard.module.css";

interface ModularMetricCardProps {
  workflow?: typeof defaultWorkflow;
  title?: string;
  unit?: string;
}

export default function ModularMetricCard({ workflow = defaultWorkflow, title = "Daily workflow", unit = "tasks" }: ModularMetricCardProps = {}) {
  const completion = workflow.total > 0 ? Math.round(workflow.completed / workflow.total * 100) : 0;
  const metrics = [
    { label: "Assigned", value: workflow.total },
    { label: "Completed", value: workflow.completed, status: "positive" },
    { label: "In progress", value: workflow.inProgress, status: "informative" },
    { label: "Pending", value: workflow.pending, status: "neutral" },
  ] as const;
  const segments = Math.min(workflow.total, 8);
  return (
    <Card size="L" density="compact" styles={style({ width: "full", alignSelf: "stretch" })}>
      <div className={styles.modular}>
        <Text slot="title">{title}</Text>
        <div className={`${styles.summary} ${style({ backgroundColor: "base", borderRadius: "default" })}`}>
          <Text styles={style({ font: "body-sm", color: "gray-700" })}>Today's completion</Text>
          <div className={styles.metricHeadline}>
            <p className={style({ font: "heading-3xl", fontWeight: "bold", color: "gray-900" })}>{completion}%</p>
            <div className={styles.taskGrid} aria-hidden="true">
              {Array.from({ length: segments }, (_, index) => {
                const position = (index + 0.5) / segments * workflow.total;
                const state = position <= workflow.completed ? "completed" : position <= workflow.completed + workflow.inProgress ? "active" : "pending";
                return <span key={index} className={state === "completed" ? style({ backgroundColor: "positive", borderRadius: "sm" }) : state === "active" ? style({ backgroundColor: "informative", borderRadius: "sm" }) : style({ backgroundColor: "gray-300", borderRadius: "sm" })} />;
              })}
            </div>
          </div>
          <Text styles={style({ font: "body-sm" })}>{workflow.completed} of {workflow.total} {unit} completed</Text>
          <Meter aria-label="Task completion" value={completion} size="L" variant="informative" styles={style({ width: "full" })} />
        </div>
        <dl className={styles.metricsGrid}>
          {metrics.map(metric => (
            <div key={metric.label} className={`${styles.metricTile} ${style({ borderWidth: 1, borderStyle: "solid", borderColor: "gray-200", borderRadius: "default" })}`}>
              <dt>
                {"status" in metric
                  ? <StatusLight size="S" variant={metric.status}>{metric.label}</StatusLight>
                  : <Text styles={style({ font: "body-sm", color: "gray-700" })}>{metric.label}</Text>}
              </dt>
              <dd className={style({ font: "heading-xl", fontWeight: "bold", color: "gray-900" })}>{metric.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Card>
  );
}
