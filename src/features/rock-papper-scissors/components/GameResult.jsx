function GameResult({ spelareVal, datorVal, resultat, matchVinnare }) {
  return (
    <div>
      <p>Du valde: {spelareVal}</p>
      <p>Datorn valde: {datorVal}</p>
      <h2 aria-live="polite">{resultat}</h2>
      {matchVinnare && (
        <p aria-live="polite">
          {matchVinnare === "spelare"
            ? "Du vann matchen!"
            : "Datorn vann matchen!"}
        </p>
      )}
    </div>
  );
}

export default GameResult;
