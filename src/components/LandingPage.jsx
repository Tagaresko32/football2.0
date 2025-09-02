// src/components/LandingPage.jsx
import { useEffect, useState } from "react";
import Dropdown from "./Dropdown";
import Pitch from "./Pitch";

const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

export default function LandingPage() {
  const [formations, setFormations] = useState([]);
  const [drills, setDrills] = useState([]);
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const [fRes, dRes, pRes] = await Promise.all([
          fetch(`${API}/api/formations`),
          fetch(`${API}/api/drills`),
          fetch(`${API}/api/players`),
        ]);
        const [f, d, p] = await Promise.all([
          fRes.json(),
          dRes.json(),
          pRes.json(),
        ]);
        setFormations(f.map((x) => x.name));
        setDrills(d.map((x) => x.name));
        setPlayers(p.map((x) => x.name));
      } catch (err) {
        console.error("Failed to load data", err);
      }
    }
    load();
  }, []);

  return (
    <div className="text-center mt-10">
      <h1 className="text-4xl font-bold">
        Welcome to Football Tactics & Training
      </h1>
      <p className="text-lg mt-4">
        Build formations, train players, run drills like a pro coach.
      </p>

      {/* Pitch (inline SVG, never breaks) */}
      <div className="mt-6">
        <Pitch />
      </div>

      {/* Dropdowns */}
      <div className="flex justify-center gap-8 mt-10 flex-wrap">
        <Dropdown label="Formations" options={formations} onSelect={() => {}} />
        <Dropdown label="Drills" options={drills} onSelect={() => {}} />
        <Dropdown label="Players" options={players} onSelect={() => {}} />
      </div>
    </div>
  );
}
