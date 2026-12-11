import { size, space, style } from "@react-spectrum/s2/style" with { type: "macro" };

// One mobile-first geometry contract for horizontal sidebar items.
// Native Spectrum row and Button adapters consume the same values.
export const sidebarGeometry = style<{ isCollapsed: boolean }>({
  "--sidebar-item-start": {
    type: "marginStart",
    value: { default: 0, md: 12 },
  },
  "--sidebar-item-end": {
    type: "marginEnd",
    value: { default: 0, md: { default: 0, isCollapsed: 12 } },
  },
  "--sidebar-item-size": { type: "width", value: size(32) },
  "--sidebar-icon-size": { type: "width", value: space(20) },
  "--sidebar-item-gap": { type: "gap", value: 0 },
});

export const actionLayout = style({
  marginStart: "--sidebar-item-start",
  marginEnd: "--sidebar-item-end",
});
