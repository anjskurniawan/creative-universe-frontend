"use client";

import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { AnimatedCardCarouselProps } from "./carousel.types";
import { useCarousel } from "./useCarousel";
import { CarouselStage } from "./CarouselStage";
import { CarouselItem } from "./CarouselItem";
import { CarouselNavigation } from "./CarouselNavigation";
import { CarouselAnnouncement } from "./CarouselAnnouncement";
import styles from "./AnimatedCardCarousel.module.css";

export function AnimatedCardCarousel({
  apps,
  onExplore,
  renderCard,
  isPreviewOpen = false,
  layout = "fan",
  centerHoverOnly = false,
  wheelDrag = false,
  showBackdrop = true,
  galleryLabel = "Creative Universe showcase",
  autoRotate = true,
  showNavigation = false,
  showActiveLabel = false,
  defaultSelectedId,
  onActiveChange,
}: AnimatedCardCarouselProps) {
  const carousel = useCarousel({ apps, onExplore, defaultSelectedId, onActiveChange, layout, autoRotate, wheelDrag, isPreviewOpen });
  const { app, running, selected, setPointerWithin, setFocusWithin, navigate } = carousel;
  if (!app) return null;

  return (
    <section
      id="app-collection"
      className={styles.showcase}
      data-autoplay={running || undefined}
      data-active-label={showActiveLabel || undefined}
      data-layout={layout}
      onDragStart={(event) => event.preventDefault()}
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
        {showBackdrop && <p className={`${styles.backdrop} ${style({ "--carousel-backdrop-color": { type: "color", value: "gray-100" } })}`} aria-hidden="true">CREATIVE UNIVERSE</p>}
        <CarouselStage galleryLabel={galleryLabel} carousel={carousel}>
          {apps.map((item, index) => (
            <CarouselItem key={item.id} item={item} index={index} count={apps.length} layout={layout} centerHoverOnly={centerHoverOnly} selectedId={apps[selected]?.id} isPreviewOpen={isPreviewOpen} onExplore={onExplore} renderCard={renderCard} carousel={carousel} />
          ))}
        </CarouselStage>
        {showNavigation && <CarouselNavigation apps={apps} layout={layout} selected={selected} navigate={navigate} />}
      </div>
      {!app.isDisabled && <CarouselAnnouncement app={app} running={running} />}
    </section>
  );
}
