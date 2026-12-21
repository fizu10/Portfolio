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
  role: 'AI & Data Science — plus sedikit software development',
  /** Kalimat pembuka di Hero. */
  tagline:
    'Mahasiswa Informatika yang fokus ke AI, machine learning, dan data science — dari aplikasi LLM dan riset OCR sampai pemodelan data. Data project diambil otomatis dari GitHub.',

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
    'Halo! Saya Muhammad Abdillah Hafizh, biasa dipanggil Fizh. Saat ini saya berfokus mendalami AI dan data science.',
    'Fokus utama saya: machine learning, aplikasi LLM, dan pengolahan data dengan Python (PyTorch, scikit-learn, PySpark). Di sisi software development, saya juga membangun web dengan PHP, React, dan Go.',
    'Saat ini saya kuliah S1 Informatika di Telkom University, Bandung. Saya pernah magang sebagai software developer di PT Persib Bandung Bermartabat dan menjadi research assistant di bidang generative AI untuk pendidikan.',
  ],

  /** Kota/lokasi (opsional). Kosongkan '' untuk menyembunyikan. */
  location: 'Bandung',
};

/**
 * Kontak. Item dengan `href` kosong ('') tidak ditampilkan.
 * Contoh email: 'mailto:nama@contoh.com'
 */
export const contacts: { label: string; value: string; href: string }[] = [
  { label: 'GitHub', value: 'github.com/fizu10', href: 'https://github.com/fizu10' },
  { label: 'Email', value: 'abdillahsudais100405@gmail.com', href: 'mailto:abdillahsudais100405@gmail.com' },
  { label: 'LinkedIn', value: 'Muhammad Abdillah Hafizh', href: 'https://www.linkedin.com/in/muhammad-abdillah-hafizh-628836285' },
  { label: 'Instagram', value: '@thefizhh', href: 'https://www.instagram.com/thefizhh/' },
];

/** Skill yang ditampilkan paling depan di teks berjalan Hero (dari CV), lalu disusul bahasa dari GitHub. */
export const focusSkills: string[] = [
  'Python', 'Machine Learning', 'PyTorch', 'scikit-learn', 'LLM', 'Hugging Face', 'PySpark', 'pandas', 'XGBoost', 'OCR', 'Ollama',
];

/** Username GitHub (juga dibaca oleh scripts/fetch-repos.mjs). */
export const githubUsername = 'fizu10';

/**
 * Project unggulan: nama repo (persis seperti di GitHub), urutan = urutan tampil.
 * Ganti sesuai pilihanmu.
 */
export const featured: string[] = [
  // --- AI & data science ---
  'llm-company-brochure-generator',
  'llm-gradio-chatbot',
  'tubes-BigData',
  'ml-data-project',
  'Tubes-DKA',
  // --- software development ---
  'website-stadion-gbla', // project magang (lihat extraProjects di bawah)
  'go-web-native',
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
  // --- LLM ---
  'llm-company-brochure-generator': {
    title: 'BrochureGen: Brosur Perusahaan dengan LLM',
    description:
      'Pipeline yang men-scrape website perusahaan lalu merangkai dua panggilan LLM: memilih link relevan (output JSON, one-shot prompting) dan menulis brosur Markdown secara streaming. Berjalan lokal dengan Ollama (llama3.2).',
    tags: ['LLM', 'Ollama'],
  },
  'llm-gradio-chatbot': {
    title: 'ShopBot: Chatbot LLM dengan Gradio',
    description:
      'Chatbot asisten toko baju berbasis Gemini (endpoint kompatibel OpenAI) dengan UI Gradio: riwayat percakapan, balasan streaming, system prompt, dan konteks tambahan yang disisipkan secara dinamis.',
    tags: ['LLM', 'Gemini', 'Gradio'],
  },
  Portfolio: { title: 'Portofolio Fizh (Astro)', description: 'Situs portofolio ini: Astro + Tailwind, data project diambil otomatis dari GitHub dan di-deploy ke GitHub Pages.' },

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

/**
 * Project yang TIDAK ada di GitHub publik (mis. project magang dengan kode privat).
 * Tampil di "Semua Project" dan bisa dimasukkan ke `featured` lewat `name`-nya.
 * `url` kosong = tidak ada link kode (ditandai "kode privat"); isi `demo` kalau ada situs live.
 */
export const extraProjects: {
  name: string;
  title: string;
  description: string;
  tech: string[];
  note: string;
  date: string; // YYYY-MM-DD, dipakai untuk urutan & label tanggal
  url?: string;
  demo?: string;
}[] = [
  {
    name: 'website-stadion-gbla',
    title: 'Website Resmi Stadion GBLA',
    description:
      'Website informasi Stadion Gelora Bandung Lautan Api: halaman publik (berita/event dengan live search, galeri fasilitas) dan dashboard admin untuk mengelola konten. Dibuat saat magang di PT Persib Bandung Bermartabat.',
    tech: ['PHP', 'CodeIgniter 3', 'MySQL', 'jQuery', 'REST API'],
    note: 'Magang · Persib Bandung',
    date: '2026-09-30',
    url: '',
    demo: '', // TODO: isi URL situs GBLA kalau sudah online
  },
];

/**
 * Pengalaman kerja & riset, urutan = urutan tampil.
 * `logo` = nama file di src/assets (opsional). `period` ditulis apa adanya.
 */
export const experiences: {
  role: string;
  org: string;
  type: string;
  period: string;
  place?: string;
  logo?: string;
  logoFit?: 'cover' | 'contain';
  /** Huruf/kanji pengganti logo (opsional). */
  mark?: string;
  points: string[];
  tech?: string[];
}[] = [
  {
    role: 'Software Developer Intern',
    org: 'PT Persib Bandung Bermartabat',
    type: 'Magang',
    period: 'Jul 2026 – Sep 2026',
    place: 'Bandung',
    logo: 'logo-persib-crest.jpg',
    logoFit: 'cover',
    points: [
      'Membangun website informasi resmi Stadion Gelora Bandung Lautan Api (GBLA) dengan CodeIgniter 3 (MVC), REST API, jQuery AJAX, dan MySQL — memusatkan informasi stadion yang sebelumnya tersebar di media sosial.',
      'Mengembangkan halaman publik (beranda, tentang, berita/event dengan live search, galeri fasilitas) dan dashboard admin untuk mengelola berita, galeri, banner, aset, pengaturan, dan akun admin.',
      'Merancang database dan mendokumentasikan sistem dengan use case, activity, dan sequence diagram.',
      'Menemukan, mereproduksi, dan memperbaiki bug untuk meningkatkan keandalan aplikasi.',
    ],
    tech: ['CodeIgniter 3', 'PHP', 'MySQL', 'jQuery AJAX', 'REST API'],
  },
  {
    role: 'Research Assistant — Generative AI for Education',
    org: 'Telkom University',
    type: 'Riset AI',
    period: 'Sep 2025 – Mar 2026',
    place: 'Bandung',
    logo: 'logo-telkomUniversity.jpg',
    logoFit: 'contain',
    points: [
      'Memegang komponen handwriting OCR dalam sistem tutor AI multimodal (OCR, ASR, penilaian otomatis, dan feedback) untuk jawaban tulisan tangan siswa.',
      'Membandingkan Tesseract, PaddleOCR, EasyOCR, dan TrOCR pada data tulisan tangan, lalu membangun pipeline berbasis PaddleOCR dengan character error rate (CER) 29%.',
      'Bereksperimen dengan koreksi berbasis LLM (PaddleOCR + Qwen3 via Ollama) dan melaporkan progres serta temuan ke dosen pembimbing.',
      'Menganalisis output model generative AI untuk menilai akurasi, relevansi, dan bias pada kasus penggunaan di pendidikan, didukung studi literatur tentang dampak AI pada proses belajar.',
      'Ikut merancang dan menguji solusi pembelajaran berbasis AI, serta mendokumentasikan temuan dalam laporan dan presentasi.',
    ],
    tech: ['Python', 'PyTorch', 'PaddleOCR', 'Ollama', 'Generative AI', 'Evaluasi LLM'],
  },
  {
    role: 'Asisten Dosen — Analisis Kompleksitas Algoritma',
    org: 'Telkom University',
    type: 'Mengajar',
    period: 'Agu 2025 – Jan 2026',
    place: 'Bandung',
    logo: 'logo-telkomUniversity.jpg',
    logoFit: 'contain',
    points: [
      'Mengajar mahasiswa mata kuliah Analisis Kompleksitas Algoritma, termasuk cara menghitung kompleksitas waktu sebuah algoritma.',
      'Membimbing mahasiswa menentukan batas kompleksitas dengan notasi asimtotik Big-O, Big-Θ (theta), dan Big-Ω (omega).',
      'Membantu dosen dalam kegiatan perkuliahan, mulai dari menyiapkan materi pembelajaran sampai mendampingi mahasiswa di kelas.',
    ],
    tech: ['Big-O', 'Big-Θ', 'Big-Ω', 'Analisis Algoritma'],
  },
  {
    role: 'Commanding Officer (Ketua Pelaksana) — Nihon no Matsuri 17',
    org: 'Telkom University',
    type: 'Kepemimpinan',
    period: 'Agu 2025 – Des 2026',
    place: 'Bandung',
    logo: 'logo-nnm17.png', // versi kecil dari 'NNM 17_Full-Color.png'
    logoFit: 'contain',
    mark: '祭', // cadangan kalau file logo tidak ditemukan
    points: [
      'Memimpin panitia festival budaya Jepang berskala besar di seluruh rangkaian acaranya: roadshow ke sekolah, parade Omikoshi, dan main event.',
      'Main event dihadiri 7.070 pengunjung (target 7.000), dengan 47 tenant, 3 komunitas, 45 media partner, dan 7 sponsor, serta mendapat rating 4,14/5 dari pengunjung.',
      'Mengoordinasikan tujuh divisi (acara, PR & sponsorship, dekorasi, desain, perizinan & logistik, fundraising, dan maid cafe) dan mengambil keputusan langsung saat acara berjalan.',
      'Menyusun proposal, laporan pertanggungjawaban, SOP, dan surat izin ke SMA mitra di Bandung.',
    ],
    tech: ['Leadership', 'Public Speaking', 'Negosiasi Sponsor', 'Manajemen Acara'],
  },
];
