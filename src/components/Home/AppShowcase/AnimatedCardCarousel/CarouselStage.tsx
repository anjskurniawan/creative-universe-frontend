import type { AnimatedCardCarouselProps, CarouselLayout } from "./carousel.types";
import type { useCarousel } from "./useCarousel";
import { CarouselItem } from "./CarouselItem";
import styles from "./AnimatedCardCarousel.module.css";

interface CarouselStageProps extends Pick<AnimatedCardCarouselProps, "apps" | "onExplore" | "selectedId"> {
  layout: CarouselLayout;
  centerHoverOnly: boolean;
  isPreviewOpen: boolean;
  galleryLabel: string;
  carousel: ReturnType<typeof useCarousel>;
}

export function CarouselStage({ apps, onExplore, selectedId, layout, centerHoverOnly, isPreviewOpen, galleryLabel, carousel }: CarouselStageProps) {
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
      {apps.map((item, index) => (
        <CarouselItem key={item.id} item={item} index={index} count={apps.length} layout={layout} centerHoverOnly={centerHoverOnly} selectedId={selectedId} isPreviewOpen={isPreviewOpen} onExplore={onExplore} carousel={carousel} />
      ))}
    </div>
  );
}
