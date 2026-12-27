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
