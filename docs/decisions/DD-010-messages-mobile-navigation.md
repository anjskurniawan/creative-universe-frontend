# DD-010: Messages Mobile Navigation

Date: 2026-12-08
Status: Approved

## Decision

- Pada viewport di bawah breakpoint `md`, global Navbar tampil pada conversation list dan disembunyikan saat conversation thread aktif.
- Conversation header tetap tampil dengan back action yang mengembalikan pengguna ke conversation list dan memulihkan global Navbar.
- Pada breakpoint `md` dan di atasnya, global Navbar tetap tampil dalam split view.
- Pertahankan scroll ownership, message composer, conversation selection, serta focus restoration yang sudah berjalan.

## Rationale

Pisahkan browsing context dan focused conversation context pada mobile agar navigasi tidak berlapis dan ruang vertikal untuk isi percakapan lebih luas.

Keputusan ini hanya berlaku untuk Messages; tidak menetapkan aturan baru bagi modul lain.

## References

- [DD-003: Adaptive Layout System](DD-003-adaptive-layout.md)
- [Layout Guidelines](../system/LAYOUT_GUIDELINES.md)
