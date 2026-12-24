import { SyncThesisProject } from '../../types/project';

export const ETER_COFFEE_DEMO: SyncThesisProject = {
  id: 'demo-eter-coffee',
  presetId: 'academic-id',
  metadata: {
    title: 'Eter Coffee: Analisis Strategik & Implementasi SWOT',
    subtitle: 'Studi lapangan PT Seduh Rasa Nusantara (Sleman, DIY) berbasis kerangka SWOT, Porter, dan ekspansi multi-gerai.',
    topic: 'Manajemen Strategik Coffee Shop UMKM Eter Coffee',
    course: 'Manajemen Strategik',
    institution: 'Universitas AMIKOM Yogyakarta',
    date: 'Desember 2026',
    brandLabel: 'eter.',
    authors: [
      { name: 'Nadia Kusuma', studentId: '25.11.0102', role: 'Profil Usaha & Produk' },
      { name: 'Raka Pratama', studentId: '25.11.0101', role: 'Analisis Internal & Keuangan' },
      { name: 'Bima Santoso', studentId: '25.11.0103', role: 'Analisis SWOT & Kuadran' },
      { name: 'Dina Rahmawati', studentId: '25.11.0104', role: 'Matriks Porter & Implementasi' },
      { name: 'Fajar Nugroho Al Hakim', studentId: '25.11.0105', role: 'Verifikasi Legalitas & NIB' },
    ],
  },
  theme: {
    themeId: 'espresso-terracotta',
    autoDetect: true,
    rhythm: 'alternating',
    fontHeading: 'Inter',
    fontBody: 'Inter',
    fontMono: 'JetBrains Mono',
    radiusOuter: 14,
  },
  sections: [
    {
      id: 'eter-bab-1',
      code: 'BAB I',
      title: 'Identitas PT Seduh Rasa Nusantara',
      body: 'PT Seduh Rasa Nusantara beroperasi di Jl. Kaliurang KM 12, Sardonoharjo, Ngaglik, Sleman 55581 dengan NIB 9120000123456 dan Sertifikat Standar 91200001234560003 (KBLI 56303). Unit usaha ini memposisikan diri pada segmen kopi susu harian terjangkau dengan harga mulai Rp19.000.',
      bullets: [
        'Pasokan biji kopi ditopang Space Roastery dan Tanjoe sekitar 200 kg per bulan.',
        'Jam puncak kunjungan dine-in terjadi setelah pukul 20.00 WIB oleh mahasiswa sekitar kampus.',
        'Target ekspansi jangka menengah mencakup 3 sampai 4 gerai baru per tahun menuju 20 gerai.',
      ],
    },
    {
      id: 'eter-bab-2',
      code: 'BAB II',
      title: 'Struktur Ekonomi Unit & Risiko Bahan Baku',
      body: 'Model bisnis Eter mengandalkan perputaran volume tinggi. Titik impas harian sangat sensitif terhadap penurunan volume pesanan daring maupun kenaikan harga susu segar akibat lonjakan permintaan program pemerintah (MBG).',
      table: {
        headers: ['Indikator Operasional', 'Kondisi Rugi', 'Target Profit Sehat'],
        rows: [
          ['Volume Penjualan Harian', '~100 cup / hari', '~500 cup / hari'],
          ['Harga Masuk Menu Utama', 'Rp19.000', 'Rp19.000 + add-on'],
          ['Kebutuhan Biji Kopi', 'Fluktuatif', '~200 kg / bulan (stabil)'],
          ['Diversifikasi Produk', 'Hanya minuman', 'Spin-off burnt cheesecake'],
        ],
      },
    },
    {
      id: 'eter-bab-3',
      code: 'BAB III',
      title: 'Rekomendasi Strategis & Pengendalian',
      body: 'Untuk menjaga margin bersih sambil memperluas cabang di wilayah Yogyakarta, Eter perlu mengunci kontrak pemasok susu alternatif, menyusun SOP tertulis untuk barista, dan memisahkan lini produksi burnt cheesecake agar tidak membebani bar utama.',
      bullets: [
        'Diversifikasi minimal 2 pemasok susu cadangan untuk meredam gejolak harga.',
        'Kodifikasi SOP seduh dan kebersihan gerai sebelum membuka cabang ke-5.',
        'Penguatan koridor Yogyakarta sebagai basis pasar sebelum ekspansi lintas kota.',
      ],
    },
  ],
  slides: [
    {
      id: 'eter-slide-1',
      index: 1,
      layout: 'cover',
      themeSurface: 'dark',
      actionTitle: 'Eter Coffee: Analisis Strategik & Implementasi SWOT',
      subtitle: 'Studi lapangan PT Seduh Rasa Nusantara (Sleman, DIY) mengacu pada kerangka SWOT, Porter, Ansoff, dan Pengendalian Strategis.',
      kicker: 'Manajemen Strategik',
      speakerNotes: 'Pembicara 1 memperkenalkan kelompok dan ruang lingkup wawancara lapangan bersama pemilik Eter Coffee, Pemilik Kedai.',
      morphAnchors: ['!!brand_wordmark', '!!accent_rail', '!!page_counter'],
    },
    {
      id: 'eter-slide-2',
      index: 2,
      layout: 'kpi-strip',
      themeSurface: 'light',
      actionTitle: 'Volume ~500 cup/hari menjadi penentu utama profitabilitas Eter',
      kicker: 'EKONOMI UNIT',
      metrics: [
        { label: 'Target Harian', value: '~500 cup', detail: 'Menutup biaya sewa dan operasional penuh' },
        { label: 'Batas Rugi', value: '100 cup', detail: 'Arus kas tertekan jika volume jatuh ke titik ini' },
        { label: 'Harga Masuk', value: 'Rp19 rb', detail: 'Posisi Cost Leadership untuk segmen mahasiswa' },
        { label: 'Pasokan Kopi', value: '200 kg/bln', detail: 'Didukung Space Roastery dan Tanjoe' },
      ],
      cards: [
        {
          title: 'Puncak Dine-In Malam',
          body: 'Kunjungan langsung memuncak selepas pukul 20.00 WIB, melengkapi pesanan daring pada jam kerja siang.',
        },
        {
          title: 'Legalitas Lengkap',
          body: 'Terdaftar sebagai PT Seduh Rasa Nusantara (NIB 9120000123456, KBLI 56303) sehingga siap untuk ekspansi multi-gerai.',
        },
      ],
      speakerNotes: 'Soroti perbedaan antara 100 cup/hari yang merugi dan 500 cup/hari sebagai target profit sehat.',
      morphAnchors: ['!!brand_wordmark', '!!accent_rail', '!!page_counter'],
    },
    {
      id: 'eter-slide-3',
      index: 3,
      layout: 'split-cards',
      themeSurface: 'dark',
      actionTitle: 'Tiga prioritas pengendalian sebelum ekspansi menuju 20 gerai',
      kicker: 'PETA JALAN EKSEKUSI',
      cards: [
        {
          title: '1. Diversifikasi Pemasok Susu',
          body: 'Mengamankan kontrak pemasok cadangan guna menahan lonjakan harga bahan baku akibat tekanan permintaan MBG.',
        },
        {
          title: '2. Kodifikasi SOP Operasional',
          body: 'Menyamakan takaran resep, kecepatan servis, dan standar higienitas untuk target pembukaan 3 sampai 4 gerai per tahun.',
        },
        {
          title: '3. Spin-Off Burnt Cheesecake',
          body: 'Memisahkan lini dessert agar menaikkan nilai transaksi rata-rata tanpa memperlambat antrean bar kopi.',
        },
        {
          title: '4. Dominasi Titik Yogyakarta',
          body: 'Mengunci pangsa pasar koridor kampus Yogyakarta terlebih dahulu sebelum masuk ke kota sekitar.',
        },
      ],
      speakerNotes: 'Tutup presentasi dengan 4 langkah konkret yang langsung dapat dieksekusi oleh manajemen Eter dalam 12 bulan ke depan.',
      morphAnchors: ['!!brand_wordmark', '!!accent_rail', '!!page_counter'],
    },
  ],
  references: [
    {
      id: 'ref-1',
      author: 'Wawancara Lapangan PT Seduh Rasa Nusantara',
      year: '2026',
      title: 'Transkrip Wawancara Pemilik Eter Coffee (Pemilik Kedai)',
      source: 'Sleman, Daerah Istimewa Yogyakarta',
    },
    {
      id: 'ref-2',
      author: 'David, F. R., & David, F. R.',
      year: '2020',
      title: 'Strategic Management: A Competitive Advantage Approach (17th ed.)',
      source: 'Pearson Education',
    },
  ],
  updatedAt: '2026-12-24T00:00:00.000Z',
};

export const CODING_LAB_BST_DEMO: SyncThesisProject = {
  id: 'demo-coding-lab-bst',
  presetId: 'coding-lab',
  metadata: {
    title: 'Implementasi Binary Search Tree (BST) untuk Pencarian Data Terurut',
    subtitle: 'Laporan Praktikum Struktur Data: Operasi Insert, Search, Traversal Inorder, dan Analisis Kompleksitas Big-O dalam C++.',
    topic: 'Praktikum Coding Struktur Data Binary Search Tree C++',
    course: 'Struktur Data',
    institution: 'Universitas AMIKOM Yogyakarta',
    date: 'Desember 2026',
    brandLabel: 'bst.cpp',
    authors: [
      { name: 'Raka Pratama', studentId: '25.11.0101', role: 'Implementasi & Benchmark' },
    ],
  },
  theme: {
    themeId: 'carbon-indigo',
    autoDetect: true,
    rhythm: 'dark',
    fontHeading: 'Inter',
    fontBody: 'Inter',
    fontMono: 'JetBrains Mono',
    radiusOuter: 12,
  },
  sections: [
    {
      id: 'bst-sec-1',
      code: '1.',
      title: 'Tujuan Praktikum & Spesifikasi Masalah',
      body: 'Praktikum ini bertujuan membangun struktur data Binary Search Tree (BST) menggunakan bahasa C++ untuk menyimpan kunci bilangan bulat, mencari nilai secara rekursif, dan menampilkan data terurut menaik lewat traversal inorder.',
      bullets: [
        'Input berupa deret bilangan bulat yang disisipkan secara berurutan ke dalam pohon.',
        'Output menampilkan hasil traversal inorder serta status pencarian kunci target.',
      ],
    },
    {
      id: 'bst-sec-2',
      code: '2.',
      title: 'Implementasi Kode Program (C++)',
      body: 'Setiap simpul menyimpan nilai key serta pointer ke anak kiri dan kanan. Nilai yang lebih kecil dari simpul saat ini ditempatkan di cabang kiri, sedangkan nilai lebih besar ditempatkan di cabang kanan.',
      codeBlocks: [
        {
          id: 'bst-code-1',
          filename: 'bst_search.cpp',
          language: 'cpp',
          code: `#include <iostream>
using namespace std;

struct Node {
  int key;
  Node* left;
  Node* right;
  Node(int val) : key(val), left(nullptr), right(nullptr) {}
};

Node* insertNode(Node* root, int key) {
  if (!root) return new Node(key);
  if (key < root->key) root->left = insertNode(root->left, key);
  else if (key > root->key) root->right = insertNode(root->right, key);
  return root;
}

bool searchNode(Node* root, int target) {
  if (!root) return false;
  if (root->key == target) return true;
  return target < root->key ? searchNode(root->left, target)
                            : searchNode(root->right, target);
}

void inorder(Node* root) {
  if (!root) return;
  inorder(root->left);
  cout << root->key << " ";
  inorder(root->right);
}`,
          sampleInput: 'Insert: [50, 30, 70, 20, 40, 60, 80] | Search: 40',
          sampleOutput: 'Inorder: 20 30 40 50 60 70 80 | Found: true',
          timeComplexity: 'O(log n) rata-rata, O(n) terburuk',
          spaceComplexity: 'O(h) stack rekursi',
        },
      ],
    },
    {
      id: 'bst-sec-3',
      code: '3.',
      title: 'Pengujian & Analisis Kompleksitas',
      body: 'Ketika data masukan seimbang, tinggi pohon h bernilai log2(n) sehingga operasi pencarian berjalan dalam waktu O(log n). Namun jika masukan sudah terurut penuh, BST membentuk rantai miring dengan kompleksitas O(n).',
      table: {
        headers: ['Operasi', 'Kasus Rata-Rata', 'Kasus Terburuk (Skewed)', 'Kompleksitas Ruang'],
        rows: [
          ['Insert', 'O(log n)', 'O(n)', 'O(h)'],
          ['Search', 'O(log n)', 'O(n)', 'O(h)'],
          ['Inorder Traversal', 'O(n)', 'O(n)', 'O(h)'],
        ],
      },
    },
  ],
  slides: [
    {
      id: 'bst-slide-1',
      index: 1,
      layout: 'cover',
      themeSurface: 'dark',
      actionTitle: 'Binary Search Tree (BST) untuk Pencarian Data Terurut',
      subtitle: 'Laporan & Demo Praktikum Struktur Data: Implementasi C++, Traversal Inorder, dan Analisis Big-O.',
      kicker: 'Praktikum Struktur Data',
      speakerNotes: 'Perkenalkan tujuan praktikum BST dan alasan penggunaan pointer rekursif dalam C++.',
      morphAnchors: ['!!brand_wordmark', '!!accent_rail', '!!page_counter'],
    },
    {
      id: 'bst-slide-2',
      index: 2,
      layout: 'code-walkthrough',
      themeSurface: 'dark',
      actionTitle: 'Insert dan Search rekursif memangkas ruang pencarian tiap level',
      kicker: 'IMPLEMENTASI C++',
      codeSnippet: {
        id: 'bst-code-slide',
        filename: 'bst_search.cpp',
        language: 'cpp',
        code: `Node* insertNode(Node* root, int key) {
  if (!root) return new Node(key);
  if (key < root->key)
    root->left = insertNode(root->left, key);
  else if (key > root->key)
    root->right = insertNode(root->right, key);
  return root;
}

bool searchNode(Node* root, int target) {
  if (!root) return false;
  if (root->key == target) return true;
  return target < root->key
    ? searchNode(root->left, target)
    : searchNode(root->right, target);
}`,
        sampleInput: '[50, 30, 70, 20, 40, 60, 80], target = 40',
        sampleOutput: 'Inorder: 20 30 40 50 60 70 80 | Found: true',
        timeComplexity: 'O(log n) avg / O(n) worst',
        spaceComplexity: 'O(h)',
      },
      speakerNotes: 'Jelaskan bagaimana perbandingan key < root->key membelah cabang pencarian setiap langkah.',
      morphAnchors: ['!!brand_wordmark', '!!accent_rail', '!!page_counter'],
    },
    {
      id: 'bst-slide-3',
      index: 3,
      layout: 'kpi-strip',
      themeSurface: 'light',
      actionTitle: 'Keseimbangan pohon menentukan apakah performa bertahan di O(log n)',
      kicker: 'EVALUASI KOMPLEKSITAS',
      metrics: [
        { label: 'Avg Search', value: 'O(log n)', detail: 'Berlaku saat tinggi pohon seimbang' },
        { label: 'Worst Search', value: 'O(n)', detail: 'Terjadi jika data masuk sudah terurut' },
        { label: 'Inorder', value: 'O(n)', detail: 'Mengunjungi setiap simpul tepat satu kali' },
        { label: 'Memory Stack', value: 'O(h)', detail: 'Bergantung pada kedalaman rekursi' },
      ],
      cards: [
        {
          title: 'Temuan Utama',
          body: 'Traversal inorder selalu menghasilkan urutan menaik tanpa memerlukan algoritma pengurutan tambahan.',
        },
        {
          title: 'Pengembangan Lanjutan',
          body: 'Gunakan AVL Tree atau Red-Black Tree bila urutan data masukan berpotensi terurut dan memicu skewed tree.',
        },
      ],
      speakerNotes: 'Tutup dengan membandingkan BST standar melawan AVL Tree sebagai pengembangan lanjutan.',
      morphAnchors: ['!!brand_wordmark', '!!accent_rail', '!!page_counter'],
    },
  ],
  references: [
    {
      id: 'bst-ref-1',
      author: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
      year: '2022',
      title: 'Introduction to Algorithms (4th ed.)',
      source: 'MIT Press',
    },
  ],
  updatedAt: '2026-12-24T00:00:00.000Z',
};

export const DEMO_PROJECTS: SyncThesisProject[] = [
  ETER_COFFEE_DEMO,
  CODING_LAB_BST_DEMO,
];
