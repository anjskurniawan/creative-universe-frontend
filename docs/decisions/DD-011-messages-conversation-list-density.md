# DD-011: Messages Conversation List Density

Date: 2026-12-08
Status: Superseded
Superseded by: [DD-013](DD-013-messages-conversation-avatar-proportion.md)

## Decision

Gunakan satu conversation list tanpa heading Pinned dan Recent, dengan percakapan pinned di urutan atas dan native pin icon sebagai indikator.

Untuk conversation list halaman Messages, gunakan compact density: avatar 40px, vertical alignment center, gap avatar ke teks 12px, gap antar baris teks 2px, vertical padding 8px, serta target tinggi item 56–60px tanpa fixed height. Gunakan typography Spectrum UI yang lebih kecil untuk nama, preview, dan timestamp dengan hierarki nama lebih kuat daripada metadata. Gunakan native icon size S (16px) untuk pin. Pertahankan scaling typography Spectrum, unread state, selection, dan keyboard access.

Pertahankan sticky title, search, tabs, dan scroll behavior yang sudah disetujui. Density popover navbar tidak berubah.

## Rationale

Meningkatkan keterbacaan hierarki informasi, proporsi avatar dan teks, serta jumlah percakapan yang terlihat dalam viewport tanpa mengurangi target sentuh.

## References

- [Layout Guidelines](../system/LAYOUT_GUIDELINES.md)
- [Design System](../system/DESIGN_SYSTEM.md)
- [DD-010: Messages Mobile Navigation](DD-010-messages-mobile-navigation.md)
