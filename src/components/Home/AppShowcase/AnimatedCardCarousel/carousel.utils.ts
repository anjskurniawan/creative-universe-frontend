import type { CSSProperties } from "react";
import type { CarouselEntry, CarouselLayout } from "./carousel.types";

export function posterSpread(stage: HTMLElement) {
  const mobile = window.matchMedia("(max-width: 700px)").matches;
  return (
    parseFloat(
      getComputedStyle(stage).getPropertyValue(
        mobile ? "--landing-mobile-poster-spread" : "--landing-poster-spread",
      ),
    ) || (mobile ? 0.87 : 0.81)
  );
}

interface PosterLayoutOptions {
  index: number;
  count: number;
  layout: CarouselLayout;
  selected: number;
  previousSelected: number;
  hovered: number | null;
  dragging: boolean;
  dragOffset: number;
}

export function getPosterLayout({ index, count, layout, selected, previousSelected, hovered, dragging, dragOffset }: PosterLayoutOptions) {
  const half = Math.floor(count / 2);
  const slot =
    layout === "stack"
      ? index - selected - dragOffset
      : ((((index - selected - dragOffset + half + 0.5) %
          count) +
          count) %
          count) -
        half -
        0.5;
  let previousSlot =
    (index - previousSelected + count) % count;
  if (previousSlot > Math.floor(count / 2))
    previousSlot -= count;
  const distance = Math.abs(slot);
  const hot = hovered === index;
  const focusSlot =
    hovered === null
      ? 0
      : (() => {
          let value =
            (hovered - selected + count) % count;
          if (value > Math.floor(count / 2))
            value -= count;
          return value;
        })();
  const push =
    hovered !== null && !hot ? Math.sign(slot - focusSlot) * 24 : 0;
  const style = {
    "--slot": slot,
    "--push": `${push}px`,
    "--drop": layout !== "fan" ? "0px" : `${distance * 24}px`,
    "--rotation":
      layout !== "fan"
        ? "0deg"
        : `${slot * 7 + (hot ? (slot < 0 ? -3 : 3) : 0)}deg`,
    "--scale": hot
      ? "var(--landing-hover-scale, 1.06)"
      : `max(0.35, calc(1 - ${distance} * var(--landing-side-scale-step, 0.1)))`,
    "--lift": hot ? "var(--landing-hover-lift, -24px)" : "0px",
    zIndex:
      layout === "stack"
        ? 20 - Math.round(distance)
        : hot
          ? 20
          : 10 - Math.round(distance),
    opacity:
      dragging && layout !== "stack"
        ? Math.max(0, Math.min(1, (half + 0.5 - distance) * 2))
        : 1,
  } as CSSProperties;
  return { slot, previousSlot, distance, style };
}

export function getEnabledBoundary(apps: readonly Pick<CarouselEntry, "isDisabled">[], end = false): number | undefined {
  for (let index = end ? apps.length - 1 : 0; index >= 0 && index < apps.length; index += end ? -1 : 1) {
    if (!apps[index].isDisabled) return index;
  }
  return undefined;
}

export function getNavigationTarget(apps: readonly Pick<CarouselEntry, "isDisabled">[], selected: number, steps: number, layout: CarouselLayout): number | undefined {
  const count = apps.length;
  if (!count || !Number.isSafeInteger(steps) || steps === 0 || selected < 0 || selected >= count) return undefined;
  const direction = Math.sign(steps);
  if (layout === "stack") {
    const target = Math.max(0, Math.min(count - 1, selected + steps));
    for (let index = target; index >= 0 && index < count && index !== selected; index += direction) {
      if (!apps[index].isDisabled) return index;
    }
    // At a bounded edge, settle on the last enabled card in the direction of travel.
    for (let index = target; index !== selected; index -= direction) {
      if (!apps[index].isDisabled) return index;
    }
    return undefined;
  }
  const wrap = (index: number) => ((index % count) + count) % count;
  const target = wrap(selected + (steps % count));
  for (let index = target; index !== selected; index = wrap(index + direction)) {
    if (!apps[index].isDisabled) return index;
  }
  return undefined;
}
