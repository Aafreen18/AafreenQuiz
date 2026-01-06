import { useState } from "react";
import TeamCard from "./TeamCard";
import AdminPanel from "./AdminPanel";

export default function Game({
  setPage,
  scores,
  setScores,
  totalQ,
  marksPerQ,
  teams
}) {
  const [asked, setAsked] = useState(0);

  const addScore = (team) => {
    if (asked >= totalQ) return;

    setScores(prev => ({
      ...prev,
      [team]: prev[team] + marksPerQ
    }));

    setAsked(prev => prev + 1);
  };

  if (asked >= totalQ) {
    setPage("result");
  }

  return (
    <div className="p-6">
      <div className="grid grid-cols-2 gap-6">
        <TeamCard name="Team 1" players={teams.team1} score={scores.team1} />
        <TeamCard name="Team 2" players={teams.team2} score={scores.team2} />
      </div>

      <AdminPanel
        asked={asked}
        totalQ={totalQ}
        marksPerQ={marksPerQ}
        addScore={addScore}
      />

      <div className="flex justify-between mt-8">
        <button
          onClick={() => setPage("result")}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Quit
        </button>
      </div>
    </div>
  );
}
