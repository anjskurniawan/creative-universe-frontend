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

### Route layouts

App Frame browsing context memiliki dua struktur dasar: Header only (Navbar + Content Area) dan Header + Side (Navbar + AppSideNav + Content Area). Expanded, partial/full minimize, dan mobile overlay adalah state/behavior Side Navigation, bukan layout tambahan. Content Area tetap fleksibel.

Gunakan Next.js route groups `(main)/(header-only)` dan `(main)/(header-side)` untuk menentukan struktur tanpa mengubah URL. Keduanya menggunakan AppShell yang sama; layout Header + Side memiliki state dan trigger AppSideNav. Root layout tetap memiliki shared providers. Page dan feature components dalam route group hanya mengomposisi konten. Jangan menambah Navbar kedua atau menentukan varian berdasarkan pathname.

Pada tahap ini Header only mencakup Home, Account, Notifications, dan personal Attention detail. Gate role awal Home tetap berlaku. Layout Header + Side belum dipakai oleh product routes. `/playground/layout` menampilkan Header only dan `/playground/layout/header-side` menampilkan Header + Side. Kedua preview memakai layout dari route group masing-masing dengan area konten kosong. Messages mempertahankan focused mobile thread dan viewport handling pada AppShell miliknya; Login, Crea AI, operational queue preview, dan playground lain tidak berubah. Navbar tetap mounted selama navigasi dalam satu route group; berpindah antarvarian dapat remount Navbar. Lihat [DD-064](../decisions/DD-064-app-frame-route-layouts.md).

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

Adobe Spectrum Spacing merupakan otoritas untuk seluruh spacing UI. Ikuti prinsip relational, proportional, dan perceptual: jarak menyampaikan hubungan, pengelompokan, hierarki, dan struktur, bukan sekadar konsistensi angka.

### Layout spacing

Gunakan global spacing tokens Spectrum untuk jarak antar komponen, section, pattern, dan region.

| Token | Value (px) |
|---|---:|
| `spacing-25` | 1 |
| `spacing-50` | 2 |
| `spacing-75` | 4 |
| `spacing-85` | 6 |
| `spacing-100` | 8 |
| `spacing-200` | 12 |
| `spacing-300` | 16 |
| `spacing-350` | 20 |
| `spacing-400` | 24 |
| `spacing-500` | 32 |
| `spacing-600` | 40 |
| `spacing-700` | 48 |
| `spacing-750` | 56 |
| `spacing-800` | 64 |
| `spacing-900` | 80 |
| `spacing-1000` | 96 |

- Pilih token berdasarkan hubungan aktual antar elemen: lebih kecil untuk hubungan erat, lebih besar untuk kelompok yang independen.
- Pertahankan proximity yang konsisten di dalam kelompok dan bedakan jarak antar kelompok.
- Jangan memaksakan fixed 4px/8px grid, atau satu nilai tetap untuk setiap jenis section.
- Gunakan Tailwind CSS utilities yang ekuivalen dengan nilai token untuk layout, sesuai styling architecture yang berlaku. Jangan mendefinisikan ulang global tokens Spectrum.

### Component spacing

- Pertahankan spacing bawaan native Spectrum 2, termasuk padding, gap, size, dan density.
- Untuk custom components, gunakan semantic spacing tokens dan structural templates Spectrum yang relevan (base, group, list, container) sesuai API yang tersedia.
- Bedakan spacing internal komponen dari spacing eksternal antar komponen; parent mengatur layout spacing.
- Gunakan density variant native jika tersedia dan diperlukan; jangan mengubah internal spacing native melalui override.
- Jangan memakai global layout scale sebagai pengganti semantic component spacing.

Gunakan [Spectrum Layout Spacing](https://spectrum.adobe.com/foundations/layout-and-structure/spacing/layout-spacing) dan [Spectrum Component Spacing](https://spectrum.adobe.com/foundations/layout-and-structure/spacing/component-spacing) untuk menentukan nilai dan penerapannya. Verifikasi visual hierarchy pada viewport yang terdampak sebelum menyelesaikan perubahan.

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
- [Spectrum Layout Spacing](https://spectrum.adobe.com/foundations/layout-and-structure/spacing/layout-spacing)
- [Spectrum Component Spacing](https://spectrum.adobe.com/foundations/layout-and-structure/spacing/component-spacing)
- [Spectrum Containers](https://spectrum.adobe.com/foundations/layout-and-structure/containers)
- [Tailwind CSS](https://tailwindcss.com/docs)

Styling boundaries mengikuti [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).
