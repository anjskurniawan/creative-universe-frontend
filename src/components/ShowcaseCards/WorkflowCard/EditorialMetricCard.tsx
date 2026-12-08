"use client";

import { Card, Text } from "@react-spectrum/s2/Card";
import { Divider } from "@react-spectrum/s2/Divider";
import { Meter } from "@react-spectrum/s2/Meter";
import { StatusLight } from "@react-spectrum/s2/StatusLight";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import Checkmark from "@react-spectrum/s2/illustrations/gradient/generic1/Checkmark";
import type { WorkflowData } from "../showcase.types";
import styles from "./WorkflowCard.module.css";

export default function EditorialMetricCard({ workflow, date }: { workflow: WorkflowData; date: string }) {
  const completion = workflow.total > 0 ? Math.round(workflow.completed / workflow.total * 100) : 0;
  const metrics = [{ label: "Assigned", value: workflow.total }, { label: "Completed", value: workflow.completed, status: "positive" }, { label: "In progress", value: workflow.inProgress, status: "informative" }, { label: "Pending", value: workflow.pending, status: "neutral" }] as const;
  return (
    <Card size="L" density="compact" styles={style({ width: "full", alignSelf: "stretch" })}>
      <div className={styles.editorial}>
        <div className={styles.header}>
          <Text slot="title">Daily workflow</Text>
          <Text slot="description">{date}</Text>
        </div>
        <div className={styles.editorialSummary}>
          <div className={styles.metricHeadline}>
            <p className={style({ font: "heading-3xl", fontWeight: "bold", color: "gray-900" })}>{completion}%</p>
            <div className={styles.illustration} aria-hidden="true"><Checkmark /></div>
          </div>
          <Text styles={style({ font: "body-sm", color: "gray-700" })}>Today&apos;s task completion</Text>
          <Meter aria-label="Task completion" value={completion} size="L" variant="informative" styles={style({ width: "full" })} />
        </div>
        <Divider size="S" />
        <dl className={styles.metricsList}>
          {metrics.map(metric => (
            <div key={metric.label} className={styles.metricRow}>
              <dt>
                {"status" in metric
                  ? <StatusLight size="M" variant={metric.status}>{metric.label}</StatusLight>
                  : <span className={style({ font: "ui" })}>{metric.label}</span>}
              </dt>
              <dd className={style({ font: "title", fontWeight: "bold", color: "gray-900" })}>{metric.value}</dd>
            </div>
          ))}
        </dl>
        <Text styles={style({ font: "body-sm", color: "gray-700" })}>Across all applications</Text>
      </div>
    </Card>
  );
}
