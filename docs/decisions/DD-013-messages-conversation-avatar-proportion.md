# DD-013: Messages Conversation Avatar Proportion

Date: 2026-12-08
Status: Approved

## Decision

Pertahankan satu conversation list tanpa heading Pinned dan Recent, dengan percakapan pinned di urutan atas dan native pin icon sebagai indikator.

Untuk compact density pada halaman Messages:

- Gunakan native Spectrum Avatar 48px tanpa fixed-width wrapper.
- Gunakan gap layout 8px antara avatar, blok teks, dan metadata, sesuai spacing-100.
- Pertahankan vertical alignment center, horizontal padding 16px, vertical padding 8px, gap teks 2px, dan minimum height existing. Tinggi item tetap mengikuti konten dan scaling perangkat; tidak menggunakan fixed height.
- Pertahankan typography Spectrum UI existing, icon pin S, unread indicator, interaction states, dan keyboard access.
- Pertahankan sticky header, scrolling, serta mobile edge-to-edge boundary sesuai DD-012.
- Jangan mengubah regular density pada navbar popover atau avatar dalam conversation thread.

## Rationale

Spectrum style sizing menggunakan faktor scaling pada touchscreen, sedangkan native Avatar memakai ukuran berbasis rem. Wrapper dengan width terskala menghasilkan jarak efektif yang berlebihan. Menghilangkan wrapper pada compact density serta menggunakan gap layout eksplisit memperbaiki proximity dan proporsi tanpa mengubah native Avatar.

## Supersedes

- [DD-011: Messages Conversation List Density](DD-011-messages-conversation-list-density.md)

## References

- [DD-012: Messages Mobile List Boundary](DD-012-messages-mobile-list-boundary.md)
- [Layout Guidelines](../system/LAYOUT_GUIDELINES.md)
- [Design System](../system/DESIGN_SYSTEM.md)
