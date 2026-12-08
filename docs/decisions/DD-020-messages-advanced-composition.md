# DD-020: Messages Advanced Composition

Date: 2026-12-08
Status: Approved

## Decision

- Native quiet ActionMenu S pada metadata message menyediakan Reply dan Edit message (khusus pesan teks milik sendiri). Action tersedia untuk touch dan keyboard tanpa hover.
- Reply menampilkan contextual quote di composer dengan cancel, menyimpan reference message ID, dan menampilkan quote di timeline; attachment-only reply tetap didukung.
- Edit memakai composer yang sama dengan contextual preview, Checkmark action, cancel, dan draft baru yang terpisah dari draft normal. Edit mempertahankan ID, waktu pengiriman, attachment, dan reply reference; menampilkan Edited dan memperbarui conversation preview jika pesan terakhir diedit.
- Group mentions memakai @ dan participant suggestions dari memberIds atau pengirim yang diketahui pada fixture lama. Mendukung pilihan melalui touch, keyboard, serta insertion pada cursor. Mention berupa teks lokal yang diberi emphasis, bukan production notification atau directory lookup.
- Tidak menambah emoji, backend, dependency, atau action di luar Reply/Edit. Pertahankan attachment dan spacing timeline yang disetujui.

## References

- [DD-017](DD-017-messages-timeline-spacing.md)
- [DD-018](DD-018-messages-composer-foundation.md)
- [DD-019](DD-019-messages-attachment-system.md)
