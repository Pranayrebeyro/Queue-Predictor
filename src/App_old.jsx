import { useState } from "react";

export default function App() {
  const [people, setPeople] = useState("");
  const [timePerPerson, setTimePerPerson] = useState("");
  const [result, setResult] = useState(null);

  const handlePredict = () => {
    if (!people || !timePerPerson) return;
    const total = Number(people) * Number(timePerPerson);
    setResult(total);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center text-indigo-600">
          Queue Predictor AI
        </h1>

        <div className="mb-4">
          <label className="block mb-1 font-medium">People in Queue</label>
          <input
            type="number"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Avg Service Time (min)</label>
          <input
            type="number"
            value={timePerPerson}
            onChange={(e) => setTimePerPerson(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        <button
          onClick={handlePredict}
          className="w-full bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700"
        >
          Predict Waiting Time
        </button>

        {result !== null && (
          <p className="mt-4 text-center text-lg font-semibold">
            ⏱️ Estimated wait: {result} minutes
          </p>
        )}
      </div>
    </div>
  );
}




