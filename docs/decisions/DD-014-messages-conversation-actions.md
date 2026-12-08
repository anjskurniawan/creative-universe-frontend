# DD-014: Messages Conversation Actions

Date: 2026-12-08
Status: Approved

## Decision

- Mobile: swipe left untuk menampilkan Pin/Unpin, Archive, dan Delete; swipe right atau tap di luar untuk menutup. Maksimal satu row terbuka. Gesture tidak menjalankan action otomatis, tidak mengganggu vertical scroll, dan menghormati reduced motion.
- Native Spectrum ActionMenu pada conversation list hanya ditampilkan pada desktop (mulai breakpoint md), dengan hover/focus visibility untuk fine pointer. Pada mobile, row tidak menyediakan ActionMenu maupun ruang layout untuknya; swipe actions tetap tersedia, dan Conversation Header menyediakan akses alternatif tanpa gesture. Gunakan native icons dan semantic styling; Delete menggunakan negative styling.
- Conversation row pada mobile tidak menggunakan visual hover, pressed background, atau browser tap highlight; keyboard focus indicator tetap tersedia. Desktop dan Messages Popover mempertahankan visual feedback sebelumnya.
- Swipe action rail menggunakan satu surface netral layer-2; setiap action transparan pada default state, dengan neutral pressed feedback. Pin/Unpin dan Archive/Unarchive menggunakan icon dan label netral. Delete menggunakan semantic negative pada icon dan label, tanpa background merah. Lebar action dan gesture behavior tetap.
- Pin mengubah urutan pinned; Archive menyembunyikan conversation dari daftar utama dan menyediakan akses melalui tab Archived (setelah Groups), serta Unarchive. Judul Messages tetap dan tidak menggunakan tombol Archive pada header; Delete membutuhkan destructive confirmation dialog.
- Implementasi hanya mock state dalam memory; tanpa backend atau persistence.

## Rationale

Progressive disclosure untuk contextual actions, dengan akses alternatif bagi keyboard dan pengguna yang tidak dapat melakukan swipe.

## References

- [Interaction Guidelines](../system/INTERACTION_GUIDELINES.md)
- [DD-012: Messages Mobile List Boundary](DD-012-messages-mobile-list-boundary.md)
- [DD-013: Messages Conversation Avatar Proportion](DD-013-messages-conversation-avatar-proportion.md)
