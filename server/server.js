const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Simple prediction endpoint
app.post("/predict", (req, res) => {
  const { people, avgServiceTime } = req.body;

  // Calculate estimated waiting time
  const waitingTime = people * avgServiceTime;

  res.json({
    predictedTime: waitingTime,
    message: `Estimated waiting time is ${waitingTime} minutes.`,
  });
});

// Default route
app.get("/", (req, res) => {
  res.send("Queue Predictor AI Server is running 🚀");
});

// Run server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
