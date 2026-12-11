"use client";

import { Container } from "@/components/Layout";
import { Link } from "@react-spectrum/s2/Link";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export default function Page() {
  return (
    <Container className="flex flex-col gap-4 py-8">
      <Link href="/playground">UI Playground</Link>
      <h1 className={style({ font: "heading-xl" })}>App Frame</h1>
      <p className={style({ font: "body" })}>Header + Side Navigation</p>
      <p className={style({ font: "body", color: "neutral-subdued" })}>
        Route layout preview. The content area is independent of the navigation.
      </p>
      <Link href="/">Header only (Home)</Link>
    </Container>
  );
}
