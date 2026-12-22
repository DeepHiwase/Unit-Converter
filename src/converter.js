const LENGTH_TO_METERS = {
  millimeter: 0.001,
  centimeter: 0.01,
  meter: 1,
  kilometer: 1000,
  inch: 0.0254,
  foot: 0.3048,
  yard: 0.9144,
  mile: 1609.344,
};

const WEIGHT_TO_GRAMS = {
  milligram: 0.001,
  gram: 1,
  kilogram: 1000,
  ounce: 28.349523125,
  pound: 453.59237,
};

export function convertLength(value, from, to) {
  if (!(from in LENGTH_TO_METERS) || !(to in LENGTH_TO_METERS)) {
    throw new Error(`Unsupported length unit: ${from} or ${to}`);
  }
  const meters = value * LENGTH_TO_METERS[from];
  return meters / LENGTH_TO_METERS[to];
}

export function convertWeight(value, from, to) {
  if (!(from in WEIGHT_TO_GRAMS) || !(to in WEIGHT_TO_GRAMS)) {
    throw new Error(`Unsupported weight unit: ${from} or ${to}`);
  }
  const grams = value * WEIGHT_TO_GRAMS[from];
  return grams / WEIGHT_TO_GRAMS[to];
}

export function convertTemperature(value, from, to) {
  const valid = new Set(["celsius", "fahrenheit", "kelvin"]);
  if (!valid.has(from) || !valid.has(to)) {
    throw new Error(`Unsupported temperature unit: ${from} or ${to}`);
  }

  let celsius;
  if (from === "celsius") celsius = value;
  else if (from === "fahrenheit") celsius = ((value - 32) * 5) / 9;
  else celsius = value - 273.15;

  if (to === "celsius") return celsius;
  if (to === "fahrenheit") return (celsius * 9) / 5 + 32;
  return celsius + 273.15;
}

export function convert(type, value, from, to) {
  const num = Number(value);
  if (Number.isNaN(num)) {
    throw new Error("Value must be a valid number.");
  }

  if (type === "length") return convertLength(num, from, to);
  if (type === "weight") return convertWeight(num, from, to);
  if (type === "temperature") return convertTemperature(num, from, to);
  throw new Error(`Unsupported conversion type: ${type}`);
}
