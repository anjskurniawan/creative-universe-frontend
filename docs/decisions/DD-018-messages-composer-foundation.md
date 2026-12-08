# DD-018: Messages Composer Foundation

Date: 2026-12-08
Status: Approved

## Decision

- Composer menggunakan integrated container dengan React Aria Group dan TextField/TextArea, semantic Spectrum styling, serta native Spectrum primary (neutral fill) Button M dengan Send icon.
- Footer dan Group tetap flat tanpa divider atau dekorasi tambahan. Row utama menyatukan Attachment, TextField dan Send dalam satu layer-2 surface (putih pada light theme), border gray-400 1px dan radius full (pill), dengan inset seragam 6px serta gap 6px (spacing-85). Border dan surface tetap sama pada idle, focus, typing, dan multiline tanpa focus outline tambahan. TextField di dalam row tidak memiliki border atau background tersendiri, dengan min-height 40px dan padding vertikal 6px; tanpa padding horizontal ganda, kecuali leading inset 12px pada edit mode saat attachment tidak tampil. TextArea menggunakan body-sm typography, minimum satu line-height, dan pengukuran ulang setelah font siap; caret menandai posisi editing. Attachment (quiet ActionButton M dengan local full-radius exception melalui UNSAFE_style agar selaras dengan pill composer; native states tetap dipertahankan) dan Send (primary Button M) berada di dalam row, dalam slot minimum 40 × 40px, center aligned dan bottom aligned terhadap multiline field. Hanya Send berubah dari disabled menjadi primary saat draft valid; native focus indicator dan styling action buttons tetap dipertahankan. Contextual previews tetap di atas row dengan styling masing-masing. Outer horizontal padding 16px mobile dan 24px desktop, top padding 8px, bottom padding minimum 12px dengan safe area tetap.
- Input mulai satu baris dan bertambah tinggi sampai lima baris (di luar padding), lalu scroll internal; action tetap berada di bawah. Enter pada desktop dengan fine pointer mengirim pesan; Shift+Enter dan Enter pada mobile membuat baris baru. Hormati IME composition, disable send pada draft kosong, clear draft dan pulihkan focus setelah pengiriman.
- Emoji picker tidak termasuk dalam rancangan Messages composer. Attachment system merupakan tahap berikutnya, tanpa placeholder action yang tidak berfungsi pada foundation ini. Reply dan mention tidak termasuk implementasi ini.
- Pertahankan public MessageComposer contract, timeline, mock state, serta scroll ownership. Tidak menambah dependency atau backend.

## References

- [Layout Guidelines](../system/LAYOUT_GUIDELINES.md)
- [Interaction Guidelines](../system/INTERACTION_GUIDELINES.md)
- [DD-017](DD-017-messages-timeline-spacing.md)
