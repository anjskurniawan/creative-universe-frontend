# LAYOUT GUIDELINES

Status: Approved v1.0
Approved: 2026-12-08

## 1. Layout System

Gunakan Spectrum 2 sebagai acuan layout dan Tailwind CSS sebagai implementasi layout responsif.

- Gunakan pendekatan mobile-first, adaptive, modular, dan fluid.
- Sesuaikan struktur layout dengan fungsi dan konteks halaman.
- Jangan memaksakan satu layout untuk seluruh aplikasi.

## 2. App Frame

Ikuti Spectrum 2 App Frame.

| Region | Responsibility |
|---|---|
| Navbar | Global navigation dan actions. |
| SideNav | Navigasi aplikasi atau modul, opsional. |
| Content Area | Konten dan aktivitas utama. |
| Contextual Panel | Informasi atau tindakan kontekstual, opsional. |

Navbar memiliki tinggi 56px dan menggunakan lebar penuh.

SideNav dan contextual panel dapat ditampilkan, diperkecil, atau disembunyikan sesuai kebutuhan halaman dan perangkat.

## 3. Responsive Grid

Gunakan default breakpoint Tailwind CSS.

| Breakpoint | Min. Width | Columns | Margin | Gutter |
|---|---:|---:|---:|---:|
| Base | 0px | 4 | 16px | 16px |
| sm | 640px | 4 | 16px | 16px |
| md | 768px | 8 | 24px | 16px |
| lg | 1024px | 12 | 24px | 24px |
| xl | 1280px | 12 | 32px | 24px |
| 2xl | 1536px | 12 | 32px | 24px |

- Gunakan fluid columns berdasarkan lebar content area.
- Container mengatur margin; Grid mengatur columns dan gutter.
- Grid bersifat opsional dan tidak membatasi App Frame.
- Gunakan column span sesuai kebutuhan konten.

## 4. Container System

| Variant | Maximum Width |
|---|---:|
| Fluid | 100% |
| Wide | 1440px |
| Standard | 1200px |
| Compact | 768px |
| Narrow | 480px |
| Full | 100%, tanpa margin |

Container selain Full menggunakan margin responsif. Maximum width bukan fixed width.

## 5. Spacing System

Ikuti prinsip spacing Spectrum: relational, proportional, dan perceptual.

Gunakan skala layout berikut dalam satuan px:

`2, 4, 8, 12, 16, 24, 32, 48, 64`

Gunakan 6px apabila diperlukan untuk micro-spacing.

- Gunakan spacing untuk menunjukkan hubungan, pengelompokan, dan hierarki.
- Bedakan layout spacing dan component spacing.
- Pertahankan internal spacing native Spectrum.
- Hindari spacing yang tidak memiliki tujuan struktural.

## 6. Layout Patterns

| Pattern | Application |
|---|---|
| Single Section | Detail, informasi, dan form. |
| Multi Section | Dashboard dan overview. |
| Split View | Messages dan master-detail. |
| Navigation Content | Settings dan modular workspace. |
| Full Viewport | Editor, canvas, dan immersive workspace. |

Pattern dipilih berdasarkan kebutuhan halaman, bukan sebagai template wajib.

## 7. Layout Components

| Component | Responsibility |
|---|---|
| AppShell | Application frame composition. |
| Container | Content width dan margin. |
| Grid | Responsive columns dan gutter. |
| GridItem | Responsive column span. |
| Stack | Vertical composition. |
| Inline | Horizontal composition. |

Gunakan komponen yang tersedia. Implementasikan komponen tambahan hanya apabila dibutuhkan.

## 8. Implementation Rules

- Gunakan Tailwind CSS untuk layout, spacing, sizing, alignment, positioning, dan responsive utilities.
- Gunakan Spectrum Style Macros untuk styling berbasis Spectrum tokens.
- Gunakan CSS Modules untuk container queries dan kebutuhan khusus.
- Tentukan scroll ownership secara eksplisit.
- Hindari horizontal overflow yang tidak disengaja.
- Pertahankan akses terhadap navigasi dan tindakan utama pada seluruh viewport.
- Hindari abstraction dan nested containers yang tidak diperlukan.

## 9. Figma Viewports

Gunakan reference frame berikut:

`390px, 768px, 1280px, 1440px, 1920px`

Gunakan stretch columns sesuai responsive grid. Reference frame bukan batas ukuran viewport yang didukung.

## 10. Official References

- [Spectrum App Frame](https://spectrum.adobe.com/foundations/app-frame/overview)
- [Spectrum Content Area](https://spectrum.adobe.com/foundations/app-frame/content-area-browsing-context)
- [Spectrum Side Navigation](https://spectrum.adobe.com/foundations/app-frame/side-navigation-browsing-context)
- [Spectrum Spacing](https://spectrum.adobe.com/foundations/layout-and-structure/spacing/overview)
- [Spectrum Containers](https://spectrum.adobe.com/foundations/layout-and-structure/containers)
- [Tailwind CSS](https://tailwindcss.com/docs)

Styling boundaries mengikuti [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).
