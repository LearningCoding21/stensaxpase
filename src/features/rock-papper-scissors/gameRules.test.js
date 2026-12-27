import test from "node:test";
import assert from "node:assert/strict";
import { avgorRunda, avgorMatch } from "./gameRules.js";

test("spelaren vinner med sten mot sax", () => {
  assert.equal(avgorRunda("Sten", "Sax"), "spelare");
});

test("spelaren vinner med sax mot påse", () => {
  assert.equal(avgorRunda("Sax", "Påse"), "spelare");
});

test("spelaren vinner med påse mot sten", () => {
  assert.equal(avgorRunda("Påse", "Sten"), "spelare");
});

test("datorn vinner med sten mot sax", () => {
  assert.equal(avgorRunda("Sax", "Sten"), "dator");
});

test("lika val ger oavgjort", () => {
  assert.equal(avgorRunda("Påse", "Påse"), "oavgjort");
});

test("matchen pågår under målpoängen", () => {
  assert.equal(avgorMatch(4, 3, 5), "");
});

test("spelaren vinner när den når målpoängen", () => {
  assert.equal(avgorMatch(5, 3, 5), "spelare");
});

test("datorn vinner när den når målpoängen", () => {
  assert.equal(avgorMatch(3, 5, 5), "dator");
});
