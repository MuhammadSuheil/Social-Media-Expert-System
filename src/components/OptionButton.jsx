// OptionButton.jsx — Radio-style card, no emojis, letter index
const LETTERS = ['A', 'B', 'C', 'D'];

export default function OptionButton({ option, index, selected, onSelect }) {
  return (
    <button
      type="button"
      id={`opt-${option.value}`}
      className={`opt-btn${selected ? ' selected' : ''}`}
      onClick={() => onSelect(option.value)}
    >
      <span className="opt-idx">{LETTERS[index] ?? index + 1}</span>

      <span className="opt-content">
        <span className="opt-label">{option.label}</span>
        <span className="opt-desc">{option.desc}</span>
      </span>

      <span className="opt-radio">
        <span className="opt-radio-dot" />
      </span>
    </button>
  );
}
