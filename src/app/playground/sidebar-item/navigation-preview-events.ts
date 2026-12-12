import type { KeyboardEvent, MouseEvent } from "react";

// The specimen shows an expandable item's anatomy without placeholder children.
export function preventEmptyExpansionClick(event: MouseEvent<HTMLDivElement>) {
  if (event.target instanceof Element && event.target.closest('[data-key="projects"] button[slot="chevron"]')) {
    event.preventDefault();
    event.stopPropagation();
  }
}

export function preventEmptyExpansionKey(event: KeyboardEvent<HTMLDivElement>) {
  if (event.target instanceof Element && event.target.closest('[data-key="projects"]') &&
      (event.key === "ArrowRight" || event.key === "ArrowLeft" ||
       (event.target.closest('button[slot="chevron"]') && (event.key === "Enter" || event.key === " ")))) {
    event.preventDefault();
    event.stopPropagation();
  }
}
