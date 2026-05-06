# 📱 Sistem Pakar Strategi Konten Media Sosial

> Aplikasi web berbasis sistem pakar untuk memberikan rekomendasi strategi konten media sosial menggunakan metode **Backward Reasoning** dan **Certainty Factor (CF)**.

---

## 👥 Tim Pengembang

| Nama | NIM |
|------|-----|
| Romi Aprilian Mustafa | 09021282328052 |
| Muhammad Widad Alfalah | 09021282328056 |
| Dian Kharisma Ramadhan | 09021282328116 |
| Muhammad Suheil Ichma Putra | 09021382328142 |
| Saravina Zharfa Kelana Putri | 09021382328149 |

**Mata Kuliah**: Sistem Pakar  
**Dosen Pengampu**: Yunita, S.Si., M.Cs.  
**Program Studi**: Teknik Informatika — Fakultas Ilmu Komputer  
**Universitas Sriwijaya · 2026**

---

## 📋 Deskripsi Proyek

Aplikasi ini mengimplementasikan sistem pakar untuk membantu pengguna — terutama pelaku UMKM, content creator, dan social media manager — dalam menentukan **strategi konten media sosial** yang tepat berdasarkan kondisi brand dan performa akun mereka.

Sistem bekerja dengan menggabungkan:
- **Backward Reasoning** (chaining dari goal ke fakta)
- **Certainty Factor** untuk mengukur tingkat keyakinan rekomendasi
- **4 Set Keputusan**: Jenis Konten → Platform → Evaluasi → Rekomendasi Strategi

---

## 🏗️ Arsitektur Sistem

```
Goal: Rekomendasi Strategi (Set 1)
  ├── Set 2: Jenis Konten       ← Tujuan Brand + Fase Bisnis + Intensitas Promo
  ├── Set 3: Platform           ← Niche + Jenis Konten (dari Set 2)
  └── Set 4: Keputusan Evaluasi ← Reach + Engagement + Retention + Conversion
```

### Rule Summary

| Set | Input | Output | Jumlah Rule |
|-----|-------|--------|-------------|
| Set 2 | Tujuan Brand, Fase Bisnis, Intensitas Promo | Jenis Konten (Edukasi/Hiburan/Selling) | 7 rule (reduksi dari 18) |
| Set 3 | Niche, Jenis Konten | Platform (Instagram/TikTok/LinkedIn) | 4 rule (reduksi dari 9) |
| Set 4 | Reach, Engagement, Retention, Conversion | Keputusan Evaluasi | 8 rule (reduksi dari 16) |
| Set 1 | Jenis Konten + Platform + Evaluasi | Rekomendasi Strategi | 27 rule |

---

## 🛠️ Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | CSS Modules / Tailwind CSS |
| State Management | React useState/useReducer |
| Backend | ❌ Tidak ada (client-side only) |
| Font | DM Sans + Sora (Google Fonts) |
| Bahasa UI | Bahasa Indonesia |

---

## 📁 Struktur Proyek

```
sistem-pakar-konten/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── QuestionCard.jsx       # Card wrapper per pertanyaan
│   │   ├── ProgressBar.jsx        # Indikator step progress
│   │   ├── OptionButton.jsx       # Tombol pilihan jawaban (styled cards)
│   │   ├── NumericInput.jsx       # Input angka + threshold display
│   │   ├── ResultCard.jsx         # Tampilan hasil rekomendasi
│   │   ├── CFMeter.jsx            # Visualisasi confidence factor
│   │   └── Tooltip.jsx            # Tips/contoh kontekstual
│   ├── data/
│   │   ├── questions.js           # Definisi semua pertanyaan & metadata
│   │   ├── rules.js               # Semua rule set (Set 1–4) + mapping rekomendasi
│   │   └── thresholds.js          # Threshold konversi nilai numerik → Tinggi/Rendah
│   ├── engine/
│   │   └── expertSystem.js        # Core backward reasoning + CF calculator
│   ├── styles/
│   │   └── globals.css            # CSS variables, reset, global styles
│   ├── App.jsx                    # Root component + routing antar screen
│   └── main.jsx                   # Entry point
├── index.html
├── vite.config.js
├── package.json
├── PROMPT_SISTEM_PAKAR.md         # Spesifikasi teknis lengkap sistem
└── README.md
```

---

## 🚀 Cara Menjalankan

### Prasyarat

Pastikan sudah terinstall:
- [Node.js](https://nodejs.org/) versi **18.0.0** atau lebih baru
- npm (ikut bersama Node.js) atau [yarn](https://yarnpkg.com/)

Cek versi:
```bash
node --version   # harus >= 18.0.0
npm --version    # harus >= 8.0.0
```

---

### Instalasi

**1. Clone repository**
```bash
git clone https://github.com/[username]/sistem-pakar-konten.git
cd sistem-pakar-konten
```

**2. Install dependencies**
```bash
npm install
# atau
yarn install
```

**3. Jalankan development server**
```bash
npm run dev
# atau
yarn dev
```

**4. Buka di browser**
```
http://localhost:5173
```

---

### Build untuk Production

```bash
# Build
npm run build

# Preview hasil build
npm run preview
```

File hasil build tersimpan di folder `dist/`.

---

## 📦 Dependencies

### Runtime Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0"
}
```

### Development Dependencies

```json
{
  "@vitejs/plugin-react": "^4.0.0",
  "vite": "^5.0.0"
}
```

> **Catatan**: Tidak ada dependency backend. Seluruh logika sistem pakar (backward reasoning, certainty factor) berjalan sepenuhnya di sisi klien (browser).

---

## 🧠 Cara Kerja Sistem

### 1. Pengumpulan Fakta (8 Pertanyaan)

| # | Pertanyaan | Tipe Input | Fakta yang Dikumpulkan |
|---|-----------|------------|------------------------|
| 1 | Tujuan Brand | Pilihan 3 opsi | Awareness / Engagement / Conversion |
| 2 | Fase Bisnis | Pilihan 3 opsi | Brand-Baru / Growth / Promo-Aktif |
| 3 | Intensitas Promo | Pilihan 2 opsi | Ada / Tidak-Ada |
| 4 | Niche | Pilihan 3 opsi | Hiburan / Bisnis-Profesional / Lifestyle |
| 5 | Reach | Input angka | Dikategorikan: Tinggi (≥500) / Rendah (<500) |
| 6 | Engagement Rate | Input % | Dikategorikan: Tinggi (≥3%) / Rendah (<3%) |
| 7 | Retention Rate | Input % | Dikategorikan: Tinggi (≥40%) / Rendah (<40%) |
| 8 | Conversion | Pilihan 2 opsi | Ada / Tidak-Ada |

### 2. Threshold Metrik Numerik

| Metrik | Threshold "Tinggi" | Satuan | Cara Mendapatkan |
|--------|--------------------|--------|------------------|
| Reach | ≥ 500 | akun unik/post | Instagram/TikTok Insights |
| Engagement Rate | ≥ 3% | % | (interaksi ÷ reach) × 100 |
| Retention Rate | ≥ 40% | % | Average watch time ÷ durasi video |

### 3. Proses Backward Reasoning

```
1. [Goal] Rekomendasi Strategi
2. [Set 2] Tentukan Jenis Konten dari: Tujuan Brand + Fase Bisnis + Intensitas Promo
3. [Set 3] Tentukan Platform dari: Niche + Jenis Konten
4. [Set 4] Tentukan Keputusan Evaluasi dari: Reach + Engagement + Retention + Conversion
5. [Set 1] Gabungkan → Rekomendasi Strategi Final
```

### 4. Formula Certainty Factor

```
CF_Sub    = CF_Rule × min(CF_Fakta yang terlibat)
CF_Final  = average(CF_Set2, CF_Set3, CF_Set4) × CF_Set1
```

**Interpretasi CF:**

| CF | Status | Keterangan |
|----|--------|------------|
| ≥ 0.80 | ✅ Keyakinan Tinggi | Rekomendasi dapat diandalkan |
| 0.60–0.79 | 🟡 Keyakinan Cukup | Pertimbangkan dengan konteks tambahan |
| 0.50–0.59 | 🟠 Keyakinan Rendah | Disarankan review ulang jawaban |
| < 0.50 | ⚠️ Peringatan | Sistem menyarankan pengisian ulang |

---

## 🎨 Design System

```
Palet Warna (Social Media Dark Theme):
  Background Utama : #0A0A0A
  Background Card  : #16181C
  Aksen Utama      : #1D9BF0  (biru Twitter/X)
  Aksen Sekunder   : #E1306C  (pink Instagram)
  Sukses           : #00BA7C
  Warning          : #FFD700
  Teks Utama       : #E7E9EA
  Teks Sekunder    : #71767B
  Border           : #2F3336

Tipografi:
  Heading : Sora (Google Fonts)
  Body    : DM Sans (Google Fonts)
```

---

## 📖 Referensi

- Ardiansyah, R., & Wijaya, A. (2022). *Analisis Algoritma Media Sosial dan Dampaknya terhadap Reach Konten Organik*. Jurnal Sistem Informasi dan Teknologi Digital.
- Chaffey, D., & Ellis-Chadwick, F. (2019). *Digital Marketing: Strategy, Implementation and Practice*. Pearson UK.
- Kaplan, A. M., & Haenlein, M. (2020). *Users of the world, unite! The challenges and opportunities of Social Media*. Business Horizons.

---

## 📄 Lisensi

Proyek ini dibuat untuk keperluan akademik — Tugas Mata Kuliah Sistem Pakar, Program Studi Teknik Informatika, Universitas Sriwijaya 2026.
