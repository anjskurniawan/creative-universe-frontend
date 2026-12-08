"use client";

import type { AnimatedCardCarouselProps } from "./carousel.types";
import { useCarousel } from "./useCarousel";
import { CarouselStage } from "./CarouselStage";
import { CarouselBackdrop } from "./CarouselBackdrop";
import { CarouselNavigation } from "./CarouselNavigation";
import { CarouselAnnouncement } from "./CarouselAnnouncement";
import styles from "./AnimatedCardCarousel.module.css";

export function AnimatedCardCarousel({
  apps,
  onExplore,
  isPreviewOpen = false,
  layout = "fan",
  centerHoverOnly = false,
  wheelDrag = false,
  showBackdrop = true,
  galleryLabel = "Creative Universe showcase",
  autoRotate = true,
  showNavigation = false,
  showActiveLabel = false,
  selectedId,
  onActiveChange,
}: AnimatedCardCarouselProps) {
  const carousel = useCarousel({ apps, onExplore, selectedId, onActiveChange, layout, autoRotate, wheelDrag, isPreviewOpen });
  const { app, running, selected, setPointerWithin, setFocusWithin, navigate } = carousel;
  if (!app) return null;

  return (
    <section
      id="app-collection"
      className={styles.showcase}
      data-autoplay={running || undefined}
      data-active-label={showActiveLabel || undefined}
      data-layout={layout}
      onPointerEnter={() => setPointerWithin(true)}
      onPointerLeave={() => setPointerWithin(false)}
      onFocusCapture={() => setFocusWithin(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setFocusWithin(false);
      }}
      aria-label="Explore your workspace"
      aria-roledescription="carousel"
      tabIndex={-1}
    >
      <div className={styles.stageWrap}>
        {showBackdrop && <CarouselBackdrop />}
        <CarouselStage apps={apps} onExplore={onExplore} selectedId={selectedId} layout={layout} centerHoverOnly={centerHoverOnly} isPreviewOpen={isPreviewOpen} galleryLabel={galleryLabel} carousel={carousel} />
        {showNavigation && <CarouselNavigation apps={apps} layout={layout} selected={selected} navigate={navigate} />}
      </div>
      <CarouselAnnouncement app={app} running={running} />
    </section>
  );
}
