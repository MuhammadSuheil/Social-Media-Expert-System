// ResultCard.jsx — Analytics-style result, no emojis
import { useState } from 'react';
import CFMeter from './CFMeter';

function ChevronIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2.5 5L7 9.5L11.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function ResultCard({ result, onReset }) {
  const [traceOpen, setTraceOpen]   = useState(false);
  const [warnIgnored, setWarnIgnored] = useState(false);

  const {
    rekomendasi, rekomendasiDetail: detail,
    jenisKonten, platform, keputusanEvaluasi,
    cfBreakdown, cfInterpretation, trace, isLowConfidence
  } = result;

  const evalLabel = keputusanEvaluasi.replace(/-/g, ' ');

  return (
    <div className="result-view">

      {/* Hero */}
      <div className="result-hero">
        <p className="result-eyebrow">Hasil Konsultasi</p>
        <h1 className="result-title">{rekomendasi}</h1>
        <p className="result-subtitle">{detail.headline}</p>
      </div>

      {/* Metrics row */}
      <div className="result-metrics">
        <div className="r-metric">
          <p className="r-metric-label">Jenis Konten</p>
          <p className="r-metric-value">{jenisKonten}</p>
        </div>
        <div className="r-metric">
          <p className="r-metric-label">Platform</p>
          <p className="r-metric-value">{platform}</p>
        </div>
        <div className="r-metric">
          <p className="r-metric-label">Evaluasi</p>
          <p className="r-metric-value">{evalLabel}</p>
        </div>
      </div>

      {/* Body sections */}
      <div className="result-body">

        {/* Description */}
        <div className="result-section">
          <p className="section-label">Analisis</p>
          <p className="result-desc">{detail.desc}</p>
        </div>

        {/* Tips */}
        <div className="result-section">
          <p className="section-label">Tips Implementasi</p>
          <ul className="tips-list">
            {detail.tips.map((tip, i) => (
              <li key={i} className="tip-row">
                <span className="tip-num">{i + 1}</span>
                <span className="tip-text">{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CF Meter */}
        <CFMeter cfBreakdown={cfBreakdown} cfInterpretation={cfInterpretation} />

        {/* Reasoning trace */}
        <div className="result-section">
          <button
            type="button"
            className="trace-toggle-btn"
            onClick={() => setTraceOpen(v => !v)}
          >
            <span>Jejak Reasoning Sistem</span>
            <span className={`cf-chevron${traceOpen ? ' open' : ''}`}>
              <ChevronIcon />
            </span>
          </button>

          {traceOpen && (
            <div className="trace-body">
              {trace.map((t, i) => (
                <div key={i} className="trace-item">
                  <span className="trace-badge">{t.step}</span>
                  <div className="trace-info">
                    <div className="trace-label">{t.label}</div>
                    <div className="trace-rule">Rule: {t.rule} · CF: {t.cf.toFixed(3)}</div>
                  </div>
                  <span className="trace-chip">{t.result}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Low confidence warning */}
        {isLowConfidence && !warnIgnored && (
          <div className="warning-card">
            <p className="warning-title">Keyakinan Sistem Rendah</p>
            <p className="warning-text">
              Kombinasi jawaban menghasilkan tingkat keyakinan di bawah 50%.
              Pertimbangkan untuk mengisi ulang dengan data yang lebih akurat.
            </p>
            <div className="warning-actions">
              <button
                className="btn btn-ghost"
                style={{ fontSize: 13, padding: '8px 16px' }}
                onClick={onReset}
              >
                Isi Ulang
              </button>
              <button
                className="btn btn-ghost"
                style={{ fontSize: 13, padding: '8px 16px' }}
                onClick={() => setWarnIgnored(true)}
              >
                Tetap Gunakan
              </button>
            </div>
          </div>
        )}

        {/* Reset */}
        <div className="result-section" style={{ borderBottom: 'none', paddingBottom: 32 }}>
          <button
            id="btn-konsultasi-ulang"
            className="btn btn-ghost btn-full"
            style={{ borderRadius: 'var(--r-pill)', padding: '14px 24px' }}
            onClick={onReset}
          >
            Konsultasi Ulang
          </button>
        </div>

      </div>
    </div>
  );
}
