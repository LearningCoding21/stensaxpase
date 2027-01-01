function ScoreBoard({ spelarePoang, datorPoang, malPoang }) {
  return (
    <section className="scoreboard" aria-label="Poängtavla">
      <p>
        <span>Du</span>
        <strong>{spelarePoang}</strong>
      </p>

      <p className="scoreboard__target">Mål: {malPoang}</p>

      <p>
        <span>Datorn</span>
        <strong>{datorPoang}</strong>
      </p>
    </section>
  );
}

export default ScoreBoard;
