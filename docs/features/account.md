# My Profile and Settings

`/account` menampilkan identitas, kontak, divisi, peran, sumber akun, serta status akun dan onboarding. `/account/settings` memakai navigasi Profil, Keamanan, dan Preferensi. Kedua halaman mewarisi AppShell dari route layout Header only, menggunakan AccountLayout untuk komposisi konten, dan dapat dibuka dari Account Menu.

- User non-Creative dapat melakukan koreksi ringan pada nama dan memilih divisi non-Creative aktif dari katalog mock. Creative Agent dan Leader dapat memperbarui WhatsApp. Username dan email Doran mengikuti sumber.
- Semua fixture mewakili akun aktif yang sudah menyelesaikan onboarding. Foto JPEG, PNG, dan WebP hingga 5 MiB dapat dipratinjau, disimpan, atau dihapus. Penghapusan memulihkan avatar inisial.
- Sesi perangkat lain dapat diakhiri satu per satu. Keluar dari semua perangkat mengosongkan daftar sesi akun simulasi dan membuka Login. Perubahan kata sandi hanya tersedia untuk fixture Admin lokal dan menyisakan sesi saat ini.
- Preferensi tema Auto, Terang, dan Gelap digunakan oleh Spectrum Provider serta Theme Switch pada Navbar. Bahasa pengaturan akun adalah Bahasa Indonesia.

Perubahan profil, foto, sesi, dan kata sandi berlaku dalam memori selama aplikasi terbuka. Preferensi tema tersimpan di browser dan mengikuti perangkat ketika Auto dipilih. Login dan keamanan menggunakan simulasi frontend; data riwayat dan katalog menggunakan fixture. Ambang koreksi nama merupakan aturan prototipe sementara.

Acuan produk: [View Pengaturan Akun](https://github.com/anjskurniawan/project-notes/blob/12fa8a7ae400e8a147cbe2431c8445f8d5788907/Creative%20Universe/Tampilan/Main%20App/Pengaturan%20Akun/View%20Pengaturan%20Akun.md).
