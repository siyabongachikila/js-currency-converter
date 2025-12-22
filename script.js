async function convert() {
  const response = await fetch("https://api.exchangerate.host/latest");
  const data = await response.json();

  const amount = document.getElementById("amount").value;
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;

  const rate = data.rates[to] / data.rates[from];
  document.getElementById("result").innerText =
    (amount * rate).toFixed(2);
}
