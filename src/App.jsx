import ScoreBoard from "./features/rock-papper-scissors/components/ScoreBoard";
import ChoiceButtons from "./features/rock-papper-scissors/components/ChoiceButtons";
import GameResult from "./features/rock-papper-scissors/components/GameResult";
import ResetButton from "./features/rock-papper-scissors/components/ResetButton";
import { useRockPaperScissors } from "./features/rock-papper-scissors/useRockPaperScissors";
import "./App.css";

function App() {
  const {
    matchVinnare,
    malPoang,
    valAlternativ,
    spelareVal,
    datorVal,
    resultat,
    spelarePoang,
    datorPoang,
    spela,
    nollstallSpel,
  } = useRockPaperScissors();

  return (
    <main className="game">
      <h1 className="game__title">Sten, Sax, Påse</h1>
      {/* Skickar poängen som props till ScoreBoard, som ansvarar för att visa dem. */}
      <ScoreBoard
        spelarePoang={spelarePoang}
        datorPoang={datorPoang}
        malPoang={malPoang}
      />

      {/* Skickar alternativen och klickhanteraren till ChoiceButtons, som visar knapparna. */}
      <ChoiceButtons
        valAlternativ={valAlternativ}
        onValj={spela}
        disabled={Boolean(matchVinnare)}
      />

      {/* Skickar spelarens val, datorns val och rundans resultat till GameResult. */}
      <GameResult
        spelareVal={spelareVal}
        datorVal={datorVal}
        resultat={resultat}
        matchVinnare={matchVinnare}
      />

      {/* Skickar nollställningsfunktionen till ResetButton via prop:en onNollstall. */}
      <ResetButton onNollstall={nollstallSpel} disabled={!matchVinnare} />
    </main>
  );
}

export default App;
