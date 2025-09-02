import { useEffect, useState } from "react";
const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

export default function FormationsPage() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API}/api/formations`);
        if (!res.ok) throw new Error("Failed to load formations");
        const data = await res.json();
        setItems(data);
        setErr("");
      } catch (e) {
        setErr("Could not load formations.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = items.filter((f) =>
    `${f.name} ${f.description || ""}`.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Formations</h1>
      <input
        className="mt-4 p-2 border rounded w-full max-w-sm"
        placeholder="Search formations..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      {loading && <p className="mt-4 text-gray-500">Loading…</p>}
      {err && <p className="mt-4 text-red-600">{err}</p>}
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {filtered.map((f) => (
          <li key={f._id} className="p-4 border rounded bg-white">
            <div className="font-semibold">{f.name}</div>
            <div className="text-sm text-gray-600">{f.description}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
