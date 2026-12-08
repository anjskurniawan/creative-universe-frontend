"use client";
import { useState } from "react";
import { AnimatedCardCarousel } from "./AnimatedCardCarousel";
import { carouselApps } from "./showcase.data";
import styles from "./AppShowcase.module.css";

export default function AppShowcase() {
  const [selected, setSelected] = useState<string>();
  return <section className={`w-full min-w-0 ${styles.container}`} aria-label="Creative Universe applications"><AnimatedCardCarousel apps={carouselApps} layout="straight" showBackdrop={false} showNavigation showActiveLabel autoRotate={false} onExplore={(app) => setSelected(app.id)} selectedId={selected} onActiveChange={setSelected} /></section>;
}
