"use client";

import { Card, CardPreview, Content, Text, Footer } from "@react-spectrum/s2/Card";
import { Meter } from "@react-spectrum/s2/Meter";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./ShowcaseCardPlayground.module.css";
import Checkmark from "@react-spectrum/s2/illustrations/gradient/generic1/Checkmark";
import { workflow } from "./showcase.data";

export default function WorkflowCard() {
  const progress = Math.round(workflow.completed / workflow.total * 100);
  return (
    <Card styles={style({ width: "full", alignSelf: "stretch" })}>
      <CardPreview>
        <div className={styles.previewMedia}><Checkmark /></div>
      </CardPreview>
      <Content>
        <Text slot="title">Daily workflow</Text>
        <Text slot="description">{workflow.completed} of {workflow.total} tasks completed today.</Text>
        <div className="col-span-2 flex flex-col gap-3 pt-3">
          <Meter label="Task completion" value={progress} size="L" variant="informative" styles={style({ width: "full" })} />
          <dl className={`m-0 flex flex-col gap-2 ${style({ font: "ui" })}`}>
            <div className="flex justify-between"><dt>In progress</dt><dd className="m-0">{workflow.inProgress}</dd></div>
            <div className="flex justify-between"><dt>Pending</dt><dd className="m-0">{workflow.pending}</dd></div>
          </dl>
        </div>
      </Content>
      <Footer>
        <Text styles={style({ font: "ui-sm", color: "gray-700" })}>Across all applications</Text>
      </Footer>
    </Card>
  );
}
