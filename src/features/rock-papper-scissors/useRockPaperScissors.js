import { useState } from "react";
import { avgorRunda } from "./gameRules";

const valAlternativ = ["Sten", "Sax", "Påse"];
const malPoang = 5;

export function useRockPaperScissors() {
  const [spelareVal, setSpelareVal] = useState("");
  const [datorVal, setDatorVal] = useState("");
  const [resultat, setResultat] = useState("");
  const [spelarePoang, setSpelarePoang] = useState(0);
  const [datorPoang, setDatorPoang] = useState(0);

  const matchVinnare =
    spelarePoang >= malPoang
      ? "spelare"
      : datorPoang >= malPoang
        ? "dator"
        : "";

  const spela = (mittVal) => {
    if (matchVinnare) {
      return;
    }
    const slumpIndex = Math.floor(Math.random() * valAlternativ.length);
    const slumpatDatorVal = valAlternativ[slumpIndex];

    setSpelareVal(mittVal);
    setDatorVal(slumpatDatorVal);

    const vinnare = avgorRunda(mittVal, slumpatDatorVal);

    if (vinnare === "oavgjort") {
      setResultat("Oavgjort!");
    } else if (vinnare === "spelare") {
      setResultat("Du vann!");
      setSpelarePoang((prevPoang) => prevPoang + 1);
    } else {
      setResultat("Datorn vann!");
      setDatorPoang((prevPoang) => prevPoang + 1);
    }
  };

  const nollstallSpel = () => {
    setSpelareVal("");
    setDatorVal("");
    setResultat("");
    setSpelarePoang(0);
    setDatorPoang(0);
  };

  return {
    matchVinnare,
    valAlternativ,
    spelareVal,
    datorVal,
    resultat,
    spelarePoang,
    datorPoang,
    spela,
    nollstallSpel,
  };
}
