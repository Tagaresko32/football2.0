import { useEffect, useState } from "react";
const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

export default function PlayersPage() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API}/api/players`);
        if (!res.ok) throw new Error("Failed to load players");
        const data = await res.json();
        setItems(data);
        setErr("");
      } catch (e) {
        setErr("Could not load players.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = items.filter((p) =>
    `${p.name} ${p.position || ""} ${p.progress || ""}`.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Players</h1>
      <input
        className="mt-4 p-2 border rounded w-full max-w-sm"
        placeholder="Search players..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      {loading && <p className="mt-4 text-gray-500">Loading…</p>}
      {err && <p className="mt-4 text-red-600">{err}</p>}
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {filtered.map((p) => (
          <li key={p._id} className="p-4 border rounded bg-white">
            <div className="font-semibold">{p.name}</div>
            <div className="text-sm text-gray-600">
              {p.position || "—"} • Progress: {p.progress || "—"}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
