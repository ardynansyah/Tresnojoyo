/**
 * Data Terpusat Lapak Semangka "Tresnojoyo"
 * Lokasi: Los D No. 194, Pasar Induk Kramat Jati, Jakarta Timur
 */

export const lapakInfo = {
  namaLapak: "Tresnojoyo",
  namaUsaha: "Lapak Tresnojoyo (Grosir & Eceran Buah Semangka)",
  tagline: "Lapak Tresnojoyo (Grosir & Eceran Buah Semangka) — Pasar Induk Kramat Jati",
  namaPemilik: "Bapak Sutrisno",
  nomorWhatsApp: "6281290000208",
  nomorTampil: "0812-9000-0208",
  pesanWaDefault: "Halo Pak, saya dapat info lapaknya dari website. Mau tanya stok & harga semangka hari ini.",
  alamatLengkap: "Los D No. 194, Pasar Induk Kramat Jati, Jakarta Timur",
  wilayah: "Pasar Induk Kramat Jati, Jakarta Timur",
  patokanLokasi: "Dekat Parkiran Bulldozer (Dozer), Los D No. 194 — Pasar Induk Kramat Jati",
  jamOperasional: "Buka 24 Jam Nonstop (Setiap Hari)",
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.894348625621!2d106.8687289!3d-6.2776106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3b392a83e09%3A0x6b9d628f32c16130!2sPasar%20Induk%20Kramat%20Jati!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid",

  // Tautan langsung ke aplikasi Google Maps untuk navigasi supir / pembeli
  googleMapsDirectUrl: "https://www.google.com/maps/search/?api=1&query=Pasar+Induk+Kramat+Jati",

  // Gambar ilustrasi semangka beresolusi tinggi untuk background hero & navbar.
  heroImage: "/images/hero-bg.jpeg"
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
    gambar: "/images/varian-merah-non-biji.svg"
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
    gambar: "/images/varian-kuning.svg"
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
    gambar: "/images/varian-inul.svg"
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
    id: "galeri-1",
    src: "/images/dokumentasi-bongkar-truk.jpg",
    alt: "Aktivitas bongkar muat pasokan semangka langsung dari armada truk ke keranjang di Lapak Tresnojoyo Pasar Induk Kramat Jati",
    objectPosition: "object-[50%_40%]",
    caption:
      "Bongkar muat pasokan semangka partai truk langsung dari petani sentra ke keranjang di Los D No. 194.",
  },
  {
    id: "galeri-2",
    src: "/images/dokumentasi-sortir-stok.jpg",
    alt: "Tumpukan stok semangka segar dan proses sortir langsung di Lapak Tresnojoyo",
    objectPosition: "object-[50%_35%]",
    caption:
      "Sortir kualitas ketat: seleksi kematangan dan penataan stok segar siap angkut langsung di lapak.",
  },
  {
    id: "galeri-3",
    src: "/images/galeri-3.svg",
    alt: "Ilustrasi suasana stok melimpah di deretan los buah semangka Pasar Induk Kramat Jati",
    objectPosition: "object-center",
    caption:
      "Suasana stok melimpah di deretan los buah semangka Pasar Induk Kramat Jati siap angkut.",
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
