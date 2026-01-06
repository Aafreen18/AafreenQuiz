export default function Result({ scores, onPlayAgain }) {
let result = "Draw";
if (scores.team1 > scores.team2) result = "Team 1 Wins";
if (scores.team2 > scores.team1) result = "Team 2 Wins";


return (
<div className="flex flex-col items-center justify-center h-screen">
<h1 className="text-4xl font-bold mb-4">Result</h1>
<p>Team 1: {scores.team1}</p>
<p>Team 2: {scores.team2}</p>
<h2 className="text-2xl font-bold my-4">{result}</h2>
<button
onClick={onPlayAgain}
className="bg-blue-600 text-white px-6 py-3 rounded"
>
Play Again
</button>
</div>
);
}