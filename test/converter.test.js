import test from "node:test";
import assert from "node:assert/strict";
import { convert } from "../src/converter.js";

test("convert handles length units", () => {
  assert.ok(Math.abs(convert("length", 20, "foot", "centimeter") - 609.6) < 0.01);
  assert.equal(convert("length", 1, "kilometer", "meter"), 1000);
});

test("convert handles weight units", () => {
  assert.equal(convert("weight", 2, "kilogram", "gram"), 2000);
  assert.ok(Math.abs(convert("weight", 1, "pound", "ounce") - 16) < 0.01);
});

test("convert handles temperature units", () => {
  assert.equal(convert("temperature", 0, "celsius", "fahrenheit"), 32);
  assert.equal(convert("temperature", 100, "celsius", "kelvin"), 373.15);
  assert.equal(convert("temperature", 32, "fahrenheit", "celsius"), 0);
});

test("convert throws on invalid inputs", () => {
  assert.throws(() => convert("length", "abc", "meter", "foot"), /valid number/);
  assert.throws(() => convert("volume", 10, "liter", "gallon"), /Unsupported/);
});
