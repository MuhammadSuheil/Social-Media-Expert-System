// ─────────────────────────────────────────────────────────────────────────────
// THRESHOLDS — Konversi nilai numerik ke kategori Tinggi/Rendah
// ─────────────────────────────────────────────────────────────────────────────

export const THRESHOLDS = {
  reach: {
    high: 500,
    unit: 'akun unik',
    label: 'Reach',
    description: 'Jumlah akun unik yang melihat postinganmu',
  },
  engagementRate: {
    high: 3.0,
    unit: '%',
    label: 'Engagement Rate',
    description: 'Persentase audiens yang berinteraksi dengan kontenmu',
  },
  retentionRate: {
    high: 40.0,
    unit: '%',
    label: 'Retention Rate (Watch-Through)',
    description: 'Persentase video yang ditonton pengguna hingga selesai',
  },
};

/**
 * Kategorisasi metrik numerik ke 'Tinggi' atau 'Rendah'
 * @param {string} key - Kunci metrik (reach | engagementRate | retentionRate)
 * @param {number} value - Nilai numerik dari user
 * @returns {'Tinggi' | 'Rendah' | null}
 */
export function categorizeMetric(key, value) {
  const threshold = THRESHOLDS[key];
  if (!threshold) return null;
  return parseFloat(value) >= threshold.high ? 'Tinggi' : 'Rendah';
}
