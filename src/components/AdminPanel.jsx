export default function AdminPanel({ asked, totalQ, marksPerQ, addScore }) {
  return (
    <div className="bg-yellow-100 p-4 rounded-lg mt-6">
      <h3 className="text-xl font-bold mb-2">Teacher Panel</h3>

      <p>Marks per Question: {marksPerQ}</p>
      <p>Asked: {asked}</p>
      <p>Remaining: {totalQ - asked}</p>

      <div className="flex gap-4 mt-4">
        <button
          onClick={() => addScore("team1")}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          + Team 1 Marks
        </button>

        <button
          onClick={() => addScore("team2")}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          + Team 2 Marks
        </button>
      </div>
    </div>
  );
}
