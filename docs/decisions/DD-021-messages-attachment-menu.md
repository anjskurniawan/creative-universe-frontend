# DD-021: Messages Attachment Contextual Menu

Date: 2026-12-08
Status: Approved

## Decision

- Desktop menggunakan native Spectrum MenuTrigger/Menu dengan direction top dan align start. Mobile menggunakan contextual disclosure panel non-modal yang ditambatkan di atas composer, menggunakan native quiet ActionButton dan Spectrum surface/icon tokens. Trigger dan pilihan menggunakan preventFocusOnPress agar tap tidak memindahkan focus dari textarea atau menutup keyboard. Panel ditutup melalui trigger, outside interaction, Escape, typing, send, pemilihan action, atau perubahan breakpoint. Tab navigation tetap tersedia; Escape memulihkan focus ke trigger jika focus sebelumnya berada dalam panel. Native file picker tetap dapat mengambil alih focus sesuai browser/OS.
- Photos & videos membuka native file picker dengan filter image/* dan video/*; Files membuka picker umum tanpa filter jenis file agar mendukung dokumen dan creative source files.
- Kedua picker mendukung multiple selection dan berbagi draft attachment state serta preview existing. Dua native hidden input type=file tetap mounted di luar menu yang dapat ditutup; menu action membuka picker secara sinkron melalui ref, setelah reset value. Jangan gunakan FileTrigger tanpa pressable child karena wrapper PressResponder akan menghasilkan warning.
- Attachment action tetap tersembunyi dalam edit mode. Tidak menambah camera, cloud storage, link sharing, emoji, placeholder action, backend, atau dependencies.

## Supersedes

Hanya keputusan direct picker pada [DD-019](DD-019-messages-attachment-system.md); keputusan lain tetap berlaku.
