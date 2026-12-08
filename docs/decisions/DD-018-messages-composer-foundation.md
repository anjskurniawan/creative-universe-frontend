# DD-018: Messages Composer Foundation

Date: 2026-12-08
Status: Approved

## Decision

- Composer menggunakan integrated container dengan React Aria Group dan TextField/TextArea, semantic Spectrum styling, serta native Spectrum primary (neutral fill) Button M dengan Send icon.
- Composer flat dan menyatu dengan surface conversation: tanpa background, border, radius, hover outline, maupun focus outline pada Group, serta tanpa top divider pada footer. Pertahankan outer horizontal padding 16px mobile dan 24px desktop, top padding 8px, bottom padding minimum 12px dengan safe area, row gap 8px, min-height 40px dan vertically centered; hapus padding container 8px yang sebelumnya menginset border. TextField wrapper menggunakan layer-2 surface (putih pada light theme), border netral 1px, radius xl, min-height 40px, padding horizontal 12px dan vertikal 6px; border tetap gray-500 1px pada idle, focus, typing, dan multiline; tidak ada focus outline pada wrapper. Caret menandai posisi editing, sementara Send menggunakan native disabled/primary state sesuai draft validity. Focus indicator native pada action buttons tetap dipertahankan. TextArea transparan tanpa padding atau border internal, body-sm typography, minimum satu line-height, serta pengukuran ulang setelah font siap. Attachment (quiet ActionButton M) dan Send (primary Button M) tetap di luar field, dalam slot minimum 40 × 40px yang center aligned dan bottom aligned terhadap multiline field. Native controls mempertahankan focus indicator dan styling; contextual previews mempertahankan styling masing-masing.
- Input mulai satu baris dan bertambah tinggi sampai lima baris (di luar padding), lalu scroll internal; action tetap berada di bawah. Enter pada desktop dengan fine pointer mengirim pesan; Shift+Enter dan Enter pada mobile membuat baris baru. Hormati IME composition, disable send pada draft kosong, clear draft dan pulihkan focus setelah pengiriman.
- Emoji picker tidak termasuk dalam rancangan Messages composer. Attachment system merupakan tahap berikutnya, tanpa placeholder action yang tidak berfungsi pada foundation ini. Reply dan mention tidak termasuk implementasi ini.
- Pertahankan public MessageComposer contract, timeline, mock state, serta scroll ownership. Tidak menambah dependency atau backend.

## References

- [Layout Guidelines](../system/LAYOUT_GUIDELINES.md)
- [Interaction Guidelines](../system/INTERACTION_GUIDELINES.md)
- [DD-017](DD-017-messages-timeline-spacing.md)
