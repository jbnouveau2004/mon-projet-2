const express = require("express");
const { Gpio } = require("onoff");

const app = express();
const PORT = 3000;

// GPIO
const led = new Gpio(27, "out");
const button = new Gpio(4, "in", "both", { debounceTimeout: 10 });

app.use(express.json());

// 🔹 Allumer / éteindre la LED
app.post("/led", (req, res) => {
  const { state } = req.body; // 0 ou 1
  led.writeSync(state ? 1 : 0);
  res.json({ led: state });
});

// 🔹 Lire le bouton
app.get("/button", (req, res) => {
  res.json({ button: button.readSync() });
});

// Nettoyage à l’arrêt
process.on("SIGINT", () => {
  led.unexport();
  button.unexport();
  process.exit();
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`API GPIO sur http://0.0.0.0:${PORT}`);
});