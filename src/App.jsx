import React, { useState } from "react";
import "./App.css"; // <-- Make sure this line exists

function App() {
  const [people, setPeople] = useState("");
  const [time, setTime] = useState("");
  const [result, setResult] = useState("");
  const [uploadResult, setUploadResult] = useState("");

  // 🔹 Manual prediction
  const handlePredict = () => {
    if (!people || !time) {
      alert("Please enter both fields");
      return;
    }

    const waitTime = people * time;

    setResult(
      `There are ${people} people ahead of you. Estimated waiting time: ${waitTime} minutes.`
    );
  };

  // 🔹 Image upload to backend
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await fetch("http://localhost:5000/predict-image", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      setUploadResult(data.prediction || "Error: No response from server");
    } catch (err) {
      console.error(err);
      setUploadResult("Error uploading image");
    }
  };

  return (
    <div className="app-container">
      <div className="card">
        <h2 style={{ color: "#4a4aff", marginBottom: "20px" }}>
          Queue Predictor AI
        </h2>

        <input
          type="number"
          placeholder="People in Queue"
          value={people}
          onChange={(e) => setPeople(e.target.value)}
          className="input-box"
        />

        <input
          type="number"
          placeholder="Avg Service Time (min)"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="input-box"
        />

        <button onClick={handlePredict} className="predict-btn">
          Predict Waiting Time
        </button>

        {result && <p>{result}</p>}

        <hr style={{ margin: "25px 0" }} />

        <h4>Upload Queue Image (AI Prediction)</h4>

        {/* Custom File Upload Button */}
        <label className="file-upload-label" htmlFor="file-upload">
          Choose File
        </label>

        <input
          id="file-upload"
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="file-input"
        />

        {uploadResult && (
          <p className="result-text">{uploadResult}</p>
        )}

        <footer className="footer-text">
          © 2025 Queue Predictor AI | Smart Time Solutions
        </footer>
      </div>
    </div>
  );
}

export default App;

