"use client";
import { useState } from "react";
import { AnimatedCardCarousel, type CarouselApp } from "./animated-card-carousel";

const apps: CarouselApp[] = [
  ["studio", "Creative Studio", "#ef619c"], ["requests", "Work Requests", "#d7db4f"],
  ["board", "Creative Board", "#b6cdaa"], ["library", "Asset Library", "#e99a50"],
  ["review", "Creative Review", "#c8ace4"], ["calendar", "Creative Calendar", "#729bdc"],
  ["brand", "Brand Guidelines", "#e36755"],
].map(([id, name, color]) => ({ id, name, color, artwork: `/images/sub-apps/${id}-poster.png`, description: "", audience: "", detail: "" }));

const carouselApps = [...apps, ...apps.map((app) => ({ ...app, id: `${app.id}-second` }))];

export default function AppShowcase() {
  const [selected, setSelected] = useState<string>();
  return <section className="w-full min-w-0" aria-label="Creative Universe applications"><AnimatedCardCarousel apps={carouselApps} layout="straight" showBackdrop={false} showNavigation showActiveLabel autoRotate={false} onExplore={(app) => setSelected(app.id)} selectedId={selected} onActiveChange={setSelected} /></section>;
}

