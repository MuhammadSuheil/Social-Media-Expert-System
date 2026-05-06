// ProgressBar.jsx — Story-style segmented progress (Instagram-inspired)
export default function ProgressBar({ current, total }) {
  const segments = Array.from({ length: total }, (_, i) => {
    if (i + 1 < current)  return 'done';
    if (i + 1 === current) return 'active';
    return 'pending';
  });

  return (
    <>
      <div className="story-bar">
        {segments.map((status, i) => (
          <div key={i} className={`story-seg ${status}`}>
            <div className="story-seg-fill" />
          </div>
        ))}
      </div>
      <div className="step-meta">
        <span>Pertanyaan {current} dari {total}</span>
        <span className="step-fraction">{current}/{total}</span>
      </div>
    </>
  );
}
