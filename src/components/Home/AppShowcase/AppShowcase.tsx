"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, Modal, ModalOverlay } from "react-aria-components";
import { Button } from "@react-spectrum/s2/Button";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { AnimatedCardCarousel } from "./AnimatedCardCarousel";
import ShowcaseItemCard from "./ShowcaseItemCard";
import type { HomeRole } from "../home.types";
import { getShowcaseCards } from "./showcase.data";
import type { CarouselApp } from "./showcase.types";
import styles from "./AppShowcase.module.css";

export default function AppShowcase({ role = "creative", defaultCard = "workflow" }: { role?: HomeRole; defaultCard?: string } = {}) {
  const router = useRouter();
  const carouselApps = getShowcaseCards(role);
  const [preview, setPreview] = useState<CarouselApp | null>(null);

  return (
    <section className={`w-full min-w-0 ${styles.container}`} aria-label="Creative Universe showcase">
      <AnimatedCardCarousel
        key={role}
        apps={carouselApps}
        layout="straight"
        centerHoverOnly
        showBackdrop={false}
        showNavigation
        showActiveLabel
        autoRotate={false}
        onExplore={(entry) => {
          if (entry.id === "leadership-dashboard" || entry.id === "admin-dashboard") {
            router.push(entry.id === "admin-dashboard" ? "/dashboard/admin" : "/dashboard/management");
            return;
          }
          setPreview(carouselApps.find((app) => app.id === entry.id) ?? null);
        }}
        renderCard={(entry, active, onExplore) => {
          const item = carouselApps.find((app) => app.id === entry.id);
          return item ? <ShowcaseItemCard item={item} active={active} onExplore={onExplore} /> : null;
        }}
        defaultSelectedId={defaultCard}
        isPreviewOpen={preview !== null}
      />
      <ModalOverlay isOpen={preview !== null} onOpenChange={open => { if (!open) setPreview(null); }} isDismissable className={`${styles.previewOverlay} ${style({ backgroundColor: "transparent-black-500" })}`}>
        <Modal className={`${styles.previewModal} ${style({ backgroundColor: "base", borderRadius: "lg", boxShadow: "elevated" })}`}>
          <Dialog aria-label={preview?.name ?? "Showcase preview"} className="flex flex-col gap-4 outline-none">
            <h2 className={style({ font: "heading-xl", fontWeight: "bold" })}>{preview?.name}</h2>
            <p className={style({ font: "body" })}>{preview?.description}</p>
            {(preview?.kind === "application" || preview?.kind === "full-image" || preview?.kind === "dashboard") && <p className={style({ font: "body-sm", color: "gray-700" })}>Application preview. The workspace route is not connected yet.</p>}
            <div className="flex justify-end"><Button variant="primary" onPress={() => setPreview(null)}>Close</Button></div>
          </Dialog>
        </Modal>
      </ModalOverlay>
    </section>
  );
}
