// ─────────────────────────────────────────────────────────────────────────────
// RULES — Semua rule set untuk backward reasoning
// ─────────────────────────────────────────────────────────────────────────────

// ═══════════════════════════════════════════════════════════════════════════
// SET 2: Jenis Konten (dari Tujuan Brand + Fase Bisnis + Intensitas Promo)
// ═══════════════════════════════════════════════════════════════════════════
export const rulesSet2 = [
  {
    id: 'S2R1',
    conditions: { tujuanBrand: 'Awareness', faseBisnis: 'Promo-Aktif', intensitasPromo: 'Ada' },
    result: { jenisKonten: 'Selling' },
    cf: 0.85,
  },
  {
    id: 'S2R2',
    conditions: { tujuanBrand: 'Awareness', faseBisnis: ['Brand-Baru', 'Growth'], intensitasPromo: 'Ada' },
    result: { jenisKonten: 'Edukasi' },
    cf: 0.75,
  },
  {
    id: 'S2R3',
    conditions: { tujuanBrand: 'Awareness', intensitasPromo: 'Tidak-Ada' },
    result: { jenisKonten: 'Edukasi' },
    cf: 0.90,
  },
  {
    id: 'S2R4',
    conditions: { tujuanBrand: 'Engagement', intensitasPromo: 'Tidak-Ada' },
    result: { jenisKonten: 'Hiburan' },
    cf: 0.85,
  },
  {
    id: 'S2R5',
    conditions: { tujuanBrand: ['Engagement', 'Conversion'], intensitasPromo: 'Ada' },
    result: { jenisKonten: 'Selling' },
    cf: 0.80,
  },
  {
    id: 'S2R6',
    conditions: { tujuanBrand: 'Conversion', faseBisnis: ['Brand-Baru', 'Growth'], intensitasPromo: 'Tidak-Ada' },
    result: { jenisKonten: 'Edukasi' },
    cf: 0.75,
  },
  {
    id: 'S2R7',
    conditions: { tujuanBrand: 'Conversion', faseBisnis: 'Promo-Aktif', intensitasPromo: 'Tidak-Ada' },
    result: { jenisKonten: 'Selling' },
    cf: 0.85,
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// SET 3: Platform (dari Niche + Jenis Konten)
// ═══════════════════════════════════════════════════════════════════════════
export const rulesSet3 = [
  {
    id: 'S3R1',
    conditions: { niche: 'Lifestyle' },
    result: { platform: 'Instagram' },
    cf: 0.90,
  },
  {
    id: 'S3R2',
    conditions: { niche: 'Bisnis-Profesional' },
    result: { platform: 'LinkedIn' },
    cf: 0.95,
  },
  {
    id: 'S3R3',
    conditions: { niche: 'Hiburan', jenisKonten: 'Selling' },
    result: { platform: 'Instagram' },
    cf: 0.80,
  },
  {
    id: 'S3R4',
    conditions: { niche: 'Hiburan', jenisKonten: ['Edukasi', 'Hiburan'] },
    result: { platform: 'TikTok' },
    cf: 0.85,
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// SET 4: Keputusan Evaluasi (dari Reach + Engagement + Retention + Conversion)
// Urutan: dari paling spesifik ke paling umum
// ═══════════════════════════════════════════════════════════════════════════
export const rulesSet4 = [
  {
    id: 'S4R1',
    conditions: { reach: 'Tinggi', engagement: 'Tinggi', retention: 'Tinggi', conversion: 'Ada' },
    result: { keputusanEvaluasi: 'Pertahankan' },
    cf: 0.95,
  },
  {
    id: 'S4R2',
    conditions: { reach: 'Rendah', engagement: 'Rendah', retention: 'Rendah', conversion: 'Tidak-Ada' },
    result: { keputusanEvaluasi: 'Ubah-Strategi' },
    cf: 0.90,
  },
  {
    id: 'S4R7',
    conditions: { reach: 'Tinggi', engagement: 'Tinggi', retention: 'Rendah' },
    result: { keputusanEvaluasi: 'Optimasi' },
    cf: 0.80,
  },
  {
    id: 'S4R8',
    conditions: { reach: 'Rendah', engagement: 'Rendah', retention: 'Tinggi' },
    result: { keputusanEvaluasi: 'Optimasi' },
    cf: 0.75,
  },
  {
    id: 'S4R3',
    conditions: { reach: 'Tinggi', engagement: 'Rendah' },
    result: { keputusanEvaluasi: 'Optimasi' },
    cf: 0.80,
  },
  {
    id: 'S4R4',
    conditions: { reach: 'Rendah', engagement: 'Tinggi' },
    result: { keputusanEvaluasi: 'Optimasi' },
    cf: 0.80,
  },
  {
    id: 'S4R5',
    conditions: { retention: 'Tinggi', conversion: 'Tidak-Ada' },
    result: { keputusanEvaluasi: 'Optimasi' },
    cf: 0.75,
  },
  {
    id: 'S4R6',
    conditions: { retention: 'Rendah', conversion: 'Ada' },
    result: { keputusanEvaluasi: 'Optimasi' },
    cf: 0.75,
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// SET 1: CF nilai per Keputusan Evaluasi
// ═══════════════════════════════════════════════════════════════════════════
export const cfSet1 = {
  Pertahankan: 0.90,
  Optimasi: 0.85,
  'Ubah-Strategi': 0.80,
};

/**
 * Buat label rekomendasi final
 */
export function getRekomendasi(jenisKonten, platform, keputusanEvaluasi) {
  const action = {
    Pertahankan: 'Lanjutkan',
    Optimasi: 'Optimasi',
    'Ubah-Strategi': jenisKonten === 'Hiburan' ? 'Ubah Konsep' : 'Ubah Format',
  };
  if (jenisKonten === 'Selling' && keputusanEvaluasi === 'Ubah-Strategi') {
    return `Ubah Strategi Selling ${platform}`;
  }
  return `${action[keputusanEvaluasi]} ${jenisKonten} ${platform}`;
}

// ═══════════════════════════════════════════════════════════════════════════
// REKOMENDASI DETAIL — Teks penjelasan untuk semua 27 kombinasi
// Kombinasi: 3 JenisKonten × 3 Platform × 3 KeputusanEvaluasi
// ═══════════════════════════════════════════════════════════════════════════
export const rekomendasiDetail = {
  // ── EDUKASI ──────────────────────────────────────────────────────────────
  'Lanjutkan Edukasi Instagram': {
    emoji: '📚',
    headline: 'Strategi kamu sudah tepat sasaran!',
    desc: 'Konten edukasi di Instagram kamu sedang performa bagus. Pertahankan frekuensi posting, konsistensi visual, dan kedalaman materi. Fokus pada carousel informatif dan caption yang detail.',
    tips: ['Post 4–5x seminggu', 'Gunakan carousel 5–10 slide', 'Caption informatif 150–300 kata', 'Hashtag niche 10–15 tag'],
  },
  'Optimasi Edukasi Instagram': {
    emoji: '🔧',
    headline: 'Ada ruang untuk ditingkatkan.',
    desc: 'Konten edukasi kamu di Instagram butuh sedikit penyesuaian. Perhatikan hook di slide pertama atau detik awal video. Pastikan visual konsisten dan CTA jelas di akhir konten.',
    tips: ['Perkuat hook di kalimat/slide pertama', 'A/B test waktu posting', 'Review hashtag yang digunakan', 'Tambahkan CTA yang lebih jelas'],
  },
  'Ubah Format Edukasi Instagram': {
    emoji: '🔄',
    headline: 'Saatnya mengubah format konten.',
    desc: 'Format edukasimu di Instagram belum efektif. Coba ganti dari text-based ke video Reels, atau dari carousel ke infografis singkat. Format yang berbeda bisa menarik lebih banyak reach.',
    tips: ['Coba Reels 30–60 detik', 'Buat infografis 1 slide yang padat', 'Kolaborasi dengan kreator lain', 'Jadwalkan posting di prime time (18–21)'],
  },
  'Lanjutkan Edukasi TikTok': {
    emoji: '📖',
    headline: 'Konten edukasimu di TikTok sedang on fire!',
    desc: 'Pertahankan ritme konten edukasi di TikTok. Algoritma TikTok menyukai konten yang konsisten dan informatif. Terus eksplorasi format "edukasi singkat" yang engaging.',
    tips: ['Video 30–60 detik lebih optimal', 'Gunakan teks overlay yang jelas', 'Trending sound + konten serius = viral', 'Balas komentar dengan video baru'],
  },
  'Optimasi Edukasi TikTok': {
    emoji: '⚙️',
    headline: 'Sesuaikan strategi TikTok-mu.',
    desc: 'Konten edukasi di TikTok kamu perlu optimasi. Perhatikan 3 detik pertama video — itu penentu apakah penonton mau lanjut menonton. Eksperimen dengan format dan waktu posting.',
    tips: ['Hook kuat di 3 detik pertama', 'Gunakan caption singkat dan menarik', 'Posting di jam 19:00–22:00', 'Manfaatkan fitur stitch & duet'],
  },
  'Ubah Format Edukasi TikTok': {
    emoji: '🎬',
    headline: 'Coba format konten yang berbeda di TikTok.',
    desc: 'Format konten edukasimu di TikTok perlu dirombak. Pertimbangkan storytelling dalam format edukasi, atau coba seri konten multi-part untuk meningkatkan retention.',
    tips: ['Buat seri konten 3–5 episode', 'Coba format "POV edukasi"', 'Tambahkan challenge atau pertanyaan', 'Kolaborasi dengan expert di niche-mu'],
  },
  'Lanjutkan Edukasi LinkedIn': {
    emoji: '🎓',
    headline: 'Konten profesionalmu sangat efektif!',
    desc: 'Konten edukasi di LinkedIn kamu sudah on track. LinkedIn sangat menghargai konten yang mendalam dan berbasis pengalaman nyata. Terus konsisten dan bangun thought leadership.',
    tips: ['Post 3–4x seminggu', 'Tulis artikel panjang (800+ kata)', 'Bagikan insight dari pengalaman nyata', 'Gunakan data dan statistik'],
  },
  'Optimasi Edukasi LinkedIn': {
    emoji: '📊',
    headline: 'Optimalkan jangkauan konten LinkedIn-mu.',
    desc: 'Konten edukasimu di LinkedIn membutuhkan optimasi. Pastikan hook di baris pertama cukup kuat untuk menarik klik "see more". Engagement di LinkedIn sangat bergantung pada komentar bermakna.',
    tips: ['Mulai dengan pertanyaan atau fakta mengejutkan', 'Ajak koneksi untuk berdiskusi di komentar', 'Tag profesional relevan dengan bijak', 'Gunakan format bullet points'],
  },
  'Ubah Format Edukasi LinkedIn': {
    emoji: '💼',
    headline: 'Ubah pendekatan kontenmu di LinkedIn.',
    desc: 'Format konten edukasi kamu di LinkedIn perlu disegarkan. Coba dari text post ke carousel dokumen, atau dari artikel ke carousel carousel yang lebih visual dan mudah dicerna.',
    tips: ['Buat carousel PDF yang informatif', 'Gunakan template visual yang konsisten', 'Buat poll untuk meningkatkan engagement', 'Posting di Selasa–Kamis pagi'],
  },

  // ── HIBURAN ──────────────────────────────────────────────────────────────
  'Lanjutkan Hiburan Instagram': {
    emoji: '🎉',
    headline: 'Konten hiburanmu di Instagram sangat engaging!',
    desc: 'Pertahankan momentum! Konten hiburan kamu di Instagram berhasil menarik dan mempertahankan audiens. Terus eksplorasi tren dan format yang sudah terbukti berhasil.',
    tips: ['Pantau tren Reels setiap minggu', 'Repurpose konten terbaik', 'Interaksi aktif di Story', 'Gunakan kolaborasi untuk jangkauan lebih'],
  },
  'Optimasi Hiburan Instagram': {
    emoji: '🎭',
    headline: 'Tingkatkan daya tarik konten hiburanmu.',
    desc: 'Konten hiburan di Instagram kamu sudah ada, tapi masih bisa ditingkatkan. Fokus pada hooks visual yang lebih kuat dan pastikan konten memicu emosi yang tepat di 2–3 detik pertama.',
    tips: ['Pelajari tren audio yang sedang viral', 'Investasi pada kualitas visual', 'Tambahkan subtitle untuk aksesibilitas', 'Eksperimen dengan format Collab post'],
  },
  'Ubah Konsep Hiburan Instagram': {
    emoji: '✨',
    headline: 'Waktunya reinvention konten Instagram-mu.',
    desc: 'Konsep hiburan kamu di Instagram perlu dirombak total. Lakukan audit konten, identifikasi mana yang paling disukai audiens, dan bangun konsep baru yang lebih segar dan konsisten.',
    tips: ['Audit 30 konten terbaikmu', 'Survey audiens lewat Story', 'Tentukan 1 persona audiens utama', 'Buat content calendar baru 30 hari'],
  },
  'Lanjutkan Hiburan TikTok': {
    emoji: '🔥',
    headline: 'Performa TikTok kamu luar biasa!',
    desc: 'Konten hiburanmu di TikTok sedang dalam kondisi terbaik. Ini adalah kombinasi ideal — niche hiburan di platform yang paling mendukung konten viral. Terus konsisten dan jaga kualitas.',
    tips: ['Posting minimal 1x per hari', 'Follow tren sounds terbaru', 'Balas komentar untuk boost engagement', 'Live TikTok 2x seminggu'],
  },
  'Optimasi Hiburan TikTok': {
    emoji: '🎵',
    headline: 'Ada celah untuk grow lebih cepat di TikTok.',
    desc: 'Konten hiburanmu di TikTok potensial tapi belum maksimal. Fokus pada konsistensi posting dan eksperimen dengan berbagai sound dan format untuk menemukan formula terbaikmu.',
    tips: ['Coba posting di waktu berbeda', 'Gunakan trending hashtag + niche hashtag', 'Buat seri konten yang ditunggu-tunggu', 'Analisis video dengan views tertinggi'],
  },
  'Ubah Konsep Hiburan TikTok': {
    emoji: '🔮',
    headline: 'Ubah arah konten TikTok-mu sekarang.',
    desc: 'Konsep hiburan kamu di TikTok perlu perubahan signifikan. TikTok sangat responsif terhadap konten yang relevan dengan tren. Mulai dari "reset" dan coba konsep yang benar-benar baru.',
    tips: ['Research 10 kreator top di niche-mu', 'Buat 5 video percobaan dengan format berbeda', 'Fokus pada 1 konsep selama 2 minggu', 'Aktif di komunitas FYP yang relevan'],
  },
  'Lanjutkan Hiburan LinkedIn': {
    emoji: '😄',
    headline: 'Konten hiburan profesionalmu berhasil!',
    desc: 'Konten hiburan yang tetap profesional di LinkedIn sangat efektif. Humor dan konten relatable tentang dunia kerja bisa sangat viral di platform ini. Pertahankan tone yang konsisten.',
    tips: ['Bagikan cerita relatable tentang pekerjaan', 'Gunakan humor yang profesional', 'Post di Senin pagi (mood kerja)', 'Meme profesional dengan insight bisnis'],
  },
  'Optimasi Hiburan LinkedIn': {
    emoji: '🤝',
    headline: 'Sesuaikan tone konten LinkedIn-mu.',
    desc: 'Konten hiburan di LinkedIn kamu belum sepenuhnya resonan. Pastikan konten tetap relevan dengan konteks profesional. LinkedIn butuh keseimbangan antara entertaining dan insightful.',
    tips: ['Tambahkan pelajaran di balik hiburan', 'Cerita personal yang relate ke karir', 'Gunakan format "behind the scenes"', 'Ajukan pertanyaan di akhir konten'],
  },
  'Ubah Konsep Hiburan LinkedIn': {
    emoji: '🎯',
    headline: 'Ubah pendekatan konten hiburanmu di LinkedIn.',
    desc: 'Konsep hiburan kamu di LinkedIn kurang efektif. LinkedIn lebih baik digunakan untuk konten yang mengombinasikan hiburan dengan nilai profesional. Pertimbangkan pivot ke edukasi yang entertaining.',
    tips: ['Pivot ke "edutainment" profesional', 'Bagikan kisah sukses yang inspiring', 'Gunakan data dengan cara yang fun', 'Posting case study dalam format cerita'],
  },

  // ── SELLING ──────────────────────────────────────────────────────────────
  'Lanjutkan Selling Instagram': {
    emoji: '🛒',
    headline: 'Strategi selling Instagram-mu sedang jalan!',
    desc: 'Konten selling kamu di Instagram menghasilkan konversi yang baik. Pertahankan formula yang sudah berhasil — visual produk yang menarik, testimonial, dan CTA yang clear.',
    tips: ['Gunakan fitur Shopping Instagram', 'Post testimonial dan review 2x seminggu', 'Story countdown untuk promo', 'Highlight: Produk, Testimoni, FAQ'],
  },
  'Optimasi Selling Instagram': {
    emoji: '💰',
    headline: 'Tingkatkan performa konten selling-mu.',
    desc: 'Konten selling di Instagram kamu perlu optimasi. Perhatikan timing posting, kualitas foto produk, dan kejelasan informasi harga/cara pembelian. CTA yang kuat sangat krusial.',
    tips: ['Foto produk dengan pencahayaan natural', 'Tambahkan harga di caption/story', 'CTA yang spesifik: "Klik link di bio"', 'Gunakan scarcity: "Stok terbatas"'],
  },
  'Ubah Strategi Selling Instagram': {
    emoji: '🔀',
    headline: 'Strategi selling Instagram-mu perlu dirombak.',
    desc: 'Pendekatan selling kamu di Instagram tidak efektif. Mungkin terlalu hard-sell atau kurang membangun kepercayaan. Coba ubah ke pendekatan value-first sebelum selling.',
    tips: ['Terapkan rasio 80:20 (value:promo)', 'Bangun trust lewat behind-the-scenes', 'Gunakan social proof yang autentik', 'Tambahkan konten edukasi tentang produk'],
  },
  'Lanjutkan Selling TikTok': {
    emoji: '🎁',
    headline: 'TikTok Shop-mu sedang berjalan optimal!',
    desc: 'Konten selling di TikTok kamu sangat efektif. TikTok Commerce adalah peluang besar — pertahankan format yang autentik dan tunjukkan produk dalam konteks penggunaan nyata.',
    tips: ['Live selling 3–4x seminggu', 'Unboxing dan demo produk', 'Affiliate dengan kreator micro', 'Gunakan TikTok Ads untuk boost'],
  },
  'Optimasi Selling TikTok': {
    emoji: '📦',
    headline: 'Ada potensi lebih besar di TikTok selling.',
    desc: 'Konten selling TikTok kamu memiliki potensi tapi belum maksimal. Fokus pada storytelling produk yang lebih autentik dan manfaatkan fitur TikTok Shop untuk kemudahan transaksi.',
    tips: ['Buat konten "day in my life" dengan produk', 'Gunakan hooks yang problem-solving', 'Tambahkan ulasan/testimoni di video', 'Optimalkan deskripsi produk TikTok Shop'],
  },
  'Ubah Strategi Selling TikTok': {
    emoji: '🔁',
    headline: 'Ubah pendekatan selling di TikTok.',
    desc: 'Strategi selling kamu di TikTok perlu perombakan. TikTok lebih cocok untuk soft-selling dan storytelling produk, bukan hard-selling langsung. Bangun awareness dulu sebelum pushing sales.',
    tips: ['Fokus 2 minggu pada konten brand awareness', 'Tunjukkan masalah → solusi → produkmu', 'UGC (User Generated Content) lebih dipercaya', 'Gunakan kreator untuk review jujur'],
  },
  'Lanjutkan Selling LinkedIn': {
    emoji: '💼',
    headline: 'B2B selling strategy-mu di LinkedIn efektif!',
    desc: 'Pendekatan selling kamu di LinkedIn sudah tepat. LinkedIn adalah platform terbaik untuk B2B dan layanan profesional. Pertahankan pendekatan consultative selling yang ada.',
    tips: ['Bagikan case study klien sukses', 'Post konten thought leadership', 'Gunakan InMail untuk outreach', 'Webinar atau event LinkedIn Live'],
  },
  'Optimasi Selling LinkedIn': {
    emoji: '📈',
    headline: 'Optimalkan strategi selling LinkedIn-mu.',
    desc: 'Konten selling di LinkedIn kamu butuh penyesuaian. LinkedIn lebih responsif terhadap pendekatan consultative dan insight-driven daripada hard-selling langsung.',
    tips: ['Fokus pada pain point profesional', 'Gunakan data dan ROI dalam konten', 'Build relationship sebelum pitching', 'Posting kesuksesan klien dengan izin'],
  },
  'Ubah Strategi Selling LinkedIn': {
    emoji: '🔄',
    headline: 'Ubah pendekatan selling profesional-mu.',
    desc: 'Strategi selling kamu di LinkedIn tidak menghasilkan konversi yang diharapkan. Pivot ke content marketing yang lebih berfokus pada membangun kepercayaan dan kredibilitas terlebih dahulu.',
    tips: ['Bangun personal brand selama 30 hari', 'Bagikan pengetahuan industri secara gratis', 'Jalin koneksi strategis tanpa agenda', 'Gunakan LinkedIn Article untuk SEO'],
  },
};

/**
 * Fallback jika kunci tidak ditemukan di rekomendasiDetail
 */
export function getRekomendasiDetail(rekomendasiKey) {
  if (rekomendasiDetail[rekomendasiKey]) {
    return rekomendasiDetail[rekomendasiKey];
  }
  // Generik fallback
  return {
    emoji: '🎯',
    headline: 'Rekomendasi strategi siap!',
    desc: `Berdasarkan analisis sistem pakar, rekomendasi untuk kamu adalah: ${rekomendasiKey}. Terapkan secara konsisten selama minimal 30 hari untuk melihat hasilnya.`,
    tips: ['Konsisten dalam posting', 'Analisis metrik setiap minggu', 'A/B test format konten', 'Engage aktif dengan audiens'],
  };
}
