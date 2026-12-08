# Creative Universe | UI/UX

Repository prototipe frontend fungsional Creative Universe, portal internal PT Doran Sukses Indonesia. Digunakan untuk merancang, mengembangkan, dan memvalidasi UI/UX sebelum integrasi ke aplikasi produk.

Production backend, database, authorization, dan business logic berada di luar scope repository ini.

## Getting Started

```bash
npm ci
npm run dev
```

Buka [localhost:3000](http://localhost:3000) untuk mengakses UI Playground dan halaman preview.

## Technology

Next.js, React, TypeScript, Spectrum 2, Spectrum AI, React Aria, Tailwind CSS, CSS Modules, dan Vercel.

Gunakan Spectrum-first Hybrid Styling Architecture sesuai [DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md). Pertahankan Webpack dan Parcel Macros untuk pemrosesan Spectrum Style Macros serta konfigurasi Tailwind tanpa Preflight.

## Repository Structure

```text
uiux/
├── docs/           # Project context, guidelines, registry, decisions
├── public/         # Static assets
├── scripts/        # Build preparation dan tests
├── src/
│   ├── app/        # Next.js routes, root layout, global styles
│   ├── components/ # Component modules berdasarkan ownership
│   └── providers/  # Shared providers
├── AGENTS.md       # AI Agent instructions
└── README.md
```

## Documentation

Mulai dari [PROJECT_CONTEXT.md](docs/PROJECT_CONTEXT.md) untuk scope, repository ecosystem, technology architecture, dan documentation map.

Gunakan [docs/](docs/) sebagai sumber standar desain dan pengembangan. Baca [AGENTS.md](AGENTS.md) untuk instruksi AI Agent. Gunakan [Component Registry](docs/COMPONENT_REGISTRY.md) untuk menemukan komponen dan [Design Decision Index](docs/decisions/README.md) untuk menelusuri keputusan yang relevan.

## Development Commands

| Command | Responsibility |
|---|---|
| `npm ci` | Install dependencies dari lockfile. |
| `npm run dev` | Development server dengan Webpack. |
| `npm run lint` | ESLint validation. |
| `npx tsc --noEmit` | TypeScript validation. |
| `npm run test:carousel` | Carousel layout tests. |
| `npm run build` | Production build dengan Webpack. |
| `npm run start` | Menjalankan production build. |

## Implementation Notes

- Showcase cards menggunakan container query height units. Render dalam frame 5:7 dengan ukuran yang ditentukan dan `container-type: size`.
- Carousel mengelola selection secara internal. Gunakan `defaultSelectedId` untuk initial selection, `onActiveChange` untuk observasi, dan `renderCard` untuk presentasi card. Gunakan React `key` baru untuk reset collection.
- Lihat [AppShowcase](src/components/Home/AppShowcase/) dan [ShowcaseCardPlayground](src/components/ShowcaseCardPlayground/) untuk implementasi aktual.

## Validation & Deployment

Jalankan lint, TypeScript check, dan production build sebelum menyelesaikan perubahan kode. Jalankan carousel tests jika relevan. Review desktop, mobile, dan interaction states yang terdampak.

Deployment prototype menggunakan Vercel dengan konfigurasi pada [vercel.json](vercel.json). Verifikasi deployment jika relevan dan laporkan pemeriksaan yang belum dilakukan.

Project Owner: Anjas Kurniawan.
