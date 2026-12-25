const el = id => document.getElementById(id);

// This is a browser-based educational simulation; it does not use a Python server.
let prices = [100];
for (let i = 1; i < 60; i++) {
  const last = prices[prices.length - 1];
  prices.push(Math.max(1, +(last + (Math.random() - 0.46) * 1.6).toFixed(2)));
}

function calculateMarket() {
  const previous = prices[prices.length - 1];
  prices.push(Math.max(1, +(previous + (Math.random() - 0.46) * 1.4).toFixed(2)));
  if (prices.length > 60) prices.shift();

  const sma5 = prices.slice(-5).reduce((a, b) => a + b, 0) / 5;
  const sma20 = prices.slice(-20).reduce((a, b) => a + b, 0) / 20;
  const changes = prices.slice(-15).slice(1).map((value, i) => value - prices.slice(-15)[i]);
  const gain = changes.reduce((sum, value) => sum + Math.max(value, 0), 0) / 14;
  const loss = changes.reduce((sum, value) => sum + Math.max(-value, 0), 0) / 14;
  const rsi = loss ? 100 - 100 / (1 + gain / loss) : (gain ? 100 : 50);
  const signal = sma5 > sma20 ? "UP" : sma5 < sma20 ? "DOWN" : "NEUTRAL";
  return {
    price: prices[prices.length - 1],
    change: +(((prices[prices.length - 1] - previous) / previous) * 100).toFixed(2),
    signal, sma5: +sma5.toFixed(2), sma20: +sma20.toFixed(2), rsi: +rsi.toFixed(2),
    reason: `SMA 5 is ${sma5 > sma20 ? "above" : sma5 < sma20 ? "below" : "equal to"} SMA 20.`,
    history: [...prices], updated: new Date().toISOString()
  };
}

function draw(values) {
  const min = Math.min(...values), max = Math.max(...values);
  const points = values.map((v, i) => `${10 + i * 780 / (values.length - 1)},${240 - (v - min) * 220 / (max - min || 1)}`).join(" ");
  el("chart").innerHTML = `<path d="M10 20H790 M10 75H790 M10 130H790 M10 185H790 M10 240H790" stroke="#25324a" fill="none"/><polyline points="${points}" stroke="#40e6bd" stroke-width="3" fill="none" stroke-linejoin="round"/>`;
}

function loadMarket() {
  el("refresh").disabled = true;
  try {
    const d = calculateMarket();
    el("price").textContent = d.price.toFixed(2);
    el("change").textContent = `${d.change}%`;
    el("change").className = d.change >= 0 ? "up" : "down";
    el("signal").textContent = d.signal;
    el("signal").className = d.signal === "UP" ? "up" : d.signal === "DOWN" ? "down" : "";
    for (const key of ["rsi", "sma5", "sma20", "reason"]) el(key).textContent = d[key];
    el("updated").textContent = "Updated: " + new Date(d.updated).toLocaleTimeString();
    draw(d.history);
  } catch (error) {
    el("reason").textContent = "Unable to update the simulated market.";
    console.error(error);
  } finally {
    el("refresh").disabled = false;
  }
}

el("refresh").addEventListener("click", loadMarket);
loadMarket();
