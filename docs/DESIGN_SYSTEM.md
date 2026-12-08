# DESIGN SYSTEM

Status: Partial draft. Hanya bagian integrasi Tailwind CSS yang diisi berdasarkan hasil audit dan persetujuan pengguna pada 2026-12-08. Bagian design system lainnya belum dibahas.

## Tailwind CSS Integration

### Position and Responsibility

Tailwind CSS v4 berfungsi sebagai utility-based styling pendukung Spectrum 2. Spectrum tetap menjadi sumber standar visual; Tailwind tidak menjadi design system kedua.

- Prioritaskan native Spectrum untuk komponen yang tersedia dan pertahankan styling internalnya.
- Gunakan Spectrum Style Macros untuk semantic visual styling, design tokens, typography, dan state yang mengikuti Spectrum.
- Gunakan Tailwind untuk layout, composition, responsive behavior, sizing, positioning, dan custom styling yang terkontrol.
- Custom components berbasis React Aria dapat menggunakan Tailwind bersama Spectrum Style Macros; React Aria menangani accessible behavior.
- Gunakan CSS Modules untuk kebutuhan styling khusus yang tidak praktis ditangani utilities, seperti animasi kompleks, transform, dan container queries.
- Hindari mereplikasi seluruh design token Spectrum ke theme Tailwind atau menciptakan sumber token kedua yang redundan.

### Actual Configuration

Referensi audit: commit `85a739e`, file `src/app/globals.css`, `postcss.config.mjs`, `package.json`, dan `next.config.ts`.

Konfigurasi CSS saat audit:

```css
@layer theme, base, _, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/utilities.css" layer(utilities);

@layer base {
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html,
  body {
    margin: 0;
    padding: 0;
    min-height: 100%;
  }

  body {
    font-family: Arial, Helvetica, sans-serif;
  }

  h1, h2, h3, h4, h5, h6, p {
    margin: 0;
  }

  button {
    border: 0;
  }
}
```

- Tailwind theme dan utilities diimpor secara terpisah.
- Tailwind Preflight tidak diimpor. Reset manual minimal berada di layer `base`.
- Tidak ditemukan deklarasi `@theme` khusus atau custom breakpoint pada globals.css. Integrasi dan cascade dikustomisasi, bukan seluruh theme Tailwind.
- PostCSS menggunakan plugin `@tailwindcss/postcss`.
- Pipeline Webpack memproses Spectrum Style Macros melalui `unplugin-parcel-macros`; detailnya mengikuti `next.config.ts` dan scripts dalam `package.json`.

Konfigurasi di atas adalah snapshot hasil audit, bukan instruksi untuk menyalin atau mengganti source code.

### CSS Cascade Layers

Urutan layer untuk deklarasi normal dari prioritas rendah ke tinggi:

| Layer | Responsibility |
|---|---|
| `theme` | Theme variables Tailwind. |
| `base` | Reset CSS minimal manual. |
| `_` | Layer styling Spectrum 2. |
| `components` | Layer komponen yang disediakan dalam urutan cascade. |
| `utilities` | Utility classes Tailwind. |

Tailwind utilities pada layer yang lebih tinggi dapat mengungguli deklarasi normal Spectrum pada properti yang sama. CSS Modules tanpa layer juga dapat mengungguli deklarasi normal berlayer. Urutan ini tidak berlaku dengan cara yang sama untuk deklarasi `!important`, inline styles, atau origin CSS lain.

### Styling Boundaries

- Pertahankan urutan cascade layers dan pemisahan import theme/utilities. Jangan mengaktifkan Preflight melalui penggantian dengan import Tailwind penuh tanpa validasi kompatibilitas.
- Jangan override internal styling Spectrum dengan utilities, global selectors, atau CSS Modules tanpa kebutuhan yang jelas.
- Hindari deklarasi properti yang saling bertentangan dari Tailwind, Spectrum Style Macros, dan CSS Modules pada elemen yang sama.
- Gunakan wrapper atau elemen komposisi untuk layout apabila API native Spectrum lebih tepat dipertahankan.
- Custom components harus mengikuti color scheme Spectrum. Jangan mengasumsikan dark variant Tailwind otomatis tersinkron dengan provider Spectrum; sinkronisasi perlu divalidasi apabila digunakan.
- Pertahankan default Tailwind theme selama memenuhi kebutuhan layout. Jangan menambahkan custom tokens tanpa kebutuhan yang terbukti dan keputusan desain.
- Jangan mengubah konfigurasi global CSS, PostCSS, atau pipeline macro untuk menyelesaikan masalah styling lokal.
- Validasi perubahan integrasi terhadap native component states, focus, light/dark mode, responsive layout, dan production build yang relevan.

### References and Audit Limitations

- [Tailwind CSS documentation](https://tailwindcss.com/docs)
- [Spectrum 2 documentation](https://react-spectrum.adobe.com/getting-started)
- [React Aria documentation](https://react-aria.adobe.com/)
- [Layout guidelines](LAYOUT_GUIDELINES.md#tailwind-css-layout-implementation)

Audit menggunakan konfigurasi dan sampel source code aktual, bukan pengujian runtime atau compiled CSS. Typography global, tema lengkap, warna, dan design tokens lain belum ditetapkan dalam dokumen ini. Arial pada reset di atas merupakan kondisi source code saat audit, bukan keputusan final typography.
