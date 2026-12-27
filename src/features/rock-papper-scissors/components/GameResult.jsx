function GameResult({ spelareVal, datorVal, resultat }) {
  return (
    <div>
      <p>Du valde: {spelareVal}</p>
      <p>Datorn valde: {datorVal}</p>
      <h2>{resultat}</h2>
    </div>
  );
}

export default GameResult;
