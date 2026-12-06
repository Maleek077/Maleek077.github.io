/* ==========================================================
   Data konten portofolio. Edit di sini untuk menambah proyek,
   foto galeri, atau prestasi tanpa menyentuh HTML.
   Hanya isi data yang benar-benar ada.
   ========================================================== */
window.SITE = {
  /* Isi untuk mengaktifkan tombol WhatsApp, format internasional tanpa +, contoh "628123456789".
     Dibiarkan kosong supaya nomor pribadi tidak tampil. */
  whatsapp: "",
  /* Isi dengan alamat endpoint formulir (mis. Formspree "https://formspree.io/f/xxxx")
     agar pesan terkirim langsung tanpa membuka aplikasi surel. */
  formEndpoint: "",
  email: "zaenid07@gmail.com"
};

window.CATEGORIES = {
  arsitektur: "Architectural Design",
  gambar: "Technical Drawing",
  struktur: "Structural Engineering",
  sipil: "Civil Engineering",
  konstruksi: "Construction Projects"
};

/* thumb/img kosong = belum ada dokumentasi, kartu memakai placeholder yang jelas */
window.PROJECTS = [
  {
    id: "type36",
    title: "Perencanaan Rumah Tinggal 1 Lantai Type 36/78",
    cats: ["arsitektur", "gambar"],
    year: "2026",
    course: "Gambar Teknik 2, Semester 2",
    summary: "Satu set gambar kerja rumah tinggal satu lantai: denah, empat tampak, empat potongan, serta detail kusen dan pondasi.",
    software: ["AutoCAD"],
    thumb: "gambar/web/denah-type-36-thumb.webp",
    img: "gambar/web/denah-type-36.webp",
    process: [
      "Menggambar denah lengkap dengan dimensi, grid kolom, dan penanda potongan.",
      "Menggambar empat tampak (depan, belakang, samping kanan, samping kiri).",
      "Menggambar potongan A-A, B-B, C-C, dan D-D.",
      "Menggambar detail kusen pintu, kusen jendela, dan pondasi batu kali.",
      "Menyajikan gambar pada lembar A4 dengan skala 1 : 100 dan 1 : 20 untuk detail."
    ],
    result: "Satu set 12 gambar kerja yang dibuat di AutoCAD. Seluruhnya bisa dilihat di bagian Galeri."
  },
  {
    id: "gedung-resor",
    title: "Studi Kasus Gedung Kantor Resor Jalan Rel III.2 Simpang",
    cats: ["konstruksi", "sipil"],
    year: "2026",
    course: "Konstruksi Bangunan Gedung",
    summary: "Objek studi tugas semester 3: metode pelaksanaan konstruksi, sistem utilitas, dan analisis dokumen teknis.",
    software: [],
    thumb: "",
    img: "",
    process: [
      "Menyusun metode pelaksanaan (method statement): persiapan, tanah, pondasi, struktur, dan arsitektur.",
      "Mengidentifikasi sistem utilitas bangunan gedung.",
      "Menganalisis dokumen teknis bangunan gedung."
    ],
    result: "Dokumen metode pelaksanaan dan analisis teknis. Dokumentasi akan ditambahkan."
  },
  {
    id: "jembatan-balsa",
    title: "Desain Jembatan Balsa, Civil Expo XIII",
    cats: ["struktur"],
    year: "2026",
    course: "Balsa Bridge Design Competition, Civil Expo XIII Polsri",
    summary: "Desain 2D jembatan balsa mengikuti TOR lomba, dengan target kuat menahan minimal 25 kg.",
    software: ["AutoCAD", "Microsoft Excel"],
    thumb: "",
    img: "",
    process: [
      "Menggambar desain 2D mengikuti aturan TOR lomba.",
      "Menghitung batang tekan dan batang tarik dengan acuan SNI 7973:2013 (DFBK) di Excel.",
      "Menargetkan kuat tahan minimal 25 kg."
    ],
    result: "Desain jembatan balsa. Dokumentasi gambar akan ditambahkan."
  },
  {
    id: "bengkel",
    title: "Praktik Bengkel Acuan dan Perancah 1",
    cats: ["konstruksi"],
    year: "2026",
    course: "Praktik Bengkel, D3 Teknik Sipil Polsri",
    summary: "Praktik pekerjaan bowplank, bekisting kolom dan balok, bekisting tangga beton, serta perancah.",
    software: ["SketchUp"],
    thumb: "",
    img: "",
    process: [
      "Praktik pembuatan bowplank dan bekisting kolom serta balok.",
      "Praktik bekisting tangga beton dan pemasangan perancah.",
      "Menyusun laporan praktikum dengan visualisasi 3D hasil render."
    ],
    result: "Laporan praktik bengkel (praktik 12 sampai 21 Oktober 2026). Dokumentasi akan ditambahkan."
  },
  {
    id: "lab-uji-bahan",
    title: "Praktikum Laboratorium Uji Bahan",
    cats: ["sipil"],
    year: "2026",
    course: "Laboratorium Uji Bahan, D3 Teknik Sipil Polsri",
    summary: "Pengujian kadar air agregat kasar dan halus serta berat jenis semen.",
    software: [],
    thumb: "",
    img: "",
    process: [
      "Melakukan pengujian kadar air agregat kasar dan agregat halus.",
      "Melakukan pengujian berat jenis semen.",
      "Menyusun laporan mengikuti format laboratorium dan acuan SNI terbaru."
    ],
    result: "Laporan praktikum Laboratorium Uji Bahan. Dokumentasi akan ditambahkan."
  },
  {
    id: "pengawasan",
    title: "Pengawasan Pengecoran Jalan dan Pondasi Gedung Sekolah",
    cats: ["konstruksi", "sipil"],
    year: "2025",
    course: "PT. Syirkah Amanah Barokah",
    summary: "Pekerjaan sebagai asisten pengawas lapangan pada proyek jalan perumahan dan pondasi gedung sekolah.",
    software: [],
    thumb: "",
    img: "",
    process: [
      "Mengawasi pengecoran jalan di Perumahan Taman Karya Indah 2 dan Keys Village.",
      "Mengawasi pembangunan pondasi SMP Plus Al Mubarok Palembang.",
      "Survei lapangan Perumahan Sarjana Village, Indralaya.",
      "Menyusun dan memantau RAB serta mengontrol kinerja tukang."
    ],
    result: "Pekerjaan berjalan pada periode Maret sampai Desember 2025. Dokumentasi foto akan ditambahkan."
  }
];

window.GALLERY_CATS = {
  drawing: "Engineering Drawing",
  construction: "Construction Documentation",
  academic: "Academic Projects",
  field: "Field Activities",
  org: "Organization Activities"
};

/* src kosong = belum ada foto (ditampilkan sebagai placeholder) */
window.GALLERY = [
  { cat: "drawing", title: "Denah Type 36/78", sub: "Skala 1 : 100", thumb: "gambar/web/denah-type-36-thumb.webp", src: "gambar/web/denah-type-36.webp", w: 1302, h: 1870 },
  { cat: "drawing", title: "Tampak Depan", sub: "Skala 1 : 100", thumb: "gambar/web/tampak-depan-thumb.webp", src: "gambar/web/tampak-depan.webp", w: 986, h: 980 },
  { cat: "drawing", title: "Tampak Belakang", sub: "Skala 1 : 100", thumb: "gambar/web/tampak-belakang-thumb.webp", src: "gambar/web/tampak-belakang.webp", w: 956, h: 1012 },
  { cat: "drawing", title: "Tampak Samping Kanan", sub: "Skala 1 : 100", thumb: "gambar/web/tampak-samping-kanan-thumb.webp", src: "gambar/web/tampak-samping-kanan.webp", w: 1362, h: 797 },
  { cat: "drawing", title: "Tampak Samping Kiri", sub: "Skala 1 : 100", thumb: "gambar/web/tampak-samping-kiri-thumb.webp", src: "gambar/web/tampak-samping-kiri.webp", w: 1376, h: 831 },
  { cat: "drawing", title: "Potongan A-A", sub: "Skala 1 : 100", thumb: "gambar/web/potongan-A-A-thumb.webp", src: "gambar/web/potongan-A-A.webp", w: 1439, h: 1166 },
  { cat: "drawing", title: "Potongan B-B", sub: "Skala 1 : 100", thumb: "gambar/web/potongan-B-B-thumb.webp", src: "gambar/web/potongan-B-B.webp", w: 1447, h: 1159 },
  { cat: "drawing", title: "Potongan C-C", sub: "Skala 1 : 100", thumb: "gambar/web/potongan-C-C-thumb.webp", src: "gambar/web/potongan-C-C.webp", w: 1354, h: 1170 },
  { cat: "drawing", title: "Potongan D-D", sub: "Skala 1 : 100", thumb: "gambar/web/potongan-D-D-thumb.webp", src: "gambar/web/potongan-D-D.webp", w: 959, h: 1160 },
  { cat: "drawing", title: "Detail Kusen Pintu", sub: "Skala 1 : 20", thumb: "gambar/web/detail-kusen-pintu-thumb.webp", src: "gambar/web/detail-kusen-pintu.webp", w: 799, h: 1382 },
  { cat: "drawing", title: "Detail Kusen Jendela", sub: "Skala 1 : 20", thumb: "gambar/web/detail-kusen-jendela-thumb.webp", src: "gambar/web/detail-kusen-jendela.webp", w: 1474, h: 1287 },
  { cat: "drawing", title: "Detail Pondasi Batu Kali", sub: "Skala 1 : 20", thumb: "gambar/web/detail-pondasi-batu-kali-thumb.webp", src: "gambar/web/detail-pondasi-batu-kali.webp", w: 1421, h: 840 },
  { cat: "construction", title: "Dokumentasi Konstruksi", sub: "Foto proyek akan ditambahkan", src: "" },
  { cat: "academic", title: "Proyek Akademik", sub: "Dokumentasi akan ditambahkan", src: "" },
  { cat: "field", title: "Kegiatan Lapangan", sub: "Foto lapangan akan ditambahkan", src: "" },
  { cat: "org", title: "Kegiatan Organisasi", sub: "Foto kegiatan akan ditambahkan", src: "" }
];

/* items kosong = belum ada data; tambahkan objek {title, desc} untuk mengisi */
window.ACHIEVEMENTS = [
  { icon: "trophy", title: "Prestasi", items: [] },
  { icon: "badge-check", title: "Sertifikat", items: [] },
  { icon: "book-open", title: "Pelatihan", items: [] },
  { icon: "presentation", title: "Seminar & Workshop", items: [] },
  { icon: "award", title: "Penghargaan", items: [] }
];
