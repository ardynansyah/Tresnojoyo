/**
 * Data Terpusat Lapak Semangka "Tresnojoyo"
 * Lokasi: Pasar Induk Kramat Jati, Los D. 194, Jl. Raya Bogor No.KM. 20, Jakarta Timur 13540 (PV39+J7 Kp. Tengah)
 */

export const lapakInfo = {
  namaLapak: "Tresnojoyo",
  namaUsaha: "Lapak Tresnojoyo (Grosir & Eceran Buah Semangka)",
  tagline: "Lapak Tresnojoyo (Grosir & Eceran Buah Semangka) — Pasar Induk Kramat Jati",
  namaPemilik: "Bapak Sutrisno",
  nomorWhatsApp: "6281290000208",
  nomorTampil: "0812-9000-0208",
  pesanWaDefault: "Halo Pak, saya dapat info lapaknya dari website. Mau tanya stok & harga semangka hari ini.",
  alamatLengkap:
    "Pasar Induk Kramat Jati, Los D. 194, Jl. Raya Bogor No.KM. 20, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13540 (Plus Code: PV39+J7 Kp. Tengah)",
  wilayah: "Kramat Jati, Kota Jakarta Timur, DKI Jakarta 13540",
  patokanLokasi: "Dekat Parkiran Bulldozer (Dozer)",
  jamOperasional: "Buka 24 Jam Nonstop (Setiap Hari)",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-6.295707003470456,106.86825992488934&t=&z=17&ie=UTF8&iwloc=&output=embed",

  // Tautan langsung ke aplikasi Google Maps untuk navigasi supir / pembeli
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=-6.295707003470456,106.86825992488934",

  // Logo monogram resmi TJ.
  logoImage: "/logo-tj.svg",

  // Gambar ilustrasi semangka beresolusi optimal (WebP responsif) untuk background hero.
  heroImage: "/images/hero-bg.webp",
  heroImageMobile: "/images/hero-bg-mobile.webp",
  heroImageWidth: 1600,
  heroImageHeight: 893,
};

export const varianSemangka = [
  {
    id: "merah-non-biji",
    nama: "Semangka Merah Non-Biji",
    spesifikasi: "Grade A / Super (Bobot 6 – 10+\u00A0kg/butir)",
    deskripsi: "Daging merah pekat, manis segar, dan tanpa biji. Tahan angkut, cocok untuk pedagang buah, katering, dan warung jus.",
    kecocokanUsaha: [
      "Pedagang Buah & Swalayan",
      "Katering & Hotel",
      "Warung Jus & Buah Potong"
    ],
    gambar: "/images/semangka-merah-non-biji.webp",
    width: 334,
    height: 756,
  },
  {
    id: "kuning-non-biji",
    nama: "Semangka Kuning Non-Biji",
    spesifikasi: "Grade Super (Bobot 4 – 8\u00A0kg/butir)",
    deskripsi: "Daging kuning cerah dengan rasa manis renyah, segar berair, dan tanpa biji. Banyak dicari penjual sop buah, katering, dan display buah potong.",
    kecocokanUsaha: [
      "Penjual Sop Buah & Es Campur",
      "Katering & Paket Buah",
      "Toko Buah & Kafe"
    ],
    gambar: "/images/semangka-kuning-non-biji.webp",
    width: 334,
    height: 756,
  },
  {
    id: "baby-black-inul",
    nama: "Semangka Baby Black / Inul",
    spesifikasi: "Grade A & B (Bobot 2.5 – 5\u00A0kg/butir)",
    deskripsi: "Bentuk lonjong dengan kulit hijau gelap/hitam mengilap, daging merah padat dan manis, serta ukuran praktis untuk kios eceran dan pedagang keliling.",
    kecocokanUsaha: [
      "Kios Buah Eceran",
      "Pedagang Buah Keliling",
      "Rumah Makan & Warung Jus"
    ],
    gambar: "/images/semangka-baby-black-inul.webp",
    width: 334,
    height: 756,
  }
];

export const daftarPilar = [
  {
    id: "harga-grosir-bersaing",
    judul: "Harga Grosir Bersaing",
    deskripsi:
      "Pasokan langsung dari jaringan petani sentra daerah ke lapak Kramat Jati tanpa perantara.",
  },
  {
    id: "sortir-matang-pohon",
    judul: "Sortir Ketuk & Timbang Ulang",
    deskripsi:
      "Seleksi kematangan buah, cek kondisi kulit, dan timbang akurat sesuai grade pesanan.",
  },
  {
    id: "kunci-stok",
    judul: "Kunci Stok Sebelum Jalan",
    deskripsi:
      "Konfirmasi tonase, varian, dan titik bongkar via WhatsApp sebelum armada meluncur.",
  },
];

export const fotoGaleri = [
  {
    id: "galeri-suasana-lapak",
    src: "/images/galeri-suasana-lapak.webp",
    width: 800,
    height: 492,
    alt: "Suasana luas Lapak Tresnojoyo dengan dua gunungan stok semangka dan timbangan hijau bertanda TJ",
    objectPosition: "object-[50%_55%]",
    caption:
      "Stok harian di lapak lengkap dengan timbangan akurat bertanda TJ untuk partai besar maupun eceran.",
  },
  {
    id: "galeri-papan-lapak",
    src: "/images/galeri-papan-lapak.webp",
    width: 800,
    height: 420,
    alt: "Papan kayu resmi UD. Tresno Joyo Agen Buah Semangka di Pasar Induk Kramat Jati",
    objectPosition: "object-[47%_50%]",
    caption:
      "Identitas resmi UD. Tresno Joyo di Pasar Induk Kramat Jati, Jakarta Timur.",
  },
  {
    id: "galeri-cek-coak-merah",
    src: "/images/galeri-cek-coak-merah.webp",
    width: 566,
    height: 800,
    alt: "Uji petik dan cek coak semangka segar berdaging merah pekat langsung di tumpukan lapak",
    objectPosition: "object-center",
    caption:
      "Uji petik & cek coak langsung di tempat untuk memastikan daging merah pekat dan manis.",
  },
  {
    id: "galeri-gunungan-stok",
    src: "/images/galeri-gunungan-stok.webp",
    width: 657,
    height: 800,
    alt: "Gunungan tumpukan stok semangka segar siap angkut dengan contoh belahan merah di puncak",
    objectPosition: "object-[50%_14%]",
    caption:
      "Tumpukan stok segar siap angkut langsung dari petani sentra daerah.",
  },
  {
    id: "galeri-bongkar-truk",
    src: "/images/dokumentasi-bongkar-truk.webp",
    width: 600,
    height: 800,
    alt: "Aktivitas bongkar muat pasokan semangka langsung dari armada truk ke keranjang di Lapak Tresnojoyo Pasar Induk Kramat Jati",
    objectPosition: "object-[50%_40%]",
    caption:
      "Bongkar muat pasokan semangka partai truk langsung dari petani sentra ke keranjang di Los D No. 194.",
  },
  {
    id: "galeri-sortir-stok",
    src: "/images/dokumentasi-sortir-stok.webp",
    width: 600,
    height: 800,
    alt: "Tumpukan stok semangka segar dan proses sortir langsung di Lapak Tresnojoyo",
    objectPosition: "object-[50%_35%]",
    caption:
      "Sortir kualitas ketat: seleksi kematangan dan penataan stok segar siap angkut langsung di lapak.",
  },
];

/**
 * Helper untuk membuat tautan WhatsApp langsung dengan pesan ter-encode
 * @param {string} [customMessage] - Pesan opsional, jika tidak ada memakai pesanWaDefault
 * @returns {string} URL WhatsApp (https://wa.me/...)
 */
export function getWaLink(customMessage) {
  const message = customMessage || lapakInfo.pesanWaDefault;
  return `https://wa.me/${lapakInfo.nomorWhatsApp}?text=${encodeURIComponent(message)}`;
}
