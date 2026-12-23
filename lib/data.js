// Data informatif TERPUSAT: Glosarium medis sederhana, panduan gizi lokal, dan kontak resmi Puskesmas Kapanewon Tepus.

export const KOLABORATOR_KKNT = [
  {
    nama: "Ahmadi Adnan",
    url: "#ganti-link-ahmadi-adnan",
  },
  {
    nama: "Nugroho Saputra Jati",
    url: "https://nugroho-saputra-jati-portfolio.vercel.app/",
  },
  {
    nama: "Renita Ramadhany",
    url: "#ganti-link-renita-ramadhany",
  },
];

export const LEVEL_HASIL_SKRINING = [
  {
    level: "Level 1",
    status: "Normal (Optimal)",
    tone: "normal",
    arti: "Tinggi badan dan lingkar lengan atas anak berada pada rentang sehat sesuai standar WHO.",
    kriteria: "Z-Score TB/U ≥ -1,5 SD dan LiLA ≥ 12,5 cm.",
    tindakLanjut: "Pertahankan pola makan seimbang (Isi Piringku) dan lanjutkan penimbangan rutin bulanan di Posyandu.",
  },
  {
    level: "Level 2",
    status: "Waspada (Faltering Growth)",
    tone: "waspada",
    arti: "Laju pertumbuhan anak mulai melambat atau mendekati batas bawah standar WHO, namun masih dapat dikejar.",
    kriteria: "Z-Score TB/U < -1,5 SD, atau < -1,2 SD disertai riwayat BBLR / tidak ASI eksklusif.",
    tindakLanjut: "Tambahkan makanan bergizi lokal (PMT) kaya protein hewani dan pantau ulang di Posyandu dalam 14 hari.",
  },
  {
    level: "Level 3",
    status: "Risiko Tinggi (Stunted)",
    tone: "tinggi",
    arti: "Tinggi badan berada di bawah batas aman standar WHO atau disertai tanda kekurangan gizi akut (wasting).",
    kriteria: "Z-Score TB/U < -2,0 SD, atau Z-Score < -1,8 SD disertai LiLA < 11,5 cm.",
    tindakLanjut: "Segera periksakan anak ke bidan desa, Poskesdes, atau UPT Puskesmas Tepus I maupun Tepus II.",
  },
];

export const GLOSARIUM_MEDIS = [
  {
    istilah: "Z-Score TB/U",
    artiSederhana: "Angka perbandingan tinggi badan anak dengan rata-rata tinggi anak sehat seusianya menurut standar WHO.",
    caraBaca: "Nilai -2,0 sampai +3,0 berarti normal. Di bawah -2,0 berarti anak lebih pendek dari standar usianya.",
    warna: "mint",
  },
  {
    istilah: "LiLA (Lingkar Lengan Atas)",
    artiSederhana: "Ukuran lingkar lengan atas anak untuk melihat cadangan lemak dan otot sebagai tanda kecukupan gizi saat ini.",
    caraBaca: "Hijau (12,5 cm atau lebih) aman, kuning (11,5 sampai 12,4 cm) waspada kurang gizi, merah (di bawah 11,5 cm) perlu penanganan medis segera.",
    warna: "butter",
  },
  {
    istilah: "Stunting",
    artiSederhana: "Kondisi gagal tumbuh akibat kekurangan gizi dalam waktu lama sehingga tinggi badan anak lebih pendek dari teman seusianya.",
    caraBaca: "Bukan semata karena faktor keturunan; pencegahan terbaik dimulai sejak masa kehamilan hingga usia 2 tahun (1.000 HPK).",
    warna: "blush",
  },
  {
    istilah: "Growth Faltering",
    artiSederhana: "Perlambatan pertumbuhan, yaitu saat kenaikan berat atau tinggi badan anak tidak sesuai jalur sehat bulanan.",
    caraBaca: "Ini adalah tanda peringatan awal yang masih mudah diperbaiki dengan perbaikan makan dan pemantauan rutin.",
    warna: "sky",
  },
  {
    istilah: "BBLR (Berat Badan Lahir Rendah)",
    artiSederhana: "Kondisi bayi yang lahir dengan berat badan kurang dari 2.500 gram (2,5 kg).",
    caraBaca: "Anak dengan riwayat BBLR memerlukan pemantauan tumbuh kembang yang lebih telaten agar bisa mengejar pertumbuhan optimal.",
    warna: "butter",
  },
  {
    istilah: "ASI Eksklusif",
    artiSederhana: "Pemberian air susu ibu saja tanpa makanan atau minuman tambahan lain selama 6 bulan pertama kehidupan.",
    caraBaca: "Setelah 6 bulan, lanjutkan ASI disertai MPASI (makanan pendamping) yang kaya protein hewani.",
    warna: "mint",
  },
  {
    istilah: "PMT (Pemberian Makanan Tambahan)",
    artiSederhana: "Makanan bergizi tambahan di luar makan utama untuk membantu memperbaiki status gizi anak yang mulai kurang.",
    caraBaca: "Dapat dibuat dari bahan lokal Kapanewon Tepus seperti telur, ikan laut segar, daun kelor, dan olahan singkong.",
    warna: "blush",
  },
  {
    istilah: "Wasting",
    artiSederhana: "Kondisi anak yang tampak terlalu kurus karena berat badan turun drastis atau asupan makanan sangat kurang.",
    caraBaca: "Bila terlihat dari pita LiLA merah atau berat badan turun terus, segera konsultasikan ke Puskesmas.",
    warna: "sky",
  },
];

export const PANDUAN_GIZI_LOKAL = [
  {
    judul: "Protein laut pesisir Tepus",
    usia: "Mulai 6 bulan (lumat sesuai usia)",
    deskripsi:
      "Ikan laut segar dari pesisir selatan Tepus mengandung protein tinggi, omega-3, dan yodium yang membantu pertumbuhan tinggi badan serta perkembangan otak.",
    warna: "sky",
  },
  {
    judul: "Telur setiap hari",
    usia: "Mulai 6 bulan (dimasak matang)",
    deskripsi:
      "Satu butir telur rebus atau orak-arik per hari merupakan sumber protein hewani paling mudah dijangkau untuk mengejar pertumbuhan anak.",
    warna: "butter",
  },
  {
    judul: "Daun kelor dan sayur lokal",
    usia: "Pelengkap menu harian",
    deskripsi:
      "Daun kelor yang mudah tumbuh di lahan Tepus kaya zat besi dan kalsium. Olah menjadi sayur bening atau campuran lauk lembut.",
    warna: "mint",
  },
  {
    judul: "Air minum bersih di wilayah karst",
    usia: "Seluruh anggota keluarga",
    deskripsi:
      "Di daerah perbukitan kapur, endapkan air dari sumur atau penampungan air hujan terlebih dahulu, lalu masak hingga mendidih sebelum diminum.",
    warna: "blush",
  },
];

export const KONTAK_PUSKESMAS = [
  {
    nama: "UPT Puskesmas Tepus I",
    wilayah: "Prigi, Kalurahan Sidoharjo, Kapanewon Tepus, Kabupaten Gunungkidul, DIY",
    telepon: "(0274) 7487954",
    teleponHref: "tel:02747487954",
    layanan: "Layanan rawat jalan Senin sampai Sabtu, serta fasilitas UGD dan Rawat Inap 24 Jam.",
    catatan: "Hubungi untuk konsultasi gizi lanjutan, pemeriksaan dokter, atau rujukan darurat balita.",
    warna: "mint",
  },
  {
    nama: "UPT Puskesmas Tepus II",
    wilayah: "Padukuhan Pringsanggar, Kalurahan Purwodadi, Kapanewon Tepus, Kabupaten Gunungkidul, DIY 55881",
    telepon: "0811-2959-232",
    teleponHref: "tel:08112959232",
    layanan: "Layanan rawat jalan Senin sampai Sabtu (poli umum, KIA, gizi, dan lainnya) pada jam kerja puskesmas.",
    catatan: "Hubungi untuk pemeriksaan tumbuh kembang, imunisasi, dan konsultasi kesehatan ibu dan anak.",
    warna: "sky",
  },
];
