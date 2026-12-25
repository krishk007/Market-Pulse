from flask import Flask, render_template, jsonify
import random
from datetime import datetime, timezone

app = Flask(__name__)
rng = random.Random(42)
prices = [100.0]
for _ in range(59):
    prices.append(round(prices[-1] + rng.gauss(0.12, 0.8), 2))

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/predict")
def predict():
    previous = prices[-1]
    prices.append(round(max(1, previous + random.gauss(0.05, 0.7)), 2))
    del prices[:-60]
    sma5 = sum(prices[-5:]) / 5
    sma20 = sum(prices[-20:]) / 20
    changes = [b-a for a,b in zip(prices[-15:-1], prices[-14:])]
    gain = sum(max(x, 0) for x in changes) / 14
    loss = sum(max(-x, 0) for x in changes) / 14
    rsi = (100 - 100 / (1 + gain/loss)) if loss else (100 if gain else 50)
    signal = "UP" if sma5 > sma20 else "DOWN" if sma5 < sma20 else "NEUTRAL"
    return jsonify(price=prices[-1], change=round((prices[-1]-previous)/previous*100, 2),
        signal=signal, sma5=round(sma5,2), sma20=round(sma20,2), rsi=round(rsi,2),
        reason="SMA 5 is " + ("above" if sma5 > sma20 else "below" if sma5 < sma20 else "equal to") + " SMA 20.",
        history=prices, updated=datetime.now(timezone.utc).isoformat())

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)
