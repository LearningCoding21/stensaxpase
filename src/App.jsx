import React, { useState } from "react";

function App() {
  const [spelareVal, setSpelareVal] = useState("");
  const [datorVal, setDatorVal] = useState("");
  // 1. Ny useState-hook för att spara texten om vem som vann
  const [resultat, setResultat] = useState("");

  const valAlternativ = ["Sten", "Sax", "Påse"];

  const hanteraKlick = (mittVal) => {
    setSpelareVal(mittVal);

    const slumpSiffra = Math.floor(Math.random() * 3);
    // 2. Vi sparar datorns val i en vanlig variabel först så vi kan jämföra den direkt
    const slumpatDatorVal = valAlternativ[slumpSiffra];
    setDatorVal(slumpatDatorVal);

    console.log("State-variabeln datorVal:", datorVal);
    console.log("Vanliga variabeln slumpatDatorVal:", slumpatDatorVal);

    // 3. Domaren: Jämför ditt val med datorns val
    if (mittVal === slumpatDatorVal) {
      setResultat("Oavgjort!");
    } else if (
      (mittVal === "Sten" && slumpatDatorVal === "Sax") ||
      (mittVal === "Sax" && slumpatDatorVal === "Påse") ||
      (mittVal === "Påse" && slumpatDatorVal === "Sten")
    ) {
      setResultat("Du vann!");
    } else {
      setResultat("Datorn vann!");
    }
  };

  return (
    <>
      <div>
        <h1>Sten, Sax, Påse</h1>
        <p>Välj ett</p>

        <button onClick={() => hanteraKlick("Sten")}>Sten</button>
        <button onClick={() => hanteraKlick("Sax")}>Sax</button>
        <button onClick={() => hanteraKlick("Påse")}>Påse</button>

        <p>Du valde: {spelareVal}</p>
        <p>Datorn valde: {datorVal}</p>
        {/* 4. Visar vinnaren som en rubrik */}
        <h2>{resultat}</h2>
      </div>
    </>
  );
}

export default App;
