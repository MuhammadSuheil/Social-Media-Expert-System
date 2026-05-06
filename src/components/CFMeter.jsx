// CFMeter.jsx — Clean confidence factor display, no emojis
import { useState } from 'react';

function ChevronIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2.5 5L7 9.5L11.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const STATUS = {
  success: { label: 'Keyakinan Tinggi',   fill: '#00BA7C' },
  warning: { label: 'Keyakinan Cukup',    fill: '#FFD400' },
  orange:  { label: 'Keyakinan Rendah',   fill: '#FF8C42' },
  danger:  { label: 'Perlu Ditinjau',     fill: '#F4212E' },
};

export default function CFMeter({ cfBreakdown, cfInterpretation }) {
  const [open, setOpen] = useState(false);
  const { cf2, cf3, cf4, cfSet1, cfFinal } = cfBreakdown;
  const pct   = Math.round(cfFinal * 100);
  const color = cfInterpretation.color;
  const info  = STATUS[color] || STATUS.success;

  const rows = [
    { label: 'CF Jenis Konten (Set 2)',      val: cf2 },
    { label: 'CF Platform (Set 3)',           val: cf3 },
    { label: 'CF Keputusan Evaluasi (Set 4)', val: cf4 },
    { label: 'CF Rule Akhir (Set 1)',         val: cfSet1 },
  ];

  return (
    <div className="result-section cf-section">
      <p className="section-label">Tingkat Keyakinan Sistem</p>

      <div className="cf-score-row">
        <span className="cf-score-num" style={{ color: info.fill }}>{pct}%</span>
        <span className={`cf-badge ${color === 'success' ? 'success' : color === 'danger' || color === 'orange' ? 'danger' : 'warning'}`}>
          {info.label}
        </span>
      </div>

      <div className="cf-track">
        <div
          className="cf-fill"
          style={{ width: `${pct}%`, background: info.fill }}
        />
      </div>

      <button
        type="button"
        className="cf-breakdown-toggle"
        onClick={() => setOpen(v => !v)}
      >
        <span>{open ? 'Sembunyikan rincian' : 'Lihat rincian CF'}</span>
        <span className={`cf-chevron${open ? ' open' : ''}`}>
          <ChevronIcon />
        </span>
      </button>

      {open && (
        <div className="cf-breakdown-panel">
          {rows.map(r => (
            <div key={r.label} className="cf-row">
              <span>{r.label}</span>
              <span className="cf-row-val">{r.val.toFixed(3)}</span>
            </div>
          ))}
          <div className="cf-row">
            <span>CF Final</span>
            <span className="cf-row-val" style={{ color: info.fill }}>
              {cfFinal.toFixed(3)} ({pct}%)
            </span>
          </div>
          <p className="cf-formula">Formula: CF_Final = avg(CF2, CF3, CF4) × CF1</p>
        </div>
      )}
    </div>
  );
}
