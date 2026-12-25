const el = id => document.getElementById(id);
function draw(values) {
  const min = Math.min(...values), max = Math.max(...values);
  const points = values.map((v,i) => `${10+i*780/(values.length-1)},${240-(v-min)*220/(max-min || 1)}`).join(" ");
  el("chart").innerHTML = `<path d="M10 20H790 M10 75H790 M10 130H790 M10 185H790 M10 240H790" stroke="#25324a" fill="none"/><polyline points="${points}" stroke="#40e6bd" stroke-width="3" fill="none" stroke-linejoin="round"/>`;
}
async function loadMarket() {
  el("refresh").disabled = true;
  try {
    const response = await fetch("/api/predict");
    if (!response.ok) throw new Error("API error");
    const d = await response.json();
    el("price").textContent = d.price.toFixed(2);
    el("change").textContent = d.change + "%";
    el("change").className = d.change >= 0 ? "up" : "down";
    el("signal").textContent = d.signal;
    el("signal").className = d.signal === "UP" ? "up" : d.signal === "DOWN" ? "down" : "";
    for (const key of ["rsi","sma5","sma20","reason"]) el(key).textContent = d[key];
    el("updated").textContent = "Updated: " + new Date(d.updated).toLocaleTimeString();
    draw(d.history);
  } catch(e) { el("reason").textContent = "Unable to connect to backend."; }
  finally { el("refresh").disabled = false; }
}
el("refresh").addEventListener("click", loadMarket);
loadMarket();
