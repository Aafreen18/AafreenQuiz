import { useState } from "react";
import Home from "./components/Home.jsx";
import Game from "./components/Game";
import Result from "./components/Result";

export default function App() {
  const [page, setPage] = useState("home");
  const [scores, setScores] = useState({ team1: 0, team2: 0 });
  const [totalQ, setTotalQ] = useState(0);
  const [marksPerQ, setMarksPerQ] = useState(10);
  const [teams, setTeams] = useState({ team1: [], team2: [] });

  return (
    <div className="min-h-screen bg-gray-100">
      {page === "home" && (
        <Home
          setPage={setPage}
          setTotalQ={setTotalQ}
          setMarksPerQ={setMarksPerQ}
          setTeams={setTeams}
        />
      )}

      {page === "game" && (
        <Game
          setPage={setPage}
          scores={scores}
          setScores={setScores}
          totalQ={totalQ}
          marksPerQ={marksPerQ}
          teams={teams}
        />
      )}

      {page === "result" && (
        <Result
          scores={scores}
          onPlayAgain={() => window.location.reload()}
        />
      )}
    </div>
  );
}
