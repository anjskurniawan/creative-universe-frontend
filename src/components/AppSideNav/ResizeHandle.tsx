"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import css from "./AppSideNav.module.css";

interface ResizeHandleProps {
  width: number;
  minWidth: number;
  maxWidth: number;
  onResize: (width: number) => void;
  onMinimize?: (previousWidth: number) => void;
}

const appearance = style({
  "--resize-line": { type: "backgroundColor", value: "accent-900" },
});

export default function ResizeHandle({ width, minWidth, maxWidth, onResize, onMinimize }: ResizeHandleProps) {
  const drag = useRef<{ id: number; x: number; width: number; direction: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const resize = (value: number) => onResize(Math.min(maxWidth, Math.max(minWidth, Math.round(value))));

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    const target = event.currentTarget;
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      width,
      direction: getComputedStyle(target).direction === "rtl" ? -1 : 1,
    };
    target.focus({ preventScroll: true });
    target.setPointerCapture(event.pointerId);
    setDragging(true);
    event.preventDefault();
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const initial = drag.current;
    if (!initial || initial.id !== event.pointerId) return;
    resize(initial.width + (event.clientX - initial.x) * initial.direction);
  }

  function end(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function finish(event: PointerEvent<HTMLDivElement>) {
    const initial = drag.current;
    if (!initial || initial.id !== event.pointerId) return;
    const delta = (event.clientX - initial.x) * initial.direction;
    const requestedWidth = initial.width + delta;
    end(event);

    if (onMinimize && delta < 0 && requestedWidth <= minWidth) {
      onMinimize(initial.width);
    } else {
      resize(requestedWidth);
    }
  }

  function keyDown(event: KeyboardEvent<HTMLDivElement>) {
    const direction = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
    const step = event.shiftKey ? 32 : 8;
    switch (event.key) {
      case "ArrowLeft":
        resize(width - step * direction);
        break;
      case "ArrowRight":
        resize(width + step * direction);
        break;
      case "Home":
        resize(minWidth);
        break;
      case "End":
        resize(maxWidth);
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  return (
    <div
      className={`${css.resizeHandle} ${appearance}`}
      role="separator"
      aria-label="Resize side navigation"
      aria-orientation="vertical"
      aria-valuemin={minWidth}
      aria-valuemax={maxWidth}
      aria-valuenow={width}
      aria-valuetext={`${width} pixels`}
      tabIndex={0}
      data-dragging={dragging || undefined}
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={finish}
      onPointerCancel={end}
      onLostPointerCapture={end}
      onKeyDown={keyDown}
    />
  );
}
