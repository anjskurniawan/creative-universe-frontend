# DD-021: Messages Attachment Contextual Menu

Date: 2026-12-08
Status: Approved

## Decision

- Tombol Add attachment pada integrated composer membuka native Spectrum MenuTrigger/Menu dengan direction top, align start, dan native menu item icons.
- Photos & videos membuka native file picker dengan filter image/* dan video/*; Files membuka picker umum tanpa filter jenis file agar mendukung dokumen dan creative source files.
- Kedua picker mendukung multiple selection dan berbagi draft attachment state serta preview existing. FileTrigger tetap mounted di luar menu yang dapat ditutup; menu action membuka picker secara sinkron.
- Attachment action tetap tersembunyi dalam edit mode. Tidak menambah camera, cloud storage, link sharing, emoji, placeholder action, backend, atau dependencies.

## Supersedes

Hanya keputusan direct picker pada [DD-019](DD-019-messages-attachment-system.md); keputusan lain tetap berlaku.
