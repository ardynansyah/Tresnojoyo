# Lapak Tresnojoyo

Website profil bisnis dan katalog grosir buah semangka untuk **Lapak Tresnojoyo (UD. Tresnojoyo)** yang berlokasi di Pasar Induk Kramat Jati, Los D. 194, Jakarta Timur. Website ini dirancang dengan pendekatan *mobile-first* agar pedagang buah, pemilik katering, pengusaha warung jus, maupun pembeli partai besar dapat mengecek ketersediaan varietas, memverifikasi lokasi lapak, dan terhubung langsung ke WhatsApp pengelola tanpa hambatan.

---

## Tampilan Antarmuka & Penjelasan Fitur

### 1. Hero Section & Keunggulan Layanan (Desktop)

![Hero Section dan Keunggulan Lapak Tresnojoyo](.github/assets/01-hero-desktop.png)

Tampilan pembuka dirancang dengan hierarki visual yang langsung mengarahkan pengunjung pada proposisi nilai utama lapak dan aksi konversi tercepat:
- **Navigasi Minimalis:** Mengusung logo tipografi `TRESNOJOYO` dengan aksen visual semangka serta *floating pill navigation* (`Katalog`, `Galeri`, `Lokasi`) agar fokus pembaca tidak terpecah.
- **Value Proposition & Informasi Operasional:** Menyampaikan informasi inti secara ringkas—pasokan partai truk maupun eceran, lokasi **Los D No. 194**, serta jam operasional **Buka 24 Jam Nonstop**—didukung tombol aksi utama **Chat WhatsApp** dengan kontras tinggi sesuai standar aksesibilitas WCAG AA.
- **Tiga Pilar Layanan:** Bagian bawah *hero* menampilkan tiga jaminan utama lapak (**Harga Grosir Bersaing**, **Sortir Ketuk & Timbang Ulang**, dan **Kunci Stok Sebelum Jalan**) untuk membangun kepercayaan calon pembeli sebelum menggulir lebih jauh.

---

### 2. Katalog Varietas Semangka Pilihan

![Katalog Varietas Semangka Pilihan](.github/assets/02-katalog-desktop.png)

Bagian katalog menyajikan tiga varietas unggulan dalam tata letak grid tiga kolom yang bersih dan mudah dipindai:
- **Semangka Merah Non-Biji (Grade A / Super, 6–10+ kg/butir):** Ditujukan untuk pedagang buah, swalayan, katering, hotel, dan usaha buah potong.
- **Semangka Kuning Non-Biji (Grade Super, 4–8 kg/butir):** Daging kuning renyah dan segar, direkomendasikan untuk penjual sop buah, es campur, dan kafe.
- **Semangka Baby Black / Inul (Grade A & B, 2.5–5 kg/butir):** Ukuran praktis dengan kulit hijau gelap mengilap untuk kios buah eceran, pedagang keliling, dan warung jus.
- **Konversi Langsung per Produk:** Setiap kartu dilengkapi tombol **Tanya Stok Varian Ini** yang otomatis membuka WhatsApp dengan format pesan sesuai varietas yang dipilih.

---

### 3. Galeri Operasional (Center-Focused Carousel)

![Galeri Suasana Lapak dan Bongkar Muat Harian](.github/assets/03-galeri-desktop.png)

Section **Suasana Lapak & Bongkar Muat Harian** mendokumentasikan aktivitas riil stok semangka dan penimbangan di Pasar Induk Kramat Jati menggunakan **Embla Carousel**:
- **Center-Focused Tween Scaling:** Kartu foto yang berada tepat di tengah layar otomatis membesar (`scale: 1`) dan tampil fokus penuh, sementara kartu di sisi kiri dan kanannya mengecil halus untuk menjaga fokus mata pengguna.
- **Dukungan Trackpad & Navigasi Lengkap:** Terintegrasi dengan `embla-carousel-wheel-gestures` sehingga pengguna laptop dapat menggeser galeri secara horizontal menggunakan gestur dua jari di trackpad, selain melalui tombol panah navigasi, indikator halaman (`1/6`), maupun klik langsung pada kartu samping.

---

### 4. Lokasi Lapak & Integrasi Peta

![Lokasi Lapak dan Integrasi Google Maps](.github/assets/04-lokasi-desktop.png)

Bagian **Kunjungi Langsung Lapak Kami** memadukan informasi navigasi fisik dan kontak pengelola dalam satu kartu terpadu bersama *footer* halaman:
- **Detail Alamat & Patokan Lapak:** Mencantumkan alamat lengkap di **Pasar Induk Kramat Jati, Los D. 194, Jl. Raya Bogor KM. 20, Jakarta Timur 13540** beserta patokan lapangan (**Dekat Parkiran Bulldozer / Dozer**) agar mudah ditemukan sopir pengiriman maupun pembeli baru.
- **Utilitas Satu Klik:** Dilengkapi tombol **Salin Alamat** (menyalin alamat lengkap beserta Plus Code ke *clipboard*), pintasan **Buka Google Maps**, kontak langsung **Bapak Sutrisno (`0812-9000-0208`)**, dan tombol **Chat WhatsApp Sekarang**.
- **Peta Interaktif:** Menyematkan Google Maps yang mengarah tepat ke koordinat Los D. 194 untuk memudahkan estimasi rute perjalanan.

---

### 5. Desain Mobile-First & Responsivitas

![Tampilan Mobile Responsive Lapak Tresnojoyo](.github/assets/05-mobile-responsive.png)

Mengingat mayoritas pelanggan dan sopir ekspedisi mengakses halaman melalui ponsel saat berada di perjalanan atau area pasar, seluruh komponen dioptimalkan untuk layar perangkat seluler:
- **Tata Letak Satu Kolom yang Rapi:** Kartu katalog, blok informasi lokasi, dan tombol aksi disusun vertikal dengan ukuran area sentuh minimal `44px` agar nyaman dioperasikan satu tangan.
- **Akses Cepat WhatsApp:** Tombol komunikasi tetap mudah dijangkau dari bagian *hero*, kartu produk, hingga tombol mengambang (*floating action button*) di sudut kanan bawah layar.

---

## Performa & Audit Google Lighthouse

Seluruh aset visual telah melalui proses optimasi ukuran dan konversi ke format `.webp`, dipadukan dengan *code-splitting* komponen serta struktur semantik HTML yang bersih:
- **Accessibility:** `100 / 100`
- **Best Practices:** `100 / 100`
- **SEO:** `100 / 100`
- **Layout Stability (CLS):** `0` & **Total Blocking Time (TBT):** `0 ms`

---

## Tech Stack

- **Framework:** React + Vite
- **Styling:** Tailwind CSS
- **Carousel & Interaksi:** Embla Carousel (`embla-carousel-react`, `embla-carousel-wheel-gestures`)
- **Deployment:** Cloudflare Pages

---

## Menjalankan Project Secara Lokal

1. Clone repository ini:
   ```bash
   git clone [https://github.com/ardynansyah/tresnojoyo.git](https://github.com/ardynansyah/tresnojoyo.git)
   cd tresnojoyo