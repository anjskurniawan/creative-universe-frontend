# DD-017: Messages Timeline Spacing

Date: 2026-12-08
Status: Approved

## Decision

- Timeline horizontal padding 16px mobile dan 24px desktop; vertical padding 16px. Date separator berupa label tanggal tanpa garis, menggunakan ui-xs dan neutral-subdued.
- Gap label tanggal ke pesan pertama 12px; metadata ke bubble 4px; avatar ke message content 8px.
- Pesan berurutan dari pengirim yang sama dalam satu tanggal menggunakan gap 8px, pergantian pengirim 16px, dan pergantian tanggal 24px.
- Incoming menggunakan native Spectrum AI UserMessage dengan background dan internal padding bawaan. Outgoing tetap transparan, dengan padding horizontal dan vertikal 0 melalui styles API untuk menghilangkan ruang kosong yang tidak diperlukan.
- Parent message content menjadi satu-satunya pembatas proporsi lebar: maksimum 85% mobile dan 75% desktop. UserMessage menggunakan maxWidth full terhadap parent untuk menghindari pembatasan bertingkat.
- Typography chat room menggunakan token body-sm untuk incoming dan outgoing message serta composer input; metadata sender, timestamp, dan tanggal menggunakan ui-xs dengan neutral-subdued. Pertahankan native adaptive font sizing Spectrum, tanpa override global.
- Pertahankan avatar, scroll ownership, header, composer interaction, dan shared mock state.

## Rationale

Relational spacing memperjelas kelompok pesan, pergantian pengirim, dan batas tanggal. Outgoing transparan membutuhkan alignment teks yang konsisten dengan metadata tanpa padding bubble dekoratif.

## References

- [Layout Guidelines](../system/LAYOUT_GUIDELINES.md)
- [DD-016](DD-016-messages-conversation-header.md)
