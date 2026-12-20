/**
 * ============================================================
 *  KONFIGURASI PORTOFOLIO — edit file ini untuk data pribadimu
 * ============================================================
 * Semua teks pribadi, kontak, foto, dan pengaturan project ada di sini.
 * Setelah mengubah file ini, `npm run dev` akan me-reload otomatis.
 */

export const profile = {
  /** Nama panggilan: dipakai di Hero, logo, dan <title>. */
  nickname: 'Fizh',
  /** Nama lengkap: tampil di bawah nama panggilan dan di "Tentang Saya". */
  fullName: 'Muhammad Abdillah Hafizh',
  /** Peran singkat di Hero. */
  role: 'Sedang belajar pemrograman — web, backend, dan data',
  /** Kalimat pembuka di Hero. */
  tagline:
    'Kumpulan latihan dan project yang saya kerjakan sambil belajar. Data project diambil otomatis dari GitHub.',

  /**
   * Foto profil: simpan file-nya sebagai  src/assets/foto.jpg  (boleh .jpeg/.png/.webp).
   * Foto otomatis dikompres & diubah ke WebP saat build, dan ditampilkan hitam-putih.
   * Kalau file belum ada, situs menampilkan inisial sebagai gantinya.
   */
  photoAlt: 'Foto Muhammad Abdillah Hafizh (Fizh)',

  /**
   * File CV untuk tombol "Unduh CV". Taruh di public/cv.pdf.
   * Tombol hanya muncul kalau file-nya ada.
   */
  cv: '/cv.pdf',

  /** Paragraf "Tentang Saya". Ganti dengan ceritamu sendiri. */
  about: [
    'Halo! Saya Muhammad Abdillah Hafizh, biasa dipanggil Fizh. Saat ini saya sedang belajar pemrograman di banyak bidang.',
    'Yang sedang saya pelajari: web (HTML/CSS/JS, React, PHP, Express), Go, Java, Python & machine learning, C++, dan SQL.',
    // TODO: tambahkan info lain, mis. kampus/sekolah, minat, atau tujuan belajar.
  ],

  /** Kota/lokasi (opsional). Kosongkan '' untuk menyembunyikan. */
  location: '',
};

/**
 * Kontak. Item dengan `href` kosong ('') tidak ditampilkan.
 * Contoh email: 'mailto:nama@contoh.com'
 */
export const contacts: { label: string; value: string; href: string }[] = [
  { label: 'GitHub', value: 'github.com/fizu10', href: 'https://github.com/fizu10' },
  { label: 'Email', value: 'abdillahsudais100405@gmail.com', href: 'mailto:abdillahsudais100405@gmail.com' },
  { label: 'LinkedIn', value: '', href: '' }, // TODO
  { label: 'Instagram', value: '@thefizhh', href: 'https://www.instagram.com/thefizhh/' },
];

/** Username GitHub (juga dibaca oleh scripts/fetch-repos.mjs). */
export const githubUsername = 'fizu10';

/**
 * Project unggulan: nama repo (persis seperti di GitHub), urutan = urutan tampil.
 * Ganti sesuai pilihanmu.
 */
export const featured: string[] = [
  'web-react',
  'node-jwt-auth',
  'spring-api-starter',
  'go-web-native',
  'ml-data-project',
  'Tubes-DKA',
  'tubes-BigData',
  'cpp-struktur-data',
];

/** Repo yang disembunyikan dari situs (mis. repo profil README). */
export const hidden: string[] = [
  'fizu10', // repo profil README
  'blue',
  'blue2',
  'bro-sigma',
  'belajar-bang',
  'project-konsisten',
  'Coba_Portfolio',
  'flutter-learning', // tidak fokus ke mobile
  'assembly-mars',
];

/**
 * Timpa data GitHub per repo. Semua field opsional.
 * Contoh:
 *   'golang-latihan': { title: 'Latihan HackerRank (Go)', description: 'Solusi ...', demo: 'https://...' },
 */
export const overrides: Record<
  string,
  { title?: string; description?: string; demo?: string; tags?: string[] }
> = {
  // --- Tugas besar & machine learning ---
  'Tubes-DKA': {
    title: 'FuzzyAdmit: Prediksi Lolos S2',
    description:
      'Sistem fuzzy logic (scikit-fuzzy) yang menilai peluang diterima di program pascasarjana dari skor GRE, TOEFL, dan IPK, memakai dataset Graduate Admission.',
  },
  'tubes-BigData': {
    title: 'FraudScope: Deteksi Fraud Big Data',
    description:
      'Model AI pendeteksi transaksi mobile money yang fraud pada dataset PaySim (±6,36 juta transaksi), diproses dengan Apache Spark (PySpark + MLlib).',
  },
  'ml-data-project': {
    title: 'PlayerScout: Prediksi Pemain Inti',
    description:
      'Logistic regression (scikit-learn) yang memprediksi kelayakan pemain sepak bola masuk tim inti dari usia, posisi, gol, assist, menit main, dan rating.',
  },
  'Machine-learning': { title: 'ML Playground' },
  'ai-python-preprocessing': { title: 'DataPrep Toolkit' },
  'udemy-machine-learning': { title: 'Python for Data Science (Udemy)' },
  'To-Do-List': {
    title: 'TaskMate: Aplikasi To-Do (PBO)',
    description: 'Rancangan aplikasi to-do list untuk tugas besar Pemrograman Berorientasi Objek.',
  },

  // --- Algoritma & struktur data ---
  'cpp-struktur-data': {
    title: 'DataStruct Lab C++',
    description:
      'Implementasi struktur data di C++: linked list, stack, queue antrean vaksinasi, jadwal penerbangan, tree, dan graph.',
  },
  'golang-algoritma-pemrograman': { title: 'Go Algo Lab' },
  'golang-latihan': { title: 'HackerRank Solutions in Go' },
  'latihan-python': {
    title: 'PyPathfinder: DFS & UCS',
    description:
      'Dasar-dasar Python plus algoritma pencarian rute (DFS, UCS) pada graf kota, divisualisasikan dengan NetworkX.',
  },
  'sql-latihan': { title: 'SQL Query Lab' },

  // --- Backend & web ---
  'node-jwt-auth': { title: 'SecureAuth: Login JWT' },
  'spring-api-starter': {
    title: 'Spring Store API',
    description:
      'REST API toko online dengan Spring Boot + JPA + MySQL: entitas produk, kategori, user, alamat, dan profil.',
  },
  'go-web-native': { title: 'GoCRUD Native' },
  'express-project': {
    title: 'Contacts API (Express)',
    description: 'REST API sederhana dengan Node.js + Express: endpoint /api/contacts dan konfigurasi port lewat dotenv.',
  },
  'web-php': { title: 'PHP AuthBoard' },
  'web-react': { title: 'Portofolio React v1' },
  'react-vite-modul-webdev': {
    title: 'WebDev Course Hub',
    description:
      'Modul belajar web development per minggu (HTML semantik, aksesibilitas, dan lainnya) yang dibangun dengan React + Vite.',
  },
  'web-project-navbar': { title: 'Tailwind Navbar' },
  'udemy-web-dev-bootcamp': {
    title: 'Web Dev Bootcamp (Udemy)',
    description: 'Latihan kursus Web Development Bootcamp: CSS Grid, Bootstrap, sampai project Mondrian dan TinDog.',
  },
  moon: { title: 'Moon Pages' },
  'java-tp01': { title: 'Java Starter (TP01)' },
  'javascript-dasar': { title: 'JS Fundamentals' },
  'php-dasar': { title: 'PHP Fundamentals' },
  'learn-html-css': { title: 'HTML & CSS First Steps' },
};
