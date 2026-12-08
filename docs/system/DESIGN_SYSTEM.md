# DESIGN SYSTEM

Status: Approved v1.1
Approved: 2026-12-09

## 1. Design System Authority

Adobe Spectrum 2 merupakan design system utama Creative Universe.

Gunakan Spectrum sebagai acuan visual, design tokens, typography, color, iconography, illustration, component styling, dan interaction states.

Jangan mencampurkan design system lain.

## 2. Visual Foundations

| Foundation | Standard |
|---|---|
| Color | Spectrum semantic colors dan color scheme. |
| Typography | Creative Universe responsive size scale untuk owned text; Spectrum 2 untuk font family, weight, warna, dan native component typography. |
| Iconography | Native Spectrum 2 icons. |
| Illustration | Spectrum 2 illustration guidelines. |
| Shape | Spectrum sizing dan corner radius tokens. |
| Elevation | Spectrum surface dan elevation guidelines. |
| Attention Hierarchy | Spectrum attention hierarchy. |
| Motion | Spectrum motion guidelines. |

Prioritaskan semantic tokens dibanding hardcoded visual values. Jangan membuat ulang token Spectrum tanpa kebutuhan yang jelas.

### 2.1 Responsive Typography

Creative Universe menggunakan semantic typography scale berikut untuk teks custom. Nilai px adalah referensi pada root 16px; implementasi menggunakan rem dan satu breakpoint md (48rem).

| Role | Mobile | Desktop | Line-height |
|---|---:|---:|---:|
| Display (`cu-type-display`) | 28px | 40px | 1.2 |
| Heading XL (`cu-type-heading-xl`) | 24px | 32px | 1.25 |
| Heading L (`cu-type-heading-l`) | 20px | 24px | 1.25 |
| Heading M (`cu-type-heading-m`) | 18px | 20px | 1.3 |
| Title (`cu-type-title`) | 16px | 18px | 1.375 |
| Body L (`cu-type-body-l`) | 16px | 18px | 1.5 |
| Body M (`cu-type-body-m`) | 14px | 16px | 1.5 |
| Body S (`cu-type-body-s`) | 12px | 14px | 1.5 |
| UI Label (`cu-type-ui-label`) | 14px | 14px | 1.5 |
| Detail (`cu-type-detail`) | 12px | 12px | 1.5 |

Gunakan class semantik dari `src/app/typography.css` pada elemen teks yang dimiliki aplikasi, dikombinasikan dengan Spectrum Style Macros untuk font family, weight, dan warna. Jangan mendefinisikan ukuran atau line-height lain pada elemen yang sama. Gunakan role berdasarkan fungsi, bukan ukuran kebetulan. Jangan mengubah root font-size, internal native Spectrum components, hit area, atau spacing. Native controls tetap menggunakan API size/density resmi. Playground menggunakan token yang sama; mode pembanding asli tetap dipertahankan. Migrasikan teks existing secara eksplisit, tanpa mengubah fungsi atau desain lainnya.

## 3. Component Styling

Prioritaskan native React Spectrum 2 components.

- Gunakan variant, size, density, dan state yang tersedia.
- Pertahankan native styling dan accessibility.
- Gunakan API styling resmi Spectrum.
- Gunakan Spectrum AI untuk komponen antarmuka AI yang sesuai.
- Gunakan React Aria dan Spectrum Style Macros apabila native component tidak memenuhi kebutuhan.

Custom components harus tetap konsisten dengan visual language Spectrum 2.

## 4. Theme

Gunakan Spectrum Provider sebagai sumber color scheme.

Pastikan native dan custom components konsisten dalam light dan dark mode.

Jangan membuat color system independen atau mengasumsikan Tailwind dark variant otomatis mengikuti Spectrum Provider.

## 5. Styling Architecture

| Technology | Responsibility |
|---|---|
| Spectrum 2 | Native component styling. |
| Spectrum Style Macros | Semantic visual styling dan design tokens. |
| React Aria | Accessible custom component behavior. |
| Tailwind CSS | Layout, composition, dan responsive utilities. |
| CSS Modules | Specialized local styling. |

Hindari konflik styling antar-layer dan deklarasi properti yang bertabrakan pada elemen yang sama.

## 6. Tailwind CSS Integration

Pertahankan konfigurasi pada `src/app/globals.css`:

```css
@layer theme, base, _, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/utilities.css" layer(utilities);
```

- Jangan mengaktifkan Tailwind Preflight.
- Pertahankan minimal reset pada layer `base`.
- Pertahankan default Tailwind theme kecuali perubahan disetujui.
- Jangan menggunakan Tailwind untuk menggantikan native Spectrum styling.
- Hindari global overrides dan duplikasi design tokens.
- Pertahankan konfigurasi PostCSS, Webpack, dan Parcel Macros yang mendukung integrasi Spectrum.
- Validasi kompatibilitas sebelum mengubah konfigurasi styling.

Konfigurasi aktual mengikuti source code.

## 7. Customization Boundaries

Custom styling diperbolehkan untuk kebutuhan yang tidak dipenuhi oleh Spectrum.

Gunakan styling lokal dan pertahankan visual language, accessibility, serta konsistensi theme.

Jangan mengubah global styling atau internal styling native components untuk menyelesaikan kebutuhan lokal.

## 8. Official References

- [Spectrum Foundations](https://spectrum.adobe.com/foundations)
- [Design Tokens](https://spectrum.adobe.com/foundations/design-data/design-tokens)
- [React Spectrum 2](https://react-spectrum.adobe.com/)
- [Spectrum Styling](https://react-spectrum.adobe.com/styling)
- [Spectrum Style Macro](https://react-spectrum.adobe.com/style-macro)
- [React Aria](https://react-aria.adobe.com/)
- [Tailwind CSS](https://tailwindcss.com/docs)

Layout dan responsive standards mengikuti [LAYOUT_GUIDELINES.md](LAYOUT_GUIDELINES.md).
