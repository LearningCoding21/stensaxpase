import test from "node:test";
import assert from "node:assert/strict";
import { avgorRunda } from "./gameRules.js";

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
