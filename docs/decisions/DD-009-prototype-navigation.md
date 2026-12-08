# DD-009: Prototype Application Navigation

Date: 2026-12-08
Status: Approved

## Decision

Gunakan `/` sebagai Home prototipe dengan native Spectrum 2 role selection dialog pada akses pertama. Pertahankan satu implementasi Home, role aktif per sesi tab, dan Switch Role pada Account Menu. Pisahkan preview komponen ke `/playground`.

Route prototipe ini bukan perubahan terhadap route produk, autentikasi, atau authorization. Pertahankan detail attention sementara sampai modul pemiliknya tersedia.

## Rationale

Memungkinkan validasi navigasi dan pengalaman aplikasi yang utuh tanpa menambahkan production functionality.

## References

- [Prototype navigation](../features/prototype-navigation.md)
- [Role-based Home](DD-005-role-based-home.md)
