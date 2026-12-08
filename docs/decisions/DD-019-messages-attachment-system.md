# DD-019: Messages Attachment System

Date: 2026-12-08
Status: Approved

## Decision

- Integrated composer menyediakan native quiet ActionButton M dengan Add icon dan Spectrum FileTrigger untuk pemilihan multiple files. Keputusan awal untuk membuka picker langsung digantikan oleh [DD-021: Attachment Contextual Menu](DD-021-messages-attachment-menu.md).
- Draft attachments tampil di atas input dalam composer dengan filename, size, thumbnail untuk raster image yang didukung, dan native CloseButton untuk remove. Preview list memiliki batas tinggi dan internal scroll.
- Pengguna dapat mengirim text dengan attachments atau attachments saja, termasuk sebagai pesan pertama pada direct conversation baru. Setelah send, draft dan attachments dikosongkan. Timeline menampilkan attachment card, dengan local download action. Conversation list menggunakan text atau filename/count sebagai preview.
- File objek disimpan hanya dalam shared in-memory mock state. Thumbnail menggunakan object URL yang direvoke ketika preview dilepas. Local download bukan upload, delivery, storage, atau persistence produksi.
- Pertahankan integrated composer, keyboard behavior, timeline spacing, responsive layout, dan tanpa emoji picker atau dependency tambahan.

## References

- [DD-018](DD-018-messages-composer-foundation.md)
- [DD-017](DD-017-messages-timeline-spacing.md)
