function GameResult({ spelareVal, datorVal, resultat, matchVinnare }) {
  return (
    <div className="game-result">
      <div className="game-result__choices">
        <p>Du valde: {spelareVal}</p>
        <p>Datorn valde: {datorVal}</p>
      </div>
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
