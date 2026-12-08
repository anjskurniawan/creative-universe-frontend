"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";




import { Button as AriaButton } from "react-aria-components";

import {
  SubAppCard,
  type SubAppCardData,
} from "./sub-app-card";
import styles from "./animated-card-carousel.module.css";

export interface CarouselApp extends SubAppCardData {
  description: string;
  audience: string;
  detail: string;
  isDisabled?: boolean;
}
interface AnimatedCardCarouselProps {
  apps: readonly CarouselApp[];
  onExplore: (app: CarouselApp) => void;
  isPreviewOpen?: boolean;
  layout?: "fan" | "straight" | "stack";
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
const motionQuery = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (listener: () => void) => {
  const query = matchMedia(motionQuery);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
};
const readMotion = () => matchMedia(motionQuery).matches;
const serverMotion = () => true;
function posterSpread(stage: HTMLElement) {
  const mobile = window.matchMedia("(max-width: 700px)").matches;
  return (
    parseFloat(
      getComputedStyle(stage).getPropertyValue(
        mobile ? "--landing-mobile-poster-spread" : "--landing-poster-spread",
      ),
    ) || (mobile ? 0.87 : 0.81)
  );
}

/** An interactive poster fan. Hover explores in place; drag changes the centre. */
export function AnimatedCardCarousel({
  apps,
  onExplore,
  isPreviewOpen = false,
  layout = "fan",
  centerHoverOnly = false,
  wheelDrag = false,
  showBackdrop = true,
  galleryLabel = "Sub-app poster gallery",
  autoRotate = true,
  showNavigation = false,
  showActiveLabel = false,
  selectedId,
  onActiveChange,
}: AnimatedCardCarouselProps) {
  const initialIndex =
    layout === "stack"
      ? Math.max(
          0,
          apps.findIndex((item) => item.id === selectedId),
        )
      : 0;
  const [selected, setSelected] = useState(initialIndex);
  const [previousSelected, setPreviousSelected] = useState(initialIndex);
  const [hovered, setHovered] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [pointerWithin, setPointerWithin] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    readMotion,
    serverMotion,
  );
  const stageRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    x: number;
    y: number;
    dx: number;
    step: number;
    active: boolean;
  } | null>(null);
  const suppressPress = useRef(false);
  const suppressTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const shown = hovered ?? selected;
  const app = apps[shown];
  const activeId = apps[layout === "stack" ? selected : shown]?.id;
  useEffect(() => {
    if (activeId) onActiveChange?.(activeId);
  }, [activeId, onActiveChange]);
  const running =
    autoRotate &&
    !reducedMotion &&
    !pointerWithin &&
    !focusWithin &&
    !dragging &&
    !isPreviewOpen;
  useEffect(() => {
    if (!running || apps.length < 2) return;
    const timer = setInterval(() => {
      if (document.hidden || drag.current) return;
      setPreviousSelected(selected);
      setSelected((selected + 1) % apps.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [running, selected, apps.length]);
  useEffect(() => () => clearTimeout(suppressTimer.current), []);
  useEffect(() => {
    const stage = stageRef.current;
    if (!wheelDrag || !stage) return;
    let offset = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    function wheel(event: WheelEvent) {
      if (event.ctrlKey || isPreviewOpen || drag.current?.active) return;
      event.preventDefault();
      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;
      const unit =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? stage!.clientHeight
            : 1;
      const width =
        (stage!.firstElementChild as HTMLElement)?.offsetWidth || 240;
      const spread =
        parseFloat(
          getComputedStyle(stage!).getPropertyValue("--landing-poster-spread"),
        ) || 0.81;
      offset += (delta * unit) / Math.max(60, width * spread);
      setHovered(null);
      setDragging(true);
      setDragOffset(offset);
      for (const poster of stage!.children) {
        (poster as HTMLElement).style.removeProperty("--tilt-x");
        (poster as HTMLElement).style.removeProperty("--tilt-y");
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        const next =
          (((selected + Math.round(offset)) % apps.length) + apps.length) %
          apps.length;
        setPreviousSelected(next);
        setSelected(next);
        offset = 0;
        setDragOffset(0);
        setDragging(false);
      }, 160);
    }
    stage.addEventListener("wheel", wheel, { passive: false });
    return () => {
      stage.removeEventListener("wheel", wheel);
      clearTimeout(timer);
    };
  }, [wheelDrag, selected, apps.length, isPreviewOpen]);

  function select(index: number, focus = false) {
    const next =
      layout === "stack"
        ? Math.max(0, Math.min(apps.length - 1, index))
        : (index + apps.length) % apps.length;
    setHovered(null);
    setPreviousSelected(selected);
    setSelected(next);
    if (focus)
      (stageRef.current?.children[next] as HTMLElement | undefined)?.focus({
        preventScroll: true,
      });
  }
  function navigate(direction: number) {
    let next = selected;
    for (let count = 0; count < apps.length; count++) {
      next =
        layout === "stack"
          ? next + direction
          : (next + direction + apps.length) % apps.length;
      if (next < 0 || next >= apps.length) return;
      if (!apps[next].isDisabled) {
        select(next);
        if (layout === "stack") onExplore(apps[next]);
        return;
      }
    }
  }
  function keyNavigate(event: KeyboardEvent, index: number) {
    let next: number | undefined;
    if (event.key === "ArrowRight") next = index + 1;
    if (event.key === "ArrowLeft") next = index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = apps.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      select(next, true);
    }
  }
  function pointerMove(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    if (!gesture) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (
      !gesture.active &&
      Math.abs(dx) > 10 &&
      Math.abs(dx) > Math.abs(dy) * 1.2
    ) {
      gesture.active = true;
      suppressPress.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setHovered(null);
      setDragging(true);
      for (const poster of event.currentTarget.children) {
        (poster as HTMLElement).style.removeProperty("--tilt-x");
        (poster as HTMLElement).style.removeProperty("--tilt-y");
      }
    }
    if (gesture.active) {
      gesture.dx = dx;
      setDragOffset(-dx / gesture.step);
    }
  }
  function finishDrag(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const gesture = drag.current;
    drag.current = null;
    setDragOffset(0);
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
    if (gesture?.active) {
      if (!cancelled && Math.abs(gesture.dx) > 35) {
        const offset = -gesture.dx / gesture.step;
        const steps =
          Math.sign(offset) * Math.max(1, Math.round(Math.abs(offset)));
        const next =
          layout === "stack"
            ? Math.max(0, Math.min(apps.length - 1, selected + steps))
            : (((selected + steps) % apps.length) + apps.length) % apps.length;
        setPreviousSelected(next);
        setSelected(next);
      }
      clearTimeout(suppressTimer.current);
      suppressTimer.current = setTimeout(() => {
        suppressPress.current = false;
      }, 80);
    }
  }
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
      aria-label="Explore the sub-apps"
      aria-roledescription="carousel"
      tabIndex={-1}
    >
      <div className={styles.stageWrap}>
        {showBackdrop && (
          <p className={styles.backdrop} aria-hidden="true">
            CREATIVE UNIVERSE
          </p>
        )}
        <div
          ref={stageRef}
          className={styles.stage}
          role="group"
          aria-label={galleryLabel}
          data-dragging={dragging || undefined}
          onPointerDownCapture={(event) => {
            if (event.button !== 0 || event.isPrimary === false) return;
            drag.current = {
              x: event.clientX,
              y: event.clientY,
              dx: 0,
              step:
                ((event.currentTarget.firstElementChild as HTMLElement)
                  ?.offsetWidth || 240) * posterSpread(event.currentTarget),
              active: false,
            };
          }}
          onPointerMoveCapture={pointerMove}
          onPointerUpCapture={(event) => finishDrag(event)}
          onPointerCancelCapture={(event) => finishDrag(event, true)}
        >
          {apps.map((item, index) => {
            const half = Math.floor(apps.length / 2);
            const slot =
              layout === "stack"
                ? index - selected - dragOffset
                : ((((index - selected - dragOffset + half + 0.5) %
                    apps.length) +
                    apps.length) %
                    apps.length) -
                  half -
                  0.5;
            let previousSlot =
              (index - previousSelected + apps.length) % apps.length;
            if (previousSlot > Math.floor(apps.length / 2))
              previousSlot -= apps.length;
            const distance = Math.abs(slot);
            const hot = hovered === index;
            const focusSlot =
              hovered === null
                ? 0
                : (() => {
                    let value =
                      (hovered - selected + apps.length) % apps.length;
                    if (value > Math.floor(apps.length / 2))
                      value -= apps.length;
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
                ? "1.06"
                : `max(0.35, calc(1 - ${distance} * var(--landing-side-scale-step, 0.1)))`,
              "--lift": hot ? "-24px" : "0px",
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
            return (
              <AriaButton
                key={item.id}
                isDisabled={item.isDisabled}
                aria-pressed={
                  selectedId !== undefined ? selectedId === item.id : undefined
                }
                data-choice-selected={selectedId === item.id || undefined}
                data-front={index === selected || undefined}
                data-outside-nearby-slots={distance > 3.5 || undefined}
                data-outside-close-slots={distance > 2.5 || undefined}
                data-slot-side={slot > 0 ? "right" : "left"}
                className={styles.posterButton}
                data-hoverable={!centerHoverOnly || index === selected}
                data-wrapped={
                  (layout !== "stack" &&
                    !dragging &&
                    Math.abs(slot - previousSlot) >
                      Math.floor(apps.length / 2)) ||
                  undefined
                }
                style={style}
                aria-label={
                  item.profile
                    ? `${item.profile.label ?? "Profile showcase"}: ${item.profile.name}. ${item.profile.role}.`
                    : item.video
                      ? item.name
                      : `Explore ${item.name} preview`
                }
                aria-haspopup={
                  selectedId !== undefined ||
                  item.video ||
                  item.profile?.accountProfile
                    ? undefined
                    : "dialog"
                }
                excludeFromTabOrder={layout !== "stack" && index !== selected}
                onHoverStart={() => {
                  if (
                    !drag.current?.active &&
                    !reducedMotion &&
                    (!centerHoverOnly || index === selected)
                  )
                    setHovered(index);
                }}
                onHoverEnd={() => setHovered(null)}
                onFocus={() => {
                  if (
                    !drag.current?.active &&
                    (!centerHoverOnly || index === selected)
                  )
                    setHovered(index);
                }}
                onBlur={() => setHovered(null)}
                onPointerMove={(event) => {
                  if (
                    event.pointerType !== "mouse" ||
                    drag.current?.active ||
                    reducedMotion ||
                    (centerHoverOnly && index !== selected)
                  )
                    return;
                  const rect = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.setProperty(
                    "--tilt-y",
                    `${((event.clientX - rect.left) / rect.width - 0.5) * 7}deg`,
                  );
                  event.currentTarget.style.setProperty(
                    "--tilt-x",
                    `${-((event.clientY - rect.top) / rect.height - 0.5) * 5}deg`,
                  );
                }}
                onPointerLeave={(event) => {
                  event.currentTarget.style.setProperty("--tilt-y", "0deg");
                  event.currentTarget.style.setProperty("--tilt-x", "0deg");
                }}
                onPress={() => {
                  if (!suppressPress.current) {
                    if (layout === "stack") select(index);
                    if (item.video && selectedId === undefined) select(index);
                    else onExplore(item);
                  }
                }}
                onKeyDown={(event) => keyNavigate(event, index)}
              >
                <SubAppCard
                  app={item}
                  decorative
                  active={
                    index === selected && !isPreviewOpen && !reducedMotion
                  }
                  className={styles.poster}
                />
                <span className={styles.posterTag} aria-hidden="true">
                  {item.name}
                </span>
              </AriaButton>
            );
          })}
        </div>
        {showNavigation && apps.length > 1 && (
          <div className={styles.navigation}>
            <AriaButton
              className={styles.navigationButton}
              aria-label="Previous agent"
              isDisabled={
                layout === "stack" &&
                !apps.slice(0, selected).some((item) => !item.isDisabled)
              }
              onPress={() => navigate(-1)}
            >
              <span aria-hidden="true">‹</span>
            </AriaButton>
            <AriaButton
              className={styles.navigationButton}
              aria-label="Next agent"
              isDisabled={
                layout === "stack" &&
                !apps.slice(selected + 1).some((item) => !item.isDisabled)
              }
              onPress={() => navigate(1)}
            >
              <span aria-hidden="true">›</span>
            </AriaButton>
          </div>
        )}
      </div>
      <span
        className={styles.srOnly}
        aria-live={running ? "off" : "polite"}
        aria-atomic="true"
      >
        {app.profile
          ? `${app.profile.label ?? "Profile showcase"}: ${app.profile.name}. ${app.profile.role}.`
          : `${app.name}. ${app.audience}. Sub-app preview.`}
      </span>
    </section>
  );
}
