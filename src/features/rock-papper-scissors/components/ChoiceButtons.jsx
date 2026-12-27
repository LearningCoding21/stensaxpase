function ChoiceButtons({ valAlternativ, onValj }) {
  return (
    <>
      <p>Välj ett</p>

      {valAlternativ.map((val) => (
        <button key={val} type="button" onClick={() => onValj(val)}>
          {val}
        </button>
      ))}
    </>
  );
}

export default ChoiceButtons;
