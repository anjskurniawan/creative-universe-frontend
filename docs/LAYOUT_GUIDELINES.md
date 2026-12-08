# LAYOUT GUIDELINES

Status: Partial draft. Hanya bagian implementasi layout menggunakan Tailwind CSS yang diisi berdasarkan hasil audit dan persetujuan pengguna pada 2026-12-08. Bagian layout guidelines lainnya belum dibahas.

## Tailwind CSS Layout Implementation

### Role of Tailwind

Tailwind CSS digunakan untuk application layout dan composition: CSS Grid, Flexbox, alignment, gap, margin, padding, width, height, responsive variants, positioning, dan overflow. Native Spectrum mempertahankan spacing internal dan size variants miliknya. Gunakan Spectrum Style Macros untuk semantic visual styling; CSS Modules untuk kebutuhan lokal yang lebih kompleks.

### Responsive Breakpoints

Gunakan pendekatan mobile-first dan default breakpoints Tailwind CSS v4 sebagaimana dirujuk oleh README.md. Audit tidak menemukan custom breakpoint pada globals.css.

| Variant | Minimum width (rem) | Nominal width (16px/rem) |
|---|---:|---:|
| base | 0 | 0px |
| sm | 40rem | 640px |
| md | 48rem | 768px |
| lg | 64rem | 1024px |
| xl | 80rem | 1280px |
| 2xl | 96rem | 1536px |

### Actual Layout Components

Referensi: `src/components/Layout/AppShell.tsx`, `Container.tsx`, dan `Grid.tsx` pada commit `85a739e`.

| Component | Tailwind implementation | Responsibility |
|---|---|---|
| AppShell | `flex min-h-dvh flex-1 flex-col` | Application shell; background menggunakan Spectrum Style Macro. |
| Container | `w-full px-4 md:px-6 xl:px-8` | Full-width content region dengan horizontal padding responsif. |
| Grid | `grid grid-cols-4 gap-4 md:grid-cols-8 lg:grid-cols-12 lg:gap-6` | Responsive columns dan gutter. |

Responsive grid yang sudah diterapkan (nominal px sesuai skala default):

| Breakpoint | Columns | Horizontal padding Container | Grid gap |
|---|---:|---:|---:|
| base / sm | 4 | 16px | 16px |
| md | 8 | 24px | 16px |
| lg | 12 | 24px | 24px |
| xl / 2xl | 12 | 32px | 24px |

Container mengatur padding; Grid mengatur columns dan gap. Jangan menggandakan padding container di grid. Gunakan span berdasarkan jumlah kolom aktif; grid berlaku untuk content area, bukan seluruh app frame.

### Spacing and Composition

- Gunakan Tailwind spacing utilities untuk komposisi eksternal dan layout.
- README.md menetapkan skala layout berbasis 4px dengan 2px dan 6px diizinkan untuk micro-spacing. Ini bukan custom theme Tailwind atau pengganti internal spacing Spectrum.
- Pertahankan default utility scale selama memenuhi layout standard; gunakan nilai spesifik secara lokal jika dibutuhkan.
- Jangan menganggap seluruh target layout variants dalam README.md sudah tersedia sebagai komponen aktual.
- Gunakan CSS Grid atau Flexbox secara langsung dan gunakan layout components yang sudah ada sebelum membuat abstraction baru.
- Gunakan responsive width, min-width, min-height, dan overflow utilities sesuai konteks. Contoh aktual Home menggunakan `min-w-0`, `lg:min-h-0`, dan `lg:overflow-y-auto` untuk area kontennya.
- Untuk kebutuhan sizing yang mengikuti container, gunakan container queries atau CSS Modules yang sudah tersedia; showcase card menggunakan ukuran relatif terhadap container, bukan hanya viewport breakpoint.

### Reference Implementation: Home

`src/components/Home/Home.tsx` memakai grid 4/8/12 dengan konten utama selebar 4 kolom pada base, 8 kolom pada md, dan 4 kolom pada lg. AppShowcase menggunakan 8 kolom dan tampil mulai lg pada snapshot audit. Ini merupakan contoh implementasi yang sudah ada, bukan aturan universal untuk halaman lain.

### References and Audit Limitations

- [Tailwind CSS documentation](https://tailwindcss.com/docs)
- [README.md: Responsive Layout System](../README.md#responsive-layout-system-v10)
- [Design System: Tailwind CSS Integration](DESIGN_SYSTEM.md#tailwind-css-integration)

Nilai breakpoint, grid, spacing, dan contoh komponen di atas berasal dari source code yang diperiksa serta standar README.md yang sudah ada. Tidak ada perubahan pada konfigurasi atau source code. Runtime, computed layout, dan production build belum diuji dalam audit ini.
