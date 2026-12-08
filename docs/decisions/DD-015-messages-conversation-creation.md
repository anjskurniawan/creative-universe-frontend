# DD-015: Messages Conversation Creation

Date: 2026-12-08
Status: Approved

## Decision

- Satu native Compose action dengan Edit icon pada sticky header Messages membuka menu New message dan New group.
- New message memilih satu orang dari searchable mock employee directory. Buka direct conversation existing tanpa duplikasi; jika belum ada, buka empty draft thread dan masukkan conversation ke daftar setelah pesan pertama dikirim.
- New group menggunakan native TextField, SearchField, Avatar, Checkbox, TagGroup, dan Button; group name wajib, minimal dua anggota selain pengguna. Group langsung dibuat dan thread terbuka.
- Mobile memakai fullscreen dialog; desktop memakai modal dialog. Keduanya hanya memiliki Close di kanan atas, tanpa tombol Back tambahan.
- Gunakan shared mock state; tidak ada backend, persistence, upload foto group, atau integrasi employee directory produksi.

## Rationale

Memberikan entry point yang ringkas dan predictable untuk memulai direct maupun group conversation, tanpa menambah dua primary action pada header.

## References

- [Interaction Guidelines](../system/INTERACTION_GUIDELINES.md)
- [DD-014: Messages Conversation Actions](DD-014-messages-conversation-actions.md)
