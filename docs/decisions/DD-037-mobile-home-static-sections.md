# DD-037: Mobile Home Static Sections

Date: 2026-12-09
Status: Approved

## Decision

- Di Home pada viewport di bawah breakpoint `md` (768px), Need Attention, Operational Attention, dan Crea AI tampil penuh secara bersamaan dengan heading statis, tanpa expand-collapse atau collapsed AIButton.
- Pertahankan visibility berdasarkan role dan sembunyikan attention section tanpa item actionable.
- Crea AI tidak mengambil fokus secara otomatis pada mobile.
- Pada viewport 768px ke atas, pertahankan mutually exclusive expansion, Need Attention terbuka secara default jika tersedia, dan Spectrum AIButton sebagai collapsed Crea AI trigger. Jika tidak ada Need Attention, semua section awalnya collapsed.
- Standalone attention disclosures tidak berubah.

## Rationale

Mengurangi interaksi tambahan saat membaca Home pada mobile dan memanfaatkan vertical scrolling.

## Supersedes

[DD-007 Home Section Expansion](DD-007-home-expansion.md), dengan behavior non-mobile dipertahankan.
