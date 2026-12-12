---
type: component
status: draft
tags:
  - component
  - foundation
---

# Layout

## Overview

Fondasi komposisi App Frame. Menyatukan struktur header, side, dan content melalui public API.

## Relationships

- [Navbar](Navbar.md): header yang dikomposisi melalui AppShell.
- [AppSideNav](AppSideNav.md): navigasi side pada variant header-side; Layout mengoordinasikan state dan trigger.

## Design & behavior

Aktual: header-only dan header-side. Content dapat dikomposisi melalui ContentArea.

## Implementation

- [Layout source](../src/components/Layout/Layout.tsx)
- [Public entry point](../src/components/Layout/index.ts)
- [Layout Guidelines](../docs/system/LAYOUT_GUIDELINES.md)

## Decisions

- Approved reference: [DD-065](../docs/decisions/DD-065-app-frame-layout-variants.md).
- Draft: evaluasi kemungkinan content-only untuk halaman yang tidak membutuhkan header atau side. Belum menjadi kontrak yang disetujui dalam note ini.

## Open questions

- Apakah content-only dapat menggunakan fondasi yang sama tanpa merender Navbar?
- Bagaimana menjaga API variant tetap sederhana?

## Next

- [ ] Validasi usulan content-only sebelum mengubah implementasi.

[Component Second Brain](README.md)
