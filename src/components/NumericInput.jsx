// NumericInput.jsx
import { THRESHOLDS } from '../data/thresholds';

export default function NumericInput({ question, value, onChange, error }) {
  const threshold = THRESHOLDS[question.metricKey];

  return (
    <div className="numeric-wrap">
      <div className="numeric-field-row">
        <input
          id={`input-${question.key}`}
          type="number"
          className="numeric-input"
          placeholder={question.placeholder}
          value={value}
          min={question.min ?? 0}
          max={question.max ?? undefined}
          step={question.unit === '%' ? '0.1' : '1'}
          onChange={e => onChange(e.target.value)}
        />
        <span className="numeric-unit">{question.unit}</span>
      </div>

      {error && (
        <p className="input-error">⚠️ {error}</p>
      )}

      {threshold && (
        <div className="numeric-threshold">
          <span className="threshold-item">
            <span className="threshold-dot high" />
            <span>Tinggi: ≥ {threshold.high} {threshold.unit}</span>
          </span>
          <span className="threshold-item">
            <span className="threshold-dot low" />
            <span>Rendah: &lt; {threshold.high} {threshold.unit}</span>
          </span>
        </div>
      )}
    </div>
  );
}
