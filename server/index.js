import express from "express";
import cors from "cors";
import multer from "multer";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// 🔹 Set up multer for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// Create uploads folder if not exists
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

// ✅ Health check
app.get("/", (req, res) => {
  res.send("✅ Queue Predictor AI Server is running...");
});

// ✅ Route for image prediction (mock AI)
app.post("/predict-image", upload.single("image"), async (req, res) => {
  try {
    // Normally you'd send the image to OpenAI Vision here
    const fakePrediction = "AI estimates around 10–15 people in queue (≈30 min wait).";

    res.json({ prediction: fakePrediction });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Image processing failed." });
  }
});

// ✅ Start server
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
