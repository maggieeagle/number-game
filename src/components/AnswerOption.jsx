export function AnswerOption({ label, state = "idle", disabled = false, onSelect }) {
  return (
    <button
      className="answer-option"
      data-state={state}
      disabled={disabled}
      type="button"
      onClick={onSelect}
    >
      {label}
    </button>
  );
}
