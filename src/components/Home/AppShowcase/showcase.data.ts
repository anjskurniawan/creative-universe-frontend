import type { CarouselApp } from "./showcase.types";

export const apps: CarouselApp[] = [
  ["studio", "Creative Studio", "#ef619c"], ["requests", "Work Requests", "#d7db4f"],
  ["board", "Creative Board", "#b6cdaa"], ["library", "Asset Library", "#e99a50"],
  ["review", "Creative Review", "#c8ace4"], ["calendar", "Creative Calendar", "#729bdc"],
  ["brand", "Brand Guidelines", "#e36755"],
].map(([id, name, color]) => ({ id, name, color, artwork: `/images/sub-apps/${id}-poster.png`, description: "", audience: "", detail: "" }));

export const carouselApps = [...apps, ...apps.map((app) => ({ ...app, id: `${app.id}-second` }))];
