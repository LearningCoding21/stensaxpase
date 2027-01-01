function ChoiceButtons({ valAlternativ, onValj, disabled }) {
  return (
    <div className="choice-panel">
      <p>Välj ett</p>

      <div className="choice-panel__buttons">
        {valAlternativ.map((val) => (
          <button
            className="choice-button"
            key={val}
            type="button"
            onClick={() => onValj(val)}
            disabled={disabled}
          >
            {val}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ChoiceButtons;
