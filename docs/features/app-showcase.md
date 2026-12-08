# AppShowcase Implementation Notes

Catatan teknis khusus showcase cards dan carousel. Baca hanya jika tugas berkaitan dengan fitur ini.

- Showcase cards menggunakan container query height units. Render dalam frame 5:7 dengan ukuran yang ditentukan dan `container-type: size`.
- Carousel mengelola selection secara internal. Gunakan `defaultSelectedId` untuk initial selection, `onActiveChange` untuk observasi, dan `renderCard` untuk presentasi card. Gunakan React `key` baru untuk reset collection.
- Lihat [AppShowcase](../../src/components/Home/AppShowcase/) dan [ShowcaseCardPlayground](../../src/components/ShowcaseCardPlayground/) untuk implementasi aktual.
