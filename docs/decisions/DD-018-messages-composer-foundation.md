# DD-018: Messages Composer Foundation

Date: 2026-12-08
Status: Approved

## Decision

- Composer menggunakan integrated container dengan React Aria Group dan TextField/TextArea, semantic Spectrum styling, serta native Spectrum accent Button M dengan Send icon.
- Pertahankan outer horizontal padding 16px mobile dan 24px desktop, vertical padding 12px dengan safe area, container padding 8px, gap 4px, min-height 48px, border 1px, dan radius xl. Input menggunakan body typography dan integrated focus state.
- Input mulai satu baris dan bertambah tinggi sampai lima baris, lalu scroll internal; action tetap berada di bawah. Enter pada desktop dengan fine pointer mengirim pesan; Shift+Enter dan Enter pada mobile membuat baris baru. Hormati IME composition, disable send pada draft kosong, clear draft dan pulihkan focus setelah pengiriman.
- Emoji picker tidak termasuk dalam rancangan Messages composer. Attachment system merupakan tahap berikutnya, tanpa placeholder action yang tidak berfungsi pada foundation ini. Reply dan mention tidak termasuk implementasi ini.
- Pertahankan public MessageComposer contract, timeline, mock state, serta scroll ownership. Tidak menambah dependency atau backend.

## References

- [Layout Guidelines](../system/LAYOUT_GUIDELINES.md)
- [Interaction Guidelines](../system/INTERACTION_GUIDELINES.md)
- [DD-017](DD-017-messages-timeline-spacing.md)
