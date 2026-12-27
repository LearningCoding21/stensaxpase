export function avgorRunda(spelareVal, datorVal) {
  if (spelareVal === datorVal) {
    return "oavgjort";
  }

  const spelarenVinner =
    (spelareVal === "Sten" && datorVal === "Sax") ||
    (spelareVal === "Sax" && datorVal === "Påse") ||
    (spelareVal === "Påse" && datorVal === "Sten");

  return spelarenVinner ? "spelare" : "dator";
}

export function avgorMatch(spelarePoang, datorPoang, malPoang) {
  if (spelarePoang >= malPoang) {
    return "spelare";
  }

  if (datorPoang >= malPoang) {
    return "dator";
  }

  return "";
}
