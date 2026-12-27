function ScoreBoard({ spelarePoang, datorPoang, malPoang }) {
  return (
    <p>
      Poäng - Du: {spelarePoang} | Datorn: {datorPoang} | Mål: {malPoang}
    </p>
  );
}

export default ScoreBoard;
