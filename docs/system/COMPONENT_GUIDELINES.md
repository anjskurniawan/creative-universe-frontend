# COMPONENT GUIDELINES

Status: Approved v1.1
Approved: 2026-12-09

## 1. Component Architecture

Gunakan Atomic Design sebagai model komposisi komponen.

| Level | Responsibility |
|---|---|
| Atom | Fundamental UI element. |
| Molecule | Kombinasi elemen dengan fungsi spesifik. |
| Organism | Area antarmuka dengan fungsi utuh. |
| Template | Struktur dan komposisi halaman. |
| Page | Implementasi antarmuka pada route tertentu. |

Atomic classification bukan struktur folder wajib.

Prioritaskan native Spectrum 2 components. Jangan membuat ulang komponen yang sudah tersedia tanpa kebutuhan yang jelas.

## 2. Parent-Child Composition

- Parent mengatur composition, layout, dan koordinasi child.
- Child menangani rendering dan interaction behavior sesuai tanggung jawabnya.
- Setiap komponen memiliki satu tanggung jawab utama.
- Gunakan typed props untuk data dan callbacks untuk tindakan.
- Pertahankan state secara lokal. Pindahkan shared state ke parent terdekat apabila diperlukan.
- Page berfokus pada komposisi, bukan implementasi langsung UI yang kompleks.

## 3. Folder Organization

Gunakan component colocation berdasarkan ownership dan feature.

```text
components/
└── NotificationCenter/
    ├── NotificationCenter.tsx
    ├── NotificationHeader.tsx
    ├── NotificationList.tsx
    ├── NotificationItem.tsx
    ├── NotificationActions.tsx
    ├── NotificationEmptyState.tsx
    ├── notifications.types.ts
    ├── notifications.data.ts
    └── index.ts
```

- Tempatkan child components dan supporting files dekat dengan parent yang memilikinya.
- Komponen sederhana dapat berupa satu file.
- Gunakan folder tambahan hanya jika diperlukan oleh ownership atau kompleksitas modul. Jangan mereplikasi kedalaman hierarki JSX menjadi kedalaman folder.
- Colocate stylesheet dengan komponen pemiliknya. Letakkan komponen sederhana langsung di folder modul; gunakan subfolder untuk submodul yang memiliki beberapa child dan supporting files.
- Pindahkan komponen ke shared location apabila digunakan lintas feature.
- Gunakan index.ts sebagai public entry point modul.
- Jangan mengekspos private children tanpa kebutuhan.

## 4. Naming Convention

Gunakan nama berbahasa Inggris yang singkat, semantik, dan sesuai tanggung jawab.

- Gunakan PascalCase untuk React components dan nama filenya.
- Gunakan nama yang sama antara Figma, source code, dan dokumentasi.
- Hindari prefix dan suffix yang redundan.
- Jangan menamai komponen berdasarkan posisi visual atau styling sementara.
- Gunakan istilah teknis yang konsisten.
- Nama harus menjelaskan fungsi aktual, bukan implementasi sementara. Komponen yang mendukung popover dan drawer tidak dinamai berdasarkan salah satu presentation saja.
- Jangan mengulang nama parent apabila konteks folder sudah menjelaskan ownership. Tetap gunakan qualifier jika diperlukan untuk menghindari ambiguitas.

| Recommended | Avoid |
|---|---|
| Navbar | GlobalMainNavbar |
| SideNav | LeftSidebarNavigation |
| AppLauncher | GlobalAppLauncherButton |
| MessageList | MessagesListContainerComponent |
| MessageItem | SingleMessageListItem |
| AccountMenu | UserProfileAccountDropdownMenu |
| BrandLink | AppIcon (untuk logo yang berfungsi sebagai link) |
| NotificationMenu | NotificationPopover (untuk adaptive menu) |
| AppGrid | AppLauncherDrawer (untuk konten grid) |
| AppTile | AppLauncherTile (di dalam AppLauncher) |

Supporting files:

| Type | Example |
|---|---|
| Props | MessageListProps |
| Hook | useMessages.ts |
| Types | messages.types.ts |
| Data | messages.data.ts |
| Utilities | messages.utils.ts |
| Styles | MessageList.module.css |
| Public entry | index.ts |

## 5. Component Boundaries

- Buat komponen berdasarkan tanggung jawab, reusability, atau kompleksitas yang bermakna.
- Hindari monolithic components dan over-fragmentation.
- Jangan membuat komponen untuk setiap wrapper, icon, atau text element.
- Hindari circular dependencies dan akses terhadap private internals modul lain.
- Pisahkan mock data, domain types, dan reusable logic apabila diperlukan.
- Gunakan data-driven composition untuk item dengan struktur berulang. Penambahan item seharusnya tidak memerlukan duplikasi markup atau styling.
- Gunakan typed variants dan callbacks untuk perbedaan semantik dan perilaku; optional slots untuk konten tambahan. Jangan membuat variant hanya karena nama fitur berbeda.
- Jangan menyatukan native control yang berbeda semantik melalui nested interactive elements. Gunakan native Spectrum atau React Aria control yang sesuai untuk setiap variant.

## 6. Implementation

Gunakan TypeScript dengan explicit component contracts.

Ikuti styling architecture pada [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) dan layout standards pada [LAYOUT_GUIDELINES.md](LAYOUT_GUIDELINES.md).

Pertahankan accessibility, responsive behavior, dan fungsi yang sudah berjalan.

Verifikasi responsibility, naming, ownership, imports, exports, TypeScript, lint, dan production build sebelum menyelesaikan perubahan.

## 7. Code Readability

- Tulis kode yang ringkas, eksplisit, dan mudah ditinjau manusia.
- Pertahankan JSX parent agar mudah dibaca dan memperlihatkan hierarki child components.
- Pisahkan rendering, data, types, dan logic apabila memiliki tanggung jawab berbeda.
- Pecah komponen ketika kompleksitasnya menghambat keterbacaan.
- Hindari nesting berlebihan, logic duplikat, dan abstraction yang tidak diperlukan.
- Gunakan komentar hanya untuk menjelaskan alasan atau logic yang tidak langsung terlihat.
- Jangan mengorbankan keterbacaan demi mengurangi jumlah baris kode.
- Kualitas komponen mencakup visual, UX, design system, architecture, dan code craftsmanship. Naming, folder organization, class names, import paths, API, dan style ownership merupakan bagian dari review, bukan pekerjaan kosmetik opsional.

## 8. Reference Implementation

Project Owner menetapkan [Navbar](../../src/components/Navbar/) sebagai reference implementation untuk kualitas dan organisasi komponen Creative Universe ([DD-052](../decisions/DD-052-navbar-component-reference.md)). Gunakan source code terbaru dan [interactive playground](../../src/app/playground/navbar/page.tsx) (`/playground/navbar`) untuk memahami composition dan behavior aktual sebelum membangun atau merestrukturisasi komponen yang sebanding.

| Aspect | Reference pattern |
|---|---|
| Organism composition | Navbar mengomposisi BrandLink, NavbarActions, dan UtilityActions melalui satu public entry point. Consumer mengimpor Navbar, bukan merakit ulang private children. |
| Colocation | AppLauncher dan AccountMenu memiliki folder private masing-masing; action groups sederhana tidak membutuhkan nesting folder tambahan. |
| Feature ownership | NotificationMenu dan MessageMenu tetap di modul Notifications dan Messages karena keduanya memiliki feature context dan halaman tersendiri. |
| Shared foundation | MobileDrawer menyediakan shell, title, scroll body, dan footer slots; ListSection, ListItemContainer, dan ListItemAvatar menyediakan fondasi list yang digunakan lintas fitur. |
| Local reuse | AppTile merender data aplikasi berulang; AccountActionItem menyediakan typed action dan switch variants. Tidak perlu mempromosikan private child ke shared module jika hanya digunakan oleh satu feature. |
| Proportionate decomposition | LauncherFooter tetap satu komponen; Sign out tetap bagian AccountActions. Divider visual tidak menentukan component ownership. |
| API design | Data, callbacks, semantic variants, dan optional trailing content memiliki kontrak yang eksplisit; state dan domain logic tetap berada pada owner yang tepat. |
| Styling | CSS Modules dengan nama lokal ringkas, Spectrum-first styling, dan semantic hooks yang diperlukan lintas komponen. |
| Preview and verification | Playground mengimpor komponen aktual beserta provider dan prototype interactions, bukan membuat ulang preview terpisah. |

Reference ini menjelaskan standar kualitas, bukan template folder atau desain visual yang harus disalin ke setiap komponen. Gunakan struktur yang proporsional terhadap tanggung jawab dan kompleksitasnya. Standar System tetap menjadi otoritas; pengecualian visual lokal, fixture Adobe, prototype state, dan behavior khusus Navbar bukan standar global. Penetapan reference tidak berarti seluruh build, accessibility, visual, dan interaction QA sudah lulus; validasi tetap mengikuti Section 6 dan AGENTS.md.

