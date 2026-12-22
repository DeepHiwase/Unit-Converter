const UNIT_LABELS = {
  millimeter: "mm",
  centimeter: "cm",
  meter: "m",
  kilometer: "km",
  inch: "in",
  foot: "ft",
  yard: "yd",
  mile: "mi",
  milligram: "mg",
  gram: "g",
  kilogram: "kg",
  ounce: "oz",
  pound: "lb",
  celsius: "°C",
  fahrenheit: "°F",
  kelvin: "K",
};

const form = document.getElementById("converter-form");
const resultBox = document.getElementById("result-box");
const resultText = document.getElementById("result-text");
const errorText = document.getElementById("error-text");
const resetBtn = document.getElementById("reset-btn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorText.textContent = "";

  const type = form.dataset.type;
  const value = document.getElementById("value").value;
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;

  try {
    const res = await fetch("/api/convert", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, value, from, to }),
    });
    const data = await res.json();
    if (!res.ok) {
      errorText.textContent = data.error || "Conversion failed.";
      return;
    }

    resultText.textContent = `${value} ${UNIT_LABELS[from]} = ${data.result} ${UNIT_LABELS[to]}`;
    form.style.display = "none";
    resultBox.classList.add("visible");
  } catch {
    errorText.textContent = "Could not reach conversion server.";
  }
});

resetBtn.addEventListener("click", () => {
  form.reset();
  form.style.display = "block";
  resultBox.classList.remove("visible");
  errorText.textContent = "";
});
