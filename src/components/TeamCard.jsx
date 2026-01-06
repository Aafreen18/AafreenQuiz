export default function TeamCard({ name, players, score }) {
return (
<div className="bg-white p-4 rounded-lg shadow">
<h2 className="text-2xl font-bold">{name}</h2>
<p className="font-semibold mb-2">Score: {score}</p>
<ul className="list-disc list-inside">
{players.map((p, i) => (
<li key={i}>{p}</li>
))}
</ul>
</div>
);
}