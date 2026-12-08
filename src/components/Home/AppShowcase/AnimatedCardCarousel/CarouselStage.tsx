import type { ReactNode } from "react";
import type { useCarousel } from "./useCarousel";
import styles from "./AnimatedCardCarousel.module.css";

interface CarouselStageProps {
  children: ReactNode;
  galleryLabel: string;
  carousel: Pick<ReturnType<typeof useCarousel>, "stageRef" | "dragging" | "pointerDown" | "pointerMove" | "finishDrag">;
}

export function CarouselStage({ children, galleryLabel, carousel }: CarouselStageProps) {
  const { stageRef, dragging, pointerDown, pointerMove, finishDrag } = carousel;
  return (
    <div
      ref={stageRef}
      className={styles.stage}
      role="group"
      aria-label={galleryLabel}
      data-dragging={dragging || undefined}
      onPointerDownCapture={pointerDown}
      onPointerMoveCapture={pointerMove}
      onPointerUpCapture={(event) => finishDrag(event)}
      onPointerCancelCapture={(event) => finishDrag(event, true)}
    >
      {children}
    </div>
  );
}
