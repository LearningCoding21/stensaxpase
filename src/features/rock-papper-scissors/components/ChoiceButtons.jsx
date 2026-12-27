function ChoiceButtons({ valAlternativ, onValj, disabled }) {
  return (
    <>
      <p>Välj ett</p>

      {valAlternativ.map((val) => (
        <button
          key={val}
          type="button"
          onClick={() => onValj(val)}
          disabled={disabled}
        >
          {val}
        </button>
      ))}
    </>
  );
}

export default ChoiceButtons;
