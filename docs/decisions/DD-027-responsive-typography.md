# DD-027: Creative Universe Responsive Typography

Date: 2026-12-09
Status: Superseded
Superseded by: [DD-028](DD-028-native-spectrum-typography.md) (2026-12-09)

## Decision

Gunakan Custom Responsive Scale yang disetujui Project Owner sebagai standar ukuran typography teks custom Creative Universe. Gunakan satu breakpoint md (48rem), body M 14px mobile dan 16px desktop pada root 16px. Pertahankan Spectrum 2 sebagai otoritas font family, weight, warna, native components, serta interaction sizing. Terapkan role secara eksplisit melalui shared semantic classes; jangan mengubah root font-size atau melakukan override internal native controls.

## Rationale

Mengurangi ukuran teks pada mobile tanpa mengorbankan proporsi desktop, aksesibilitas, atau touch target.

## References

- [DESIGN_SYSTEM.md](../system/DESIGN_SYSTEM.md)
- [Typography Playground](../../src/components/TypographyPlayground/)
