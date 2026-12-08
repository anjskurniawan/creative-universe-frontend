"use client";

import { useState } from "react";
import { Dialog, Modal, ModalOverlay } from "react-aria-components";
import { Button } from "@react-spectrum/s2/Button";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { AnimatedCardCarousel } from "./AnimatedCardCarousel";
import type { HomeRole } from "../home.types";
import { getShowcaseCards } from "./showcase.data";
import type { CarouselApp } from "./showcase.types";
import styles from "./AppShowcase.module.css";

export default function AppShowcase({ role = "creative", defaultCard = "workflow" }: { role?: HomeRole; defaultCard?: string } = {}) {
  const carouselApps = getShowcaseCards(role);
  const [selected, setSelected] = useState<string>(defaultCard);
  const [preview, setPreview] = useState<CarouselApp | null>(null);

  return (
    <section className={`w-full min-w-0 ${styles.container}`} aria-label="Creative Universe showcase">
      <AnimatedCardCarousel
        apps={carouselApps}
        layout="straight"
        showBackdrop={false}
        showNavigation
        showActiveLabel
        autoRotate={false}
        onExplore={setPreview}
        selectedId={selected}
        onActiveChange={setSelected}
        isPreviewOpen={preview !== null}
      />
      <ModalOverlay isOpen={preview !== null} onOpenChange={open => { if (!open) setPreview(null); }} isDismissable className={styles.previewOverlay}>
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
