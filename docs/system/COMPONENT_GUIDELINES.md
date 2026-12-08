# COMPONENT GUIDELINES

Status: Approved v1.0
Approved: 2026-12-08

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
- Gunakan folder tambahan hanya jika diperlukan.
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

| Recommended | Avoid |
|---|---|
| Navbar | GlobalMainNavbar |
| SideNav | LeftSidebarNavigation |
| AppLauncher | GlobalAppLauncherButton |
| MessageList | MessagesListContainerComponent |
| MessageItem | SingleMessageListItem |
| AccountMenu | UserProfileAccountDropdownMenu |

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
