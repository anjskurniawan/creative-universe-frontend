"use client";

import { LinkButton } from "@react-spectrum/s2/LinkButton";

export default function AttentionNavigation() {
  return (
    <div className="flex flex-wrap gap-2">
      <LinkButton href="/home" variant="secondary">Back to ListView</LinkButton>
      <LinkButton href="/home/card" variant="secondary">Back to Card</LinkButton>
    </div>
  );
}
