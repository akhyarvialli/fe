export type ProjectCategory =
  | 'Semua'
  | 'Aplikasi Web'
  | 'Sistem Desain'
  | 'E-Commerce'
  | 'Mobile';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  year: string;
  client: string;
  role: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  summary: string;
  challenge: string;
  approach: string;
  stack: string[];
  metrics: ProjectMetric[];
}

export interface CapabilityItem {
  index: string;
  title: string;
  shortDesc: string;
  deliverables: string[];
  tools: string[];
  duration: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  outcome: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_studio_workspace_1797166685733.jpg',
  alt: 'Ruang kerja desain produk digital dengan layar ultrawide dan pencahayaan alami studio',
};

export const HERO_METRICS = [
  {
    value: '06+ Tahun',
    label: 'Pengalaman merancang dan membangun produk digital',
  },
  {
    value: '38 Proyek',
    label: 'Aplikasi web, sistem desain, dan etalase merek selesai',
  },
  {
    value: '99/100',
    label: 'Rata-rata skor performa Lighthouse pada produksi',
  },
  {
    value: '14 Klien',
    label: 'Startup teknologi, lembaga keuangan, dan studio arsitektur',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'karsa-fintech',
    title: 'Karsa Treasury Analytics',
    subtitle: 'Dasbor manajemen arus kas real-time untuk perusahaan rintisan Asia Tenggara',
    category: 'Aplikasi Web',
    year: '2026',
    client: 'Karsa Financial Tech',
    role: 'Lead Product Designer & Frontend Engineer',
    image: '/src/assets/images/project_fintech_dashboard_1797166685078.jpg',
    imageAlt: 'Antarmuka dasbor analitik keuangan Karsa Treasury pada laptop studio',
    featured: true,
    summary:
      'Merancang ulang pusat kendali keuangan lintas mata uang agar tim CFO dapat memantau likuiditas, proyeksi arus kas, dan persetujuan transaksi dalam satu layar yang jernih.',
    challenge:
      'Pengguna sebelumnya harus membuka 4 tab terpisah untuk merekonsiliasi kas harian, menyebabkan waktu pelaporan memakan hingga 45 menit setiap pagi.',
    approach:
      'Menyederhanakan arsitektur informasi menjadi hierarki dua tingkat, menerapkan angka tabular berpresisi tinggi, serta membangun grafik interaktif 60fps tanpa ketergantungan animasi berat.',
    stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Motion', 'D3 Scales'],
    metrics: [
      { label: 'Waktu Rekonsiliasi', value: '-64%' },
      { label: 'Adopsi Tim Harian', value: '94%' },
      { label: 'Skor Performa', value: '99/100' },
    ],
  },
  {
    id: 'senja-monograph',
    title: 'Arsip Monograf Studio Senja',
    subtitle: 'Publikasi digital dan katalog proyek biro arsitektur tropis kontemporer',
    category: 'Sistem Desain',
    year: '2025',
    client: 'Studio Senja Arsitektur',
    role: 'Creative Direction & Frontend Architecture',
    image: '/src/assets/images/project_architecture_archive_1797166686700.jpg',
    imageAlt: 'Situs monograf arsitektur Studio Senja ditampilkan di tablet di atas batu travertine',
    summary:
      'Membangun pengalaman editorial berbasis grid Swiss dengan transisi halaman yang tenang, menonjolkan fotografi ruang dan spesifikasi material bangunan.',
    challenge:
      'Portofolio lama memuat galeri gambar berukuran besar tanpa strategi lazy-loading sehingga tingkat pentalan di perangkat seluler mencapai 58%.',
    approach:
      'Merancang tata letak asimetris yang terstruktur, tipografi editorial yang seimbang, dan sistem pra-muat gambar adaptif sehingga perpindahan antar proyek terasa instan.',
    stack: ['Vite', 'TypeScript', 'CSS Grid', 'Responsive Media'],
    metrics: [
      { label: 'Durasi Kunjungan', value: '+2.4x' },
      { label: 'Permintaan Konsultasi', value: '+85%' },
      { label: 'Waktu Muat Awal', value: '0.8 dtk' },
    ],
  },
  {
    id: 'lyra-acoustics',
    title: 'Lyra Audio Direct Storefront',
    subtitle: 'Etalase e-commerce interaktif untuk perangkat monitor studio dan headphone nirkabel',
    category: 'E-Commerce',
    year: '2025',
    client: 'Lyra Acoustics Lab',
    role: 'UI/UX Designer & Interaction Developer',
    image: '/src/assets/images/project_audio_ecommerce_1797166685946.jpg',
    imageAlt: 'Monitor studio dan headphone nirkabel Lyra Acoustics di atas permukaan batu alam',
    summary:
      'Menghadirkan pengalaman pembelian produk audio premium yang memadukan spesifikasi teknis yang mudah dipindai dengan konfigurator varian instan.',
    challenge:
      'Calon pembeli kesulitan membandingkan kurva respons frekuensi dan konektivitas antar seri produk sebelum melakukan checkout.',
    approach:
      'Menyusun kartu perbandingan spesifikasi yang ringkas, pratinjau material fisik resolusi tinggi, dan alur keranjang geser tanpa perpindahan halaman yang memutus fokus.',
    stack: ['React', 'Tailwind CSS', 'Motion', 'Web Audio API'],
    metrics: [
      { label: 'Konversi Checkout', value: '+38%' },
      { label: 'Nilai Pesanan Rata-Rata', value: '+22%' },
      { label: 'Tingkat Pengembalian', value: '-19%' },
    ],
  },
  {
    id: 'prism-tokens',
    title: 'Prism Multi-Brand Design System',
    subtitle: 'Fondasi token desain dan 48 komponen aksesibel untuk produk SaaS B2B',
    category: 'Sistem Desain',
    year: '2026',
    client: 'Prism Cloud Suite',
    role: 'Design Systems Architect',
    image: '/src/assets/images/project_design_system_1797166686260.jpg',
    imageAlt: 'Komposisi balok keramik, prisma kaca buram, dan baja yang merepresentasikan sistem desain modular',
    summary:
      'Menyatukan 3 lini produk yang sebelumnya memiliki antarmuka berbeda ke dalam satu pustaka komponen terpadu dengan dukungan penuh mode terang dan gelap.',
    challenge:
      'Inkonsistensi kontras warna dan perilaku fokus keyboard membuat tim produk menghabiskan ratusan jam melakukan perbaikan aksesibilitas berulang.',
    approach:
      'Membangun arsitektur token semantik dua tema, komponen primitif WCAG AA yang teruji otomatis, serta dokumentasi interaktif bagi desainer dan engineer.',
    stack: ['Figma Tokens', 'React 19', 'TypeScript', 'ARIA Patterns'],
    metrics: [
      { label: 'Kecepatan Rilis Fitur', value: '+45%' },
      { label: 'Komponen Terpakai', value: '48 Modul' },
      { label: 'Kepatuhan WCAG AA', value: '100%' },
    ],
  },
  {
    id: 'lintas-transit',
    title: 'Lintas Urban Mobility Companion',
    subtitle: 'Antarmuka navigasi komuter multimoda dengan keterbacaan tinggi di kondisi minim cahaya',
    category: 'Mobile',
    year: '2024',
    client: 'Lintas Transportasi Kota',
    role: 'Lead Mobile UI Designer',
    image: '/src/assets/images/project_mobility_app_1797166687528.jpg',
    imageAlt: 'Ponsel cerdas menampilkan antarmuka peta rute transit mode gelap di atas batu basalt',
    summary:
      'Merancang antarmuka peta transit berfokus pada kejelasan rute perpindahan stasiun, estimasi kedatangan real-time, dan mode gelap kontras tinggi.',
    challenge:
      'Penumpang sering kesulitan membaca persimpangan jalur kereta dan bus saat terburu-buru di stasiun bawah tanah dengan pencahayaan redup.',
    approach:
      'Mengembangkan palet warna rute yang ramah buta warna, tipografi penunjuk stasiun yang tegas, dan ringkasan perjalanan satu jempol di bagian bawah layar.',
    stack: ['Design System', 'Mapbox Styling', 'Prototyping', 'Usability Testing'],
    metrics: [
      { label: 'Kecepatan Pilih Rute', value: '-41%' },
      { label: 'Rating Pengguna', value: '4.9 / 5' },
      { label: 'Pengguna Aktif Bulanan', value: '320rb+' },
    ],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: 'Strategi & Arsitektur Produk',
    shortDesc:
      'Memetakan masalah bisnis dan alur pengguna sebelum satu baris kode ditulis agar produk fokus pada dampak nyata.',
    deliverables: [
      'Audit pengalaman pengguna & peta perjalanan (user journey)',
      'Arsitektur informasi & struktur navigasi inti',
      'Wireframe alur kritis & validasi prototipe cepat',
    ],
    tools: ['Figma', 'FigJam', 'Maze Testing', 'Notion'],
    duration: '1–2 Minggu',
  },
  {
    index: '02',
    title: 'Desain Antarmuka & Sistem Desain',
    shortDesc:
      'Merancang bahasa visual yang khas, terstruktur, dan siap diskalakan dengan dukungan penuh tema terang maupun gelap.',
    deliverables: [
      'Token warna semantik ganda (Light & Dark Mode)',
      'Skala tipografi editorial dan komponen UI modular',
      'Panduan aksesibilitas kontras WCAG AA & fokus keyboard',
    ],
    tools: ['Figma Variables', 'Design Tokens', 'Style Dictionary'],
    duration: '2–3 Minggu',
  },
  {
    index: '03',
    title: 'Rekayasa Frontend & Animasi Smooth',
    shortDesc:
      'Menerjemahkan desain menjadi aplikasi React dan TypeScript yang responsif, rapi, serta memiliki transisi 60fps yang halus.',
    deliverables: [
      'Pengembangan komponen React 19 & TypeScript modular',
      'Mikro-interaksi dan transisi compositor-only (transform & opacity)',
      'Integrasi API, manajemen state bersih, dan formulir tervalidasi',
    ],
    tools: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Motion'],
    duration: '2–4 Minggu',
  },
  {
    index: '04',
    title: 'Optimasi Performa & Peluncuran',
    shortDesc:
      'Memastikan situs memuat cepat di berbagai perangkat seluler maupun desktop tanpa mengorbankan detail visual.',
    deliverables: [
      'Audit Core Web Vitals, ukuran bundel, dan strategi aset media',
      'Dukungan penuh prefers-reduced-motion & pembaca layar',
      'Dokumentasi serah terima dan dukungan pasca-peluncuran',
    ],
    tools: ['Vite', 'Lighthouse', 'Chrome DevTools', 'Playwright'],
    duration: '1 Minggu',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'karsa',
    quote:
      'Sebelum bekerja sama dengan Raka, tim analis kami butuh hampir satu jam setiap pagi hanya untuk mencocokkan laporan likuiditas. Setelah desain ulang dan implementasi frontend barunya diluncurkan, proses tersebut turun di bawah 20 menit dengan adopsi hampir menyeluruh.',
    name: 'Dimas Hartono',
    role: 'VP of Product',
    company: 'Karsa Financial Tech',
    outcome: 'Waktu rekonsiliasi harian berkurang 64% dalam 30 hari pertama',
  },
  {
    id: 'senja',
    quote:
      'Kami membutuhkan portofolio arsitektur yang terasa setenang ruang yang kami rancang, namun tetap cepat dibuka klien dari ponsel. Raka menerjemahkan identitas visual kami dengan presisi tanpa membuat halaman terasa berat.',
    name: 'Nadia Kusuma',
    role: 'Principal Architect',
    company: 'Studio Senja Arsitektur',
    outcome: 'Permintaan konsultasi proyek baru meningkat 85% dalam satu kuartal',
  },
  {
    id: 'prism',
    quote:
      'Sistem desain dua tema yang dibangun Raka menghentikan perdebatan berulang antara tim desain dan engineering. Seluruh komponen sudah teruji kontras dan responsivitasnya sejak hari pertama integrasi.',
    name: 'Bagas Prakoso',
    role: 'Head of Engineering',
    company: 'Prism Cloud Suite',
    outcome: 'Siklus rilis antarmuka fitur baru lebih cepat 45% lintas 3 tim',
  },
];
