import type { RefObject } from "react";
import type { CarouselApp } from "../showcase.types";

export type CarouselLayout = "fan" | "straight" | "stack";
export interface AnimatedCardCarouselProps {
  apps: readonly CarouselApp[];
  onExplore: (app: CarouselApp) => void;
  isPreviewOpen?: boolean;
  layout?: CarouselLayout;
  centerHoverOnly?: boolean;
  wheelDrag?: boolean;
  showBackdrop?: boolean;
  galleryLabel?: string;
  autoRotate?: boolean;
  showNavigation?: boolean;
  showActiveLabel?: boolean;
  selectedId?: string;
  onActiveChange?: (id: string) => void;
}

export interface CarouselGesture {
  x: number;
  y: number;
  dx: number;
  step: number;
  active: boolean;
}

export interface CarouselGestureOptions {
  appsLength: number;
  selected: number;
  layout: CarouselLayout;
  stageRef: RefObject<HTMLDivElement | null>;
  drag: RefObject<CarouselGesture | null>;
  setHovered: (value: number | null) => void;
  setDragging: (value: boolean) => void;
  setDragOffset: (value: number) => void;
  setPreviousSelected: (value: number) => void;
  setSelected: (value: number) => void;
}
