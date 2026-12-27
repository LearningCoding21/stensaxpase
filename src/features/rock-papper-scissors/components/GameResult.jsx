function GameResult({ spelareVal, datorVal, resultat }) {
  return (
    <div>
      <p>Du valde: {spelareVal}</p>
      <p>Datorn valde: {datorVal}</p>
      <h2 aria-live="polite">{resultat}</h2>
    </div>
  );
}

export default GameResult;
