// ─────────────────────────────────────────────────────────────────────────────
// EXPERT SYSTEM ENGINE — Backward Reasoning + Certainty Factor
// ─────────────────────────────────────────────────────────────────────────────

import { rulesSet2, rulesSet3, rulesSet4, cfSet1, getRekomendasi, getRekomendasiDetail } from '../data/rules';

/**
 * Cek apakah kondisi rule cocok dengan fakta yang ada.
 * Mendukung array OR: { tujuanBrand: ['Awareness', 'Conversion'] }
 */
function matchCondition(rule, facts) {
  return Object.entries(rule.conditions).every(([key, val]) => {
    if (Array.isArray(val)) return val.includes(facts[key]);
    return facts[key] === val;
  });
}

/**
 * Jalankan satu set rules, return { ...result, cfRule, ruleId } atau null.
 */
function fireRules(rules, facts) {
  for (const rule of rules) {
    if (matchCondition(rule, facts)) {
      return { ...rule.result, cfRule: rule.cf, ruleId: rule.id };
    }
  }
  return null;
}

/**
 * Hitung CF gabungan: CF_combined = CF_rule × min(CF_fakta yang relevan)
 */
function combinedCF(cfRule, relevantFactCFs) {
  const validCFs = relevantFactCFs.filter((v) => typeof v === 'number' && !isNaN(v));
  if (validCFs.length === 0) return cfRule;
  const minFactCF = Math.min(...validCFs);
  return cfRule * minFactCF;
}

/**
 * Main backward reasoning engine.
 * @param {Object} userAnswers  - Jawaban mentah dari user
 * @param {Object} factCFs      - CF untuk setiap fakta dari user
 * @returns {Object}            - Hasil reasoning lengkap
 */
export function runExpertSystem(userAnswers, factCFs) {
  // ── Q5/Q6/Q7 sudah berupa 'Tinggi'/'Rendah' (pilihan langsung dari user) ──
  const facts = {
    tujuanBrand: userAnswers.tujuanBrand,
    faseBisnis: userAnswers.faseBisnis,
    intensitasPromo: userAnswers.intensitasPromo,
    niche: userAnswers.niche,
    reach: userAnswers.reach,              // 'Tinggi' | 'Rendah'
    engagement: userAnswers.engagementRate, // 'Tinggi' | 'Rendah'
    retention: userAnswers.retentionRate,   // 'Tinggi' | 'Rendah'
    conversion: userAnswers.conversion,
  };

  const trace = [];

  // ── STEP 1: Set 2 — Jenis Konten ────────────────────────────────────────
  const set2Result = fireRules(rulesSet2, facts);
  if (!set2Result) {
    return { error: 'Tidak ada rule yang cocok untuk Jenis Konten. Coba isi ulang jawaban.' };
  }

  const jenisKonten = set2Result.jenisKonten;
  const cf2 = combinedCF(set2Result.cfRule, [
    factCFs.tujuanBrand,
    factCFs.faseBisnis,
    factCFs.intensitasPromo,
  ]);
  trace.push({
    step: 'Set 2',
    label: 'Jenis Konten',
    rule: set2Result.ruleId,
    result: jenisKonten,
    cf: cf2,
    fired: true,
  });

  // ── STEP 2: Set 3 — Platform ────────────────────────────────────────────
  const factsWithJenis = { ...facts, jenisKonten };
  const set3Result = fireRules(rulesSet3, factsWithJenis);
  if (!set3Result) {
    return { error: 'Tidak ada rule yang cocok untuk Platform. Coba isi ulang jawaban.' };
  }

  const platform = set3Result.platform;
  const cf3 = combinedCF(set3Result.cfRule, [factCFs.niche]);
  trace.push({
    step: 'Set 3',
    label: 'Platform',
    rule: set3Result.ruleId,
    result: platform,
    cf: cf3,
    fired: true,
  });

  // ── STEP 3: Set 4 — Keputusan Evaluasi ──────────────────────────────────
  const set4Result = fireRules(rulesSet4, facts);
  if (!set4Result) {
    return { error: 'Tidak ada rule yang cocok untuk Keputusan Evaluasi. Coba isi ulang jawaban.' };
  }

  const keputusanEvaluasi = set4Result.keputusanEvaluasi;
  const cf4 = combinedCF(set4Result.cfRule, [
    factCFs.reach,
    factCFs.engagementRate,
    factCFs.retentionRate,
    factCFs.conversion,
  ]);
  trace.push({
    step: 'Set 4',
    label: 'Keputusan Evaluasi',
    rule: set4Result.ruleId,
    result: keputusanEvaluasi,
    cf: cf4,
    fired: true,
  });

  // ── STEP 4: Set 1 — Rekomendasi Strategi ────────────────────────────────
  const cfSet1Value = cfSet1[keputusanEvaluasi];
  const rekomendasi = getRekomendasi(jenisKonten, platform, keputusanEvaluasi);
  const cfFinal = ((cf2 + cf3 + cf4) / 3) * cfSet1Value;

  trace.push({
    step: 'Set 1',
    label: 'Rekomendasi Akhir',
    rule: 'S1',
    result: rekomendasi,
    cf: cfFinal,
    fired: true,
  });

  // ── CF Interpretation ────────────────────────────────────────────────────
  let cfInterpretation;
  if (cfFinal >= 0.8) cfInterpretation = { label: 'Keyakinan Tinggi', color: 'success', icon: '✅' };
  else if (cfFinal >= 0.6) cfInterpretation = { label: 'Keyakinan Cukup', color: 'warning', icon: '🟡' };
  else if (cfFinal >= 0.5) cfInterpretation = { label: 'Keyakinan Rendah', color: 'orange', icon: '🟠' };
  else cfInterpretation = { label: 'Perlu Ditinjau Ulang', color: 'danger', icon: '⚠️' };

  return {
    facts,
    jenisKonten,
    platform,
    keputusanEvaluasi,
    rekomendasi,
    rekomendasiDetail: getRekomendasiDetail(rekomendasi),
    cfBreakdown: {
      cf2,
      cf3,
      cf4,
      cfSet1: cfSet1Value,
      cfFinal,
    },
    cfInterpretation,
    trace,
    isLowConfidence: cfFinal < 0.5,
  };
}
