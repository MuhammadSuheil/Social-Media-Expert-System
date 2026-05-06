// Tooltip.jsx — Clean accordion, no emojis
import { useState } from 'react';

// Chevron SVG icon
function ChevronIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2.5 5L7 9.5L11.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function Tooltip({ tooltip }) {
  const [open, setOpen] = useState(false);
  if (!tooltip) return null;

  return (
    <div className="tip-wrap">
      <button
        type="button"
        className="tip-toggle"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
      >
        <span>{open ? 'Sembunyikan panduan' : 'Cara mengetahui ini?'}</span>
        <span className={`tip-chevron${open ? ' open' : ''}`}>
          <ChevronIcon />
        </span>
      </button>

      {open && (
        <div className="tip-panel">
          <p className="tip-panel-title">{tooltip.title}</p>
          <ul className="tip-list">
            {tooltip.items.map((item, i) => (
              <li
                key={i}
                dangerouslySetInnerHTML={{
                  __html: item.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                }}
              />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
