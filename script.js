const converterForm = document.getElementById("converterForm");
const amountInput = document.getElementById("amount");
const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const convertButton = document.getElementById("convertButton");
const result = document.getElementById("result");

converterForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  await convert();
});

async function convert() {
  const rawAmount = amountInput.value.trim();
  const amount = Number(rawAmount);
  const from = fromSelect.value;
  const to = toSelect.value;

  if (!rawAmount || !Number.isFinite(amount) || amount <= 0) {
    result.textContent = "Enter an amount greater than zero.";
    amountInput.focus();
    return;
  }

  if (from === to) {
    result.textContent = `${amount.toFixed(2)} ${from} = ${amount.toFixed(2)} ${to}`;
    return;
  }

  convertButton.disabled = true;
  result.textContent = "Loading the latest available reference rate…";

  try {
    const url = new URL("https://api.frankfurter.dev/v1/latest");
    url.searchParams.set("base", from);
    url.searchParams.set("symbols", to);
    const response = await fetch(url);
    if (!response.ok) throw new Error("Rate request failed");

    const data = await response.json();
    const rate = data?.rates?.[to];
    if (!Number.isFinite(rate) || rate <= 0) throw new Error("Rate missing");

    const converted = amount * rate;
    result.textContent = `${amount.toFixed(2)} ${from} = ${converted.toFixed(2)} ${to} (rate date: ${data.date})`;
  } catch {
    result.textContent = "Could not load a reference rate. Check your connection and try again.";
  } finally {
    convertButton.disabled = false;
  }
}
