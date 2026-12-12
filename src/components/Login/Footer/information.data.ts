export const information = [
  { title: "Bantuan & umpan balik", description: "Gunakan Laporkan Kendala Login untuk melaporkan masalah akses portal." },
  { title: "Ketentuan penggunaan", description: "Ketentuan penggunaan resmi belum tersedia pada prototipe ini." },
  { title: "Privasi & cookie", description: "Prototipe ini tidak mengirim atau menyimpan kredensial login. Informasi kebijakan resmi akan tersedia pada portal." },
  { title: "Pelajari selengkapnya", description: "Pada perangkat bersama, gunakan jendela penjelajahan privat dan tutup setelah selesai." },
];

export type InformationItem = (typeof information)[number];
