// QuestionCard.jsx — Clean editorial layout, no emojis
import OptionButton from './OptionButton';
import Tooltip from './Tooltip';

export default function QuestionCard({ question, value, onChange, error }) {
  return (
    <div className="question-area">
      {/* Category tag */}
      <span className="q-tag">{question.category}</span>

      {/* Question text */}
      <h1 className="q-text">{question.text}</h1>
      <p className="q-helper">{question.helper}</p>

      {/* Options */}
      <div className="options-list">
        {question.options.map((opt, i) => (
          <OptionButton
            key={opt.value}
            option={opt}
            index={i}
            selected={value === opt.value}
            onSelect={onChange}
          />
        ))}
      </div>

      {/* Error */}
      {error && <p className="input-error">{error}</p>}

      {/* Tooltip / Guide */}
      <Tooltip tooltip={question.tooltip} />
    </div>
  );
}
