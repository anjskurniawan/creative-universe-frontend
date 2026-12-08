# PROJECT CONTEXT

Status: Draft v0.5 (belum disetujui secara keseluruhan)
Tanggal: 2026-12-08

Dokumen ini menyimpan rancangan konteks project untuk pembahasan lanjutan. Bagian Repository Ecosystem dan Technology and Styling Architecture memuat keputusan pengguna yang telah disepakati. Bagian lain merupakan usulan yang masih dapat direvisi dan belum menjadi standar final.

## 1. Project Identity

| Attribute | Description |
|---|---|
| Project Name | Creative Universe |
| Repository | anjskurniawan/uiux |
| Project Type | UI/UX Design & Frontend Prototype |
| Product Category | Creative Operations & Management Platform |
| Project Owner | Anjas Kurniawan |
| Design System | Adobe Spectrum 2 |
| Framework | Next.js |
| Deployment | Vercel |
| Status | Active Development |

### Technology and Styling Architecture

Status bagian ini: hasil audit konfigurasi dan source code pada commit `85a739e`, disetujui untuk didokumentasikan pada 2026-12-08.

Project menggunakan pendekatan **Spectrum-first Hybrid Styling Architecture**. Spectrum 2 menjadi design system utama; Tailwind CSS mendukung layout dan composition, bukan menggantikan design system Spectrum.

| Technology | Responsibility |
|---|---|
| Next.js, React, TypeScript | Framework aplikasi, routing, dan implementasi frontend. |
| React Spectrum 2 (`@react-spectrum/s2`) | Native UI components dan visual system utama. |
| React Spectrum AI (`@react-spectrum/ai`) | Komponen UI berbasis AI yang tersedia dalam library. |
| React Aria Components (`react-aria-components`) | Accessible behavior untuk custom components. |
| Spectrum Style Macros | Semantic visual styling, design token, typography, dan interaction states. |
| Tailwind CSS v4 | Layout, composition, spacing, responsive utilities, dan custom styling yang terkontrol. |
| CSS Modules | Styling lokal untuk kebutuhan khusus, seperti animasi kompleks dan container queries. |
| PostCSS | Pemrosesan Tailwind melalui `@tailwindcss/postcss`. |
| Webpack dan Parcel Macros | Build pipeline dan pemrosesan Spectrum Style Macros melalui `unplugin-parcel-macros`. |

Integrasi Tailwind menggunakan CSS Cascade Layers, import theme dan utilities secara terpisah, tanpa Tailwind Preflight, serta minimal reset manual. Audit tidak menemukan custom theme atau custom breakpoint Tailwind dalam `src/app/globals.css`; jangan menganggap project memiliki theme Tailwind yang sepenuhnya dikustomisasi.

Pertahankan konfigurasi integrasi yang ada. Jangan mengubah global CSS reset, urutan cascade layers, atau bundler tanpa kebutuhan yang jelas dan validasi kompatibilitas. Development dan production build menggunakan Webpack; `next.config.ts` mengatur macro plugin, memory cache, dan pengelompokan CSS Spectrum.

Referensi detail: [Tailwind CSS integration](DESIGN_SYSTEM.md#tailwind-css-integration) dan [Tailwind CSS layout implementation](LAYOUT_GUIDELINES.md#tailwind-css-layout-implementation). Versi dependency aktual mengikuti `package.json` dan `package-lock.json`; konfigurasi teknis mengikuti source code.

**Fluent UI:** Dependency `@fluentui/react-components` dan `@fluentui/react-icons` tetap dipertahankan sebagaimana keputusan pengguna. Fluent UI bukan bagian dari design system aktif dan tidak digunakan sebagai acuan atau implementasi UI project. Keberadaan dependency tersebut bukan alasan untuk menghapus, mengganti, atau menggunakannya tanpa instruksi eksplisit pengguna.

Audit ini merupakan static review; runtime, compiled CSS, dan build ulang belum diuji.

## 2. Project Overview

Creative Universe merupakan portal internal PT Doran Sukses Indonesia yang menyatukan alat kerja tim Creative dan menyediakan satu pintu bagi divisi lain untuk mengajukan bantuan Creative.

Creative Universe diposisikan sebagai lingkungan kerja digital terintegrasi, bukan sekadar dashboard atau aplikasi manajemen proyek. Setiap modul memiliki fungsi dan kebutuhan interaksi tersendiri dalam satu sistem pengalaman pengguna yang konsisten.

Repository UI/UX Creative Universe berfungsi sebagai lingkungan perancangan, eksplorasi, validasi, dan implementasi prototipe antarmuka sebelum diintegrasikan ke aplikasi produk.

## 3. Project Vision

Membangun ekosistem kerja kreatif yang terintegrasi, intuitif, modular, adaptif, dan scalable, dengan pengalaman pengguna yang konsisten di seluruh aplikasi. Creative Universe harus mampu mengakomodasi kompleksitas operasional tanpa menciptakan kompleksitas interaksi yang tidak diperlukan bagi pengguna.

## 4. Project Objectives

- Membangun fondasi UI/UX yang konsisten untuk seluruh ekosistem Creative Universe.
- Mengembangkan antarmuka yang mendukung produktivitas dan efisiensi kerja.
- Menyediakan pengalaman pengguna yang relevan dengan peran, kebutuhan, dan tanggung jawab masing-masing pengguna.
- Membangun komponen antarmuka yang modular, reusable, dan scalable.
- Memvalidasi user interface, user flow, dan interaction behavior melalui prototipe fungsional.
- Mengurangi fragmentasi pengalaman pengguna antar aplikasi.
- Membangun fondasi frontend yang dapat digunakan dan dikembangkan pada tahap implementasi produk.

## 5. Target Users

Kategori pengalaman pengguna yang sedang dirancang:

- **User:** pengguna non-Creative yang membutuhkan layanan, informasi, dan permintaan pekerjaan kreatif.
- **Creative Agent:** pengguna yang terlibat dalam produksi kreatif, pengelolaan pekerjaan, kolaborasi, dan penyelesaian tugas.
- **Supervisor:** pengguna yang bertanggung jawab terhadap koordinasi dan pengawasan operasional tim.
- **Manager:** pengguna yang bertanggung jawab terhadap pengambilan keputusan, evaluasi performa, perencanaan, dan pengelolaan sumber daya.
- **Administrator:** pengguna yang bertanggung jawab terhadap administrasi sistem, akun, konfigurasi, dan pengelolaan akses.

Kategori tersebut bukan definisi final sistem otorisasi. Peran formal, izin tambahan, penugasan, cakupan akses, dan aktor eksternal mengikuti dokumentasi produk pada project-notes/Creative Universe. Role preview tidak menggantikan kebijakan authorization.

## 6. Product Characteristics

- **Unified Ecosystem:** berbagai aplikasi dan layanan memiliki identitas, navigasi, dan pengalaman pengguna yang konsisten.
- **Modular Application:** setiap aplikasi memiliki tanggung jawab dan fungsi yang jelas dan dapat dikembangkan tanpa menghilangkan konsistensi ekosistem.
- **Role-Based Experience:** informasi, fitur, navigasi, dan prioritas antarmuka dapat disesuaikan berdasarkan kebutuhan dan tanggung jawab pengguna.
- **AI-Integrated Experience:** AI mendukung aktivitas, produktivitas, pengambilan keputusan, dan penyelesaian pekerjaan ketika memiliki manfaat fungsional.
- **Scalable Architecture:** sistem mengakomodasi pertumbuhan aplikasi, fitur, pengguna, komponen, dan kompleksitas operasional.
- **Cross-Device Experience:** antarmuka beradaptasi terhadap perangkat dan konteks penggunaan dengan tetap mempertahankan konsistensi pengalaman pengguna.

## 7. Project Scope

### In Scope

- User interface dan user experience design.
- Information architecture dan navigation system.
- Design system dan component architecture.
- Application layout, interaction design, responsive design, dan accessibility.
- Role-based interface.
- Functional frontend prototype.
- Mock data dan simulasi workflow.
- Visual dan interaction validation.
- Dokumentasi UI/UX dan frontend.

### Out of Scope

Pada tahap UI/UX, project tidak berfokus pada:

- Production backend dan database.
- Authentication dan authorization production.
- Business logic dan integrasi API production.
- Infrastruktur operasional.
- Implementasi model AI production.

Simulasi fungsi tersebut diperbolehkan untuk memvalidasi pengalaman pengguna.

## 8. Development Approach

Project dikembangkan secara iteratif dan incremental. Setiap halaman, komponen, dan pola interaksi dapat melalui eksplorasi, implementasi, evaluasi, penyempurnaan, dan validasi tanpa menunggu seluruh rancangan ekosistem selesai.

Keputusan yang telah divalidasi menjadi fondasi pengembangan berikutnya dan dapat diperbarui apabila terdapat kebutuhan atau alasan yang relevan.

## 9. Project Boundaries

Repository ini merupakan ruang pengembangan UI/UX dan prototipe frontend Creative Universe. Mock data, simulasi, role preview, dan antarmuka fungsional tidak menunjukkan bahwa backend, permission, maupun integrasi production telah tersedia.

Keputusan UI/UX mempertimbangkan kebutuhan implementasi produk tanpa membebani eksplorasi dengan kompleksitas teknis yang belum diperlukan.

## 10. Repository Ecosystem

Status bagian ini: disepakati pada 2026-12-08.

Tiga repository resmi yang digunakan sebagai acuan Creative Universe:

| Repository | Otoritas |
|---|---|
| [project-notes/Creative Universe](https://github.com/anjskurniawan/project-notes/tree/main/Creative%20Universe) | Product requirements, business logic, workflow, role, permission, dan data model. |
| [uiux](https://github.com/anjskurniawan/uiux) | UI/UX design, design system, component, layout, interaction design, dan prototipe frontend. |
| [creative-universe-app](https://github.com/anjskurniawan/creative-universe-app) | Software architecture, backend, frontend production, dan implementasi produk. |

### Cross-Repository Governance

- Ketiga repository saling melengkapi dengan otoritas berdasarkan domain tanggung jawab masing-masing, bukan saling menggantikan.
- Gunakan project-notes sebagai referensi produk hanya dalam folder Creative Universe/.
- Gunakan creative-universe-app sebagai referensi arsitektur dan kompatibilitas implementasi.
- Akses repository pendukung secara default bersifat read-only. Perubahan memerlukan instruksi eksplisit pengguna.
- Baca referensi yang relevan dengan tugas berdasarkan versi terbaru repository.
- Identifikasi dan laporkan konflik antardokumentasi atau implementasi; jangan menyelesaikannya berdasarkan asumsi AI.
- creative-universe-guidebook dan creativeuniverse-platform tidak termasuk sumber referensi aktif project.

### Official External References

| Dokumentasi resmi | Fungsi |
|---|---|
| [Adobe Spectrum](https://spectrum.adobe.com/) | Pedoman visual, UX, design foundations, layout, dan pola interaksi. |
| [React Spectrum 2](https://react-spectrum.adobe.com/getting-started) | Referensi implementasi komponen native Spectrum 2 (`@react-spectrum/s2`), API, styling, dan state. |
| [React Aria](https://react-aria.adobe.com/) | Referensi custom accessible components, interaction behavior, keyboard navigation, dan focus management. |
| [Tailwind CSS](https://tailwindcss.com/docs) | Referensi resmi utility classes, theme, cascade layers, Preflight, dan responsive design. |
| [Next.js](https://nextjs.org/docs) | Referensi framework dan build configuration; untuk implementasi ikuti juga dokumentasi versi terpasang sesuai AGENTS.md. |

Gunakan dokumentasi resmi yang relevan sebelum merancang atau mengimplementasikan komponen. Cocokkan API dengan versi library yang terpasang. Aturan penggunaan dan batasan kustomisasi Tailwind dijabarkan dalam DESIGN_SYSTEM.md dan LAYOUT_GUIDELINES.md. Bagian lain dari dokumen tersebut tetap menunggu pembahasan dan persetujuan pengguna.

## 11. Source of Truth

Repository uiux adalah sumber referensi utama dalam domain UI/UX. Dokumentasi yang telah disetujui menjadi acuan normatif pengembangan, sedangkan source code merepresentasikan kondisi implementasi aktual.

Perbedaan antara dokumentasi dan implementasi harus diidentifikasi dan diselesaikan secara terarah sesuai otoritas domain dan keputusan pengguna. Draft tidak dianggap sebagai keputusan final.

## 12. Success Criteria

Project menghasilkan fondasi UI/UX yang:

- Konsisten di seluruh ekosistem.
- Relevan terhadap kebutuhan pengguna.
- Mudah dipahami dan digunakan.
- Efisien dalam mendukung aktivitas kerja.
- Modular dan mudah dikembangkan.
- Adaptif terhadap perubahan kebutuhan.
- Dapat diterjemahkan menjadi implementasi produk.
- Memiliki dokumentasi yang dapat dipahami designer, developer, dan AI Agent.

## 13. Pending Review

- Validasi identitas project, vision, objectives, scope, dan success criteria.
- Validasi kategori pengguna dan kesesuaiannya dengan kebutuhan produk.
- Validasi posisi AI dalam pengalaman pengguna.
- Finalisasi dokumen sebelum digunakan sebagai pedoman normatif.
- Lanjutkan pembahasan dokumen lain secara terpisah; jangan mengisi dokumen lain sebelum dibahas dan disetujui.
