// ─────────────────────────────────────────────────────────────────────────────
// QUESTIONS — Definisi semua 8 pertanyaan + metadata
// ─────────────────────────────────────────────────────────────────────────────

export const DEFAULT_FACT_CFS = {
  tujuanBrand:    0.9,
  faseBisnis:     0.85,
  intensitasPromo: 0.8,
  niche:          0.9,
  reach:          0.85,
  engagementRate: 0.8,
  retentionRate:  0.7,
  conversion:     0.75,
};

export const QUESTIONS = [

  // ── Q1: Tujuan Brand
  {
    id: 1,
    key: 'tujuanBrand',
    category: 'Strategi Brand',
    text: 'Apa tujuan utama brand kamu di media sosial saat ini?',
    helper: 'Pilih satu tujuan yang paling menggambarkan fokus kamu sekarang.',
    type: 'choice',
    options: [
      { value: 'Awareness',  label: 'Awareness',  desc: 'Ingin lebih banyak orang mengenal brand saya' },
      { value: 'Engagement', label: 'Engagement', desc: 'Ingin audiens aktif berinteraksi dengan konten saya' },
      { value: 'Conversion', label: 'Conversion', desc: 'Ingin mendorong penjualan atau tindakan nyata' },
    ],
    tooltip: {
      title: 'Cara memilih tujuan yang tepat',
      items: [
        '**Awareness**: Cocok jika kamu baru memulai atau sedang rebranding. Contoh: brand baru yang ingin dikenal.',
        '**Engagement**: Cocok jika kamu sudah punya audiens dan ingin membangun komunitas.',
        '**Conversion**: Cocok jika kamu sedang aktif jualan. Contoh: ingin meningkatkan klik link bio atau order DM.',
      ],
    },
  },

  // ── Q2: Fase Bisnis
  {
    id: 2,
    key: 'faseBisnis',
    category: 'Fase Bisnis',
    text: 'Di fase mana brand atau bisnis kamu saat ini?',
    helper: 'Pilih fase yang paling sesuai dengan kondisi bisnis kamu sekarang.',
    type: 'choice',
    options: [
      { value: 'Brand-Baru',  label: 'Brand Baru',  desc: 'Akun baru dibuat, belum banyak followers' },
      { value: 'Growth',      label: 'Growth',      desc: 'Sudah berjalan, sedang fokus menumbuhkan audiens' },
      { value: 'Promo-Aktif', label: 'Promo Aktif', desc: 'Sedang ada kampanye, diskon, atau event khusus' },
    ],
    tooltip: {
      title: 'Cek fase bisnismu',
      items: [
        '**Brand Baru**: Akun berusia kurang dari 6 bulan atau followers di bawah 1.000.',
        '**Growth**: Akun sudah stabil, followers terus bertambah, belum ada promo besar.',
        '**Promo Aktif**: Ada flash sale, launching produk, atau kolaborasi yang sedang berjalan.',
      ],
    },
  },

  // ── Q3: Intensitas Promo
  {
    id: 3,
    key: 'intensitasPromo',
    category: 'Intensitas Promo',
    text: 'Apakah saat ini kamu sedang aktif mempromosikan produk atau layanan di konten?',
    helper: 'Pilih kondisi yang paling sesuai dengan konten yang kamu buat sekarang.',
    type: 'choice',
    options: [
      { value: 'Ada',      label: 'Ada Promo',      desc: 'Konten saya bertujuan untuk menjual atau mempromosikan sesuatu' },
      { value: 'Tidak-Ada', label: 'Tidak Ada Promo', desc: 'Saya belum atau tidak sedang fokus promosi di konten' },
    ],
    tooltip: {
      title: 'Bedanya ada dan tidak ada promo',
      items: [
        '**Ada**: Kamu posting tentang produk, harga, testimoni, atau ajakan beli.',
        '**Tidak Ada**: Konten lebih ke cerita, edukasi, atau hiburan tanpa ajakan beli langsung.',
      ],
    },
  },

  // ── Q4: Niche
  {
    id: 4,
    key: 'niche',
    category: 'Niche Konten',
    text: 'Ke kategori mana konten brand kamu paling cocok?',
    helper: 'Pilih kategori yang paling menggambarkan jenis konten yang kamu buat.',
    type: 'choice',
    options: [
      { value: 'Hiburan',           label: 'Hiburan',               desc: 'Konten lucu, trending, viral, atau untuk menghibur' },
      { value: 'Bisnis-Profesional', label: 'Bisnis & Profesional',  desc: 'Konten industri, tips kerja, B2B, atau thought leadership' },
      { value: 'Lifestyle',          label: 'Lifestyle',             desc: 'Konten sehari-hari, fashion, kuliner, beauty, atau travel' },
    ],
    tooltip: {
      title: 'Kenali niche-mu',
      items: [
        '**Hiburan**: Akun meme, komedi, gaming, atau kreator konten viral.',
        '**Bisnis & Profesional**: Konsultan, agensi, atau profesional yang membangun kredibilitas.',
        '**Lifestyle**: UMKM fashion, kuliner, skincare, travel blogger, atau influencer personal.',
      ],
    },
  },

  // ── Q5: Reach
  {
    id: 5,
    key: 'reach',
    category: 'Metrik Reach',
    text: 'Bagaimana jangkauan konten kamu dalam 30 hari terakhir?',
    helper: 'Pilih kondisi yang paling menggambarkan seberapa banyak orang melihat kontenmu.',
    type: 'choice',
    options: [
      { value: 'Tinggi', label: 'Reach Tinggi', desc: 'Konten saya dilihat banyak orang — lebih dari 500 akun unik per postingan' },
      { value: 'Rendah', label: 'Reach Rendah', desc: 'Jangkauan masih terbatas — kurang dari 500 akun unik per postingan' },
    ],
    tooltip: {
      title: 'Cara cek Reach',
      items: [
        'Buka Instagram/TikTok, pilih postingan, lalu lihat bagian **Insights**.',
        'Cari angka **Reach** atau **Jangkauan** (bukan Impressions).',
        'Ambil rata-rata dari 5 hingga 10 postingan terakhir.',
        'Patokan: 500 akun unik atau lebih per postingan = Reach Tinggi.',
      ],
    },
  },

  // ── Q6: Engagement
  {
    id: 6,
    key: 'engagementRate',
    category: 'Metrik Engagement',
    text: 'Seberapa aktif audiens berinteraksi dengan konten kamu?',
    helper: 'Pilih kondisi yang paling menggambarkan tingkat interaksi audiens.',
    type: 'choice',
    options: [
      { value: 'Tinggi', label: 'Engagement Tinggi', desc: 'Banyak likes, komentar, share, atau save — engagement rate 3% atau lebih' },
      { value: 'Rendah', label: 'Engagement Rendah', desc: 'Interaksi masih sedikit — engagement rate di bawah 3%' },
    ],
    tooltip: {
      title: 'Cara hitung Engagement Rate',
      items: [
        'Rumus: (likes + komentar + share + save) dibagi Reach dikali 100%.',
        'Contoh: 150 interaksi dibagi 1.500 reach dikali 100% = 10% engagement rate.',
        'Atau lihat langsung di fitur **Insights** Instagram atau TikTok.',
        'Patokan: 1–3% normal, 3% atau lebih bagus (Engagement Tinggi).',
      ],
    },
  },

  // ── Q7: Retention
  {
    id: 7,
    key: 'retentionRate',
    category: 'Metrik Retention',
    text: 'Seberapa lama audiens menonton konten video kamu sampai selesai?',
    helper: 'Pilih kondisi yang paling menggambarkan seberapa jauh video kamu ditonton.',
    type: 'choice',
    options: [
      { value: 'Tinggi', label: 'Retention Tinggi', desc: 'Video sering ditonton hampir atau sampai selesai — watch-through 40% atau lebih' },
      { value: 'Rendah', label: 'Retention Rendah', desc: 'Audiens sering skip atau berhenti di tengah video — watch-through di bawah 40%' },
    ],
    tooltip: {
      title: 'Cara cek Retention Rate',
      items: [
        '**TikTok**: Video Analytics, cari Average Watch Time dibagi durasi video dikali 100%.',
        '**Instagram Reels**: Insights, cari Average Watch Time.',
        'Jika kamu tidak membuat konten video, pilih **Retention Tinggi** sebagai nilai default.',
        'Patokan: 25–35% normal untuk video pendek. 40% atau lebih berarti hook-mu kuat.',
      ],
    },
  },

  // ── Q8: Conversion
  {
    id: 8,
    key: 'conversion',
    category: 'Konversi',
    text: 'Apakah konten kamu menghasilkan tindakan nyata dari audiens?',
    helper: 'Konversi tidak harus berupa penjualan langsung — klik, DM, atau daftar juga termasuk.',
    type: 'choice',
    options: [
      { value: 'Ada',      label: 'Ada Konversi',      desc: 'Ada yang klik link, DM produk, melakukan pembelian, atau mendaftar' },
      { value: 'Tidak-Ada', label: 'Tidak Ada Konversi', desc: 'Belum ada tindakan nyata yang terukur' },
    ],
    tooltip: {
      title: 'Apa itu konversi?',
      items: [
        'Konversi tidak harus berupa penjualan langsung.',
        'Termasuk: klik link bio, pesan via DM, checkout, daftar newsletter, atau download file.',
        'Jika ada minimal 1 tindakan nyata per minggu, itu sudah dihitung konversi.',
        'Pantau lewat fitur Link in Bio atau integrasi analytics yang kamu gunakan.',
      ],
    },
  },
];
