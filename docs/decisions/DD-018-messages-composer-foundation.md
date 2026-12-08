# DD-018: Messages Composer Foundation

Date: 2026-12-08
Status: Approved

## Decision

- Composer menggunakan integrated container dengan React Aria Group dan TextField/TextArea, semantic Spectrum styling, serta native Spectrum accent Button M dengan Send icon.
- Composer flat dan menyatu dengan surface conversation: tanpa background, border, radius, hover outline, maupun focus outline pada Group, serta tanpa top divider pada footer. Pertahankan outer horizontal padding 16px mobile dan 24px desktop, vertical padding 12px dengan safe area, row gap 4px, min-height 48px dan vertically centered; hapus padding container 8px yang sebelumnya menginset border. TextArea saja menggunakan subtle gray-100 surface, radius lg, padding horizontal 12px dan vertikal 8px, tanpa border pada default state, body-sm typography, dan focus-visible outline lokal untuk aksesibilitas. Attachment dan Send tetap di luar surface input. Native controls mempertahankan focus indicator dan styling; contextual previews mempertahankan styling masing-masing.
- Input mulai satu baris dan bertambah tinggi sampai lima baris (di luar padding), lalu scroll internal; action tetap berada di bawah. Enter pada desktop dengan fine pointer mengirim pesan; Shift+Enter dan Enter pada mobile membuat baris baru. Hormati IME composition, disable send pada draft kosong, clear draft dan pulihkan focus setelah pengiriman.
- Emoji picker tidak termasuk dalam rancangan Messages composer. Attachment system merupakan tahap berikutnya, tanpa placeholder action yang tidak berfungsi pada foundation ini. Reply dan mention tidak termasuk implementasi ini.
- Pertahankan public MessageComposer contract, timeline, mock state, serta scroll ownership. Tidak menambah dependency atau backend.

## References

- [Layout Guidelines](../system/LAYOUT_GUIDELINES.md)
- [Interaction Guidelines](../system/INTERACTION_GUIDELINES.md)
- [DD-017](DD-017-messages-timeline-spacing.md)
