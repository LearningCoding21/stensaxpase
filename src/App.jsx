import ScoreBoard from "./features/rock-papper-scissors/components/ScoreBoard";
import ChoiceButtons from "./features/rock-papper-scissors/components/ChoiceButtons";
import GameResult from "./features/rock-papper-scissors/components/GameResult";
import ResetButton from "./features/rock-papper-scissors/components/ResetButton";
import { useRockPaperScissors } from "./features/rock-papper-scissors/useRockPaperScissors";

function App() {
  const {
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
    <>
      <div>
        <h1>Sten, Sax, Påse</h1>
        {/* Skickar poängen som props till ScoreBoard, som ansvarar för att visa dem. */}
        <ScoreBoard spelarePoang={spelarePoang} datorPoang={datorPoang} />

        {/* Skickar alternativen och klickhanteraren till ChoiceButtons, som visar knapparna. */}
        <ChoiceButtons valAlternativ={valAlternativ} onValj={spela} />

        {/* Skickar spelarens val, datorns val och rundans resultat till GameResult. */}
        <GameResult
          spelareVal={spelareVal}
          datorVal={datorVal}
          resultat={resultat}
        />

        {/* Skickar nollställningsfunktionen till ResetButton via prop:en onNollstall. */}
        <ResetButton onNollstall={nollstallSpel} />
      </div>
    </>
  );
}

export default App;
