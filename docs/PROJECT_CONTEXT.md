# PROJECT CONTEXT

Status: Approved v1.0
Approved: 2026-12-08

## 1. Project Overview

Creative Universe merupakan portal internal PT Doran Sukses Indonesia yang mengintegrasikan aktivitas, layanan, dan workflow operasional Creative.

Repository `creative-universe-frontend` bertanggung jawab atas frontend Creative Universe, termasuk perancangan, pengembangan, dan validasi UI/UX. Implementasi saat ini merupakan prototipe frontend fungsional.

Project Owner: Anjas Kurniawan.

## 2. Project Scope

Fokus project:

- UI/UX design.
- Design system.
- Information architecture.
- Component development.
- Layout dan responsive design.
- Interaction design dan accessibility.
- Functional frontend prototype.

Production backend, database, authorization, business logic, dan integrasi production berada di luar scope repository ini.

Mock data dan simulasi diperbolehkan untuk kebutuhan validasi UI/UX.

## 3. Repository Ecosystem

| Repository | Responsibility |
|---|---|
| [creative-universe-frontend](https://github.com/anjskurniawan/creative-universe-frontend) | Frontend application, UI/UX, dan design system. |
| [project-notes/Creative Universe](https://github.com/anjskurniawan/project-notes/tree/main/Creative%20Universe) | Product requirements, business logic, workflow, role, permission, dan data model. |
| [creative-universe-app](https://github.com/anjskurniawan/creative-universe-app) | Software architecture dan implementasi produk. |

Setiap repository memiliki otoritas berdasarkan domain masing-masing.

Repository utama adalah `creative-universe-frontend`. Repository pendukung bersifat read-only kecuali terdapat instruksi eksplisit pengguna.

Jangan menggunakan repository lain sebagai referensi tanpa persetujuan.

Target repository ecosystem:

| Repository | Responsibility |
|---|---|
| `creative-universe-docs` | Master documentation dan product specifications. |
| `creative-universe-frontend` | Frontend application (repository ini). |
| `creative-universe-backend` | Laravel backend, API, dan business logic. |
| `creative-universe-production` | Release assembly dan deployment ke cPanel. |

Nama dan lokasi repository pendukung yang sudah tersedia tetap menjadi referensi aktual sampai migrasi dikonfirmasi. Target production menggunakan Static Export Next.js dan paket Laravel melalui release repository; kesiapan Static Export, CI/CD, serta deployment cPanel belum diverifikasi. Scope implementasi frontend saat ini tetap berlaku.

## 4. Technology Architecture

Gunakan Spectrum-first Hybrid Styling Architecture.

| Technology | Responsibility |
|---|---|
| Next.js | Application framework |
| React & TypeScript | Frontend development |
| Spectrum 2 | Primary design system dan native components |
| Spectrum AI | AI interface components |
| Spectrum Style Macros | Semantic visual styling |
| React Aria | Custom accessible components |
| Tailwind CSS | Layout, composition, dan responsive utilities |
| CSS Modules | Specialized component styling |
| Webpack & Parcel Macros | Build dan Spectrum macro processing |
| Vercel | Prototype deployment |

Pertahankan konfigurasi integrasi Tailwind tanpa Preflight, CSS cascade layers, minimal reset, dan Webpack macro pipeline yang sudah diterapkan.

Fluent UI bukan design system aktif. Pertahankan dependency yang tersedia tanpa menggunakan atau menghapusnya.

Detail konfigurasi dan aturan styling mengikuti dokumentasi terkait serta source code aktual.

### Official References

- [Adobe Spectrum](https://spectrum.adobe.com/)
- [React Spectrum 2](https://react-spectrum.adobe.com/getting-started)
- [React Aria](https://react-aria.adobe.com/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Next.js](https://nextjs.org/docs)

## 5. Documentation Architecture

Gunakan tiga level konteks:

| Level | Location | Responsibility |
|---|---|---|
| Project | [README.md](../README.md), [AGENTS.md](../AGENTS.md), [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) | Orientasi, scope, ecosystem, dan instruksi kerja. |
| System | [system/](system/) | Standar lintas fitur dan inventaris komponen. |
| Feature | [features/README.md](features/README.md) | Dokumentasi fitur dan implementasi lokal. |

### System Documentation

| Document | Responsibility |
|---|---|
| [DESIGN_PRINCIPLES.md](system/DESIGN_PRINCIPLES.md) | Prinsip perancangan. |
| [DESIGN_SYSTEM.md](system/DESIGN_SYSTEM.md) | Standar visual dan styling. |
| [LAYOUT_GUIDELINES.md](system/LAYOUT_GUIDELINES.md) | Layout dan responsive system. |
| [COMPONENT_GUIDELINES.md](system/COMPONENT_GUIDELINES.md) | Standar pengembangan komponen. |
| [INTERACTION_GUIDELINES.md](system/INTERACTION_GUIDELINES.md) | Standar interaksi. |
| [COMPONENT_REGISTRY.md](system/COMPONENT_REGISTRY.md) | Inventaris komponen. |

[Decision Index](decisions/README.md) mencakup keputusan level System dan Feature. Baca hanya records yang relevan dengan tugas.

Muat konteks Project terlebih dahulu, lalu System dan Feature sesuai kebutuhan. Jangan membaca seluruh folder dokumentasi secara default.

Dokumentasi yang telah disetujui merupakan standar pengembangan. Draft bukan keputusan final. Source code merepresentasikan kondisi implementasi aktual.

Identifikasi konflik antarsumber tanpa mengambil keputusan berdasarkan asumsi.
