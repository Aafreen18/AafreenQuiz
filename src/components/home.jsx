import { useState } from "react";

export default function Home({ setPage, setTotalQ, setMarksPerQ, setTeams }) {
  const [q, setQ] = useState(10);
  const [marks, setMarks] = useState(10);
  const [t1, setT1] = useState("");
  const [t2, setT2] = useState("");

  const startGame = () => {
    setTotalQ(q);
    setMarksPerQ(marks);
    setTeams({
      team1: t1.split(",").map(p => p.trim()).filter(Boolean),
      team2: t2.split(",").map(p => p.trim()).filter(Boolean),
    });
    setPage("game");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg">

        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-blue-600 mb-6">
          Quiz Game Setup
        </h1>

        {/* Quiz Configuration */}
        <div className="border rounded-xl p-4 mb-6">
          <h2 className="text-xl font-semibold mb-3 text-gray-700">
            Quiz Configuration
          </h2>

          <div className="mb-4">
            <label className="block font-medium text-gray-600 mb-1">
              Number of Questions
            </label>
            <input
              type="number"
              value={q}
              onChange={e => setQ(+e.target.value)}
              className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 10"
            />
            <p className="text-sm text-gray-500 mt-1">
              Total questions to be asked in the quiz
            </p>
          </div>

          <div>
            <label className="block font-medium text-gray-600 mb-1">
              Marks per Question
            </label>
            <input
              type="number"
              value={marks}
              onChange={e => setMarks(+e.target.value)}
              className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 5 or 10"
            />
            <p className="text-sm text-gray-500 mt-1">
              Each correct answer will carry these marks
            </p>
          </div>
        </div>

        {/* Team Configuration */}
        <div className="border rounded-xl p-4 mb-6">
          <h2 className="text-xl font-semibold mb-3 text-gray-700">
            Team Configuration
          </h2>

          <div className="mb-4">
            <label className="block font-medium text-gray-600 mb-1">
              Team 1 Players
            </label>
            <input
              type="text"
              value={t1}
              onChange={e => setT1(e.target.value)}
              className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Alice, Bob, Charlie"
            />
            <p className="text-sm text-gray-500 mt-1">
              Enter player names separated by commas
            </p>
          </div>

          <div>
            <label className="block font-medium text-gray-600 mb-1">
              Team 2 Players
            </label>
            <input
              type="text"
              value={t2}
              onChange={e => setT2(e.target.value)}
              className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="X, Y, Z"
            />
            <p className="text-sm text-gray-500 mt-1">
              Enter player names separated by commas
            </p>
          </div>
        </div>

        {/* Start Button */}
        <button
          onClick={startGame}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition"
        >
          Start Quiz Game
        </button>
      </div>
    </div>
  );
}
